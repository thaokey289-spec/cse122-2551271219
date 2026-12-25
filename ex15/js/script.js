const elPhepTinh = document.getElementById("phep-tinh");
const elKetQua = document.getElementById("ket-qua");
const buttons = document.querySelectorAll(".nut");

const TOAN_TU = ["+", "-", "*", "/", "%"];
let bieuThuc = "";
let vuaTinhXong = false;

function laToanTu(kyTu) {
  return TOAN_TU.includes(kyTu);
}

function hienThiBieuThuc(str) {
  return str
    .replaceAll("*", " × ")
    .replaceAll("/", " ÷ ")
    .replaceAll("+", " + ")
    .replaceAll("-", " − ")
    .trim();
}

function tinhAnToan(expr) {
  const s = expr.replace(/\s+/g, "");
  if (!s) throw new Error("Biểu thức trống");
  if (!/^[0-9+\-*/().%]+$/.test(s)) {
    throw new Error("Biểu thức không hợp lệ");
  }
  if (/[+\-*/]$/.test(s) || s.endsWith("(")) {
    throw new Error("Biểu thức chưa hoàn chỉnh");
  }

  let i = 0;

  function docBieuThuc() {
    let giaTri = docSoHang();
    while (s[i] === "+" || s[i] === "-") {
      const phep = s[i++];
      const phai = docSoHang();
      giaTri = phep === "+" ? giaTri + phai : giaTri - phai;
    }
    return giaTri;
  }

  function docSoHang() {
    let giaTri = docThuaSo();
    while (s[i] === "*" || s[i] === "/") {
      const phep = s[i++];
      const phai = docThuaSo();
      if (phep === "/") {
        if (phai === 0) throw new Error("Không thể chia cho 0");
        giaTri /= phai;
      } else {
        giaTri *= phai;
      }
    }
    return giaTri;
  }

  function docThuaSo() {
    if (s[i] === "+") {
      i++;
      return docThuaSo();
    }
    if (s[i] === "-") {
      i++;
      return -docThuaSo();
    }
    let giaTri = docNguyenTo();
    if (s[i] === "%") {
      i++;
      giaTri /= 100;
    }
    return giaTri;
  }

  function docNguyenTo() {
    if (s[i] === "(") {
      i++;
      const giaTri = docBieuThuc();
      if (s[i] !== ")") throw new Error("Thiếu dấu đóng ngoặc");
      i++;
      return giaTri;
    }
    const batDau = i;
    while (i < s.length && /[0-9.]/.test(s[i])) i++;
    if (batDau === i) throw new Error("Biểu thức không hợp lệ");
    const so = Number(s.slice(batDau, i));
    if (Number.isNaN(so)) throw new Error("Biểu thức không hợp lệ");
    return so;
  }

  const kq = docBieuThuc();
  if (i < s.length) throw new Error("Biểu thức không hợp lệ");
  if (!isFinite(kq)) throw new Error("Lỗi phép tính");
  return Number.isInteger(kq) ? kq : parseFloat(kq.toFixed(6));
}

function hienThiKetQua(macDinh = "0") {
  elKetQua.classList.remove("loi");
  elKetQua.textContent = macDinh;
}

function xuLyXoa() {
  bieuThuc = "";
  vuaTinhXong = false;
  elPhepTinh.textContent = "";
  hienThiKetQua();
}

function xuLyBang() {
  if (!bieuThuc) return;
  const bieuThucGoc = bieuThuc;
  try {
    const ketQua = tinhAnToan(bieuThucGoc);
    elPhepTinh.textContent = hienThiBieuThuc(bieuThucGoc) + " =";
    hienThiKetQua(String(ketQua));
    bieuThuc = String(ketQua);
    vuaTinhXong = true;
  } catch (err) {
    elPhepTinh.textContent = hienThiBieuThuc(bieuThucGoc);
    elKetQua.classList.add("loi");
    elKetQua.textContent = err.message || "Lỗi";
    bieuThuc = "";
    vuaTinhXong = false;
  }
}

function xuLyNhap(value) {
  if (vuaTinhXong) {
    if (laToanTu(value)) {
      elPhepTinh.textContent = hienThiBieuThuc(bieuThuc);
    } else {
      bieuThuc = "";
      elPhepTinh.textContent = "";
    }
    vuaTinhXong = false;
  }

  if (elKetQua.classList.contains("loi")) {
    hienThiKetQua();
  }

  const cuoi = bieuThuc.slice(-1);
  if (laToanTu(value)) {
    const choPhepDauAm = value === "-" && (bieuThuc === "" || cuoi === "(");
    if (!choPhepDauAm && (bieuThuc === "" || laToanTu(cuoi) || cuoi === "(")) return;
  }

  if (value === ")") {
    const mo = (bieuThuc.match(/\(/g) || []).length;
    const dong = (bieuThuc.match(/\)/g) || []).length;
    if (bieuThuc === "" || dong >= mo || cuoi === "(" || ["+", "-", "*", "/"].includes(cuoi)) {
      return;
    }
  }

  bieuThuc += value;
  elPhepTinh.textContent = hienThiBieuThuc(bieuThuc);
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const { action, value } = btn.dataset;
    if (action === "clear") {
      xuLyXoa();
    } else if (action === "equals") {
      xuLyBang();
    } else if (value) {
      xuLyNhap(value);
    }
  });
});

document.addEventListener("keydown", (event) => {
  const phim = event.key;
  const laPhimNhap = /^[0-9]$/.test(phim) || ["+", "-", "*", "/", "%", "(", ")", "."].includes(phim);

  if (laPhimNhap) {
    xuLyNhap(phim);
    event.preventDefault();
  } else if (phim === "Enter" || phim === "=") {
    xuLyBang();
    event.preventDefault();
  } else if (phim === "Escape" || phim === "c" || phim === "C") {
    xuLyXoa();
    event.preventDefault();
  }
});
