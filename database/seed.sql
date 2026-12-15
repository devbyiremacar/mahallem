/* Fictional sample data for trying the procedures. */
USE MAHALLEM;
GO
INSERT INTO Cities (CityID, CityName) VALUES (1, N'Örnekşehir'), (2, N'Deneme');
INSERT INTO Districts (DistrictID, DistrictName, CityID) VALUES
    (10, N'Merkez', 1), (11, N'Sahil', 1), (20, N'Merkez', 2);
INSERT INTO Neighborhoods (NeighborhoodName, DistrictID) VALUES
    (N'Çınar Mahallesi', 10), (N'Lale Mahallesi', 10), (N'Liman Mahallesi', 11), (N'Merkez Mahallesi', 20);

INSERT INTO Sellers (Name, Surname, Phone, Address, CityID, DistrictID, NeighborhoodID, silinmis) VALUES
    (N'Ayşe',  N'Demir', N'05550000001', N'Örnek Cad. No:1',  1, 10, 1, 0),
    (N'Zeynep',N'Kaya',  N'05550000002', N'Deneme Sok. No:5', 1, 11, 3, 0),
    (N'Elif',  N'Şahin', N'05550000003', N'Lale Sok. No:2',   1, 10, 2, 0),
    (N'Fatma', N'Çelik', N'05550000004', N'Merkez Cad. No:9', 2, 20, 4, 1);  -- soft-deleted

INSERT INTO Products (SellerID, ProductName, Category, Price, ImageUrl, silinmis) VALUES
    (1, N'Ev yapımı mantı', N'Yemek',    120.00, N'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80', 0),
    (2, N'Baskılı tişört',  N'Kıyafet',  180.00, N'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80', 0),
    (2, N'El yapımı kolye', N'Takı',     250.00, N'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80', 0),
    (3, N'Örgü battaniye',  N'Ev Ürünü', 400.00, N'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80', 0),
    (3, N'Eski ürün',       N'Ev Ürünü',  10.00, NULL, 1);  -- soft-deleted
GO
