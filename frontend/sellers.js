function saticiKaydet()
{
  const name = document.getElementById('name').value.trim();
  const surname = document.getElementById('surname').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const address = document.getElementById('address').value.trim();
  const neighborhood = document.getElementById('neighborhood').value.trim();


  if (!name || !surname || !phone || !address || !neighborhood) {
    alert('Lütfen tüm alanları doldurun!');
    return;
  }


  const tbody = document.querySelector('#sellersTable tbody');
  const tr = document.createElement('tr');

  // textContent: kullanıcı girdisi HTML olarak yorumlanmasın
  [name, surname, phone, address, neighborhood].forEach(deger => {
    const td = document.createElement('td');
    td.textContent = deger;
    tr.appendChild(td);
  });

  tbody.appendChild(tr); 

 
  document.getElementById('sellerForm').reset();
}    

let selectedRow = null; 

function satirsec(e){
 let target = e.target;
while (target && target.nodeName !== 'TR') {
    target = target.parentElement;
  }
  if (!target) return;

  selectedRow = target;
const form = document.getElementById('sellerForm');
const cells = selectedRow.children;
  form.name.value = cells[0].textContent;
  form.surname.value = cells[1].textContent;
  form.phone.value = cells[2].textContent;
  form.address.value = cells[3].textContent;
  form.neighborhood.value = cells[4].textContent;
};
document.querySelector('#sellersTable tbody').addEventListener('click', satirsec);



function saticiguncelle(){
  if (!selectedRow) {
    alert('Lütfen güncellemek için bir satır seçin!');
    return;
  }
const form = document.getElementById('sellerForm');

  const name = form.name.value.trim();
  const surname = form.surname.value.trim();
  const phone = form.phone.value.trim();
  const address = form.address.value.trim();
  const neighborhood = form.neighborhood.value.trim();

  if (!name || !surname || !phone || !address || !neighborhood) {
    alert('Lütfen tüm alanları doldurun!');
    return;
  }
  selectedRow.children[0].textContent = name;
  selectedRow.children[1].textContent = surname;
  selectedRow.children[2].textContent = phone;
  selectedRow.children[3].textContent = address;
  selectedRow.children[4].textContent = neighborhood;
  form.reset();
  selectedRow = null;
};



const deleteBtn = document.getElementById('deleteBtn');
const form = document.getElementById('sellerForm');


deleteBtn.addEventListener('click', function() {
  if (!selectedRow) {
    alert('Lütfen silmek için bir satır seçin!');
    return;
  }
  selectedRow.remove();
  form.reset();
  selectedRow = null;
});


const cancelBtn = document.getElementById('cancelBtn');
cancelBtn.addEventListener('click', function() {
      form.reset();
  if (selectedRow) {
    selectedRow.classList.remove('selected');
    selectedRow = null;
  
  }
});
