let danhSachViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, ten: "Làm bài tập CSS Grid", done: false },
  { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

const formNhap = document.getElementById("form-nhap");
const oNhap = document.getElementById("o-nhap");
const ulDanhSach = document.getElementById("danh-sach");
const chanTrang = document.getElementById("chan-trang");

function capNhatBoDem() {
  const soViecConLai = danhSachViec.filter((viec) => !viec.done).length;
  chanTrang.textContent = `Còn ${soViecConLai} việc chưa hoàn thành`;
}

function renderDanhSach() {
  ulDanhSach.innerHTML = "";

  danhSachViec.forEach((viec) => {
    const li = document.createElement("li");
    if (viec.done) {
      li.classList.add("done");
    }

    const mucTrai = document.createElement("div");
    mucTrai.className = "muc-trai";

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";
    oKiem.textContent = viec.done ? "✓" : "";

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    mucTrai.appendChild(oKiem);
    mucTrai.appendChild(tenViec);

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    li.addEventListener("click", () => {
      viec.done = !viec.done;
      renderDanhSach();
    });

    nutXoa.addEventListener("click", (e) => {
      e.stopPropagation();
      danhSachViec = danhSachViec.filter((item) => item.id !== viec.id);
      renderDanhSach();
    });

    li.appendChild(mucTrai);
    li.appendChild(nutXoa);
    ulDanhSach.appendChild(li);
  });

  capNhatBoDem();
}

formNhap.addEventListener("submit", (e) => {
  e.preventDefault();
  const tenMoi = oNhap.value.trim();
  if (!tenMoi) return;

  danhSachViec.push({
    id: Date.now(),
    ten: tenMoi,
    done: false
  });

  oNhap.value = "";
  oNhap.focus();
  renderDanhSach();
});

renderDanhSach();