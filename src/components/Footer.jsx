import "../styles/Footer.css";
import footTwtter from "../assets/footTwtter.svg";
import footFacebook from "../assets/footFacebook.svg";
import footInsta from "../assets/footInsta.svg";
import footYoutube from "../assets/footYoutube.svg";

function Footer() {
  return (
    <footer>
      <div className="f-inner">
        <div className="f-wrap">
          <span>©codeit - 2026</span>
          <div className="center">
            <span>
              <a href="/">Privacy Policy</a>
            </span>
            <span>
              <a href="/">FAQ</a>
            </span>
          </div>
          <div className="sns">
            <a href="#" target="_blank">
              <img src={footFacebook} alt="sns" />
            </a>
            <a href="#" target="_blank">
              <img src={footTwtter} alt="sns" />
            </a>
            <a href="#" target="_blank">
              <img src={footYoutube} alt="sns" />
            </a>
            <a href="#" target="_blank">
              <img src={footInsta} alt="sns" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
