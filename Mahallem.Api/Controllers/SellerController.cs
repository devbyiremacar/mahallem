using Mahallem.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using System.Data;

[Route("api/[controller]")]
[ApiController]
public class SellersController : ControllerBase
{
    private readonly string _connectionString;

    public SellersController(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection");
    }

    [HttpGet]
    public IActionResult GetSellers(int silinmis = 0)
    {
        // var sellers = new List<Seller>();

        //using (SqlConnection conn = new SqlConnection(_connectionString))
        //{
        //SqlCommand cmd = new SqlCommand("SATICI_LISTESI", conn); 
        //cmd.CommandType = CommandType.StoredProcedure;

        
        //cmd.Parameters.AddWithValue("@silinmis", silinmis);

        //conn.Open();
        //using (SqlDataReader reader = cmd.ExecuteReader())
        //{
        // while (reader.Read())
        var result = new List<object>();
        using (SqlConnection conn = new SqlConnection(_connectionString))
        {
            SqlCommand cmd = new SqlCommand("SATICI_LISTESI", conn);
            cmd.CommandType = CommandType.StoredProcedure;

            cmd.Parameters.AddWithValue("@silinmis", silinmis);

            conn.Open();
            SqlDataReader reader = cmd.ExecuteReader();


            while (reader.Read())
            {
                result.Add(new Seller
                {
                    SellerID = reader.IsDBNull(reader.GetOrdinal("sellerID")) ? 0 : reader.GetInt32(reader.GetOrdinal("sellerID")),
                    CityID = reader.IsDBNull(reader.GetOrdinal("CityID")) ? 0 : reader.GetInt32(reader.GetOrdinal("CityID")),
                    DistrictID = reader.IsDBNull(reader.GetOrdinal("DistrictID")) ? 0 : reader.GetInt32(reader.GetOrdinal("DistrictID")),
                    NeighborhoodID = reader.IsDBNull(reader.GetOrdinal("NeighborhoodID")) ? 0 : reader.GetInt32(reader.GetOrdinal("NeighborhoodID")),
                    Name = reader.IsDBNull(reader.GetOrdinal("SATICI_ADI")) ? "" : reader.GetString(reader.GetOrdinal("SATICI_ADI")),
                    Surname = reader.IsDBNull(reader.GetOrdinal("SATICI_SOYADI")) ? "" : reader.GetString(reader.GetOrdinal("SATICI_SOYADI")),
                    CityName = reader.IsDBNull(reader.GetOrdinal("IL_ADI")) ? "" : reader.GetString(reader.GetOrdinal("IL_ADI")),
                    DistrictName = reader.IsDBNull(reader.GetOrdinal("ILCE_ADI")) ? "" : reader.GetString(reader.GetOrdinal("ILCE_ADI")),
                    Phone = reader.IsDBNull(reader.GetOrdinal("Phone")) ? "" : reader.GetString(reader.GetOrdinal("Phone")),
                    Neighborhood = reader.IsDBNull(reader.GetOrdinal("MAHALLE_ADI")) ? "" : reader.GetString(reader.GetOrdinal("MAHALLE_ADI")),
                    Address = reader.IsDBNull(reader.GetOrdinal("Address")) ? "" : reader.GetString(reader.GetOrdinal("Address"))
                });
            }

        }

          return Ok(result);
    }


