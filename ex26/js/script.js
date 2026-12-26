const frmClb = document.getElementById('frmClb');
const ketQua = document.getElementById('ketQua');

frmClb.addEventListener('submit', function (e) {
  e.preventDefault();

  if (!frmClb.checkValidity()) {
    return;
  }

  const hoTen = document.getElementById('hoTen').value.trim();
  const maSv = document.getElementById('maSv').value.trim();
  const lop = document.getElementById('lop').value;
  const kn = document.querySelector('input[name="kn"]:checked').value;

  ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kn}`;
  ketQua.classList.remove('d-none');
});

frmClb.addEventListener('reset', function () {
  ketQua.classList.add('d-none');
});