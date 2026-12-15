using Mahallem.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using System.Data;

[Route("api/[controller]")]
[ApiController]
public class ProductsController : ControllerBase
{
    private readonly string _connectionString;

    public ProductsController(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection");
    }

    [HttpGet]
    public IActionResult GetProducts()
    {
        var products = new List<Product>();

        using (SqlConnection conn = new SqlConnection(_connectionString))
        {
            string query = "SELECT ProductId, ProductName, Price,CreatedAt,Category , SellerID, ImageUrl FROM Products where isnull( silinmis,0) <> 1";

            SqlCommand cmd = new SqlCommand(query, conn);
            conn.Open();
            using (SqlDataReader reader = cmd.ExecuteReader())
            {
                while (reader.Read())
                {
                    products.Add(new Product
                    {
                        id = reader.GetInt32(0),
                        ProductName = reader.GetString(1),
                        Price = reader.GetDecimal(2),
                        CreatedAt = reader.GetDateTime(3),
                        Category = reader.GetString(4),
                        SellerID = reader.GetInt32(5),
                        ImageUrl = reader.IsDBNull(6) ? null : reader.GetString(6)

                    });
                }
            }
        }

        return Ok(products);
    }
    [HttpPost]
    public IActionResult AddProduct([FromBody] Product product)
    {
        using (SqlConnection conn = new SqlConnection(_connectionString))
        {
            string query = @"INSERT INTO Products (SellerID, ProductName, Category, Price, ImageUrl, CreatedAt)
                         VALUES (@SellerID, @ProductName, @Category, @Price, @ImageUrl, @CreatedAt)";

            SqlCommand cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@SellerID", product.SellerID);
            cmd.Parameters.AddWithValue("@ProductName", product.ProductName);
            cmd.Parameters.AddWithValue("@Category", product.Category);
            cmd.Parameters.AddWithValue("@Price", product.Price);
            cmd.Parameters.AddWithValue("@ImageUrl", string.IsNullOrWhiteSpace(product.ImageUrl) ? DBNull.Value : product.ImageUrl);
            cmd.Parameters.AddWithValue("@CreatedAt", DateTime.UtcNow);

            conn.Open();
            cmd.ExecuteNonQuery();
        }

        return Ok(new { message = "Ürün eklendi" });
    }
    [HttpPut("{id}")]
    public IActionResult UpdateProduct(int id, [FromBody] Product product)
    {
        using (SqlConnection conn = new SqlConnection(_connectionString))
        {
            string query = @"UPDATE Products 
                             SET ProductName = @ProductName, Category = @Category, Price = @Price, ImageUrl = @ImageUrl
                             WHERE ProductId = @ProductId";
            SqlCommand cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@ProductId", id);
            cmd.Parameters.AddWithValue("@ProductName", product.ProductName);
            cmd.Parameters.AddWithValue("@Category", product.Category);
            cmd.Parameters.AddWithValue("@Price", product.Price);
            cmd.Parameters.AddWithValue("@ImageUrl", string.IsNullOrWhiteSpace(product.ImageUrl) ? DBNull.Value : product.ImageUrl);
            conn.Open();
            int rowsAffected = cmd.ExecuteNonQuery();
            if (rowsAffected == 0)
            {
                return NotFound(new { message = "Ürün bulunamadı" });
            }
        }
        return Ok(new { message = "Ürün güncellendi" });
    }
    [HttpDelete("{id}")]
    public IActionResult DeleteProduct(int id)
    {
        using (SqlConnection conn = new SqlConnection(_connectionString))
        {
            string query = @"UPDATE Products 
                             SET silinmis =1
                             WHERE ProductId = @ProductId";
            SqlCommand cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@ProductId", id);
            conn.Open();
            int rowsAffected = cmd.ExecuteNonQuery();
            if (rowsAffected == 0)
            {
                return NotFound(new { message = "Ürün bulunamadı" });
            }
        }
        return Ok(new { message = "Ürün silindi" });
    }




    [HttpGet("GetUrun")]
    public IActionResult GetUrun(int? cityId, int? districtId, int? neighborhoodId)
    {
        try
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                SqlCommand cmd = new SqlCommand("URUNLERI_LISTELE", conn);
                cmd.CommandType = CommandType.StoredProcedure;

                // Boş bırakılan filtreler NULL gider, procedure o filtreyi atlar
                cmd.Parameters.AddWithValue("@CityID", (object?)cityId ?? DBNull.Value);
                cmd.Parameters.AddWithValue("@DistrictID", (object?)districtId ?? DBNull.Value);
                cmd.Parameters.AddWithValue("@NeighborhoodID", (object?)neighborhoodId ?? DBNull.Value);

                conn.Open();
                SqlDataReader reader = cmd.ExecuteReader();

                var result = new List<object>();

                while (reader.Read())
                {
                    result.Add(new
                    {
                        productName = reader["URUN_ADI"],
                        sellerName = reader["SATICI_ADI"],
                        sellersurName = reader["SATICI_SOYADI"],
                        categori = reader["KATEGORI"],
                        imageUrl = reader["URUN_GORSEL"] is DBNull ? null : reader["URUN_GORSEL"],
                        phone = reader["TEL_NO"] is DBNull ? null : reader["TEL_NO"],

                    });
                }

                return Ok(result);
            }
        }
        catch (Exception ex)
        {
            return StatusCode(500, "Hata: " + ex.Message);
        }
    }
}
//    [HttpGet]
//    public IActionResult GetSellers(int silinmis = 0)
//    {
//        var sellers = new List<Seller>();

//        using (SqlConnection conn = new SqlConnection(_connectionString))
//        {
//            SqlCommand cmd = new SqlCommand("SATICI_LISTESI", conn); // Stored procedure adı
//            cmd.CommandType = CommandType.StoredProcedure;

//            // Parametre ekliyoruz
//            cmd.Parameters.AddWithValue("@silinmis", silinmis);

//            conn.Open();
//            using (SqlDataReader reader = cmd.ExecuteReader())
//            {
//                while (reader.Read())
//                {
//                    sellers.Add(new Seller
//                    {
//                        Name = reader.IsDBNull(reader.GetOrdinal("SATICI_ADI")) ? "" : reader.GetString(reader.GetOrdinal("SATICI_ADI")),
//                        Surname = reader.IsDBNull(reader.GetOrdinal("SATICI_SOYADI")) ? "" : reader.GetString(reader.GetOrdinal("SATICI_SOYADI")),
//                        CityName = reader.IsDBNull(reader.GetOrdinal("IL_ADI")) ? "" : reader.GetString(reader.GetOrdinal("IL_ADI")),
//                        DistrictName = reader.IsDBNull(reader.GetOrdinal("ILCE_ADI")) ? "" : reader.GetString(reader.GetOrdinal("ILCE_ADI")),
//                        Neighborhood = reader.IsDBNull(reader.GetOrdinal("MAHALLE_ADI")) ? "" : reader.GetString(reader.GetOrdinal("MAHALLE_ADI"))
//                    });
//                }
//            }
//        }

//        return Ok(sellers);
//    }


//}

