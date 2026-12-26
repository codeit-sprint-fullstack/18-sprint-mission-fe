import "../styles/Header.css";
import logo from "../assets/logo.svg";
import logoText from "../assets/logoText.svg";

function Header() {
  return (
    <header>
      <div className="header-inner">
        <nav>
          <div className="nav-wrap">
            <div className="logo">
              <a href="/">
                <img className="mainLogo" src={logo} alt="판다마켓" />
              </a>
              <a href="/">
                <img className="sortLogo" src={logoText} alt="판다마켓" />
              </a>
            </div>
            <div className="menu">
              <button>
                <a href="/">자유게시판</a>
              </button>
              <button>
                <a href="/">중고마켓</a>
              </button>
            </div>
          </div>

          <a className="login" href="/">
            로그인
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
