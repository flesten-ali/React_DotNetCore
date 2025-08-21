
using api.Dtos;

namespace api.Data.Repository.Bid   ;

public interface IBidRepository
{
    Task<List<BidDto>> GetBidsByHouseIdAsync(int id);
    Task<BidDto> AddBidAsync(BidDto bidDto);
}