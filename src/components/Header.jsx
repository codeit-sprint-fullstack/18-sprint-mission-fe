import Button from './Button';
import logo from '../assets/logo/logo.svg';

export default function Header() {
  return (
    <header>
      <div className="gnb">
        <div className="gnb-menu">
          <a href="/">
            <img className="gnb-logo" src={logo} />
          </a>
          <div className="button-container">
            <Button variant="ghost">자유게시판</Button>
            <Button variant="ghost">중고마켓</Button>
          </div>
        </div>
        <Button variant="primary">로그인</Button>
      </div>
    </header>
  );
}
