// script.js

document.addEventListener('DOMContentLoaded', () => {
  // ========== Плавный скролл с учётом sticky header ==========
  const headerHeight = document.querySelector('.nav').offsetHeight;
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        const topPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight - 10;
        window.scrollTo({
          top: topPosition,
          behavior: 'smooth'
        });
      }
    });
    
  });

  // ========== Аккордеон для фактов ==========
  document.querySelectorAll('.fact-header').forEach(header => {
    header.addEventListener('click', () => {
      const parent = header.parentElement;
      // Закрываем все остальные открытые
      document.querySelectorAll('.fact-item.open').forEach(item => {
        if (item !== parent) {
          item.classList.remove('open');
          item.querySelector('.fact-header').setAttribute('aria-expanded', 'false');
        }
      });
      // Переключаем текущий
      parent.classList.toggle('open');
      const expanded = parent.classList.contains('open');
      header.setAttribute('aria-expanded', expanded);
    });
  });

  // ========== Обратный отсчёт до "конца света" (31 декабря 2026, 23:59:59) ==========
  const countdownDate = new Date('2026-05-19T20:00:00').getTime();
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = countdownDate - now;
    if (distance < 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      return;
    }
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ========== Пасхалка: тройной клик на заголовок ==========
  const mainTitle = document.getElementById('mainTitle');
  let clickCounter = 0;
  let clickTimer;

  mainTitle.addEventListener('click', () => {
    clickCounter++;
    if (clickCounter === 1) {
      clickTimer = setTimeout(() => {
        clickCounter = 0;
      }, 1000); // сброс через 1 секунду
    }
    if (clickCounter === 3) {
      clearTimeout(clickTimer);
      clickCounter = 0;
      // Запускаем удар метеорита
      document.body.classList.add('meteor-impact');
      // Дополнительная вибрация (если доступен API)
      if (window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate([200, 100, 200]);
      }
      // Убираем эффект через 3 секунды
      setTimeout(() => {
        document.body.classList.remove('meteor-impact');
      }, 3000);
    }
  });
});