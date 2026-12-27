import Button from './Button';
import logo from '../assets/logo/logo.svg';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.left}>
          <a href="/">
            <img className={styles.logo} src={logo} alt="판다마켓 로고" />
          </a>
          <nav>
            <Button variant="ghost">자유게시판</Button>
            <Button variant="ghost">중고마켓</Button>
          </nav>
        </div>
        <Button variant="primary">로그인</Button>
      </div>
    </header>
  );
}
