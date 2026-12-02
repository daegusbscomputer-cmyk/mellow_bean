/* =========================================================
   MELLOW BEAN — menu.js
   1. Supabase의 menus 표에서 판매 중인 메뉴 불러오기
   2. 메뉴 카드 그리기 (한 페이지 12개)
   3. 페이지 번호
   4. 메뉴 상세 팝업
   ========================================================= */

(() => {
  const PAGE_SIZE = 12;   // 한 페이지에 보여줄 메뉴 수
  const STAGGER = 0.12;   // 카드가 하나씩 나타나는 간격 (초)

  const config = window.MELLOW_CONFIG || {};
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const section = document.getElementById('menu');
  const grid = document.getElementById('menuGrid');
  const statusEl = document.getElementById('menuStatus');
  const pagination = document.getElementById('menuPagination');

  let menus = [];
  let currentPage = 1;

  /* ---------- 공통 도구 ---------- */
  const formatPrice = (price) => Number(price).toLocaleString('ko-KR');

  // DB에서 온 글자는 innerHTML 대신 textContent로만 넣는다 (보안)
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function showStatus(message) {
    statusEl.textContent = message;
    statusEl.hidden = false;
  }

  /* ---------- 1. 메뉴 불러오기 ---------- */
  async function loadMenus() {
    const { supabaseUrl, supabaseKey } = config;

    if (!supabaseUrl || !supabaseKey || supabaseKey === 'YOUR_PUBLISHABLE_KEY') {
      showStatus('메뉴를 불러올 수 없어요. (관리자: js/config.js에 Supabase 키를 넣어 주세요)');
      console.warn('[MELLOW BEAN] js/config.js 의 supabaseKey 가 설정되지 않았습니다.');
      return;
    }

    const query = new URLSearchParams({
      select: 'id,name_ko,name_en,price,description,image_path',
      is_active: 'eq.true',
      order: 'sort_order.asc,id.asc',
    });

    try {
      const res = await fetch(`${supabaseUrl}/rest/v1/menus?${query}`, {
        headers: { apikey: supabaseKey },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status} — ${await res.text()}`);

      menus = await res.json();

      if (menus.length === 0) {
        showStatus('준비 중인 메뉴입니다.');
        return;
      }

      statusEl.hidden = true;
      renderPage(1, false);
    } catch (err) {
      console.error('[MELLOW BEAN] 메뉴를 불러오지 못했습니다:', err);
      showStatus('메뉴를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
    }
  }

  /* ---------- 2. 메뉴 카드 ---------- */
  function createCard(menu, index) {
    const card = el('li', 'menu-card');
    card.style.transitionDelay = `${index * STAGGER}s`;

    // 사진 + (마우스를 올리면 보이는) 한 줄 설명
    const media = el('div', 'menu-card__media');
    if (menu.image_path) {
      const img = el('img');
      img.src = menu.image_path;
      img.alt = `${menu.name_ko} 사진`;
      img.loading = 'lazy';
      img.addEventListener('error', () => media.classList.add('is-empty'));
      media.append(img);
    } else {
      media.classList.add('is-empty');
    }
    if (menu.description) media.append(el('p', 'menu-card__desc', menu.description));

    // 이름 · 영문 · 가격
    const info = el('div', 'menu-card__info');
    const names = el('div');
    const title = el('h3', 'menu-card__name');

    // 카드 전체를 누를 수 있게 만드는 버튼 (CSS에서 카드 전체로 늘림)
    const button = el('button', 'menu-card__open', menu.name_ko);
    button.type = 'button';
    button.setAttribute('aria-haspopup', 'dialog');
    button.addEventListener('click', () => openModal(menu));

    title.append(button);
    names.append(title, el('p', 'menu-card__en', menu.name_en));
    info.append(names, el('p', 'menu-card__price', formatPrice(menu.price)));

    card.append(media, info);
    return card;
  }

  // 새로 그린 카드에도 스크롤 등장 효과가 다시 재생되도록
  function replayReveal() {
    if (!grid.classList.contains('is-visible')) return; // 아직 화면 밖이면 main.js가 처리
    grid.classList.remove('is-visible');
    void grid.offsetWidth; // 브라우저가 '숨김 상태'를 한 번 그리게 함
    requestAnimationFrame(() => grid.classList.add('is-visible'));
  }

  function renderPage(page, scrollToTop) {
    const totalPages = Math.ceil(menus.length / PAGE_SIZE);
    currentPage = Math.min(Math.max(page, 1), totalPages);

    const start = (currentPage - 1) * PAGE_SIZE;
    const items = menus.slice(start, start + PAGE_SIZE);

    grid.replaceChildren(...items.map(createCard));
    replayReveal();
    renderPagination(totalPages);

    if (scrollToTop) section.scrollIntoView();
  }

  /* ---------- 3. 페이지 번호 ---------- */
  function pageButton(label, page, { current = false, disabled = false, ariaLabel } = {}) {
    const btn = el('button', 'pagination__btn', label);
    btn.type = 'button';
    btn.disabled = disabled;
    if (ariaLabel) btn.setAttribute('aria-label', ariaLabel);
    if (current) btn.setAttribute('aria-current', 'page');
    btn.addEventListener('click', () => {
      if (!current) renderPage(page, true);
    });
    return btn;
  }

  function renderPagination(totalPages) {
    if (totalPages <= 1) {
      pagination.hidden = true;
      pagination.replaceChildren();
      return;
    }

    const buttons = [
      pageButton('‹', currentPage - 1, { disabled: currentPage === 1, ariaLabel: '이전 페이지' }),
    ];
    for (let p = 1; p <= totalPages; p += 1) {
      buttons.push(pageButton(String(p), p, { current: p === currentPage, ariaLabel: `${p}페이지` }));
    }
    buttons.push(
      pageButton('›', currentPage + 1, { disabled: currentPage === totalPages, ariaLabel: '다음 페이지' })
    );

    pagination.replaceChildren(...buttons);
    pagination.hidden = false;
  }

  /* ---------- 4. 메뉴 상세 팝업 ---------- */
  const modal = document.getElementById('menuModal');
  const modalImg = document.getElementById('menuModalImage');
  const modalMedia = modalImg.parentElement;

  function openModal(menu) {
    modalMedia.classList.toggle('is-empty', !menu.image_path);
    if (menu.image_path) {
      modalImg.src = menu.image_path;
      modalImg.alt = `${menu.name_ko} 사진`;
    } else {
      modalImg.removeAttribute('src');
      modalImg.alt = '';
    }

    document.getElementById('menuModalName').textContent = menu.name_ko;
    document.getElementById('menuModalEn').textContent = menu.name_en;
    document.getElementById('menuModalPrice').textContent = formatPrice(menu.price);
    document.getElementById('menuModalDesc').textContent = menu.description || '';

    modal.classList.remove('is-closing');
    modal.showModal();
    modal.scrollTop = 0;
    document.body.classList.add('is-locked');
  }

  // 닫힐 때도 부드럽게 사라지도록 애니메이션이 끝난 뒤 닫기
  function closeModal() {
    if (!modal.open || modal.classList.contains('is-closing')) return;
    if (reducedMotion) {
      modal.close();
      return;
    }
    modal.classList.add('is-closing');
    const finish = () => {
      modal.classList.remove('is-closing');
      modal.close();
    };
    modal.addEventListener('animationend', finish, { once: true });
    setTimeout(() => modal.open && modal.classList.contains('is-closing') && finish(), 500);
  }

  modalImg.addEventListener('error', () => modalMedia.classList.add('is-empty'));
  document.getElementById('menuModalClose').addEventListener('click', closeModal);

  // 바깥(어두운 배경)을 누르면 닫기
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // ESC 키
  modal.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeModal();
  });

  modal.addEventListener('close', () => document.body.classList.remove('is-locked'));

  loadMenus();
})();
