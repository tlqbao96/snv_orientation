'use strict';

const root = document.documentElement;
const menuButton = document.getElementById('menuButton');
const mainNav = document.getElementById('mainNav');
const menuIcon = menuButton?.querySelector('use');
const backToTop = document.getElementById('backToTop');
const readingProgress = document.getElementById('readingProgress');
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2200);
}

function closeMenu() {
  if (!mainNav || !menuButton) return;
  mainNav.classList.remove('open');
  document.body.classList.remove('nav-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Mở menu');
  if (menuIcon) menuIcon.setAttribute('href', '#i-menu');
}

menuButton?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  document.body.classList.toggle('nav-open', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Đóng menu' : 'Mở menu');
  if (menuIcon) menuIcon.setAttribute('href', isOpen ? '#i-x' : '#i-menu');
});

mainNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
window.addEventListener('resize', () => { if (window.innerWidth > 860) closeMenu(); });

// Đồng hồ đếm ngược đến 08:00 ngày khai giảng, theo múi giờ Việt Nam.
const launchDate = new Date('2026-07-18T08:00:00+07:00').getTime();
const countdownParts = {
  days: document.getElementById('days'),
  hours: document.getElementById('hours'),
  minutes: document.getElementById('minutes'),
  seconds: document.getElementById('seconds')
};
const countdownNote = document.getElementById('countdownNote');

function setCountdownValue(element, value) {
  if (element) element.textContent = String(value).padStart(2, '0');
}

function updateCountdown() {
  const distance = launchDate - Date.now();
  if (distance <= 0) {
    Object.values(countdownParts).forEach(item => setCountdownValue(item, 0));
    if (countdownNote) countdownNote.textContent = 'Khóa học đã khai giảng';
    return;
  }
  const day = 1000 * 60 * 60 * 24;
  const hour = 1000 * 60 * 60;
  const minute = 1000 * 60;
  setCountdownValue(countdownParts.days, Math.floor(distance / day));
  setCountdownValue(countdownParts.hours, Math.floor((distance % day) / hour));
  setCountdownValue(countdownParts.minutes, Math.floor((distance % hour) / minute));
  setCountdownValue(countdownParts.seconds, Math.floor((distance % minute) / 1000));
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

// Hiệu ứng xuất hiện khi cuộn.
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach(element => revealObserver.observe(element));
} else {
  revealElements.forEach(element => element.classList.add('visible'));
}

// Thanh tiến độ đọc, nút về đầu trang và menu đang hoạt động.
const trackedSections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.main-nav a')];

function onScroll() {
  const scrollTop = window.scrollY;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (readingProgress) readingProgress.style.width = `${scrollable > 0 ? (scrollTop / scrollable) * 100 : 0}%`;
  backToTop?.classList.toggle('show', scrollTop > 600);

  let currentSection = '';
  trackedSections.forEach(section => {
    if (scrollTop >= section.offsetTop - 160) currentSection = section.id;
  });
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Điều chỉnh cỡ chữ trong phạm vi dễ đọc.
let fontSize = Number(localStorage.getItem('courseFontSize')) || 16;
function applyFontSize() {
  root.style.setProperty('--base-size', `${fontSize}px`);
  localStorage.setItem('courseFontSize', String(fontSize));
}
applyFontSize();

document.querySelectorAll('[data-font]').forEach(button => {
  button.addEventListener('click', () => {
    const action = button.dataset.font;
    if (action === 'up') fontSize = Math.min(19, fontSize + 1);
    if (action === 'down') fontSize = Math.max(14, fontSize - 1);
    if (action === 'reset') fontSize = 16;
    applyFontSize();
    showToast(`Cỡ chữ: ${fontSize}px`);
  });
});

// Sao chép địa chỉ lớp học.
document.getElementById('copyAddress')?.addEventListener('click', async () => {
  const address = 'Phòng 301, Khu 3, Đại học Cần Thơ, số 1 đường Lý Tự Trọng';
  try {
    await navigator.clipboard.writeText(address);
    showToast('Đã sao chép địa chỉ.');
  } catch (error) {
    const field = document.createElement('textarea');
    field.value = address;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    document.execCommand('copy');
    field.remove();
    showToast('Đã sao chép địa chỉ.');
  }
});

document.getElementById('printPage')?.addEventListener('click', () => window.print());
