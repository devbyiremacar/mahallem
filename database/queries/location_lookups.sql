select * from Cities WHERE CityID=42
select * from Districts WHERE DistrictID=540
select * from Neighborhoods WHERE NeighborhoodID=5


INSERT INTO Neighborhoods (NeighborhoodName, DistrictID)
SELECT 
    'Merkez Mahallesi',
    DistrictID
FROM Districts
 select * from Neighborhoods

SELECT DistrictID,DistrictName FROM Districts
