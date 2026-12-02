-- =========================================================
-- MELLOW BEAN — 메뉴 테이블 만들기 (처음 한 번만 실행)
--
-- 사용법
--   1. Supabase 프로젝트 → 왼쪽 메뉴 [SQL Editor] → [New query]
--   2. 이 파일 내용을 전부 복사해서 붙여넣기
--   3. 오른쪽 아래 [Run] 클릭
--   4. "Success" 가 나오면 [Table Editor] → menus 에서 메뉴 4개 확인
--
-- 실수로 두 번 실행해도 표가 다시 만들어지거나
-- 메뉴가 중복으로 들어가지 않도록 작성되어 있습니다.
-- =========================================================


-- 1) 메뉴 표 만들기 -------------------------------------------
--    한 줄 = 메뉴 하나
create table if not exists menus (
  id          bigint generated always as identity primary key,
  name_ko     text    not null,              -- 메뉴 이름 (한글)   예: 카페라떼
  name_en     text    not null,              -- 메뉴 이름 (영문)   예: Cafe Latte
  price       integer not null,              -- 가격 (숫자만)      예: 5500
  description text,                          -- 한 줄 설명
  image_path  text,                          -- 사진 경로          예: images/cafe-latte.jpg
  sort_order  integer not null default 0,    -- 보이는 순서 (작은 숫자가 먼저)
  is_active   boolean not null default true, -- true = 판매 중 / false = 숨김
  created_at  timestamptz not null default now()
);


-- 2) 보안 설정 ------------------------------------------------
--    사이트 방문자는 '판매 중인 메뉴 읽기'만 가능.
--    추가·수정·삭제는 Supabase에 로그인한 관리자만 가능.
alter table menus enable row level security;

-- 방문자(anon)에게 표 '읽기'만 허용 (쓰기·수정·삭제 권한은 주지 않음)
-- 최근 Supabase는 새 표를 자동으로 공개하지 않으므로 꼭 필요합니다.
grant select on table menus to anon;

drop policy if exists "방문자는 판매 중인 메뉴만 볼 수 있음" on menus;
create policy "방문자는 판매 중인 메뉴만 볼 수 있음"
  on menus
  for select
  to anon
  using (is_active = true);


-- 3) 현재 사이트의 메뉴 4개 넣기 ------------------------------
--    표가 비어 있을 때만 들어갑니다.
insert into menus (name_ko, name_en, price, description, image_path, sort_order)
select *
from (values
  ('카페라떼',   'Cafe Latte',       5500, '고소한 우유와 에스프레소의 부드러운 조화', 'images/cafe-latte.jpg',       1),
  ('딸기라떼',   'Strawberry Latte', 6500, '직접 만든 딸기청으로 만든 달콤한 한 잔',   'images/strawberry-latte.jpg', 2),
  ('레몬에이드', 'Lemon Ade',        6000, '상큼한 레몬과 탄산의 청량함',             'images/lemon-ade.jpg',        3),
  ('티라미수',   'Tiramisu',         7000, '진한 에스프레소를 머금은 수제 티라미수',   'images/tiramisu.jpg',         4)
) as v(name_ko, name_en, price, description, image_path, sort_order)
where not exists (select 1 from menus);


-- 4) 결과 확인 ------------------------------------------------
select id, sort_order, name_ko, name_en, price, is_active
from menus
order by sort_order;
