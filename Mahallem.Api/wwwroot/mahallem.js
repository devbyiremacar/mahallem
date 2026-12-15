document.addEventListener("DOMContentLoaded", function () {
    console.log("DOM yuklendi");

    const openBtn = document.getElementById("saticiOlBtn");
    const popup = document.getElementById("popupForm");
    const closeBtn = document.getElementById("closePopupBtn");

    console.log("openBtn:", openBtn);

    if (!openBtn) {
        console.error("Satici Ol butonu bulunamadi!");
        return;
    }

    openBtn.onclick = function () {
        popup.style.display = "block";
        if (typeof loadCitiesAndDistricts === "function") loadCitiesAndDistricts();
    }

    closeBtn.onclick = function () {
        popup.style.display = "none";
    }

    window.onclick = function (event) {
        if (event.target == popup) popup.style.display = "none";
    }
});



document.addEventListener("DOMContentLoaded", function () {
    console.log("DOM yuklendi");

    const openBtn = document.getElementById("urunekleBtn");
    const popup = document.getElementById("popupForm2");
    const closeBtn = document.getElementById("closePopupBtn2");

    console.log("openBtn:", openBtn);

    if (!openBtn) {
        console.error("urun ekle butonu bulunamadi!");
        return;
    }

    openBtn.onclick = function () {
        popup.style.display = "block";
    }

    closeBtn.onclick = function () {
        popup.style.display = "none";
    }

    window.onclick = function (event) {
        if (event.target == popup) popup.style.display = "none";
    }
});





let cities = [];
let districts = [];
let selectedSellerRow = null;

function loadCitiesAndDistricts() {
    fetch("https://localhost:44305/api/sellers/getcities")

        .then(res => res.json())
        .then(data => {
            cities = data;
            populateCityDistrictSelects();
        })
        .catch(err => console.error("City çekme hatasi:", err));
}
function populateCityDistrictSelects() {
    const citySelect = document.getElementById('citySelect');
    const districtSelect = document.getElementById('districtSelect');

    if (!citySelect || !districtSelect) return;


    citySelect.innerHTML = '<option value=""></option>';
    cities.forEach(c => {
        const option = document.createElement('option');
        option.value = c.cityID;
        option.textContent = c.cityName;
        citySelect.appendChild(option);
    });



}
function populateDistrict() {


    const CityID = document.getElementById("citySelect").value;
    if (!CityID) return;
    fetch("https://localhost:44305/api/sellers/getDistricts/" + CityID)
        .then(res => res.json())
        .then(data => {
            districts = data;
            populateDistrictSelects();
        })
        .catch(err => console.error("District çekme hatasi:", err));
}

function populateDistrictSelects() {
    districtSelect.innerHTML = '<option value=""></option>';
    districts.forEach(d => {
        const option = document.createElement('option');
        option.value = d.id;
        option.textContent = d.name;
        districtSelect.appendChild(option);
    });


    if (selectedSellerRow) {
        const cells = selectedSellerRow.children;
        citySelect.value = cells[6].textContent.trim();
        districtSelect.value = cells[7].textContent.trim();
    }


}
let neighborhoods = []; // Mahalleleri tutacak

function populateNeighborhood() {
    const DistrictID = document.getElementById("districtSelect").value;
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
    neighborhoodSelect.innerHTML = '<option value=""></option>';

    neighborhoods.forEach(n => {
        const option = document.createElement('option');
        option.value = n.neighborhoodID;  // API'den gelen Id ile eşleşiyor
        option.textContent = n.neighborhoodName;  // API'den gelen name ile eşleşiyor
        neighborhoodSelect.appendChild(option);
    });

}


function saticikaydet(event) {
    event.preventDefault();
    let id = 0;
    if (document.getElementById('id') != null) {
        id = document.getElementById('id').value.trim();
    }

    const name = document.getElementById('Name').value.trim();
    const surname = document.getElementById('Surname').value.trim();
    const phone = document.getElementById('Phone').value.trim();
    const neighborhoodID = parseInt(document.getElementById('neighborhood').value.trim());
    const cityID = parseInt(document.getElementById('citySelect').value.trim());
    const districtID = parseInt(document.getElementById('districtSelect').value.trim());
    const address = document.getElementById('Address').value.trim();


    if (!name || !surname || !phone || !neighborhoodID || !cityID || !districtID) {
        alert('Lütfen tüm alanları doldurun!');
        return;
    }

    // Alan adları API'deki Seller modeliyle aynı olmalı (cityID, districtID, neighborhoodID)
    const seller = { name, surname, phone, address, neighborhoodID, cityID, districtID };

fetch("https://localhost:44305/api/sellers", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(seller)
})
    .then(response => {
        if (!response.ok) throw new Error("Kaydetme işlemi başarısız!");
        return response.json();
    })
    .then(data => {
        alert("Satici kaydedildi!");
        document.getElementById('sellerForm').reset();
        document.getElementById("popupForm").style.display = "none";
    })
    .catch(error => console.error("Hata:", error));
}

function UrunKaydet(event) {
    event.preventDefault();
    let id = 0;
    if (document.getElementById('id') != null) {
        id = document.getElementById('id').value.trim();
    }
    const SellerID = document.getElementById('SellerID').value.trim();
    const ProductName = document.getElementById('ProductName').value.trim();
    const Category = document.getElementById('Category').value.trim();
    const Price = parseFloat(document.getElementById('Price').value.trim());
    const ImageUrl = document.getElementById('ImageUrl').value.trim();

    if (!SellerID || !ProductName || !Category || !Price) {
        alert('Lütfen tüm alanları doldurun!');
        return;
    }

    const product = { id, SellerID, ProductName, Category, Price, ImageUrl };

    fetch("https://localhost:44305/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product)
    })
        .then(response => {
            if (!response.ok) throw new Error("Kaydetme işlemi başarısız!");
            return response.json();
        })
        .then(data => {
            alert("Ürün kaydedildi!");
            document.getElementById('productForm').reset();
            document.getElementById("popupForm2").style.display = "none";
        })
        .catch(error => console.error("Hata:", error));
}
