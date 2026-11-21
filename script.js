// 1. Khởi tạo danh sách thẻ ban đầu (Mảng các đối tượng)
let danhSachThe = [
    { matTruoc: "Algorithm", matSau: "Thuật toán", daThuoc: false },
    { matTruoc: "Database", matSau: "Cơ sở dữ liệu", daThuoc: false },
    { matTruoc: "Công thức tính vận tốc", matSau: "v = s / t", daThuoc: true }
];

let viTriHienTai = 0; // Chỉ số của thẻ đang xem
let dangLat = false;  // false = mặt trước, true = mặt sau

// 2. Lấy các phần tử HTML để điều khiển
const theHoc = document.getElementById("the-hoc");
const noiDungThe = document.getElementById("noi-dung-the");
const trangThaiThe = document.getElementById("trang-thai-the");
const chiSo = document.getElementById("chi-so");
const thongKe = document.getElementById("thong-ke");

// 3. Hàm hiển thị thẻ lên màn hình
function hienThiThe() {
    let the = danhSachThe[viTriHienTai];

    // Kiểm tra trạng thái mặt trước hay mặt sau
    if (dangLat == false) {
        noiDungThe.textContent = the.matTruoc;
        theHoc.classList.remove("mat-sau");
    } else {
        noiDungThe.textContent = the.matSau;
        theHoc.classList.add("mat-sau");
    }

    // Cập nhật nhãn "Đã thuộc" / "Chưa thuộc"
    if (the.daThuoc == true) {
        trangThaiThe.textContent = "Đã thuộc";
        trangThaiThe.classList.add("da-thuoc");
    } else {
        trangThaiThe.textContent = "Chưa thuộc";
        trangThaiThe.classList.remove("da-thuoc");
    }

    // Cập nhật số thứ tự và thống kê
    chiSo.textContent = (viTriHienTai + 1) + " / " + danhSachThe.length;
    capNhatThongKe();
}

// 4. Hàm đếm số thẻ đã thuộc bằng vòng lặp for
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
    dangLat = !dangLat; // Đảo ngược giá trị true/false
    hienThiThe();
};

// 6. Chuyển thẻ Trước / Sau
document.getElementById("nut-sau").onclick = function () {
    viTriHienTai++;
    if (viTriHienTai >= danhSachThe.length) {
        viTriHienTai = 0; // Quay về thẻ đầu tiên
    }
    dangLat = false;
    hienThiThe();
};

document.getElementById("nut-truoc").onclick = function () {
    viTriHienTai--;
    if (viTriHienTai < 0) {
        viTriHienTai = danhSachThe.length - 1; // Nhảy về thẻ cuối cùng
    }
    dangLat = false;
    hienThiThe();
};

// 7. Đánh dấu thẻ hiện tại là "Đã thuộc"
document.getElementById("nut-da-thuoc").onclick = function () {
    danhSachThe[viTriHienTai].daThuoc = true;
    hienThiThe();
};

// 8. Tính năng thông minh: Tự động tìm thẻ chưa thuộc tiếp theo
document.getElementById("nut-on-tap").onclick = function () {
    for (let i = 1; i <= danhSachThe.length; i++) {
        let viTriTiepTheo = (viTriHienTai + i) % danhSachThe.length;
        if (danhSachThe[viTriTiepTheo].daThuoc == false) {
            viTriHienTai = viTriTiepTheo;
            dangLat = false;
            hienThiThe();
            return; // Dừng vòng lặp ngay khi tìm thấy
        }
    }
    alert("Chúc mừng! Bạn đã thuộc hết tất cả các thẻ!");
};

// 9. Thêm thẻ mới vào mảng
document.getElementById("nut-them").onclick = function () {
    let matTruocMoi = document.getElementById("nhap-mat-truoc").value;
    let matSauMoi = document.getElementById("nhap-mat-sau").value;

    if (matTruocMoi == "" || matSauMoi == "") {
        alert("Vui lòng nhập đầy đủ cả mặt trước và mặt sau!");
        return;
    }

    // Dùng hàm push() để thêm phần tử mới vào cuối mảng
    danhSachThe.push({
        matTruoc: matTruocMoi,
        matSau: matSauMoi,
        daThuoc: false
    });

    // Xóa trống ô nhập và nhảy tới thẻ vừa tạo
    document.getElementById("nhap-mat-truoc").value = "";
    document.getElementById("nhap-mat-sau").value = "";
    viTriHienTai = danhSachThe.length - 1;
    dangLat = false;
    hienThiThe();
};

// Khởi chạy lần đầu khi mở trang
hienThiThe();