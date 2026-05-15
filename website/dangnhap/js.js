function login() {
    var user = document.getElementById("user").value.trim();
    var password = document.getElementById("password").value.trim();
    var dataUser = localStorage.getItem("user");
    var dataPassword = localStorage.getItem("password");
   if(user === dataUser && password === dataPassword) {
    alert("Đăng nhập thành công");
    window.location.href = "../trangchu/trangchu.html";
}
else
{
    alert("Đăng nhập thất bại");
}
}