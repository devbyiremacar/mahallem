select
URN.ProductID URUN,
ST.SellerID SATICI,
IL.CityID IL,
ILCE.DistrictID ILCE,
ST.Name AS SATICI_ADI,
ST.Surname AS SATICI_SOYADI,
URN.ProductName AS URUN_ADI,
URN.Category as KATEGORI,
--ILCE.DistrictName as ILCE_ADI,
IL.CityName AS IL_ADI,
MH.NeighborhoodName AS MAHALLE_ADI
from Products  AS URN
left JOIN Sellers AS ST WITH(NOLOCK)ON ST.SellerID=URN.SellerID
LEFT JOIN Neighborhoods AS MH WITH(NOLOCK)ON MH.NeighborhoodID=st.NeighborhoodID
LEFT JOIN Districts AS ILCE WITH(NOLOCK)ON mh.DistrictID=ILCE.DistrictID
LEFT JOIN Cities AS IL WITH(NOLOCK)ON IL.CityID=ILCE.CityID
--where ISNULL(URN.silinmis,0)=0 and IL.CityID=42 AND ILCE.DistrictID=540  AND MH.NeighborhoodID= 5



select --distinct
URN.ProductID URUN,
ST.SellerID SATICI,
ST.Name AS SATICI_ADI,
URN.ProductName AS URUN_ADI,
IL.CityID IL,
ILCE.DistrictID ILCE,
ST.NeighborhoodID MAHALLE_ID,
ST.Surname AS SATICI_SOYADI,
URN.Category as KATEGORI,
ILCE.DistrictName as ILCE_ADI,
IL.CityName AS IL_ADI
--MH.NeighborhoodName AS MAHALLE_ADI
from Products  AS URN
left JOIN Sellers AS ST WITH(NOLOCK)ON ST.SellerID=URN.SellerID
LEFT JOIN Cities AS IL WITH(NOLOCK)ON IL.CityID=st.CityID
LEFT JOIN Districts AS ILCE WITH(NOLOCK)ON ST.DistrictID =ILCE.DistrictID
--LEFT JOIN Neighborhoods AS MH WITH(NOLOCK)ON MH.DistrictID=ILCE.DistrictID
--where IL.CityID=42 AND ILCE.DistrictID=540  AND MH.NeighborhoodID= 5

--SELECT * from Neighborhoods WHERE NeighborhoodID=5