const button = document.getElementById('ignite');
const lighter = document.getElementById('lighter');
const message = document.getElementById('message');
const hint = document.getElementById('hint');
let isLit = false;
let hasLaunched = false;

button.addEventListener('click', () => {
  if (hasLaunched) return;

  // Chuyển toàn bộ trang web sang chế độ toàn màn hình ngay từ thao tác nhấn.
  // Trình duyệt chỉ cho phép yêu cầu fullscreen bên trong tương tác của người dùng.
  const page = document.documentElement;
  if (!document.fullscreenElement) {
    const enterFullscreen = page.requestFullscreen || page.webkitRequestFullscreen;
    if (enterFullscreen) {
      try {
        const result = enterFullscreen.call(page);
        if (result && typeof result.catch === 'function') result.catch(() => {});
      } catch (_) { /* Nếu trình duyệt không hỗ trợ, website vẫn chạy bình thường. */ }
    }
  }
  isLit = true;
  lighter.classList.add('lit');
  message.classList.add('show');
  hint.textContent = 'một chút ánh sáng dành cho em';
  button.setAttribute('aria-label', 'Ánh sáng đang mở ra');

  // Giữ khoảnh khắc ngọn lửa một chút rồi mở ra thiên hà.
  hasLaunched = true;
  window.setTimeout(() => {
    document.body.classList.add('intro-started');
    if (typeof window.startGalaxyIntro === 'function') {
      window.startGalaxyIntro();
    } else {
      // Module Three.js có thể tải chậm; thử lại sau khi đã sẵn sàng.
      const waitForGalaxy = window.setInterval(() => {
        if (typeof window.startGalaxyIntro === 'function') {
          window.clearInterval(waitForGalaxy);
          window.startGalaxyIntro();
        }
      }, 100);
      window.setTimeout(() => window.clearInterval(waitForGalaxy), 10000);
    }
  }, 1700);
});
