// Bài thi CSE122: viết JavaScript tại đây.
// Bài thi CSE122: viết JavaScript tại đây.
// Dữ liệu sản phẩm
const products = [
    {
        id: 1,
        name: "Laptop Pro 14",
        price: 16990000,
        image: "assets/images/item-01.jpg"
    },
    {
        id: 2,
        name: "Smartphone Pro",
        price: 21990000,
        image: "assets/images/item-02.jpg"
    },
    {
        id: 3,
        name: "Tai nghe Wireless",
        price: 2990000,
        image: "assets/images/item-03.jpg"
    }
];

// Giỏ hàng khởi tạo rỗng
let cart = [];

// Định dạng tiền VND
function formatCurrency(amount) {
    return amount.toLocaleString("vi-VN") + " đ";
}

// Hiển thị giỏ hàng
function renderCart() {
    const cartItemsEl = document.getElementById("cart-items");
    const cartCountEl = document.getElementById("cart-count");
    const cartTotalEl = document.getElementById("cart-total");

    let totalQty = 0;
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-muted py-4">
                    Giỏ hàng của bạn đang trống.
                </td>
            </tr>
        `;
    } else {
        cartItemsEl.innerHTML = cart.map(item => {
            const lineTotal = item.price * item.quantity;
            totalQty += item.quantity;
            totalPrice += lineTotal;

            return `
                <tr>
                    <td>
                        <div class="d-flex align-items-center gap-2">
                            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                            <span class="fw-semibold">${item.name}</span>
                        </div>
                    </td>
                    <td class="text-nowrap">${formatCurrency(item.price)}</td>
                    <td class="text-center">
                        <div class="qty-control">
                            <button type="button" class="qty-btn btn-decrease" data-id="${item.id}" aria-label="Giảm số lượng">−</button>
                            <span class="qty-value">${item.quantity}</span>
                            <button type="button" class="qty-btn btn-increase" data-id="${item.id}" aria-label="Tăng số lượng">+</button>
                        </div>
                    </td>
                    <td class="line-total">${formatCurrency(lineTotal)}</td>
                    <td class="text-end">
                        <button type="button" class="btn-remove" data-id="${item.id}">Xóa</button>
                    </td>
                </tr>
            `;
        }).join("");
    }

    cartCountEl.textContent = totalQty;
    cartTotalEl.textContent = formatCurrency(totalPrice);
}

// Thêm sản phẩm vào giỏ
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    renderCart();
}

// Tăng/giảm số lượng (tối thiểu 1)
function updateQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    const newQty = item.quantity + delta;
    if (newQty >= 1) {
        item.quantity = newQty;
        renderCart();
    }
}

// Xóa một sản phẩm
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    renderCart();
}

// Xóa toàn bộ giỏ hàng
function clearCart() {
    cart = [];
    renderCart();
}

// Gán sự kiện nút "Thêm vào giỏ"
document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => {
        const id = Number(btn.getAttribute("data-id"));
        addToCart(id);
    });
});

// Ủy quyền sự kiện trong bảng giỏ hàng (+, -, Xóa)
document.getElementById("cart-items").addEventListener("click", (e) => {
    const id = Number(e.target.getAttribute("data-id"));
    if (!id) return;

    if (e.target.classList.contains("btn-increase")) {
        updateQuantity(id, 1);
    } else if (e.target.classList.contains("btn-decrease")) {
        updateQuantity(id, -1);
    } else if (e.target.classList.contains("btn-remove")) {
        removeFromCart(id);
    }
});

// Sự kiện nút "Xóa giỏ hàng"
document.getElementById("clear-cart-btn").addEventListener("click", clearCart);

// Xử lý kiểm tra form đặt hàng
const checkoutForm = document.getElementById("checkout-form");
const nameInput = document.getElementById("customer-name");
const emailInput = document.getElementById("customer-email");
const phoneInput = document.getElementById("customer-phone");
const formMessage = document.getElementById("form-message");

checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formMessage.innerHTML = "";

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();

    let isValid = true;

    if (name === "") {
        nameInput.classList.add("is-invalid");
        isValid = false;
    } else {
        nameInput.classList.remove("is-invalid");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        emailInput.classList.add("is-invalid");
        isValid = false;
    } else {
        emailInput.classList.remove("is-invalid");
    }

    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
        phoneInput.classList.add("is-invalid");
        isValid = false;
    } else {
        phoneInput.classList.remove("is-invalid");
    }

    if (cart.length === 0) {
        formMessage.innerHTML = `
            <div class="alert alert-warning py-2 mb-0" role="alert">
                Giỏ hàng đang trống. Vui lòng thêm sản phẩm trước khi đặt hàng.
            </div>
        `;
        return;
    }

    if (isValid) {
        formMessage.innerHTML = `
            <div class="alert alert-success py-2 mb-0" role="alert">
                Đặt hàng thành công! Cảm ơn <strong>${name}</strong> đã mua hàng tại TechStore.
            </div>
        `;
        checkoutForm.reset();
        clearCart();
    }
});

// Khởi tạo giỏ hàng khi tải trang
renderCart();
