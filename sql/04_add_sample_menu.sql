-- =========================================================
-- MELLOW BEAN — 가상 메뉴 1개 추가 (흑임자라떼)
--
-- 사진: images/black-sesame-latte.jpg (임시로 그린 샘플 이미지)
--
-- 사용법
--   1. Supabase → [SQL Editor] → [New query]
--   2. 아래 [추가] 블록을 복사해서 붙여넣고 [Run]
--   3. 사이트를 새로고침하면 메뉴 5번째 자리에 나타납니다.
-- =========================================================


-- [추가] --------------------------------------------------
insert into menus (name_ko, name_en, price, description, image_path, sort_order)
values (
  '흑임자라떼',
  'Black Sesame Latte',
  6500,
  '고소한 흑임자와 우유가 어우러진 담백한 라떼',
  'images/black-sesame-latte.jpg',
  5
);


-- [확인] --------------------------------------------------
select sort_order, name_ko, price, is_active, image_path
from menus
order by sort_order;


-- [되돌리기] — 이 가상 메뉴를 지우고 싶을 때만 실행 ----------
-- delete from menus where name_ko = '흑임자라떼';
