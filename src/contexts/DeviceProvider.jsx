import { createContext, useContext, useEffect, useState } from "react";

const DeviceContext = createContext();

const DEVICE = {
  DESKTOP: "DESKTOP",
  TABLET: "TABLET",
  MOBILE: "MOBILE",
};

const TABLET_QUERY = "(max-width: 1199px)";
const MOBILE_QUERY = "(max-width: 743px)";

// 화면 너비로 기기 설정
const getDevice = () => {
  if (window.matchMedia(MOBILE_QUERY).matches) {
    return DEVICE.MOBILE;
  }

  if (window.matchMedia(TABLET_QUERY).matches) {
    return DEVICE.TABLET;
  }

  return DEVICE.DESKTOP;
};

export function DeviceProvider({ children }) {
  const [device, setDevice] = useState(() => getDevice());

  const handleResize = () => {
    setDevice(getDevice());
  };

  useEffect(() => {
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <DeviceContext.Provider value={{ device, DEVICE }}>
      {children}
    </DeviceContext.Provider>
  );
}

export function useDevice() {
  return useContext(DeviceContext);
}
