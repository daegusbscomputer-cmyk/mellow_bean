-- =========================================================
-- MELLOW BEAN — 페이지 넘김 테스트용 메뉴 (선택 사항)
--
-- 한 페이지에 12개까지 보이므로, 이 파일로 테스트 메뉴 10개를 넣으면
-- 기존 4개 + 10개 = 14개 → 사이트에 [1] [2] 페이지 버튼이 생깁니다.
--
-- 테스트 메뉴는 sort_order 를 100 이상으로 넣어 기존 메뉴 뒤에 오고,
-- 맨 아래 [테스트 메뉴 지우기] 로 한 번에 지울 수 있습니다.
-- 사진은 기존 사진을 돌려 씁니다.
-- =========================================================


-- [테스트 메뉴 넣기] ---------------------------------------
insert into menus (name_ko, name_en, price, description, image_path, sort_order) values
  ('아메리카노',     'Americano',        4500, '산뜻한 산미와 깔끔한 끝맛의 기본 커피',      'images/cafe-latte.jpg',       101),
  ('바닐라라떼',     'Vanilla Latte',    6000, '달콤한 바닐라 향의 부드러운 라떼',           'images/cafe-latte.jpg',       102),
  ('핸드드립',       'Hand Drip',        6500, '그날의 원두를 한 잔씩 천천히 내린 커피',     'images/pour-over-coffee.jpg', 103),
  ('플랫화이트',     'Flat White',       5800, '진한 에스프레소와 얇은 우유 거품',           'images/latte-cookie-set.jpg', 104),
  ('자몽에이드',     'Grapefruit Ade',   6500, '쌉싸름하고 상큼한 자몽 에이드',              'images/lemon-ade.jpg',        105),
  ('청포도에이드',   'Green Grape Ade',  6500, '청포도의 달콤함과 탄산의 청량함',            'images/lemon-ade.jpg',        106),
  ('딸기 스무디',    'Strawberry Smoothie', 7000, '생딸기를 듬뿍 갈아 만든 스무디',         'images/strawberry-latte.jpg', 107),
  ('초코 티라미수',  'Choco Tiramisu',   7500, '초콜릿을 더한 진한 티라미수',                'images/tiramisu.jpg',         108),
  ('라떼 & 쿠키 세트', 'Latte & Cookie', 8000, '카페라떼와 수제 초코칩 쿠키 세트',          'images/latte-cookie-set.jpg', 109),
  ('오늘의 쿠키',    'Daily Cookie',     3000, '매일 아침 굽는 수제 쿠키',                   'images/latte-cookie-set.jpg', 110);


-- [확인] --------------------------------------------------
select sort_order, name_ko, price, is_active from menus order by sort_order;


-- [테스트 메뉴 지우기] — 테스트가 끝나면 이 블록만 실행 -------
-- delete from menus where sort_order >= 100;
