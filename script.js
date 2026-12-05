// 1. Khởi tạo danh sách thẻ rỗng (không có thẻ mẫu)
let danhSachThe = [];

let viTriHienTai = 0;
let dangLat = false;

// 2. Lấy các phần tử HTML
const theHoc = document.getElementById("the-hoc");
const noiDungThe = document.getElementById("noi-dung-the");
const trangThaiThe = document.getElementById("trang-thai-the");
const goiYLat = document.getElementById("goi-y-lat");
const chiSo = document.getElementById("chi-so");
const thongKe = document.getElementById("thong-ke");

// 3. Hàm hiển thị thẻ lên màn hình
function hienThiThe() {
    // Nếu chưa có thẻ nào thì hiển thị khung trắng trống
    if (danhSachThe.length == 0) {
        noiDungThe.textContent = "";
        theHoc.classList.remove("mat-sau");
        trangThaiThe.style.display = "none";
        goiYLat.textContent = "";
        chiSo.textContent = "0 / 0";
        capNhatThongKe();
        return;
    }

    let the = danhSachThe[viTriHienTai];
    trangThaiThe.style.display = "inline-block";
    goiYLat.textContent = "(Bấm vào thẻ để lật)";

    if (dangLat == false) {
        noiDungThe.textContent = the.matTruoc;
        theHoc.classList.remove("mat-sau");
    } else {
        noiDungThe.textContent = the.matSau;
        theHoc.classList.add("mat-sau");
    }

    if (the.daThuoc == true) {
        trangThaiThe.textContent = "Đã thuộc";
        trangThaiThe.classList.add("da-thuoc");
    } else {
        trangThaiThe.textContent = "Chưa thuộc";
        trangThaiThe.classList.remove("da-thuoc");
    }

    chiSo.textContent = (viTriHienTai + 1) + " / " + danhSachThe.length;
    capNhatThongKe();
}

// 4. Hàm đếm số thẻ đã thuộc
function capNhatThongKe() {
    let soTheDaThuoc = 0;
    for (let i = 0; i < danhSachThe.length; i++) {
        if (danhSachThe[i].daThuoc == true) {
            soTheDaThuoc++;
        }
    }
    thongKe.textContent = "Đã thuộc: " + soTheDaThuoc + " / " + danhSachThe.length + " thẻ";
}

// 5. Bấm vào thẻ để lật
theHoc.onclick = function () {
    if (danhSachThe.length == 0) return;
    dangLat = !dangLat;
    hienThiThe();
};

// 6. Chuyển thẻ Trước / Sau
document.getElementById("nut-sau").onclick = function () {
    if (danhSachThe.length == 0) return;
    viTriHienTai++;
    if (viTriHienTai >= danhSachThe.length) {
        viTriHienTai = 0;
    }
    dangLat = false;
    hienThiThe();
};

document.getElementById("nut-truoc").onclick = function () {
    if (danhSachThe.length == 0) return;
    viTriHienTai--;
    if (viTriHienTai < 0) {
        viTriHienTai = danhSachThe.length - 1;
    }
    dangLat = false;
    hienThiThe();
};

// 7. Đánh dấu đã thuộc
document.getElementById("nut-da-thuoc").onclick = function () {
    if (danhSachThe.length == 0) return;
    danhSachThe[viTriHienTai].daThuoc = true;
    hienThiThe();
};

// 8. Tìm thẻ chưa thuộc tiếp theo
document.getElementById("nut-on-tap").onclick = function () {
    if (danhSachThe.length == 0) {
        alert("Danh sách đang trống!");
        return;
    }
    for (let i = 1; i <= danhSachThe.length; i++) {
        let viTriTiepTheo = (viTriHienTai + i) % danhSachThe.length;
        if (danhSachThe[viTriTiepTheo].daThuoc == false) {
            viTriHienTai = viTriTiepTheo;
            dangLat = false;
            hienThiThe();
            return;
        }
    }
    alert("Chúc mừng! Bạn đã thuộc hết tất cả các thẻ!");
};

// 9. Xóa tất cả thẻ
document.getElementById("nut-xoa-tat-ca").onclick = function () {
    if (danhSachThe.length == 0) {
        alert("Danh sách hiện tại đang trống!");
        return;
    }
    if (confirm("Bạn có chắc muốn xóa toàn bộ thẻ để tạo bộ mới không?")) {
        danhSachThe = [];
        viTriHienTai = 0;
        dangLat = false;
        hienThiThe();
    }
};

// 10. Thêm thẻ mới
document.getElementById("nut-them").onclick = function () {
    let matTruocMoi = document.getElementById("nhap-mat-truoc").value;
    let matSauMoi = document.getElementById("nhap-mat-sau").value;

    if (matTruocMoi == "" || matSauMoi == "") {
        alert("Vui lòng nhập đầy đủ cả mặt trước và mặt sau!");
        return;
    }

    danhSachThe.push({
        matTruoc: matTruocMoi,
        matSau: matSauMoi,
        daThuoc: false
    });

    document.getElementById("nhap-mat-truoc").value = "";
    document.getElementById("nhap-mat-sau").value = "";
    viTriHienTai = danhSachThe.length - 1;
    dangLat = false;
    hienThiThe();
};
document.getElementById("form-khao-sat").onsubmit = function (event) {
    event.preventDefault(); // Ngăn trang web tải lại khi bấm gửi

    let hoTen = document.getElementById("ho-ten").value;
    let mucDo = document.getElementById("muc-do-huu-ich").value;
    let giaoDien = document.querySelector('input[name="giao-dien"]:checked').value;
    let loiGopY = document.getElementById("loi-gop-y").value;
    let ketQua = document.getElementById("ket-qua-khao-sat");

    if (hoTen == "") {
        hoTen = "Người dùng ẩn danh";
    }

    ketQua.style.display = "block";
    ketQua.innerHTML =
        "<strong>Cảm ơn " + hoTen + " đã khảo sát!</strong><br>" +
        "Mức độ hữu ích: " + mucDo + "<br>" +
        "Giao diện điện thoại: " + giaoDien + "<br>" +
        "Góp ý: " + (loiGopY == "" ? "Không có" : loiGopY);
};

// Khởi chạy lần đầu
hienThiThe();
