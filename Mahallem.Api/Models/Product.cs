namespace Mahallem.Api.Models
{
    public class Product
    {
        public int id { get; set; }                     // ProductId DB’de
        public int SellerID { get; set; }               // SellerID DB’de
        public string ProductName { get; set; } = "";   // ProductName DB’de
        public string Category { get; set; } = "";      // Category DB’de
        public decimal Price { get; set; }              // Price DB’de
        public bool IsApproved { get; set; } = false;   // IsApproved DB’de
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;  // CreatedAt DB’de
        public string? ImageUrl { get; set; }           // Frontend’de görsel, DB’de yoksa opsiyonel
    }
}
