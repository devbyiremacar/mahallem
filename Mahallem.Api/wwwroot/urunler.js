document.addEventListener("DOMContentLoaded", function () {
    loadCitiesAndDistricts();

});

function loadCitiesAndDistricts() {
    fetch("https://localhost:44305/api/sellers/getcities")

        .then(res => res.json())
        .then(data => {
            cities = data;
            populateCityDistrictSelects();
        })
        .catch(err => console.error("City çekme hatası:", err));
}
function populateCityDistrictSelects() {
    const city = document.getElementById('city');
    const district = document.getElementById('district');

    if (!city || !district) return;


    city.innerHTML = '<option value="">İl</option>';
    cities.forEach(c => {
        const option = document.createElement('option');
        option.value = c.cityID;
        option.textContent = c.cityName;
        city.appendChild(option);
    });



}
function populateDistrict() {


    const CityID = document.getElementById("city").value;
    if (!CityID) return;
    fetch("https://localhost:44305/api/sellers/getDistricts/" + CityID)
        .then(res => res.json())
        .then(data => {
            districts = data;
            populateDistrictSelects();
        })
        .catch(err => console.error("District çekme hatası:", err));
}

function populateDistrictSelects() {
    district.innerHTML = '<option value="">İlçe</option>';
    districts.forEach(d => {
        const option = document.createElement('option');
        option.value = d.id;
        option.textContent = d.name;
        district.appendChild(option);
    });


}
let neighborhoods = []; // Mahalleleri tutacak

function populateNeighborhood() {
    const DistrictID = document.getElementById("district").value;
    if (!DistrictID) return;

    fetch("https://localhost:44305/api/sellers/getNeighborhoods/" + DistrictID)
        .then(res => res.json())
        .then(data => {
            neighborhoods = data;
            populateNeighborhoodSelects();
        })
        .catch(err => console.error("Neighborhood çekme hatası:", err));
}

function populateNeighborhoodSelects() {
    const neighborhoodSelect = document.getElementById("neighborhood");
    neighborhoodSelect.innerHTML = '<option value="">Mahalle</option>';

    neighborhoods.forEach(n => {
        const option = document.createElement('option');
        option.value = n.neighborhoodID;  // API'den gelen Id ile eşleşiyor
        option.textContent = n.neighborhoodName;  // API'den gelen name ile eşleşiyor
        neighborhoodSelect.appendChild(option);
    });

}

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("searchBtn").addEventListener("click", function () {

        const cityId = document.getElementById("city").value;
        const districtId = document.getElementById("district").value;
        const neighborhoodId = document.getElementById("neighborhood").value;

        //fetch("https://localhost:44305/api/products/GetUrun/cityId=${cityId}&districtId=${districtId}&neighborhoodId=${neighborhoodId}")
        //fetch("https://localhost:44305/api/products/GetUrun" + cityId, districtId, neighborhoodId)
        fetch(`https://localhost:44305/api/products/GetUrun?cityId=${cityId}&districtId=${districtId}&neighborhoodId=${neighborhoodId}`)

            .then(res => {
                if (!res.ok) throw new Error("API’den veri gelmedi");
                return res.json();
            })
            .then(data => {

                console.log("Ürünler:", data);
                displayProduct(data);
            })
            .catch(err => {

                console.error("Hata:", err);
            });
    });
});
function displayProduct(data) {
    const container = document.querySelector(".products");
    container.innerHTML = "";

    data.forEach(product => {
        const div = document.createElement("div");
        div.classList.add("product");



        div.innerHTML = `
    <h3>${product.productName}</h3>
   <img src="${product.imageUrl}" alt="${product.productName}">
    <p>Satıcı: ${product.sellerName} ${product.sellersurName}</p>
    <p>Kategori: ${product.categori}</p>
   <p>İletişim: ${product.phone}</p>                                              
`;
        container.appendChild(div);
    });
}
document.addEventListener('DOMContentLoaded', () => {
    // Veritabanı API endpoint
    const apiUrl = 'https://localhost:44305/api/products';

    fetch(apiUrl)
        .then(res => res.json())
        .then(products => {
            const container = document.getElementById('products');
            container.innerHTML = ''; // öncekileri temizle

            products.forEach(product => {
                const card = document.createElement('div');
                card.className = 'product';
                card.innerHTML = `
    <img src="${product.imageUrl}" alt="${product.productName}">
    <h3>${product.productName}</h3>
    <p>Kategori: ${product.category}</p>
    <p>Fiyat: ${product.price} TL</p>


`;

                container.appendChild(card);
            });
        })
        .catch(err => console.error("Ürün çekme hatası:", err));
});
//<img src="${product.Ima}" alt="${product.productName}">