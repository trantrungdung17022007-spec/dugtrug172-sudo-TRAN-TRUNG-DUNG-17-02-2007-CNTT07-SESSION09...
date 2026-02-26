let danhSach = [];

// 1. Nhập danh sách số nguyên
function nhapDanhSach() {
    danhSach = [];
    let n = parseInt(prompt("Nhập số lượng số nguyên:"));

    for (let i = 0; i < n; i++) {
        let so = parseInt(prompt("Nhập số nguyên thứ " + (i + 1) + ":"));
        danhSach.push(so);
    }

    document.getElementById("ketqua").innerHTML =
        "Đã nhập thành công " + n + " số nguyên.";
}

// 2. Tính trung bình
function tinhTrungBinh() {
    if (danhSach.length === 0) {
        document.getElementById("ketqua").innerHTML = "Danh sách rỗng.";
        return;
    }

    let tong = 0;
    for (let i = 0; i < danhSach.length; i++) {
        tong += danhSach[i];
    }

    let trungBinh = tong / danhSach.length;

    document.getElementById("ketqua").innerHTML =
        "Trung bình các số: " + trungBinh.toFixed(2);
}

// 3. Tìm số chẵn lớn nhất
function soChanLonNhat() {
    if (danhSach.length === 0) {
        document.getElementById("ketqua").innerHTML = "Danh sách rỗng.";
        return;
    }

    let maxChan = null;

    for (let i = 0; i < danhSach.length; i++) {
        if (danhSach[i] % 2 === 0) {
            if (maxChan === null || danhSach[i] > maxChan) {
                maxChan = danhSach[i];
            }
        }
    }

    if (maxChan !== null) {
        document.getElementById("ketqua").innerHTML =
            "Số chẵn lớn nhất: " + maxChan;
    } else {
        document.getElementById("ketqua").innerHTML =
            "Không có số chẵn trong danh sách.";
    }
}

// 4. Tìm số lẻ nhỏ nhất
function soLeNhoNhat() {
    if (danhSach.length === 0) {
        document.getElementById("ketqua").innerHTML = "Danh sách rỗng.";
        return;
    }

    let minLe = null;

    for (let i = 0; i < danhSach.length; i++) {
        if (danhSach[i] % 2 !== 0) {
            if (minLe === null || danhSach[i] < minLe) {
                minLe = danhSach[i];
            }
        }
    }

    if (minLe !== null) {
        document.getElementById("ketqua").innerHTML =
            "Số lẻ nhỏ nhất: " + minLe;
    } else {
        document.getElementById("ketqua").innerHTML =
            "Không có số lẻ trong danh sách.";
    }
}

// 5. Thoát
function thoat() {
    document.getElementById("ketqua").innerHTML =
        "Đã thoát chương trình.";
}