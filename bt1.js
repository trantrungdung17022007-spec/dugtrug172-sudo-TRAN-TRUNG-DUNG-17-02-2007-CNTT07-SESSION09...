function layGiaTri() {
    let a = parseFloat(document.getElementById("so1").value);
    let b = parseFloat(document.getElementById("so2").value);
    return { a, b };
}

function cong() {
    let { a, b } = layGiaTri();
    document.getElementById("ketqua").innerText = a + b;
}

function tru() {
    let { a, b } = layGiaTri();
    document.getElementById("ketqua").innerText = a - b;
}

function nhan() {
    let { a, b } = layGiaTri();
    document.getElementById("ketqua").innerText = a * b;
}

function chia() {
    let { a, b } = layGiaTri();
    if (b === 0) {
        document.getElementById("ketqua").innerText = "Không thể chia cho 0!";
    } else {
        document.getElementById("ketqua").innerText = a / b;
    }
}