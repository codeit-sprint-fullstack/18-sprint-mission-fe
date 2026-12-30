import facebook from '../assets/icons/ic-facebook.svg';
import twitter from '../assets/icons/ic-twitter.svg';
import youtube from '../assets/icons/ic-youtube.svg';
import instagram from '../assets/icons/ic-instagram.svg';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.copyright}>@codeit - 2024</div>
      <nav className={styles.links}>
        <a href="#">Privacy Policy</a>
        <a href="#">FAQ</a>
      </nav>
      <div className={styles.socials}>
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
