import logo from "../assets/logo.png";
import "./Header.css";

function Header() {
  return (
    <header>
      <div className="inner">
        <a href="/" className="logo">
          <img src={logo} alt="판다마켓" />
        </a>
        <a href="/login" className="btn btn-login">
          로그인
        </a>
      </div>
    </header>
  );
}

export default Header;
