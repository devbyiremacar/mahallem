# Mahallem

**Mahallem** ("my neighbourhood") is a local marketplace: people find sellers in their own neighbourhood, such as home cooks, jewellery makers or people selling household items, browse their products by city, district and neighbourhood, and contact them directly.

I built it during my 4-week software internship at **BİLTAŞ Group** (August 2025). It was my first full-stack project.

**Stack:** C# · ASP.NET Core 8 Web API · ADO.NET (`Microsoft.Data.SqlClient`) · SQL Server (stored procedures) · HTML, CSS, JavaScript (`fetch`) · Swagger

> 🇹🇷 Türkçe özet aşağıda.

| Home | Discover products by location |
|---|---|
| ![Home](docs/home.png) | ![Discover](docs/discover.png) |

| Become a seller | Seller admin page |
|---|---|
| ![Seller sign-up](docs/seller-signup.png) | ![Sellers](docs/sellers.png) |

*Screenshots taken with the API running against the fictional sample data in `database/seed.sql`.*

## Features

- **Discover page:** pick city → district → neighbourhood (each list is loaded from the API based on the previous one) and see the products of sellers in that area, with the seller's contact number
- **Become a seller:** sign-up form with the same cascading location lists
- **Add product** from the home page
- **Admin pages** for sellers and products: list, select a row, update, delete
- **Soft delete:** sellers and products are never physically deleted; a `silinmis` ("deleted") flag hides them
- **Stored procedures** for the location-filtered lists (`URUNLERI_LISTELE`, `SATICI_LISTESI`), parameterized commands elsewhere

## API

| Method | Endpoint | What it does |
|---|---|---|
| GET | `/api/products` | All products (not deleted) |
| POST | `/api/products` | Add a product |
| PUT | `/api/products/{id}` | Update a product |
| DELETE | `/api/products/{id}` | Soft-delete a product |
| GET | `/api/products/GetUrun?cityId=&districtId=&neighborhoodId=` | Products in a location (every filter optional), via `URUNLERI_LISTELE` |
| GET | `/api/sellers` | Sellers with location names, via `SATICI_LISTESI` |
| POST / PUT / DELETE | `/api/sellers`, `/api/sellers/{id}` | Add, update, soft-delete a seller |
| GET | `/api/sellers/getCities` · `getDistricts/{cityId}` · `getNeighborhoods/{districtId}` | Location lists for the dropdowns |

Swagger UI is available at `/swagger` in development.

## Database

```
Cities 1──* Districts 1──* Neighborhoods
   │            │               │
   └────────────┴───────┬───────┘
                        *
                     Sellers 1──* Products
```

`database/schema.sql` is **reconstructed**: the original database was not kept after the internship, so the schema was rebuilt from the column names used in the API and the stored procedures. Names match the original; data types are best guesses.

- `database/original/` – the stored procedures as written during the internship
- `database/procedures/` – improved versions: filter values passed to `sp_executesql` as parameters instead of being concatenated into the SQL string; fixes `SATICI_LISTESI` returning nothing when called without `@silinmis` (`NULL + text` makes the whole SQL string `NULL`)
- `database/seed.sql` – fictional sample data

## Run it locally

Requirements: .NET 8 SDK, SQL Server (Express, Developer or the Docker image).

1. Run `database/schema.sql`, `database/seed.sql` and the two files in `database/procedures/` on SQL Server.
2. Set the connection string without putting your password in the repo:
   ```bash
   cd Mahallem.Api
   dotnet user-secrets init
   dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Server=localhost;Database=MAHALLEM;User Id=sa;Password=<your password>;TrustServerCertificate=True;"
   ```
3. Run the project from Visual Studio with the **IIS Express** profile (the frontend calls the API at `https://localhost:44305`) and open `/index.html`.

## Fixes made while publishing

I ran the project against a test database before publishing it and fixed what I found in a separate commit, so the original code and the changes can be compared in the history. The most important ones:

- `getDistricts` built its SQL by string concatenation, which allowed **SQL injection** (`/getDistricts/1 OR 1=1` returned every district); it now uses a parameter
- the home page "become a seller" form sent `city`/`district` instead of `cityID`/`districtID`, so sellers were saved without a location
- searching on the discover page without choosing every filter returned an error; filters are now optional
- product image URLs were not saved by the API

## What I learned

- Building a REST API with ASP.NET Core controllers and ADO.NET, and calling stored procedures from C#
- Designing a relational schema with a location hierarchy, and cascading dropdowns that load data step by step
- Why parameterized queries matter (I found and fixed an SQL injection in my own code)
- Keeping secrets out of source control (connection string via user secrets)

---

## 🇹🇷 Türkçe özet

Mahallem, insanların kendi mahallelerindeki satıcıları (ev yemekleri, takı, ev ürünleri vb.) bulup il → ilçe → mahalle seçerek ürünlerini görebildiği bir yerel pazar yeri. BİLTAŞ Grup'taki 4 haftalık yazılım stajımda (Ağustos 2025) geliştirdim.

**Teknolojiler:** C#, ASP.NET Core 8 Web API, ADO.NET, SQL Server (stored procedure'lar), HTML/CSS/JavaScript, Swagger

- **Ürünleri keşfet:** il, ilçe ve mahalle listeleri bir öncekine göre API'den yüklenir; seçilen bölgedeki satıcıların ürünleri ve iletişim numaraları listelenir
- **Satıcı ol** ve **ürün ekle** formları, satıcı ve ürün yönetim ekranları (listele, güncelle, sil)
- **Soft delete:** kayıtlar silinmez, `silinmis` alanıyla gizlenir
- Veritabanı şeması staj sonrası saklanmadığı için API ve stored procedure'lardaki sütun adlarından **yeniden oluşturuldu**
- Yayınlamadan önce projeyi test veritabanıyla çalıştırıp bulduğum hataları ayrı bir commit'te düzelttim; en önemlisi `getDistricts` içindeki SQL injection açığı
