const PI = Math.PI;

// 1. Diện tích hình tròn
function dienTichHinhTron() {
    let r = parseFloat(prompt("Nhập bán kính:"));
    let dt = PI * r * r;
    document.getElementById("ketqua").innerHTML =
        "Diện tích hình tròn: " + dt.toFixed(2);
}

// 2. Chu vi hình tròn
function chuViHinhTron() {
    let r = parseFloat(prompt("Nhập bán kính:"));
    let cv = 2 * PI * r;
    document.getElementById("ketqua").innerHTML =
        "Chu vi hình tròn: " + cv.toFixed(2);
}

// 3. Diện tích hình chữ nhật
function dienTichHinhChuNhat() {
    let dai = parseFloat(prompt("Nhập chiều dài:"));
    let rong = parseFloat(prompt("Nhập chiều rộng:"));
    let dt = dai * rong;
    document.getElementById("ketqua").innerHTML =
        "Diện tích hình chữ nhật: " + dt.toFixed(2);
}

// 4. Chu vi hình chữ nhật
function chuViHinhChuNhat() {
    let dai = parseFloat(prompt("Nhập chiều dài:"));
    let rong = parseFloat(prompt("Nhập chiều rộng:"));
    let cv = 2 * (dai + rong);
    document.getElementById("ketqua").innerHTML =
        "Chu vi hình chữ nhật: " + cv.toFixed(2);
}

// 5. Thoát
function thoat() {
    document.getElementById("ketqua").innerHTML =
        "Đã thoát chương trình.";
}