// Supabase 프로젝트 연결 설정
const SUPABASE_URL = 'https://dmnhatbxezftjtyuzmvl.supabase.co';
const SUPABASE_KEY = 'sb_publishable_eNjBd7u8n05xQhulw56YfA_Ddd4Rg4-';

// 전역 연결 변수 이름을 db로 생성
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// 페이지 로드 시 shop_products 상품 수 조회 및 연결 테스트
document.addEventListener('DOMContentLoaded', async () => {
  try {
    const { count, error } = await db
      .from('shop_products')
      .select('*', { count: 'exact', head: true });

    if (error) {
      throw error;
    }

    console.log(`연결 성공: 상품 ${count}개`);
  } catch (err) {
    console.error(err.message || err);
  }
});
