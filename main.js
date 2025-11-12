let products = [
  { id: 1, name: "Bàn phím cơ", price: 1200000 },
  { id: 2, name: "Máy tính bàn", price: 15000000 },
  { id: 3, name: "Laptop cơ bản", price: 22000000 },
];

const productTable = document.getElementById("productTable");
const btnAdd = document.getElementById("btnAdd");
const nameInput = document.getElementById("productName");
const priceInput = document.getElementById("productPrice");

function renderProducts() {
  productTable.innerHTML = "";
  products.forEach((p) => {
    const row = document.createElement("tr");
    row.className = "border-b hover:bg-gray-50";

    row.innerHTML = `
      <td class="p-3 border text-center">${p.id}</td>
      <td class="p-3 border">${p.name}</td>
      <td class="p-3 border text-right">${p.price.toLocaleString()}</td>
      <td class="p-3 border text-center">
        <button class="btnEdit bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-1 rounded mr-2">Sửa</button>
        <button class="btnDelete bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded">Xóa</button>
      </td>
    `;
    productTable.appendChild(row);
  });
}

// Thêm sản phẩm
function addProduct() {
  const name = nameInput.value.trim();
  const price = parseInt(priceInput.value);

  if (!name || isNaN(price) || price <= 0) {
    alert("Vui lòng nhập đầy đủ và đúng thông tin!");
    return;
  }

  const newProduct = {
    id: products.length ? products[products.length - 1].id + 1 : 1,
    name,
    price,
  };

  products.push(newProduct);
  renderProducts();
  nameInput.value = "";
  priceInput.value = "";
}

// Cập nhật sản phẩm
function updateProduct(button) {
  const row = button.closest("tr");
  const id = parseInt(row.children[0].textContent);
  const product = products.find((p) => p.id === id);

  const newName = prompt("Nhập tên mới:", product.name);
  const newPrice = parseInt(prompt("Nhập giá mới:", product.price));

  if (newName && !isNaN(newPrice)) {
    product.name = newName;
    product.price = newPrice;
    renderProducts();
  }
}

// Xóa sản phẩm
function deleteProduct(button) {
  const row = button.closest("tr");
  const id = parseInt(row.children[0].textContent);

  if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
    products = products.filter((p) => p.id !== id);
    renderProducts();
  }
}

// Event listeners
btnAdd.addEventListener("click", addProduct);

productTable.addEventListener("click", (e) => {
  if (e.target.classList.contains("btnEdit")) {
    updateProduct(e.target);
  } else if (e.target.classList.contains("btnDelete")) {
    deleteProduct(e.target);
  }
});

// Hiển thị danh sách ban đầu
renderProducts();
