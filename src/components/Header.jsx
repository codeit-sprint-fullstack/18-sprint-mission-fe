import { Link, NavLink } from "react-router";

import "./Header.css";
import logo from "../assets/logo.png";

function Header() {
  return (
    <header>
      <div className="inner">
        <Link to="/" className="logo">
          <img src={logo} alt="판다마켓" />
        </Link>
        <NavLink to="/items" className="nav-link">
          중고마켓
        </NavLink>
        <Link to="/login" className="btn btn-login">
          로그인
        </Link>
      </div>
    </header>
  );
}

export default Header;
