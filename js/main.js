/* =========================================================
   MELLOW BEAN — main.js
   1. 헤더: 스크롤하면 배경 표시
   2. 모바일 메뉴 열기/닫기
   3. 인트로 타이핑
   4. 스크롤 등장 효과
   ========================================================= */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. 헤더 ---------- */
const header = document.getElementById('siteHeader');

function updateHeader() {
  header.classList.toggle('is-scrolled', window.scrollY > 40);
}

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

/* ---------- 2. 모바일 메뉴 ---------- */
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelectorAll('.site-nav a');

function setMenu(open) {
  header.classList.toggle('is-open', open);
  document.body.classList.toggle('is-locked', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
}

navToggle.addEventListener('click', () => {
  setMenu(!header.classList.contains('is-open'));
});

// 메뉴 항목을 누르면 닫기
navLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));

// ESC 키로 닫기
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && header.classList.contains('is-open')) setMenu(false);
});

// 태블릿 이상으로 화면이 커지면 닫기
window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => {
  if (e.matches) setMenu(false);
});

/* ---------- 3. 인트로 타이핑 ---------- */
const typingEl = document.getElementById('heroTyping');
const typingText = typingEl.dataset.text;
const TYPING_START = 1300; // 로고 페이드인(0.5s 지연 + 0.8s)이 끝난 뒤 시작
const TYPING_SPEED = 90;   // 글자당 ms

function startTyping() {
  const chars = Array.from(typingText);
  let index = 0;

  const timer = setInterval(() => {
    index += 1;
    typingEl.textContent = chars.slice(0, index).join('');
    if (index >= chars.length) clearInterval(timer);
  }, TYPING_SPEED);
}

if (prefersReducedMotion) {
  typingEl.textContent = typingText;
} else {
  setTimeout(startTyping, TYPING_START);
}

/* ---------- 4. 스크롤 등장 효과 ---------- */
const STAGGER = 0.12; // 나란한 요소 사이 간격 (초)

// 여러 개가 나란한 요소는 순서대로 지연 시간 부여
document.querySelectorAll('[data-reveal-group]').forEach((group) => {
  Array.from(group.children).forEach((child, i) => {
    child.style.transitionDelay = `${i * STAGGER}s`;
  });
});

const revealTargets = document.querySelectorAll('[data-reveal], [data-reveal-group]');

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealTargets.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // 한 번 나타나면 다시 숨기지 않음
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  revealTargets.forEach((el) => observer.observe(el));
}
