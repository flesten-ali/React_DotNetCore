using api.Dtos;

namespace api.Data.Repository.House;

public interface IHouseRepository
{
    Task<List<HouseDto>> GetAllAsync();

    Task<HouseDetailsDto?> GetByIdAsync(int id);
    
    Task<HouseDetailsDto> AddAsync(HouseDetailsDto house);
    Task<HouseDetailsDto> UpdateAsync(HouseDetailsDto house);
    Task DeleteAsync(int houseId);
}