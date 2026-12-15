document.addEventListener("DOMContentLoaded", function () {
    loadProducts();
});

function loadProducts() {
    fetch("https://localhost:44305/api/products")
        .then(response => {
            if (!response.ok) throw new Error("Veri çekilirken hata oluştu!");
            return response.json();
        })
        .then(data => {
            const tableBody = document.querySelector("#productsTable tbody");
            tableBody.innerHTML = "";

            data.forEach(product => {
                const row = document.createElement("tr");
                row.dataset.id = product.id; 
                row.innerHTML = `

                    <td style="display:none">${product.id}</td>
                    <td>${product.sellerID}</td>
                    <td>${product.productName}</td>
                    <td>${product.category}</td>
                    <td>${product.price.toFixed(2)} ₺</td>
                    <td>${product.imageUrl ? `<img src="${product.imageUrl}" width="50">` : ""}</td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Hata:", error));
}

function UrunKaydet() {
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
            alert("Urun kaydedildi!");
            loadProducts();
            document.getElementById('productForm').reset();
        })
        .catch(error => console.error("Hata:", error));
}

document.getElementById('saveBtn').addEventListener('click', UrunKaydet);



function satirsec(e) {
    let target = e.target;
    while (target && target.nodeName !== 'TR') {
        target = target.parentElement;
    }
    if (!target) return;

    selectedProductRow = target;
    selectedProductRow.dataset.id = target.querySelector('td').textContent.trim();

    const form = document.getElementById('productForm');
    const cells = selectedProductRow.children;
    form.SellerID.value = cells[1].textContent;
    form.ProductName.value = cells[2].textContent;
    form.Category.value = cells[3].textContent;


    let fiyatBirimi = cells[4].textContent.match(/([\d.,]+)\s*(.*)/);
    if (fiyatBirimi) {
        form.Price.value = fiyatBirimi[1];
        form.Unit.value = fiyatBirimi[2];
    } else {
        form.Price.value = '';
        form.Unit.value = '';
    }
    const img = cells[5].querySelector('img');
    form.ImageUrl.value = img ? img.src : '';

}


function urunguncelle() {
    if (!selectedProductRow) return;
    const id = selectedProductRow.dataset.id;
    const form = document.getElementById('productForm');
    const product = {
        productName: document.getElementById('ProductName').value,
        category: document.getElementById('Category').value,
        price: parseFloat(document.getElementById('Price').value),
        imageUrl: document.getElementById('ImageUrl').value,
        sellerID: document.getElementById('SellerID').value
    };
    fetch(`https://localhost:44305/api/products/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(product)
    })
        .then(response => {
            if (!response.ok) throw new Error('Güncelleme işlemi başarısız!');
            return response.json();
        })
        .then(data => {
            alert('Ürün güncellendi!');
            loadProducts();
            form.reset();
            selectedProductRow = null;
        })
        .catch(error => console.error('Hata:', error));


    if (!SellerID || !ProductName || !Category || !Price || !Unit) {
        alert('Lütfen tüm alanları doldurun!');
        return;
    }
   
}


    document.querySelector('#productsTable tbody').addEventListener('click', satirsec);


const cancelBtn = document.getElementById('cancelBtn');
const form = document.getElementById('productForm');
cancelBtn.addEventListener('click', function () {
    form.reset();
        if (selectedProductRow) {
            selectedProductRow.classList.remove('selected');
            selectedProductRow = null;

        }
    });
    document.addEventListener("DOMContentLoaded", loadProducts);


function urunusil() {
    if (selectedProductRow == null) {
        alert("lütfen silinecek ürünü seçiniz!");
        return;
    }
    const id=selectedProductRow.dataset.id.trim();
    if (!id) {
        alert("ürün ID bulunamadı!");
        return;
    }
    const product = {
        productName: document.getElementById('ProductName').value,
        category: document.getElementById('Category').value,
        price: parseFloat(document.getElementById('Price').value),
        imageUrl: document.getElementById('ImageUrl').value,
        sellerID: document.getElementById('SellerID').value
    };
    fetch(`https://localhost:44305/api/products/${id}`, {
        method: 'DELETE',
    })
        .then(response => {
            if (!response.ok) throw new Error('Silme işlemi başarısız!');
            return response.text();
        })
        .then(data => {
            alert("Ürün silindi!");
            loadProducts();
            document.getElementById('productForm').reset();
            selectedProductRow = null;
        })
        .catch(error => console.error('Hata:', error));

}
document.getElementById('deleteBtn').addEventListener('click', urunusil);
   




