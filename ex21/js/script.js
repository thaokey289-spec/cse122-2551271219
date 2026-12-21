const contentData = {
  html: `
    <section class="content-section" aria-labelledby="section-heading">
      <h2 class="section-title" id="section-heading">Bài tập HTML cơ bản</h2>
      <nav class="sub-links" aria-label="Liên kết bài tập con">
        <ul>
          <li><a href="#">Đảo chuỗi</a></li>
          <li><a href="#">Phân tích chuỗi</a></li>
          <li><a href="#">Tìm và thay thế</a></li>
        </ul>
      </nav>
      <p class="intro-text">Thiết kế trang web có nội dung như sau:</p>
      <div class="center-box">
        <p class="org-name">Trung Tâm Tin học – ĐH KHTN</p>
        <p class="welcome-text">Chào mừng các bạn đến với ngôn ngữ HTML</p>
      </div>
    </section>
  `,
  js: `
    <section class="content-section" aria-labelledby="section-heading">
      <h2 class="section-title" id="section-heading">Ngôn ngữ JavaScript</h2>
      <p class="intro-text">Tổng hợp bài tập biến, hàm, điều kiện, vòng lặp và xử lý sự kiện DOM.</p>
    </section>
  `,
  'js-obj': `
    <section class="content-section" aria-labelledby="section-heading">
      <h2 class="section-title" id="section-heading">Các đối tượng trong JavaScript</h2>
      <p class="intro-text">Thực hành với String, Math, Date, Array, Object và thao tác dữ liệu.</p>
    </section>
  `,
  css: `
    <section class="content-section" aria-labelledby="section-heading">
      <h2 class="section-title" id="section-heading">CSS và bố cục hiện đại</h2>
      <p class="intro-text">Bố cục CSS Grid Areas, biến :root, dark mode, aspect-ratio và responsive @media.</p>
    </section>
  `
};

const menuLinks = document.querySelectorAll('.menu li a');
const mainContent = document.getElementById('main-content');

menuLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    menuLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');

    const page = link.dataset.page;
    if (contentData[page]) {
      mainContent.innerHTML = contentData[page];
    }
  });
});