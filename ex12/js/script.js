function capNhatLoiChao() {
  const gio = new Date().getHours();
  const elLoiChao = document.getElementById("loi-chao");
  if (gio < 12) {
    elLoiChao.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    elLoiChao.textContent = "Chào buổi chiều!";
  } else {
    elLoiChao.textContent = "Chào buổi tối!";
  }
}

function inLich(ngay, thang, nam) {
  const date = new Date(nam, thang - 1, ngay);
  if (
    date.getFullYear() !== nam ||
    date.getMonth() !== thang - 1 ||
    date.getDate() !== ngay
  ) {
    alert("Ngày tháng năm không hợp lệ!");
    return;
  }

  const thu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(date);
  document.getElementById("hien-nam").textContent = nam;
  document.getElementById("hien-thang").textContent = "Tháng " + thang;
  document.getElementById("hien-ngay").textContent = ngay;
  document.getElementById("hien-thu").textContent = thu;
}

document.getElementById("form-lich").addEventListener("submit", function (event) {
  event.preventDefault();
  const ngay = parseInt(document.getElementById("nhap-ngay").value, 10);
  const thang = parseInt(document.getElementById("nhap-thang").value, 10);
  const nam = parseInt(document.getElementById("nhap-nam").value, 10);
  inLich(ngay, thang, nam);
});

capNhatLoiChao();
inLich(24, 12, 2026);