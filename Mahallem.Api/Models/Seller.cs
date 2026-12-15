
using System.Text.Json.Serialization;

namespace Mahallem.Api.Models
{
    public class Seller
    {
        [JsonPropertyName("sellerID")]
        public int SellerID { get; set; }

        [JsonPropertyName("name")]
        public string Name { get; set; } = "";

        [JsonPropertyName("surname")]
        public string Surname { get; set; } = "";

        [JsonPropertyName("phone")]
        public string Phone { get; set; } = "";

        [JsonPropertyName("address")]
        public string Address { get; set; } = "";

        [JsonPropertyName("neighborhood")]
        public string Neighborhood { get; set; } = "";

        [JsonPropertyName("registerDate")]
        public DateTime RegisterDate { get; set; } = DateTime.UtcNow;

        [JsonPropertyName("cityID")]
        public int CityID { get; set; }

        [JsonPropertyName("districtID")]
        public int DistrictID { get; set; }
        [JsonPropertyName("neighborhoodID")]
        public int NeighborhoodID { get; set; }

        [JsonPropertyName("cityName")]
        public string? CityName { get; set; }

        [JsonPropertyName("districtName")]
        public string? DistrictName { get; set; }
    }
}
