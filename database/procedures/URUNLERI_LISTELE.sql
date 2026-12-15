/*
  URUNLERI_LISTELE – list products, optionally filtered by city / district /
  neighbourhood / seller. Soft-deleted products are excluded.

  Improved version of database/original/URUNLERI_LISTELE.sql:
  the original built the WHERE clause by string concatenation and ran it
  with EXEC(@SQL). This version still builds the filter dynamically, but
  passes the values as parameters through sp_executesql, so the query plan
  can be reused and values are never pasted into the SQL text.

  EXEC URUNLERI_LISTELE @CityID = 1, @DistrictID = 10;
  EXEC URUNLERI_LISTELE @SellerID = 1;
*/
CREATE OR ALTER PROCEDURE dbo.URUNLERI_LISTELE
    @CityID         INT = NULL,
    @DistrictID     INT = NULL,
    @NeighborhoodID INT = NULL,
    @SellerID       INT = NULL
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @SQL NVARCHAR(MAX) = N'
SELECT
    URN.ProductID        AS URUN,
    ST.SellerID          AS SATICI,
    ST.Name              AS SATICI_ADI,
    ST.Surname           AS SATICI_SOYADI,
    ST.Phone             AS TEL_NO,
    URN.ProductName      AS URUN_ADI,
    URN.Category         AS KATEGORI,
    URN.Price            AS FIYAT,
    URN.ImageUrl         AS URUN_GORSEL,
    IL.CityID            AS IL,
    IL.CityName          AS IL_ADI,
    ILCE.DistrictID      AS ILCE,
    ILCE.DistrictName    AS ILCE_ADI,
    MH.NeighborhoodName  AS MAHALLE_ADI
FROM Products AS URN
LEFT JOIN Sellers       AS ST   ON ST.SellerID         = URN.SellerID
LEFT JOIN Cities        AS IL   ON IL.CityID           = ST.CityID
LEFT JOIN Districts     AS ILCE ON ILCE.DistrictID     = ST.DistrictID
LEFT JOIN Neighborhoods AS MH   ON MH.NeighborhoodID   = ST.NeighborhoodID
WHERE URN.silinmis = 0';

    IF @CityID         > 0 SET @SQL += N' AND IL.CityID = @CityID';
    IF @DistrictID     > 0 SET @SQL += N' AND ILCE.DistrictID = @DistrictID';
    IF @NeighborhoodID > 0 SET @SQL += N' AND MH.NeighborhoodID = @NeighborhoodID';
    IF @SellerID       > 0 SET @SQL += N' AND ST.SellerID = @SellerID';

    SET @SQL += N' ORDER BY URN.ProductID;';

    EXEC sp_executesql @SQL,
        N'@CityID INT, @DistrictID INT, @NeighborhoodID INT, @SellerID INT',
        @CityID, @DistrictID, @NeighborhoodID, @SellerID;
END
GO
