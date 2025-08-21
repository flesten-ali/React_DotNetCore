using System.ComponentModel.DataAnnotations;

public record HouseDetailsDto(
   int id,
   [property : Required] string? address, // the required need to be on the property,  
   [property: Required]  string? country,
   double price,
   string? description,
   string? Photo);
  