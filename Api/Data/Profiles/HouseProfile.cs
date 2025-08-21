
using api.Data.Entities;
using api.Dtos;
  using AutoMapper;

  namespace api.Data.Profiles;

  public class HouseProfile : Profile
  {
  public HouseProfile()
  {
    CreateMap<HouseEntity, HouseDto>();
    CreateMap<HouseEntity, HouseDetailsDto>();
    CreateMap<HouseDetailsDto, HouseEntity>();

      }
  }