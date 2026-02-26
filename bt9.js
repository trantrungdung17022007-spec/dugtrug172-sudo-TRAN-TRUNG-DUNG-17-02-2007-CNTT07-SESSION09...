// Hàm sắp xếp số chẵn tăng dần, giữ nguyên vị trí số lẻ
function sapXepChanTangDan(arr) {
    // Lấy các số chẵn
    let soChan = arr.filter(x => x % 2 === 0);

    // Sắp xếp tăng dần
    soChan.sort((a, b) => a - b);

    let ketQua = [];
    let indexChan = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            ketQua.push(soChan[indexChan]);
            indexChan++;
        } else {
            ketQua.push(arr[i]); // giữ nguyên số lẻ
        }
    }

    return ketQua;
}

// Hàm xử lý khi nhấn nút
function xuLy() {
    let input = document.getElementById("mang").value;

    if (!input) {
        document.getElementById("ketqua").innerHTML =
            "Vui lòng nhập mảng.";
        return;
    }

    let arr = input.split(",").map(Number);

    let ketQua = sapXepChanTangDan(arr);

    document.getElementById("ketqua").innerHTML =
        "Kết quả: " + ketQua.join(", ");
}