// Hàm kiểm tra cấp số cộng
function kiemTraCapSoCong(arr) {
    if (arr.length < 2) return true;

    let hieu = arr[1] - arr[0];

    for (let i = 2; i < arr.length; i++) {
        if (arr[i] - arr[i - 1] !== hieu) {
            return false;
        }
    }

    return true;
}

// Hàm xử lý khi nhấn nút
function xuLyKiemTra() {
    let input = document.getElementById("mang").value;

    if (!input) {
        document.getElementById("ketqua").innerHTML =
            "Vui lòng nhập mảng.";
        return;
    }

    // Chuyển chuỗi thành mảng số
    let arr = input.split(",").map(Number);

    let ketQua = kiemTraCapSoCong(arr);

    if (ketQua) {
        document.getElementById("ketqua").innerHTML =
            "Đây là cấp số cộng.";
    } else {
        document.getElementById("ketqua").innerHTML =
            "Không phải cấp số cộng.";
    }
}