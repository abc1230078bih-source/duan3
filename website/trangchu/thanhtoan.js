function thanhToan() {
 

  if (cart.length === 0) {
    alert("Giỏ hàng đang trống!");
    return;
  }

  // thông báo
  alert("Đặt hàng thành công!");

  // xóa giỏ hàng
  localStorage.removeItem("cart");

  // reload lại trang (hoặc chuyển trang)
  location.reload();
}