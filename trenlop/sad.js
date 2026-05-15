function dangnhap(){
    let a = parseInt(document.getElementById("soa").value.trim());
    let b = parseInt(document.getElementById("sob").value.trim());
    let tong=a+b;
   if(tong%2===0)
   {
    document.getElementById("ketqua").innerHTML= "là số chẵn";
   }
    else 
    {
        document.getElementById("ketqua").innerHTML= "là số lẻ";
    }                                                               
}