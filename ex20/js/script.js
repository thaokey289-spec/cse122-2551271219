const buttons = document.querySelectorAll(".thanh-nut .btn");
const targetImg = document.getElementById("anh-hieu-ung");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
      targetImg.classList.remove(b.dataset.fx);
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
    targetImg.classList.add(btn.dataset.fx);
  });
});