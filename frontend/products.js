// ASP.NET Core Web API adresi (staj sırasında yerelde çalışıyordu)
const API_BASE = "https://localhost:44305/api";

function UrunKaydet() {
    const SellerID = document.getElementById('SellerID').value.trim();
    const ProductName = document.getElementById('ProductName').value.trim();
    const Category = document.getElementById('Category').value.trim();
    const Price = parseFloat(document.getElementById('Price').value.trim());
    const ImageUrl = document.getElementById('ImageUrl').value.trim();

    if (!SellerID || !ProductName || !Category || !Price) {
        alert('Lütfen tüm alanları doldurun!');
        return;
    }

    const product = { SellerID, ProductName, Category, Price, ImageUrl };

    fetch(`${API_BASE}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product)
    })
    .then(response => {
        if (!response.ok) throw new Error("Kaydetme işlemi başarısız!");
        return response.json();
    })
    .then(data => {
        console.log("Ürün kaydedildi:", data);

        
        const tbody = document.querySelector('#productsTable tbody');
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${data.SellerID}</td>
            <td>${data.ProductName}</td>
            <td>${data.Category}</td>
            <td>${Number(data.Price).toFixed(2)} ₺</td>
            <td>${data.ImageUrl ? `<img src="${data.ImageUrl}" width="50">` : ""}</td>
        `;
        tbody.appendChild(tr);

        document.getElementById('productForm').reset();
    })
    .catch(error => console.error("Hata:", error));
}



const updateBtn = document.getElementById('updateBtn');

let selectedProductRow = null; 

function satirsec(e) {
  let target = e.target;
  while (target && target.nodeName !== 'TR') {
    target = target.parentElement;
  }
  if (!target) return;

  const form = document.getElementById('productForm');
  if (!form) return; // ürün detay sayfasında form yok
  selectedProductRow = target;
  const cells = selectedProductRow.children;
  form.SellerID.value = cells[0].textContent;
  form.ProductName.value = cells[1].textContent;
  form.Category.value = cells[2].textContent;


  let fiyatBirimi = cells[3].textContent.match(/([\d.,]+)\s*(.*)/);
  if (fiyatBirimi) {
    form.Price.value = fiyatBirimi[1];
    form.Unit.value = fiyatBirimi[2];
  } else {
    form.Price.value = '';
    form.Unit.value = '';
  }

  const img = cells[4].querySelector('img');
  form.ImageUrl.value = img ? img.src : '';
}

document.querySelector('#productsTable tbody').addEventListener('click', satirsec);

function urunguncelle() {
  if (!selectedProductRow) {
    alert('Lütfen güncellemek için bir satır seçin!');
    return;
  }

  const form = document.getElementById('productForm');
  const SellerID = form.SellerID.value.trim();
  const ProductName = form.ProductName.value.trim();
  const Category = form.Category.value.trim();
  const Price = form.Price.value.trim();
  const Unit = form.Unit.value.trim();
  const ImageUrl = form.ImageUrl.value.trim();

    if (!SellerID || !ProductName || !Category || !Price || !Unit ) {
    alert('Lütfen tüm alanları doldurun!');
    return;
  }
  selectedProductRow.children[0].textContent = SellerID;
  selectedProductRow.children[1].textContent = ProductName;
  selectedProductRow.children[2].textContent = Category;
  selectedProductRow.children[3].textContent = `${Price} ${Unit}`;
  selectedProductRow.children[4].innerHTML = ImageUrl ? `<img src="${ImageUrl}" alt="Ürün görseli" style="width:50px;">` : '';

  form.reset();
  selectedProductRow = null;
}




const deleteBtn = document.getElementById('deleteBtn');
const form = document.getElementById('productForm');


deleteBtn.addEventListener('click', function() {
  if (!selectedProductRow) {
    alert('Lütfen silmek için bir satır seçin!');
    return;
  }
  selectedProductRow.remove();
  form.reset();
  selectedProductRow = null;
});


const cancelBtn = document.getElementById('cancelBtn');
cancelBtn.addEventListener('click', function() {
  if (form) form.reset();
  if (selectedProductRow) {
    selectedProductRow.classList.remove('selected');
    selectedProductRow = null;
  
  }
});
document.addEventListener("DOMContentLoaded", loadProducts);

function loadProducts() {
    fetch(`${API_BASE}/products`)

        .then(response => {
            if (!response.ok) {
                throw new Error("Veri çekilirken hata oluştu!");
            }
            return response.json();
        })
        .then(data => {
            const tableBody = document.querySelector("#productsTable tbody");
            tableBody.innerHTML = ""; 

            data.forEach(product => {
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${product.SellerID || ""}</td>
        <td>${product.ProductName}</td>
        <td>${product.Category || ""}</td>
        <td>${Number(product.Price).toFixed(2)} ₺</td>
        <td>${product.ImageUrl ? `<img src="${product.ImageUrl}" width="50">` : ""}</td>
    `;
    tableBody.appendChild(row);
});

        })
        .catch(error => {
            console.error("Hata:", error);
        });
}
