import { Link } from "react-router";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-nav">
          <p className="copyright"> &copy;codeit - 2024</p>
        </div>
        <div className="footer-nav nav-list">
          <Link to="/" className="nav-link">
            Privacy Policy
          </Link>
          <Link to="/" className="nav-link">
            FAQ
          </Link>
        </div>
        <div className="footer-nav sns-list">
          <Link to="https://www.facebook.com/" className="sns-link">
            <img src="/images/icons/ic_facebook.svg" alt="facebook" />
          </Link>
          <Link to="https://x.com/" className="sns-link">
            <img src="/images/icons/ic_twitter.svg" alt="twitter" />
          </Link>
          <Link to="https://www.youtube.com/" className="sns-link">
            <img src="/images/icons/ic_youtube.svg" alt="youtube" />
          </Link>
          <Link to="https://www.instagram.com/" className="sns-link">
            <img src="/images/icons/ic_instagram.svg" alt="instagram" />
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
