const menuLinks = document.querySelectorAll('.menu li a');
const sections = document.querySelectorAll('.content-section');
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2500);
}

menuLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    menuLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');

    const page = link.dataset.page;
    sections.forEach((section) => {
      section.hidden = section.dataset.page !== page;
    });
  });
});

document.querySelectorAll('.sub-links a').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    showToast(`Đang mở bài tập con: ${link.textContent}`);
  });
});

document.querySelectorAll('.ad-item').forEach((button) => {
  button.addEventListener('click', () => {
    showToast(`Bạn đã chọn ${button.dataset.ad}`);
  });
});
