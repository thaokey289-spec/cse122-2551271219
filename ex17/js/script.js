const form = document.getElementById("form-dang-ky");
const fullnameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm-password");
const thongBaoChung = document.getElementById("thong-bao-chung");

const tbFullname = document.getElementById("tb-fullname");
const tbEmail = document.getElementById("tb-email");
const tbPassword = document.getElementById("tb-password");
const tbConfirm = document.getElementById("tb-confirm");

function datTrangThai(input, tbEl, hopLe, thongDiep) {
  input.classList.remove("loi", "ok");
  tbEl.classList.remove("tb-loi", "tb-ok");

  if (hopLe) {
    input.classList.add("ok");
    tbEl.classList.add("tb-ok");
    tbEl.textContent = "✓ " + thongDiep;
  } else {
    input.classList.add("loi");
    tbEl.classList.add("tb-loi");
    tbEl.textContent = "✗ " + thongDiep;
  }
}

function kiemTraHoTen() {
  const val = fullnameInput.value.trim();
  if (val.length < 2) {
    datTrangThai(
      fullnameInput,
      tbFullname,
      false,
      "Họ và tên không được để trống (tối thiểu 2 ký tự)."
    );
    return false;
  }
  datTrangThai(fullnameInput, tbFullname, true, "Hợp lệ.");
  return true;
}

function kiemTraEmail() {
  const val = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!val) {
    datTrangThai(emailInput, tbEmail, false, "Email không được để trống.");
    return false;
  }
  if (!emailRegex.test(val)) {
    datTrangThai(
      emailInput,
      tbEmail,
      false,
      "Email không hợp lệ (ví dụ: an.nv@tlu.edu.vn)."
    );
    return false;
  }
  datTrangThai(emailInput, tbEmail, true, "Hợp lệ.");
  return true;
}

function kiemTraMatKhau() {
  const val = passwordInput.value;
  if (val.length < 6) {
    datTrangThai(
      passwordInput,
      tbPassword,
      false,
      "Mật khẩu phải có ít nhất 6 ký tự."
    );
    return false;
  }
  datTrangThai(passwordInput, tbPassword, true, "Hợp lệ.");
  return true;
}

function kiemTraXacNhanMatKhau() {
  const pass = passwordInput.value;
  const confirm = confirmInput.value;
  if (!confirm) {
    datTrangThai(
      confirmInput,
      tbConfirm,
      false,
      "Vui lòng xác nhận mật khẩu."
    );
    return false;
  }
  if (confirm !== pass) {
    datTrangThai(
      confirmInput,
      tbConfirm,
      false,
      "Mật khẩu xác nhận không khớp."
    );
    return false;
  }
  datTrangThai(confirmInput, tbConfirm, true, "Hợp lệ.");
  return true;
}

fullnameInput.addEventListener("input", kiemTraHoTen);
emailInput.addEventListener("input", kiemTraEmail);
passwordInput.addEventListener("input", () => {
  kiemTraMatKhau();
  if (confirmInput.value.length > 0) {
    kiemTraXacNhanMatKhau();
  }
});
confirmInput.addEventListener("input", kiemTraXacNhanMatKhau);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const okTen = kiemTraHoTen();
  const okEmail = kiemTraEmail();
  const okPass = kiemTraMatKhau();
  const okConfirm = kiemTraXacNhanMatKhau();

  thongBaoChung.classList.remove("loi", "ok");

  if (okTen && okEmail && okPass && okConfirm) {
    thongBaoChung.classList.add("ok");
    thongBaoChung.textContent = "✓ Đăng ký hợp lệ! Dữ liệu sẵn sàng gửi.";
  } else {
    thongBaoChung.classList.add("loi");
    thongBaoChung.textContent = "✗ Vui lòng kiểm tra lại các trường báo lỗi.";
  }
});