// Hàm tạo số lớn nhất từ các chữ số
function taoSoLonNhat(n) {
    // Chuyển số thành chuỗi
    let chuoi = Math.abs(n).toString();

    // Tách thành mảng ký tự
    let arr = chuoi.split("");

    // Sắp xếp giảm dần
    arr.sort((a, b) => b - a);

    // Ghép lại thành số
    let ketQua = parseInt(arr.join(""));

    // Nếu số ban đầu âm, giữ dấu âm
    return n < 0 ? -ketQua : ketQua;
}

// Hàm xử lý khi nhấn nút
function xuLy() {
    let input = document.getElementById("so").value;

    if (input === "") {
        document.getElementById("ketqua").innerHTML =
            "Vui lòng nhập số.";
        return;
    }

    let so = parseInt(input);

    let ketQua = taoSoLonNhat(so);

    document.getElementById("ketqua").innerHTML =
        "Số lớn nhất có thể tạo là: " + ketQua;
}