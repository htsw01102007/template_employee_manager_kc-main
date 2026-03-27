let products = JSON.parse(localStorage.getItem("products")) || [];

let nextId = JSON.parse(localStorage.getItem("nextId"));
if (!nextId) {
    nextId = products.length+1;
    localStorage.setItem("nextId", JSON.stringify(nextId));
}
// let products = [
//     {
//         id: 0,
//         name: "Laptop Dell XPS 13",
//         price: 28500000,
//         stock: 12,
//         status: true
//     },
//     {
//         id: 2,
//         name: "Chuột Logitech MX Master",
//         price: 	1850000,
//         stock: 34,
//         status: true
//     },
//     {
//         id: 3,
//         name: "Bàn phím Keychron K2",
//         price: 2200000,
//         stock: 7,
//         status: true
//     },
//     {
//         id: 4,
//         name: "Áo thun Basic Uniqlo",
//         price: 390000,
//         stock: 0,
//         status: false
//     },
//     {
//         id: 5,
//         name: "Cà phê rang xay 500g",
//         price: 185000,
//         stock: 58,
//         status: true
//     }
// ]
// localStorage.setItem("products", JSON.stringify(products))

// Hien thi
function renderProducts(list) {
  let str = "";

  for (let i = 0; i < list.length; i++) {
    str += `
              <tr id=${list[i].id}>
                <td>${i + 1}</td>
                <td class="td-name">${list[i].name}</td>
                <td class="td-price">${list[i].price}</td>
                <td class="center" style="font-weight: 700">${list[i].stock}</td>
                <td class="status">${list[i].status ? "active" : "inactive"}</td>
                <td>
                  <div class="td-actions">
                    <button class="btn btn-sm btn-edit" onclick="editMode(${i})">✏ Sửa</button>
                    <button class="btn btn-sm btn-del" onclick="deleteProduct(${i})">✕ Xóa</button>
                  </div>
                </td>
              </tr>
        `;
  }

  if (list.length === 0) {
    str = `
    <tr>
        <td colspan="6">
            Chưa có sản phẩm nào
        </td>
    </tr>
    `;
  }

  document.getElementById("tbody").innerHTML = str;
  localStorage.setItem("products", JSON.stringify(products));
}
renderProducts(products);

// Them
let name = document.getElementById("iName");
let price = document.getElementById("iPrice");
let stock = document.getElementById("iStock");
function addProduct() {
  if (name.value.trim().length === 0) {
    alert("Vui lòng nhập tên sản phẩm.");
    return;
  }

  let newProduct = {
    id: nextId++,
    name: name.value.trim(),
    price: Number(price.value),
    stock: Number(stock.value),
    status: stock.value > 0 ? true : false,
  };
  name.value = "";
  price.value = "";
  stock.value = "";
  products.push(newProduct);
  localStorage.setItem("products", JSON.stringify(products));
  localStorage.setItem("nextId", JSON.stringify(nextId));
  renderProducts(products);
}

// Xoa
function deleteProduct(i) {
  ok = confirm("Bạn có chắc muốn xóa sản phẩm không?");
  if (!ok) {
    alert("Đã hủy thao tác xóa!");
    return;
  }
  products.splice(i, 1);
  alert("Đã xóa thành công!");
  localStorage.setItem("products", JSON.stringify(products));
  renderProducts(products);
}

// Sua
function editMode(i) {
  name.value = products[i].name;
  price.value = products[i].price;
  stock.value = products[i].stock;
  document.getElementById("btnSubmit").textContent = "Sửa sản phẩm";
  document.getElementById("btnSubmit").onclick = function () {
    updateProduct(i);
  };
}

function updateProduct(i) {
  products[i] = {
    id: products[i].id,
    name: name.value.trim(),
    price: Number(price.value),
    stock: Number(stock.value),
    status: stock.value > 0 ? true : false,
  };
  document.getElementById("btnSubmit").textContent = "Thêm sản phẩm";
  document.getElementById("btnSubmit").onclick = function () {
    addProduct();
  };
  localStorage.setItem("products", JSON.stringify(products));
  renderProducts(products);
}

// Tim kiem
let result = products;
function searchProduct() {
    let keyword = document.getElementById("searchInput").value.trim().toLowerCase();
    result = products.filter((product) => product.name.toLowerCase().includes(keyword));
    renderProducts(result);
    return result;
}


// Sap xep

function sortSelect() {
    let sortType = document.getElementById("sortSelect").value
    switch (sortType) {
        case "ame_asc":
            alert("em chưa làm được!!!")
            break;
        case "price_asc":
            products.sort((a,b) => a.price - b.price);
            renderProducts(products);
            break;
        case "price_desc":
            products.sort((a,b) => b.price - a.price);
            renderProducts(products);
            break;
        default:
            break;
    }
}
