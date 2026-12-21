
const products = [
    { id: 1, name: "Laptop Pro 14", price: 16990000, image: "assets/images/item-01.jpg" },
    { id: 2, name: "Smartphone Pro", price: 21990000, image: "assets/images/item-02.jpg" },
    { id: 3, name: "Tai nghe Wireless", price: 2990000, image: "assets/images/item-03.jpg" }
];

let cart = [];

function money(n) {
    return n.toLocaleString("vi-VN") + " đ";
}

// Hien thi gio hang
function renderCart() {
    let body = document.getElementById("cart-items");
    let count = 0, total = 0;

    body.innerHTML = cart.length ? cart.map(p => {
        count += p.quantity;
        total += p.price * p.quantity;

        return `
            <tr>
                <td><img src="${p.image}" width="50"> ${p.name}</td>
                <td>${money(p.price)}</td>
                <td>
                    <button data-id="${p.id}" class="btn-decrease">-</button>
                    ${p.quantity}
                    <button data-id="${p.id}" class="btn-increase">+</button>
                </td>
                <td>${money(p.price * p.quantity)}</td>
                <td><button data-id="${p.id}" class="btn-remove">Xóa</button></td>
            </tr>
        `;
    }).join("") : `
        <tr><td colspan="5" class="text-center">Giỏ hàng đang trống.</td></tr>
    `;

    document.getElementById("cart-count").textContent = count;
    document.getElementById("cart-total").textContent = money(total);
}

// Them san pham
function addToCart(id) {
    let p = products.find(x => x.id === id);
    let item = cart.find(x => x.id === id);

    if (item) item.quantity++;
    else cart.push({ ...p, quantity: 1 });

    renderCart();
}

// Thay doi so luong
function updateQuantity(id, d) {
    let p = cart.find(x => x.id === id);
    if (p) p.quantity = Math.max(1, p.quantity + d);
    renderCart();
}

// Xoa san pham
function removeFromCart(id) {
    cart = cart.filter(x => x.id !== id);
    renderCart();
}

// Xoa gio hang
function clearCart() {
    cart = [];
    renderCart();
}

// Su kien cac nut
document.querySelectorAll(".add-to-cart").forEach(btn =>
    btn.onclick = () => addToCart(Number(btn.dataset.id))
);

document.getElementById("cart-items").onclick = e => {
    let id = Number(e.target.dataset.id);
    if (e.target.classList.contains("btn-increase")) updateQuantity(id, 1);
    if (e.target.classList.contains("btn-decrease")) updateQuantity(id, -1);
    if (e.target.classList.contains("btn-remove")) removeFromCart(id);
};

document.getElementById("clear-cart-btn").onclick = clearCart;

// Kiem tra form
document.getElementById("checkout-form").onsubmit = e => {
    e.preventDefault();

    let name = document.getElementById("customer-name");
    let email = document.getElementById("customer-email");
    let phone = document.getElementById("customer-phone");
    let msg = document.getElementById("form-message");

    let valid = true;

    name.classList.toggle("is-invalid", !name.value.trim());
    email.classList.toggle("is-invalid", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()));
    phone.classList.toggle("is-invalid", !/^\d{10}$/.test(phone.value.trim()));

    if (!name.value.trim() ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ||
        !/^\d{10}$/.test(phone.value.trim())) valid = false;

    if (!cart.length) {
        msg.innerHTML = '<div class="alert alert-warning">Giỏ hàng đang trống!</div>';
        return;
    }

    if (valid) {
        msg.innerHTML = `<div class="alert alert-success">Đặt hàng thành công! Cảm ơn <strong>${name.value.trim()}</strong>.</div>`;
        e.target.reset();
        clearCart();
    }
};
renderCart();
