USE [MAHALLEM]
GO
/****** Object:  StoredProcedure [dbo].[URUNLERI_LISTELE]    Script Date: 26.08.2025 13:11:04 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO


-- EXEC URUNLERI_LISTELE @CityID=42, @DistrictID=540,@NeighborhoodID=5
-- EXEC URUNLERI_LISTELE @SellerID=1


ALTER PROCEDURE [dbo].[URUNLERI_LISTELE]

@CityID AS INT=NULL,
@DistrictID INT=NULL,
@NeighborhoodID INT=NULL,
@SellerID INT=NULL

AS 

DECLARE @SQL AS NVARCHAR(MAX)

SET @SQL =''

--SET @SQL ='select
--ST.Name AS SATICI_ADI,
--ST.Surname AS SATICI_SOYADI,
--URN.ProductName AS URUN_ADI,
--URN.Category as KATEGORI,
--ILCE.DistrictName as ILCE_ADI,
--IL.CityName AS IL_ADI,
--MH.NeighborhoodName AS MAHALLE_ADI
--from Products  AS URN
--left JOIN Sellers AS ST WITH(NOLOCK)ON ST.SellerID=URN.SellerID
--LEFT JOIN Cities AS IL WITH(NOLOCK)ON IL.CityID=st.CityID
--LEFT JOIN Districts AS ILCE WITH(NOLOCK)ON IL.CityID=ILCE.CityID
--LEFT JOIN Neighborhoods AS MH WITH(NOLOCK)ON MH.DistrictID=ILCE.DistrictID
--where ISNULL(URN.silinmis,0)=0'

SET @SQL ='select
URN.ProductID URUN,
ST.SellerID SATICI,
ST.Name AS SATICI_ADI,
URN.ProductName AS URUN_ADI,
URN.ImageUrl AS URUN_GORSEL,
IL.CityID IL,
ILCE.DistrictID ILCE,
ST.Surname AS SATICI_SOYADI,
URN.Category as KATEGORI,
ILCE.DistrictName as ILCE_ADI,
IL.CityName AS IL_ADI,
MH.NeighborhoodName AS MAHALLE_ADI
from Products  AS URN
left JOIN Sellers AS ST WITH(NOLOCK)ON ST.SellerID=URN.SellerID
LEFT JOIN Cities AS IL WITH(NOLOCK)ON IL.CityID=st.CityID
LEFT JOIN Districts AS ILCE WITH(NOLOCK)ON ST.DistrictID =ILCE.DistrictID
LEFT JOIN Neighborhoods AS MH WITH(NOLOCK)ON MH.NeighborhoodID=ST.NeighborhoodID
where ISNULL(URN.silinmis,0)=0'


IF(ISNULL(@CityID,0) >0)
	SET @SQL+=' AND IL.CityID= '+ CAST(@CityID AS nvarchar(20))

IF(ISNULL(@DistrictID,0) >0)
	SET @SQL+=' AND ILCE.DistrictID= '+ CAST(@DistrictID AS nvarchar(20))

IF(ISNULL(@NeighborhoodID,0) >0)
	SET @SQL+=' AND MH.NeighborhoodID= '+ CAST(@NeighborhoodID AS nvarchar(20))

IF(ISNULL(@SellerID,0) >0)
	SET @SQL+=' AND ST.SellerID= '+ CAST(@SellerID AS nvarchar(20))

PRINT(@SQL)
EXEC (@SQL)



