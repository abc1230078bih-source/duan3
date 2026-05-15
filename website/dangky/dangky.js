function dangky() {
  var passworddk = document.getElementById("passworddk").value.trim();
  var confirmPassworddk = document
    .getElementById("confirmPassworddk")
    .value.trim();
  var userdk = document.getElementById("userdk").value.trim();

  if (userdk === "") {
    alert("Vui lòng nhập tên đăng nhập.");
    return false;
  }
  if (passworddk === "") {
    alert("Vui lòng nhập mật khẩu.");
    return false;
  }
  if (confirmPassworddk === "") {
    alert("Vui lòng xác nhận mật khẩu.");
    return false;
  }
  if (passworddk !== confirmPassworddk) {
    alert("Mật khẩu không khớp. Vui lòng nhập lại.");
    return false;
  } else {
    localStorage.setItem("user", userdk);
    localStorage.setItem("password", passworddk);
    alert("Đăng ký thành công");
    window.location.href = "../dangnhap/login1.html";
  }
 
}
