import { useEffect, useState } from "react";

function getDevice() {
  const width = window.innerWidth; // 지금 브라우저 화면 너비
  if (width <= 743) return "mobile"; // 모바일 기준
  if (width <= 1199) return "tablet"; // 태블릿 기준
  return "pc";
}

function useDevice() {
  const [device, setDevice] = useState(getDevice());

  useEffect(() => {
    const onResize = () => setDevice(getDevice());
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return device;
}

export default useDevice;
