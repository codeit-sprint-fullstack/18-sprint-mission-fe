// 공통 api 함수 선언
const BASE_URL = "https://panda-market-api-crud.vercel.app";

// 공통 api 비동기 함수 선언
export async function api(endpoint, options = {}) {
  // 서버에 http 요청 보내기 / ${BASE_URL}${endpoint} 요청 주소
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    // 데이터 형식 설정
    headers: {
      // 서버의 요청 본문의 데이터 형식
      "content-Type": "application/json",
    },
    // 스프레드 문법을 사용해 옵션 객체를 펼치기
    ...options,
  });
  // 응답 성공 여부 확인
  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }
  // 응답 본문이 필요 없는 경우 처리
  // 상태 코드가 204인 경우 / 요청 메서드가 DELETE인 경우
  if (response.status === 204 || options.method === "DELETE") {
    return;
  }
  return await response.json();
}
