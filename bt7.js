// Hàm tìm số bị thiếu
function timSoThieu(arr) {
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] !== arr[i - 1] + 1) {
            return arr[i - 1] + 1;
        }
    }
    return null;
}

// Hàm xử lý khi nhấn nút
function xuLyTimSoThieu() {
    let input = document.getElementById("mang").value;

    if (!input) {
        document.getElementById("ketqua").innerHTML =
            "Vui lòng nhập mảng.";
        return;
    }

    // Chuyển chuỗi thành mảng số
    let arr = input.split(",").map(Number);

    // Sắp xếp tăng dần (phòng trường hợp nhập lộn xộn)
    arr.sort((a, b) => a - b);

    let ketQua = timSoThieu(arr);

    if (ketQua !== null) {
        document.getElementById("ketqua").innerHTML =
            "Số bị thiếu là: " + ketQua;
    } else {
        document.getElementById("ketqua").innerHTML =
            "Không thiếu số nào.";
    }
}