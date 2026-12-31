import { useState } from "react";

import useDevice from "./useDevice";

const PAGE_SIZE = { pc: 10, tablet: 6, mobile: 4 }; // 한 페이지의 상품 개수

function usePage() {
  const [page, setPage] = useState(1); // 현재 페이지

  const device = useDevice(); // 디바이스종류
  const [prevDevice, setPrevDevice] = useState(device); // 바로 전의 화면 크기
  if (prevDevice !== device) {
    const firstIndex = (page - 1) * PAGE_SIZE[prevDevice]; // 보던 첫 상품 앞에 있는 상품 수
    setPrevDevice(device); // 지금 크기를 「전」으로 기억해 두기
    setPage(Math.floor(firstIndex / PAGE_SIZE[device]) + 1); // 그 상품이 있는 새 페이지
  }

  return { page, setPage, pageSize: PAGE_SIZE[device] };
}

export default usePage;