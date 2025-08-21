using System.Reflection;
using api.Data;
using api.Data.Profiles;
using api.Data.Repository.Bid;
using api.Data.Repository.House;
using api.Dtos;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MiniValidation;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddScoped<IHouseRepository, HouseRepository>();
builder.Services.AddScoped<IBidRepository, BidRepository>();

builder.Services.AddAutoMapper(c=>{},
    typeof(HouseProfile) 
);

var folder = Environment.SpecialFolder.LocalApplicationData;
var path = Environment.GetFolderPath(folder);
var dbPath = Path.Join(path, "HouseDatabase.db"); // the folder path = C:\Users\<username>\AppData\Local\HouseDatabase.db

builder.Services.AddDbContext<HouseDbContext>(options =>
options.UseSqlite($"Data Source={dbPath}")
       .UseQueryTrackingBehavior(QueryTrackingBehavior.NoTracking)); // 



// 
builder.Services.AddCors();  

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
app.UseCors(a=>a.WithOrigins("http://localhost:3000")
                .AllowAnyHeader()
                .AllowAnyMethod());
                
app.UseHttpsRedirection();

// get all houses
app.MapGet("/houses", (IHouseRepository repo) =>
repo.GetAllAsync())
.Produces<HouseDto[]>(StatusCodes.Status200OK);

// get a specific house by id
app.MapGet("/house/{houseId:int}", async (int houseId , IHouseRepository repo) =>
 {
    var house = await repo.GetByIdAsync(houseId);
    if (house is null)
    {
        return Results.Problem($"House with {houseId} not found.", statusCode: 404);
    }
    return Results.Ok(house);
 }).ProducesProblem(404)
   .Produces<HouseDetailsDto>(StatusCodes.Status200OK);


// create a new house
app.MapPost("/houses", async ([FromBody] HouseDetailsDto house, IHouseRepository repo) =>
{
    if (!MiniValidator.TryValidate(house, out var errors))
    {
        return Results.ValidationProblem(errors);
    }

    var newHouse = await repo.AddAsync(house);
    return Results.Created($"/house/{newHouse.id}", newHouse);
}).Produces<HouseDetailsDto>(StatusCodes.Status201Created)
.ProducesValidationProblem()
.ProducesProblem(400);

//update a house
app.MapPut("/houses", async ([FromBody] HouseDetailsDto house, IHouseRepository repo) =>
{

    if (!MiniValidator.TryValidate(house, out var errors))
    {
        return Results.ValidationProblem(errors);
    }

    if (repo.GetByIdAsync(house.id) is null)
    {
        return Results.Problem($"House with {house.id} not found.", statusCode: 404);
    }

    var updatedHouse = await repo.UpdateAsync(house);
    return Results.Ok(updatedHouse);
}).Produces<HouseDetailsDto>(StatusCodes.Status200OK)
  .ProducesProblem(404)
  .ProducesValidationProblem();


app.MapDelete("houses/{houseId:int}" , async(int houseId , IHouseRepository repo) =>
{
    if (await repo.GetByIdAsync(houseId) is null)
    {
        return Results.Problem($"House with {houseId} not found.", statusCode: 404);
    }

    await repo.DeleteAsync(houseId);
    return Results.NoContent();
}).ProducesProblem(404)
  .Produces(StatusCodes.Status204NoContent);




app.Run();