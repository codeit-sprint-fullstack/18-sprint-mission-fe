import facebook from '../assets/logo/facebook-logo.svg';
import twitter from '../assets/logo/twitter-logo.svg';
import youtube from '../assets/logo/youtube-logo.svg';
import instagram from '../assets/logo/instagram-logo.svg';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-text">@codeit - 2024</div>
      <nav>
        <a href="#">Privacy Policy</a>
        <a href="#">FAQ</a>
      </nav>
      <div className="sns-container">
        <a
          href="https://www.facebook.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={facebook} alt="페이스북" />
        </a>
        <a href="https://x.com/" target="_blank" rel="noopener noreferrer">
          <img src={twitter} alt="X" />
        </a>
        <a
          href="https://www.youtube.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={youtube} alt="유튜브" />
        </a>
        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={instagram} alt="인스타그램" />
        </a>
      </div>
    </footer>
  );
}
