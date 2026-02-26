let danhSach = [];

// 1. Nhập danh sách sinh viên
function nhapDanhSach() {
    danhSach = [];
    let n = parseInt(prompt("Nhập số lượng sinh viên:"));

    for (let i = 0; i < n; i++) {
        let ten = prompt("Nhập tên sinh viên thứ " + (i + 1) + ":");
        danhSach.push(ten);
    }

    document.getElementById("ketqua").innerHTML = 
        "Đã nhập thành công " + n + " sinh viên.";
}

// 2. Hiển thị danh sách
function hienThiDanhSach() {
    if (danhSach.length === 0) {
        document.getElementById("ketqua").innerHTML = "Danh sách rỗng.";
        return;
    }

    let html = "<ul>";
    for (let i = 0; i < danhSach.length; i++) {
        html += "<li>" + danhSach[i] + "</li>";
    }
    html += "</ul>";

    document.getElementById("ketqua").innerHTML = html;
}

// 3. Tìm sinh viên theo tên
function timSinhVien() {
    let tenCanTim = prompt("Nhập tên sinh viên cần tìm:");
    let timThay = false;

    for (let i = 0; i < danhSach.length; i++) {
        if (danhSach[i].toLowerCase() === tenCanTim.toLowerCase()) {
            document.getElementById("ketqua").innerHTML = 
                "Tìm thấy sinh viên: " + danhSach[i];
            timThay = true;
            break;
        }
    }

    if (!timThay) {
        document.getElementById("ketqua").innerHTML = 
            "Sinh viên không có trong danh sách.";
    }
}

// 4. Xóa sinh viên (xóa người đầu tiên nếu trùng tên)
function xoaSinhVien() {
    let tenCanXoa = prompt("Nhập tên sinh viên cần xóa:");
    let index = -1;

    for (let i = 0; i < danhSach.length; i++) {
        if (danhSach[i].toLowerCase() === tenCanXoa.toLowerCase()) {
            index = i;
            break;
        }
    }

    if (index !== -1) {
        danhSach.splice(index, 1);
        document.getElementById("ketqua").innerHTML = 
            "Đã xóa sinh viên: " + tenCanXoa;
    } else {
        document.getElementById("ketqua").innerHTML = 
            "Sinh viên không có trong danh sách.";
    }
}