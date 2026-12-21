const elPhepTinh = document.getElementById("phep-tinh");
const elKetQua = document.getElementById("ket-qua");
const buttons = document.querySelectorAll(".nut");

let bieuThuc = "";

function hienThiBieuThuc(str) {
  return str
    .replaceAll("*", " × ")
    .replaceAll("/", " ÷ ")
    .replaceAll("+", " + ")
    .replaceAll("-", " − ")
    .trim();
}

function tinhAnToan(expr) {
  if (!/^[0-9+\-*/().\s]+$/.test(expr)) {
    throw new Error("Biểu thức không hợp lệ");
  }
  const fn = new Function("return (" + expr + ")");
  const kq = fn();
  if (typeof kq !== "number" || !isFinite(kq)) {
    throw new Error("Lỗi phép tính");
  }
  return Number.isInteger(kq) ? kq : parseFloat(kq.toFixed(6));
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (action === "clear") {
      bieuThuc = "";
      elPhepTinh.textContent = "";
      elKetQua.textContent = "0";
      return;
    }

    if (action === "equals") {
      if (!bieuThuc) return;
      try {
        const ketQua = tinhAnToan(bieuThuc);
        elKetQua.textContent = ketQua;
        bieuThuc = String(ketQua);
      } catch (err) {
        elKetQua.textContent = "Lỗi";
        bieuThuc = "";
      }
      return;
    }

    if (value) {
      bieuThuc += value;
      elPhepTinh.textContent = hienThiBieuThuc(bieuThuc);
    }
  });
});