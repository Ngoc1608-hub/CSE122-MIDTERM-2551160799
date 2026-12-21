var products = [
  { id: 1, name: "Laptop Pro 14", price: 16990000 },
  { id: 2, name: "Smartphone Pro", price: 21990000 },
  { id: 3, name: "Tai nghe Wireless", price: 2990000 }
];
var cart = [];
var tbody = document.getElementById("cart-items");

function draw() {
  var html = "", count = 0, total = 0;
  for (var i = 0; i < cart.length; i++) {
    var p = cart[i], sum = p.price * p.qty;
    count += p.qty; total += sum;
    html += "<tr><td>" + p.name + "</td><td>" + p.price.toLocaleString("vi-VN") + " đ</td>" +
      "<td class='text-center'><button onclick='edit(" + i + ",-1)'>-</button> " + p.qty +
      " <button onclick='edit(" + i + ",1)'>+</button></td>" +
      "<td>" + sum.toLocaleString("vi-VN") + " đ</td>" +
      "<td><button onclick='edit(" + i + ",0)'>Xóa</button></td></tr>";
  }
  tbody.innerHTML = html || "<tr><td colspan='5' class='text-center'>Giỏ hàng trống</td></tr>";
  document.getElementById("cart-count").innerText = count;
  document.getElementById("cart-total").innerText = total.toLocaleString("vi-VN") + " đ";
}

function edit(i, d) {
  if (d === 0 || cart[i].qty + d <= 0) cart.splice(i, 1);
  else cart[i].qty += d;
  draw();
}

var btns = document.querySelectorAll(".add-to-cart");
for (var i = 0; i < btns.length; i++) {
  btns[i].onclick = function () {
    var id = Number(this.dataset.id);
    for (var j = 0; j < products.length; j++) {
      if (products[j].id === id) {
        var found = cart.find(function (x) { return x.id === id; });
        if (found) found.qty++;
        else cart.push({ id: id, name: products[j].name, price: products[j].price, qty: 1 });
      }
    }
    draw();
  };
}

document.getElementById("clear-cart-btn").onclick = function () { cart = []; draw(); };

document.getElementById("checkout-form").onsubmit = function (e) {
  e.preventDefault();
  var name = document.getElementById("customer-name").value.trim();
  var email = document.getElementById("customer-email").value.trim();
  var phone = document.getElementById("customer-phone").value.trim();
  var msg = document.getElementById("form-message");
  if (!name || email.indexOf("@") < 0 || phone.length !== 10 || !cart.length) {
    msg.innerHTML = "<div class='alert alert-danger py-2'>Kiểm tra lại thông tin và giỏ hàng.</div>";
    return;
  }
  msg.innerHTML = "<div class='alert alert-success py-2'>Đặt hàng thành công!</div>";
  cart = []; this.reset(); draw();
};

draw();