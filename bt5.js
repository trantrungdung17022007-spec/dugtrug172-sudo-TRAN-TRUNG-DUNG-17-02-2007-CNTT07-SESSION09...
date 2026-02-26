// Hàm chia mảng thành các mảng con kích thước n
function chiaMang(arr, n) {
    let ketQua = [];

    for (let i = 0; i < arr.length; i += n) {
        ketQua.push(arr.slice(i, i + n));
    }

    return ketQua;
}

// Hàm xử lý khi nhấn nút
function thucHienChiaMang() {
    let inputMang = document.getElementById("mang").value;
    let n = parseInt(document.getElementById("kichThuoc").value);

    if (!inputMang || n <= 0) {
        document.getElementById("ketqua").innerHTML =
            "Vui lòng nhập mảng hợp lệ và n > 0";
        return;
    }

    // Chuyển chuỗi thành mảng số
    let arr = inputMang.split(",").map(Number);

    let ketQua = chiaMang(arr, n);

    document.getElementById("ketqua").innerHTML =
        JSON.stringify(ketQua);
}