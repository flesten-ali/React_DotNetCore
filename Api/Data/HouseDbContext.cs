using api.Data.Entities;
using Microsoft.EntityFrameworkCore;

namespace api.Data;

public class HouseDbContext : DbContext
{
    public DbSet<HouseEntity> Houses   => Set<HouseEntity>();
    public DbSet<BidEntity> Bids => Set<BidEntity>();

    public HouseDbContext(DbContextOptions<HouseDbContext> options)
        : base(options)
    {

    } 

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        SeedData.Seed(modelBuilder);
    }
}