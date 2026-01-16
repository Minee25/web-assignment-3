let foodList = [
  { name: "ข้าวผัด", type: "จานเดียว", price: 45 },
  { name: "ผัดกะเพรา", type: "จานเดียว", price: 50 },
  { name: "ต้มยำกุ้ง", type: "ของแกง", price: 120 },
  { name: "แกงเขียวหวาน", type: "ของแกง", price: 80 },
  { name: "ส้มตำ", type: "ยำ", price: 40 },
  { name: "ลาบหมู", type: "ยำ", price: 60 },
  { name: "ผัดไทย", type: "ก่วยเตี๋ยว", price: 50 },
  { name: "ก่วยเตี๋ยวเนื้อ", type: "ก่วยเตี๋ยว", price: 55 },
  { name: "ข้าวมันไก่", type: "จานเดียว", price: 50 },
  { name: "ข้าวหมูกรอบ", type: "จานเดียว", price: 55 },
  { name: "ผัดซีอิ๊ว", type: "จานเดียว", price: 45 },
  { name: "ข้าวต้มปลา", type: "จานเดียว", price: 60 },
  { name: "แกงจืดเต้าหู้", type: "ของแกง", price: 40 },
  { name: "ผัดผักบุ้งไฟแดง", type: "ผัด", price: 40 },
  { name: "ไก่ทอด", type: "ทอด", price: 70 },
  { name: "ปลาทอด", type: "ทอด", price: 90 },
  { name: "ยำวุ้นเส้น", type: "ยำ", price: 50 },
  { name: "ข้าวเปล่า", type: "ข้าว", price: 10 },
  { name: "น้ำเปล่า", type: "เครื่องดื่ม", price: 10 },
  { name: "น้ำอัดลม", type: "เครื่องดื่ม", price: 20 },
];

let cartItems = [];

function displayFoods() {
  const foodListEl = document.getElementById("food-list");

  foodList.forEach((item) => {
    const itemListEl = document.createElement("div");
    itemListEl.innerHTML = `
    <div class="border flex flex-col rounded-md gap-4 p-4">
      <div class="text-xl flex">
        <div class="h-20 w-20 rounded-md overflow-hidden">
          <img src="https://www.hiqfood.com/wp-content/uploads/2024/01/SSP_1209.jpg" alt="Food" class="w-full h-full object-cover">
        </div>
        <div class="px-4">
          <h1>${item.name}</h1>
          <p class="text-sm">$${item.price} บาท</p>
          <p class="text-sm text-gray-600">${item.type}</p>
        </div>
      </div>
      <div class="flex gap-4">
        <button class="add-to-cart w-full cursor-pointer text-center text text-white bg-blue-500 duration-300 hover:bg-blue-700 active:ring-2 active:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 outline-none">+ เพิ่มลงตะกร้า</button>
      </div>
    </div>
    `;

    // Button add to cart
    const btnAddToCart = itemListEl.querySelector(".add-to-cart");
    btnAddToCart.addEventListener("click", () => {
      addToCart(item);
    });

    foodListEl.appendChild(itemListEl);
  });
}

// Add
function addToCart(item) {
  const found = cartItems.find(ci => ci.item === item);

  if (found) {
    found.qty++;
  } else {
    cartItems.push({ item, qty: 1 });
  }

  displayCarts();
}


// Decrease
function decreaseItem(item) {
  const found = cartItems.find(ci => ci.item === item);

  if (!found) return;

  found.qty--;

  if (found.qty <= 0) {
    cartItems = cartItems.filter(ci => ci.item !== item);
  }

  displayCarts();
}

// Delete
function removeItem(item) {
  cartItems = cartItems.filter(ci => ci.item !== item);
  displayCarts();
}

window.onload = function () {
  displayFoods();
  displayCarts();
};

// Cart list
function displayCarts() {
  const cartListEl = document.getElementById("cart-list");
  cartListEl.innerHTML = "";

  if (cartItems.length === 0) {
    const nothing = document.createElement("div");
    nothing.innerHTML = `
    <h1 class="text-xl font-bold text-gray-500 text-center">
      ตะกร้ายังว่างอยู่
    </h1>
    `;

    cartListEl.appendChild(nothing);
    return;
  }

  cartItems.forEach(({ item, qty }) => {
    const subtotal = item.price * qty;

    const itemCartListEl = document.createElement("div");
    itemCartListEl.innerHTML = `
    <div class="border flex flex-col rounded-md gap-4 p-4">
      <div class="text-xl flex">
        <div class="h-20 w-20 rounded-md overflow-hidden">
          <img src="https://www.hiqfood.com/wp-content/uploads/2024/01/SSP_1209.jpg" alt="Food" class="w-full h-full object-cover">
        </div>
        <div class="px-4">
          <h1>${item.name}</h1>
          <p class="text-sm">ราคา: ${item.price} บาท</p>
          <p class="text-sm">จำนวน: ${qty}</p>
          <p class="text-sm font-bold text-green-600">
            รวมย่อย: ${subtotal} บาท
          </p>
        </div>
      </div>
      <div class="flex gap-4">
        <button class="dec w-full cursor-pointer text-center text-white bg-gray-500 duration-300 hover:bg-gray-700 active:ring-2 active:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 outline-none">- ลด</button>
        <button class="del w-full cursor-pointer text-center text-white bg-red-500 duration-300 hover:bg-red-700 active:ring-2 active:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 outline-none"><i class="fa-solid fa-trash-can"></i> ลบ</button>
      </div>
    </div>
    `;

    itemCartListEl.querySelector(".dec").onclick = () => decreaseItem(item);
    itemCartListEl.querySelector(".del").onclick = () => removeItem(item);
 
    cartListEl.appendChild(itemCartListEl);
  });

  const summary = document.createElement("div");
  summary.innerHTML = `
    <hr class="my-4">

    <div class="space-y-2 text-lg">
      <p class="flex justify-between">
        <span>จำนวนรายการ:</span>
        <span class="font-bold text-blue-600">
          ${getTotalItems()} รายการ
        </span>
      </p>

      <p class="flex justify-between">
        <span>จำนวนชิ้นทั้งหมด:</span>
        <span class="font-bold text-blue-600">
          ${getTotalQty()} ชิ้น
        </span>
      </p>

      <p class="flex justify-between text-xl font-bold text-green-700">
        <span>ยอดรวมทั้งหมด:</span>
        <span>
          ${getTotalPrice()} บาท
        </span>
      </p>
    </div>

    <div class="flex flex-col gap-4 mt-4">
      <button class="pay w-full text-white bg-green-500 hover:bg-green-700 rounded-lg py-2">
        <i class="fa-solid fa-money-bill-1-wave"></i> ชำระเงิน
      </button>

      <button class="clear w-full text-white bg-red-500 hover:bg-red-700 rounded-lg py-2">
        <i class="fa-solid fa-trash-can"></i> ล้างตะกร้า
      </button>
    </div>
  `;

  summary.querySelector(".clear").onclick = clearCart;
  summary.querySelector(".pay").onclick = () => {
    alert(`ชำระเงิน ${getTotalPrice()} บาท`);
  };

  cartListEl.appendChild(summary);
}

function getTotalPrice() {
  let totalPrice = 0;
  
  cartItems.forEach(ci => {
    totalPrice += ci.item.price * ci.qty;
  });

  return totalPrice;
}

function getTotalItems() {
  return cartItems.length;
}

function getTotalQty() {
  let totalQty = 0;

  cartItems.forEach(ci => {
    totalQty += ci.qty;
  });

  return totalQty;
}

function clearCart() {
  cartItems = [];
  displayCarts();
}
