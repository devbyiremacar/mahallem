/*
  SATICI_LISTESI – list sellers with their city / district / neighbourhood.

  Improved version of database/original/SATICI_LISTESI.sql:
  - In the original, calling it without @silinmis made the whole SQL string
    NULL (NULL + text = NULL), so nothing was returned. Default is now 0.
  - No dynamic SQL is needed for a single filter, so it is a plain query.
  - The district/neighbourhood filters that were commented out in the
    original are added as optional parameters.

  EXEC SATICI_LISTESI;                    -- active sellers
  EXEC SATICI_LISTESI @silinmis = 1;      -- soft-deleted sellers
  EXEC SATICI_LISTESI @DistrictID = 10;
*/
CREATE OR ALTER PROCEDURE dbo.SATICI_LISTESI
    @silinmis       BIT = 0,
    @DistrictID     INT = NULL,
    @NeighborhoodID INT = NULL
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        STC.*,                            -- the Web API reads SellerID, CityID, DistrictID, NeighborhoodID, Phone, Address
        STC.SellerID                      AS SATICI_ID,
        STC.Name                          AS SATICI_ADI,
        STC.Surname                       AS SATICI_SOYADI,
        STC.Phone                         AS TELEFON,
        STC.Address                       AS ADRES,
        IL.CityName                       AS IL_ADI,
        ILCE.DistrictName                 AS ILCE_ADI,
        ISNULL(MH.NeighborhoodName, N'')  AS MAHALLE_ADI
    FROM Sellers AS STC
    LEFT JOIN Cities        AS IL   ON IL.CityID         = STC.CityID
    LEFT JOIN Districts     AS ILCE ON ILCE.DistrictID   = STC.DistrictID
    LEFT JOIN Neighborhoods AS MH   ON MH.NeighborhoodID = STC.NeighborhoodID
    WHERE STC.silinmis = ISNULL(@silinmis, 0)
      AND (@DistrictID     IS NULL OR STC.DistrictID     = @DistrictID)
      AND (@NeighborhoodID IS NULL OR STC.NeighborhoodID = @NeighborhoodID)
    ORDER BY STC.SellerID;
END
GO
