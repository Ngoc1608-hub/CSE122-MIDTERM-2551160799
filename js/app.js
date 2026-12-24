const products = [
  { id: 1, name: "Laptop Pro 14", price: 16990000 },
  { id: 2, name: "Smartphone Pro", price: 21990000 },
  { id: 3, name: "Tai nghe Wireless", price: 2990000 }
];

let cart = [];
const cartItems = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const cartTotal = document.querySelector("#cart-total");
const checkoutForm = document.querySelector("#checkout-form");
const formMessage = document.querySelector("#form-message");

function updateCart() {
  let count = 0;
  let total = 0;
  cartItems.innerHTML = "";

  cart.forEach((item, i) => {
    const sum = item.price * item.qty;
    count += item.qty;
    total += sum;
    cartItems.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>${item.price.toLocaleString("vi-VN")} ₫</td>
        <td class="text-center">
          <button type="button" class="btn btn-sm btn-outline-secondary" onclick="changeQty(${i}, -1)">-</button>
          <span class="mx-2">${item.qty}</span>
          <button type="button" class="btn btn-sm btn-outline-secondary" onclick="changeQty(${i}, 1)">+</button>
        </td>
        <td>${sum.toLocaleString("vi-VN")} ₫</td>
        <td><button type="button" class="btn btn-link text-danger text-decoration-none p-0" onclick="removeItem(${i})">Xóa</button></td>
      </tr>
    `;
  });

  if (cart.length === 0) {
    cartItems.innerHTML = `<tr><td colspan="5" class="text-center text-muted">Giỏ hàng trống</td></tr>`;
  }

  cartCount.textContent = count;
  cartTotal.textContent = total.toLocaleString("vi-VN") + " ₫";
}

function changeQty(index, delta) {
  const nextQty = cart[index].qty + delta;
  if (nextQty >= 1) {
    cart[index].qty = nextQty;
    updateCart();
  }
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

document.querySelectorAll(".add-to-cart").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = Number(btn.dataset.id);
    const product = products.find((p) => p.id === id);
    const found = cart.find((item) => item.id === id);

    if (found) found.qty++;
    else cart.push({ ...product, qty: 1 });

    updateCart();
  });
});

document.querySelector("#clear-cart-btn").addEventListener("click", () => {
  cart = [];
  updateCart();
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#customer-name").value.trim();
  const phone = document.querySelector("#customer-phone").value.trim();

  if (!name || !checkoutForm.checkValidity() || !/^\d{10}$/.test(phone)) {
    formMessage.textContent = "Vui lòng kiểm tra lại thông tin.";
    formMessage.className = "mt-2 small fw-semibold text-danger";
  } else if (cart.length === 0) {
    formMessage.textContent = "Vui lòng chọn ít nhất 1 sản phẩm trước khi đặt.";
    formMessage.className = "mt-2 small fw-semibold text-danger";
  } else {
    formMessage.textContent = "Đặt hàng thành công. Cảm ơn bạn!";
    formMessage.className = "mt-2 small fw-semibold text-success";
    cart = [];
    updateCart();
    checkoutForm.reset();
  }
});

updateCart();