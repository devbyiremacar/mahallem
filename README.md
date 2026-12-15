# Mahallem

**Mahallem** ("my neighbourhood") is a local marketplace idea: people can find sellers in their own neighbourhood, such as home cooks, jewellery makers or people selling household items, see their products and contact them directly.

I built it during my 4-week software internship at **BİLTAŞ Group** (August 2025). It was my first full-stack project: SQL Server database, ASP.NET Core Web API and an HTML/CSS/JavaScript frontend.

> 🇹🇷 Türkçe özet aşağıda.

**Live frontend demo:** https://devbyiremacar.github.io/mahallem/frontend/ (static pages only, the API is not running)

![Home page](docs/index.jpg)

## What is in this repository (and what isn't)

| Part | Status |
|---|---|
| Frontend (HTML, CSS, JavaScript) | ✅ Included, as written during the internship, with a few bug fixes (see commit history) |
| Stored procedures and queries (T-SQL) | ✅ Included: originals in `database/original/`, improved versions in `database/procedures/` |
| Database schema | ⚠️ **Reconstructed.** The original database was lost after the internship, so `database/schema.sql` was rebuilt from the column names in the procedures. Names match the original; data types are best guesses |
| ASP.NET Core Web API backend | ❌ **Not included.** I developed it during the internship (the frontend calls it with `fetch` at `/api/products`), but its source was not kept after the internship. A rebuild is planned |

## Features

- **Seller registration** page: add, select, update and remove sellers in a table
- **Product registration** page: seller, product name, category, price with unit, image URL; products are saved to the API with `POST /api/products` and listed with `GET /api/products`
- **Location filtering** in SQL: products can be listed by city → district → neighbourhood → seller (`URUNLERI_LISTELE`)
- **Soft delete:** sellers and products are never physically deleted; a `silinmis` ("deleted") flag hides them
- **Home page** with search bar, neighbourhood and category filters and seller cards

## Database

```
Cities 1──* Districts 1──* Neighborhoods
   │            │               │
   └────────────┴───────┬───────┘
                        *
                     Sellers 1──* Products
```

- `URUNLERI_LISTELE` – lists products joined with seller and location; every filter is optional
- `SATICI_LISTESI` – lists sellers with city, district and neighbourhood names

The improved versions in `database/procedures/` keep the same behaviour but:
- pass filter values to `sp_executesql` as **parameters** instead of concatenating them into the SQL string
- fix a bug where calling `SATICI_LISTESI` without `@silinmis` returned nothing (`NULL + text` makes the whole SQL string `NULL`)

### Try it

On SQL Server (any edition, including Express or the Docker image):

```sql
-- run in order
database/schema.sql
database/seed.sql            -- fictional sample data
database/procedures/URUNLERI_LISTELE.sql
database/procedures/SATICI_LISTESI.sql

EXEC URUNLERI_LISTELE @CityID = 1, @DistrictID = 10;
EXEC SATICI_LISTESI;
```

These scripts were tested on SQL Server 2022.

## Screenshots

| Products | Sellers |
|---|---|
| ![Products](docs/products.png) | ![Sellers](docs/sellers.png) |

## Project structure

```
frontend/
  index.html, mahallem.css           home page
  sellers.html, sellers.js           seller form + table
  products.html, products.js         product form + table (talks to the API)
  productdetails.html                product list
  productssellers.css                shared styles for the admin pages
database/
  schema.sql                         reconstructed schema
  seed.sql                           fictional sample data
  procedures/                        improved stored procedures
  original/                          stored procedures as written during the internship
  queries/                           ad-hoc queries used while developing
```

## What I learned

- Designing a relational schema with a location hierarchy and joining it in stored procedures
- Writing dynamic but optional filters in T-SQL, and later why parameterized `sp_executesql` is safer than string concatenation
- Connecting a plain JavaScript frontend to a Web API with `fetch`
- Soft delete instead of physical delete

## Next steps

- Rebuild the ASP.NET Core Web API (Products and Sellers controllers on top of these procedures)
- Load sellers from the API on the sellers page and connect the home page filters to the location data

---

## 🇹🇷 Türkçe özet

Mahallem, insanların kendi mahallelerindeki satıcıları (ev yemekleri, takı, ev ürünleri vb.) bulup ürünlerini görebildiği bir yerel pazar yeri fikri. BİLTAŞ Grup'taki 4 haftalık yazılım stajımda (Ağustos 2025) geliştirdim: SQL Server veritabanı, ASP.NET Core Web API ve HTML/CSS/JavaScript arayüz.

- **Repoda olanlar:** arayüz dosyaları (birkaç hata düzeltmesiyle), stored procedure'lar ve sorgular (orijinalleri `database/original/` klasöründe, iyileştirilmiş sürümleri `database/procedures/` klasöründe)
- **Yeniden oluşturulan:** veritabanı şeması. Orijinal veritabanı staj sonrası kaybolduğu için stored procedure'lardaki sütun adlarından yeniden yazıldı; veri tipleri tahminidir
- **Repoda olmayan:** ASP.NET Core Web API kodu. Staj sırasında geliştirdim ama kaynak kodu staj sonrasında saklanmadı. Yeniden yazılması planlanıyor

Öne çıkanlar: il → ilçe → mahalle → satıcı filtreli ürün listeleme, soft delete (`silinmis` alanı), satıcı ve ürün kayıt ekranları.