    [HttpPost]
    public IActionResult AddSeller([FromBody] Seller seller)
    {
        using (SqlConnection conn = new SqlConnection(_connectionString))
        {
            string query = @"INSERT INTO Sellers (Name, Surname, Phone, Address, NeighborhoodID, RegisterDate ,CityID, DistrictID)
                             VALUES (@Name, @Surname, @Phone, @Address, @neighborhoodID, @RegisterDate ,@CityID,@DistrictID)";

            SqlCommand cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@Name", seller.Name);
            cmd.Parameters.AddWithValue("@Surname", seller.Surname);
            cmd.Parameters.AddWithValue("@Phone", seller.Phone);
            cmd.Parameters.AddWithValue("@Address", seller.Address);
            cmd.Parameters.AddWithValue("@neighborhoodID", seller.NeighborhoodID);
            cmd.Parameters.AddWithValue("@RegisterDate", DateTime.UtcNow);
            cmd.Parameters.AddWithValue("@CityID", seller.CityID);
            cmd.Parameters.AddWithValue("@DistrictID", seller.DistrictID);

            conn.Open();
            cmd.ExecuteNonQuery();
        }

        return Ok(new { message = "Satıcı eklendi" });
    }
    [HttpPut("{SellerID}")]
    public IActionResult UpdateSeller(int SellerID, [FromBody] Seller seller)
    {
        using (SqlConnection conn = new SqlConnection(_connectionString))
        {
            string query = @"UPDATE Sellers
                     SET Name= @Name , Surname= @Surname, Phone= @Phone , Address= @Address, Neighborhood= @Neighborhood ,CityID= @CityID, DistrictID=@DistrictID, NeighborhoodID= @NeighborhoodID
                     WHERE SellerID=@SellerID";
            SqlCommand cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@Name", seller.Name);
            cmd.Parameters.AddWithValue("@Surname", seller.Surname);
            cmd.Parameters.AddWithValue("@Phone", seller.Phone);
            cmd.Parameters.AddWithValue("@Address", seller.Address);
            cmd.Parameters.AddWithValue("@Neighborhood", seller.Neighborhood);
            cmd.Parameters.AddWithValue("@SellerID", SellerID);
            cmd.Parameters.AddWithValue("@CityID", seller.CityID);
            cmd.Parameters.AddWithValue("@DistrictID", seller.DistrictID);
            cmd.Parameters.AddWithValue("@neighborhoodID", seller.NeighborhoodID);

            conn.Open();
            int rowsAffected = cmd.ExecuteNonQuery();
            if (rowsAffected == 0)
            {
                return NotFound(new { message = "satıcı bulunamadı" });
            }

        }
        return Ok(new { message = "satıcı güncellendi" });
    }

    [HttpDelete("{SellerID}")]
    public IActionResult DeleteSeller(int SellerID)
    {
        using (SqlConnection conn = new SqlConnection(_connectionString))
        {
            string query = @"UPDATE Sellers
                           SET silinmis=1
                           WHERE SellerID=@SellerID";
            SqlCommand cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@SellerID", SellerID);
            conn.Open();
            int rowsAffected = cmd.ExecuteNonQuery();
            if (rowsAffected == 0)
            {
                return NotFound(new { message = "satıcı bulunamadı" });
            }
        }
        return Ok(new { message = "satıcı silindi" });
    }

    [HttpGet("getCities")]
    public JsonResult GetCities()
    {
        var cities = new List<object>();

        using (SqlConnection conn = new SqlConnection(_connectionString))
        {
            string query = "SELECT CityID, CityName FROM Cities";
            SqlCommand cmd = new SqlCommand(query, conn);
            conn.Open();
            using (SqlDataReader reader = cmd.ExecuteReader())
            {
                while (reader.Read())
                {
                    cities.Add(new
                    {
                        CityID = reader["CityID"],
                        CityName = reader["CityName"]
                    });
                }
            }
        }

        return new JsonResult(cities);
    }


    [HttpGet("getDistricts/{CityID}")]
    public JsonResult GetDistricts(int CityID)
    {
        var districts = new List<object>();

        using (SqlConnection conn = new SqlConnection(_connectionString))
        {
            string query = "SELECT DistrictID,DistrictName FROM Districts WHERE CityID = @CityID";
            SqlCommand cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@CityID", CityID);
            conn.Open();
            using (SqlDataReader reader = cmd.ExecuteReader())
            {
                while (reader.Read())
                {
                    districts.Add(new
                    {
                        Id = reader["DistrictID"],
                        name = reader["DistrictName"]
                    });
                }
            }
        }

        return new JsonResult(districts);
    }
    [HttpGet("getNeighborhoods/{DistrictID}")]
    public JsonResult getNeighborhoods(int DistrictID)  // int tipinde alıyoruz
    {
        var neighborhoods = new List<object>();

        using (SqlConnection conn = new SqlConnection(_connectionString))
        {
            string query = "SELECT NeighborhoodID, NeighborhoodName FROM Neighborhoods WHERE DistrictID = @DistrictID";
            SqlCommand cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@DistrictID", DistrictID);

            conn.Open();
            using (SqlDataReader reader = cmd.ExecuteReader())
            {
                while (reader.Read())
                {
                    neighborhoods.Add(new
                    {
                        NeighborhoodID = reader["NeighborhoodID"],
                        NeighborhoodName = reader["NeighborhoodName"]
                    });
                }
            }
        }

        return new JsonResult(neighborhoods);
    }
}
