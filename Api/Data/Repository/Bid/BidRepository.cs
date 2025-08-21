using api.Data.Entities;
using api.Dtos;
using AutoMapper;
using Microsoft.EntityFrameworkCore;

namespace api.Data.Repository.Bid;

public class BidRepository : IBidRepository
{
    private readonly HouseDbContext _context;
    private readonly IMapper _mapper;

    public BidRepository(HouseDbContext context , IMapper mapper)
    {
        _context = context;
        _mapper = mapper;
    }

    public Task<List<BidDto>> GetBidsByHouseIdAsync(int id)
    {
        return _context.Bids.Where(b => b.HouseId == id)
              .Select(b => new BidDto(b.Id, b.HouseId, b.Amount, b.Bidder))
              .ToListAsync();
    }

    public async Task<BidDto> AddBidAsync(BidDto bidDto)
    {
        var bidEntity = _mapper.Map<BidEntity>(bidDto);
         _context.Bids.Add(bidEntity);
        await _context.SaveChangesAsync();
         return _mapper.Map<BidDto>(bidEntity);
    }    
}