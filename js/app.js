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

function showMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = `mt-2 small fw-semibold text-${type}`;
}

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#customer-name").value.trim();
  const emailInput = document.querySelector("#customer-email");
  const email = emailInput.value.trim();
  const phone = document.querySelector("#customer-phone").value.trim();
  const validPhone = /^\d{10}$/.test(phone);

  if (!name) {
    showMessage("Hãy nhập họ và tên.", "danger");
    return;
  }

  if (!email || !emailInput.checkValidity()) {
    showMessage("Hãy kiểm tra lại email.", "danger");
    return;
  }

  if (!validPhone) {
    showMessage("Hãy kiểm tra lại số điện thoại.", "danger");
    return;
  }

  if (cart.length === 0) {
    showMessage("Chọn ít nhất 1 sản phẩm trước khi đặt.", "danger");
    return;
  }

  showMessage("Đã đặt hàng thành công.", "success");
  cart = [];
  updateCart();
  checkoutForm.reset();
});