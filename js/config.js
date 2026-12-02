/* =========================================================
   MELLOW BEAN — Supabase 연결 설정
   ---------------------------------------------------------
   supabaseKey 에는 반드시 "공개용 키"만 넣으세요.
     - Supabase → Project Settings → API Keys
     - "Publishable key" (sb_publishable_ 로 시작)
       또는 Legacy 탭의 "anon public" 키
   절대 넣으면 안 되는 키: secret 키(sb_secret_…), service_role 키
   (공개용 키는 사이트에 노출돼도 괜찮도록 SQL 보안 설정으로
    '판매 중인 메뉴 읽기'만 허용해 두었습니다.)
   ========================================================= */

window.MELLOW_CONFIG = {
  supabaseUrl: 'https://dikcxpolwltyxyyqtrjv.supabase.co',
  supabaseKey: 'sb_publishable_wfDjnrkqBHWUbpJlvgCI0Q_YrG14j3k',
};
