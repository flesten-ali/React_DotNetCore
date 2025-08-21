using api.Data.Entities;
using api.Dtos;
using AutoMapper;
using Microsoft.EntityFrameworkCore;

namespace api.Data.Repository.House;

public class HouseRepository : IHouseRepository
{
    private readonly HouseDbContext _context;
    private readonly IMapper _mapper;

    public HouseRepository(HouseDbContext context, IMapper mapper)
    {
        _context = context;
        _mapper = mapper;
    }

    public async Task<HouseDetailsDto> AddAsync(HouseDetailsDto house)
    {
        var houseEntity = _mapper.Map<HouseEntity>(house);

        await _context.Houses.AddAsync(houseEntity); // regardless of the tracking turned off or not the db context will start tracking when we use Add, Update , Delete,
        await _context.SaveChangesAsync();

        return _mapper.Map<HouseDetailsDto>(houseEntity);
    }

    public async Task<List<HouseDto>> GetAllAsync()
    {
        return await _context.Houses
            .Select(h => _mapper.Map<HouseDto>(h))
            .ToListAsync();
    }

    public async Task<HouseDetailsDto?> GetByIdAsync(int id)
    {
        var h = await _context.Houses.SingleOrDefaultAsync(h => h.Id == id);
        if (h == null) return null;

        return _mapper.Map<HouseDetailsDto>(h);
    }

    public async Task<HouseDetailsDto> UpdateAsync(HouseDetailsDto house)
    {
        var existingHouse = await _context.Houses.FindAsync(house.id) ??
            throw new KeyNotFoundException($"House with id {house.id} not found.");

        // Update the existing house entity with the new values
        _mapper.Map(house, existingHouse);

        // Save changes to the database
        // or just use _context.Update(existingHouse);
        _context.Entry(existingHouse).State = EntityState.Modified; // this line because we turned off tracking for read queries in the program.cs
        await _context.SaveChangesAsync();

        // Return the updated house details
        return _mapper.Map<HouseDetailsDto>(existingHouse);
    }

    public async Task DeleteAsync(int id)
    {
        var house = await _context.Houses.FindAsync(id);
        if (house == null)
        {
            throw new KeyNotFoundException($"House with id {id} not found.");
        }

        _context.Houses.Remove(house);
        await _context.SaveChangesAsync();
        
    }
}