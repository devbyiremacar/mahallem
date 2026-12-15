document.addEventListener("DOMContentLoaded", function () {
    loadCitiesAndDistricts();
    loadsellers();
});

function loadsellers() {
    fetch("https://localhost:44305/api/sellers")
        .then(response => {
            if (!response.ok) throw new Error("Veri çekilirken hata oluştu!");
            return response.json();
        })
        .then(data => {
            const tableBody = document.querySelector("#sellersTable tbody");
            tableBody.innerHTML = "";

            data.forEach(seller => {
                const cityName = cities.find(c => c.CityID === seller.cityID)?.CityName || "";
                const districtName = districts.find(d => d.DistrictID === seller.districtID)?.DistrictName || "";

                const row = document.createElement("tr");
                row.dataset.id = seller.sellerID;

                row.innerHTML = `
                    <td style="display:none">${seller.sellerID}</td>
                    <td>${seller.name}</td>
                    <td>${seller.surname}</td>
                    <td>${seller.phone}</td>
                    <td>${seller.cityName}</td>
                    <td>${seller.districtName}</td>
                    <td>${seller.neighborhood}</td>
                    <td>${seller.address}</td>

                    <td style="display:none">${seller.cityID}</td>
                    <td style="display:none">${seller.districtID}</td>
                    <td style="display:none">${seller.neighborhoodID}</td>

                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Hata:", error));
}

function saticikaydet(event) {
    event.preventDefault(); 
    let id = 0;
    if (document.getElementById('id') != null) {
        id = document.getElementById('id').value.trim();
    }

    const Name = document.getElementById('Name').value.trim();
    const Surname = document.getElementById('Surname').value.trim();
    const Phone = document.getElementById('Phone').value.trim();
    const neighborhoodID = document.getElementById('neighborhood').value.trim();
    const Address = document.getElementById('Address').value.trim();
    const CityID = parseInt(document.getElementById('citySelect').value.trim());
    const DistrictID = parseInt(document.getElementById('districtSelect').value.trim());


    if (!Name || !Surname || !Phone || !Address || !neighborhoodID || !CityID || !DistrictID) {
        alert('Lütfen tüm alanları doldurun!');
        return;
    }

    const seller = { Name, Surname, Phone, neighborhoodID, Address, CityID, DistrictID };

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
            alert("Satıcı kaydedildi!");
            loadsellers(); // düzeltildi
            document.getElementById('sellerForm').reset();
            document.getElementById("popupForm").style.display = "none";

        })
        .catch(error => console.error("Hata:", error));
}

document.getElementById('saveBtn2').addEventListener('click', saticikaydet);

var ilceId = 0;
var mahalleId = 0;
function satirsec(e) {
    let target = e.target;
    while (target && target.nodeName !== 'TR') {
        target = target.parentElement;
    }
    if (!target) return;
    selectedSellerRow = target;
    selectedSellerRow.dataset.sellerID = target.dataset.sellerID;

    const form = document.getElementById('sellerForm');
    const cells = selectedSellerRow.children;
    form.SellerID.value = cells[0].textContent.trim();
    form.Name.value = cells[1].textContent.trim();
    form.Surname.value = cells[2].textContent.trim();
    form.Phone.value = cells[3].textContent.trim();
    form.Address.value = cells[7].textContent.trim();
    form.citySelect.value = cells[8].textContent.trim();
    ilceId = cells[9].textContent.trim();

    populateDistrict();
    //form.districtSelect.value =

    //form.neighborhood.value 
    mahalleId = cells[10].textContent.trim();

    populateNeighborhood();

}
function saticigungelle() {
    if (!selectedSellerRow) {
        alert('Lütfen güncellemek için bir satır seçin!');
        return;
    }

    const form = document.getElementById('sellerForm');

    const SellerID = form.SellerID.value;
    const seller = {
        sellerID: SellerID,
        name: form.Name.value.trim(),
        surname: form.Surname.value.trim(),
        phone: form.Phone.value.trim(),
        neighborhoodID: form.neighborhood.value.trim(),
        address: form.Address.value.trim(),
        cityID: parseInt(citySelect.value),
        districtID: parseInt(districtSelect.value)
    };

    if (!seller.name || !seller.surname || !seller.phone || !seller.address || !seller.neighborhoodID || !seller.cityID || !seller.districtID) {
        alert('Lütfen tüm alanları doldurun!');
        return;
    }

    fetch(`https://localhost:44305/api/sellers/${SellerID}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(seller)
    })
        .then(response => {
            if (!response.ok) throw new Error("Güncelleme işlemi başarısız!");
            return response.json();
        })
        .then(data => {
            alert("Satıcı güncellendi!");
            loadsellers();
            form.reset();
            selectedSellerRow = null;
        })
        .catch(error => console.error("Hata:", error));
}

document.querySelector('#sellersTable tbody').addEventListener('click', satirsec);
document.getElementById('updateBtn2').addEventListener('click', saticigungelle);




const cancelBtn = document.getElementById('cancelBtn2');
const form = document.getElementById('sellerForm');
cancelBtn.addEventListener('click', function () {
    form.reset();
    if (selectedSellerRow) {
        selectedSellerRow.classList.remove('selected');
        selectedSellerRow = null;
    }
});
document.addEventListener("DOMContentLoaded", loadsellers);

function saticiyisil() {
    if (selectedSellerRow == null) {
        alert("Lütfen satıcı seçiniz!");
        return;
    }
    const seller = {
        sellerID: document.getElementById('SellerID').value,
        //name: document.getElementById('Name').value,
        //surname: document.getElementById('Surname').value,
        //phone: document.getElementById('Phone').value,
        //address: document.getElementById('Address').value,
        //neighborhood: document.getElementById('Neighborhood').value,
        //cityID: parseInt(document.getElementById('CityID').value),
        //districtID: parseInt(document.getElementById('DistrictID').value),
    };
    const SellerID = document.getElementById('SellerID').value;
    fetch(`https://localhost:44305/api/sellers/${SellerID}`, {
        method: 'DELETE',
    })
        .then(response => {
            if (!response.ok) throw new Error('Silme işlemi başarısız!');
            return response.text();
        })
        .then(data => {
            alert("satıcı silindi!");
            loadsellers();
            document.getElementById('sellerForm').reset();
            selectedSellerRow = null;
        })
        .catch(error => console.error('Hata:', error));

}
document.getElementById('deleteBtn2').addEventListener('click', saticiyisil);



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
        .catch(err => console.error("City çekme hatası:", err));
}
function populateCityDistrictSelects() {
    const citySelect = document.getElementById('citySelect');
    const districtSelect = document.getElementById('districtSelect');

    if (!citySelect || !districtSelect) return;


    citySelect.innerHTML = '<option value="">İl</option>';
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
        .catch(err => console.error("District çekme hatası:", err));
}

function populateDistrictSelects() {
    districtSelect.innerHTML = '<option value="">İlçe</option>';
    districts.forEach(d => {
        const option = document.createElement('option');
        option.value = d.id;
        option.textContent = d.name;
        districtSelect.appendChild(option);
    });


    //if (selectedSellerRow) {
    //    const cells = selectedSellerRow.children;
    //    citySelect.value = cells[8].textContent.trim();
    //    districtSelect.value = cells[9].textContent.trim();
    //}

    if (ilceId > 0) {
        districtSelect.value = ilceId;
    }
}

let neighborhoods = []; 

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
    if (mahalleId > 0) {
        neighborhoodSelect.value = mahalleId;
    }
}
