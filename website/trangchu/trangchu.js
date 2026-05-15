function addToCart(name, price, image){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let found = cart.find(item => item.name === name);

    if(found){
        found.quantity += 1;
    } else {
        cart.push({
            name,
            price,
            image,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Đã thêm vào giỏ 🛒");
}
function renderCart(){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let html = `
    <table border="1" cellpadding="10">
        <tr>
            <th>Hình</th>
            <th>Tên</th>
            <th>Giá</th>
            <th>SL</th>
            <th>Tổng</th>
        </tr>
    `;

    let totalAll = 0;

    cart.forEach(item => {
        let total = item.price * item.quantity;
        totalAll += total;

        html += `
        <tr>
            <td><img src="${item.image}" width="100"></td>
            <td style="font-size:18px";>${item.name} </td>
            <td style="font-size:18px">${item.price.toLocaleString('vi-VN')}đ</td>
            <td style="font-size:18px">${item.quantity}</td>
            <td>${total.toLocaleString('vi-VN')}đ</td>
        </tr>
        `;
    });

    html += `
        <tr>
            <td colspan="4"><b>Tổng tiền</b></td>
            <td><b>${totalAll.toLocaleString('vi-VN')}đ</b></td>
        </tr>
    </table>
    `;

    let box = document.getElementById("cart");
    if(box){
        box.innerHTML = html;
    }
}

renderCart();
function checkout(){
    window.location.href="thanhtoan.html";
}
function thanhtoan() {
 let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    alert("Giỏ hàng đang trống!");
    return;
  }

  // thông báo
  alert("Đặt hàng thành công!");

  // xóa giỏ hàng
  localStorage.removeItem("cart");

  // reload lại trang (hoặc chuyển trang)
  window.location.href="trangchu.html";
}
