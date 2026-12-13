USE [MAHALLEM]
GO
/****** Object:  StoredProcedure [dbo].[SATICI_LISTESI]    Script Date: 22.08.2025 14:11:47 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO


-- EXEC SATICI_LISTESI @silinmis=0

--exec SATICI_LISTESI @silinmis=0
ALTER PROCEDURE [dbo].[SATICI_LISTESI]

@silinmis AS INT=NULL
--@DistrictID INT=NULL,
--@NeighborhoodID INT=NULL

AS 

DECLARE @SQL AS NVARCHAR(MAX)

SET @SQL =''

SET @SQL ='select STC.*,
STC.SellerID AS SATICI_ID,
STC.Name AS SATICI_ADI,
STC.Surname AS SATICI_SOYADI,
STC.Phone AS TELEFON,
STC.Address AS ADRES,
IL.CityName AS IL_ADI,
ILCE.DistrictName as ILCE_ADI,
ISNULL(MH.NeighborhoodName,'''') AS MAHALLE_ADI
from Sellers  AS STC
LEFT JOIN Cities AS IL WITH(NOLOCK)ON IL.CityID=STC.CityID
LEFT JOIN Districts AS ILCE WITH(NOLOCK)ON STC.DistrictID=ILCE.DistrictID
LEFT JOIN Neighborhoods AS MH WITH(NOLOCK)ON STC.NeighborhoodID=MH.NeighborhoodID
where ISNULL(STC.silinmis,0)='+ cast(@silinmis as nvarchar(20))
PRINT(@SQL)
EXEC (@SQL)



--select
--STC.Name AS SATICI_ADI,
--STC.Surname AS SATICI_SOYADI,
--IL.CityName AS IL_ADI,
--ILCE.DistrictName as ILCE_ADI,
--MH.NeighborhoodName AS MAHALLE_ADI
--from Sellers  AS STC
--LEFT JOIN Cities AS IL WITH(NOLOCK)ON IL.CityID=STC.CityID
--LEFT JOIN Districts AS ILCE WITH(NOLOCK)ON STC.CityID=ILCE.DistrictID
--LEFT JOIN Neighborhoods AS MH WITH(NOLOCK)ON STC.NeighborhoodID=MH.NeighborhoodID


