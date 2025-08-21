using System.ComponentModel.DataAnnotations;

namespace api.Dtos;

public record BidDto(
    int Id,
    int  HouseId,
    int Amount,
    [property :  Required] string Bidder
);