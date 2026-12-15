// 手機版導覽選單
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  menuToggle.textContent = navLinks.classList.contains('open') ? '×' : '☰';
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.textContent = '☰';
  });
});

// 跨年倒數：台灣時間 2027/01/01 00:00
const targetTime = new Date('2027-01-01T00:00:00+08:00').getTime();
const pad = n => String(n).padStart(2, '0');
function updateCountdown() {
  const distance = targetTime - Date.now();
  const note = document.getElementById('countdownNote');
  if (distance <= 0) {
    ['days', 'hours', 'minutes', 'seconds'].forEach(id => document.getElementById(id).textContent = '00');
    note.textContent = '2027 新年快樂！';
    return;
  }
  document.getElementById('days').textContent = pad(Math.floor(distance / 86400000));
  document.getElementById('hours').textContent = pad(Math.floor(distance % 86400000 / 3600000));
  document.getElementById('minutes').textContent = pad(Math.floor(distance % 3600000 / 60000));
  document.getElementById('seconds').textContent = pad(Math.floor(distance % 60000 / 1000));
}
updateCountdown();
setInterval(updateCountdown, 1000);
