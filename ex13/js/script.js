function layTenAnhSo(chuSo) {
  return "images/0" + chuSo + ".gif";
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  document.getElementById("gio-chuc").src = layTenAnhSo(Math.floor(gio / 10));
  document.getElementById("gio-dv").src = layTenAnhSo(gio % 10);
  document.getElementById("phut-chuc").src = layTenAnhSo(Math.floor(phut / 10));
  document.getElementById("phut-dv").src = layTenAnhSo(phut % 10);
  document.getElementById("giay-chuc").src = layTenAnhSo(Math.floor(giay / 10));
  document.getElementById("giay-dv").src = layTenAnhSo(giay % 10);

  document
    .getElementById("dong-ho")
    .setAttribute("aria-label", "Đồng hồ số chỉ " + gio + " giờ " + phut + " phút " + giay + " giây");

  const elLoiChao = document.getElementById("loi-chao");
  if (gio < 12) {
    elLoiChao.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    elLoiChao.textContent = "Chào buổi chiều!";
  } else {
    elLoiChao.textContent = "Chào buổi tối!";
  }
}

capNhat();
setInterval(capNhat, 1000);