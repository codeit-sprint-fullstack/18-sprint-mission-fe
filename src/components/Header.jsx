import { Link } from "react-router";
import "../styles/Header.css";
import Button from "./common/Button";
import { useDevice } from "../contexts/DeviceProvider";

function Header() {
  const { device, DEVICE } = useDevice();

  return (
    <header className="header">
      <div className="gnb">
        <div className="logo-nav">
          <Link to="/" className="logo">
            {device === DEVICE.MOBILE ? (
              <img
                src="/images/mobile_logo.png"
                alt="판다마켓"
                className="logo-image"
              />
            ) : (
              <img
                src="/images/logo.png"
                alt="판다마켓"
                className="logo-image"
              />
            )}
          </Link>
          <Link to="/" className="nav-link">
            자유게시판
          </Link>
          <Link to="/" className="nav-link">
            중고마켓
          </Link>
        </div>
        <div className="login">
          <Button>로그인</Button>
        </div>
      </div>
    </header>
  );
}

export default Header;
