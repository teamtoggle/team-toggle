import { Link, useLocation } from 'react-router-dom'
import process from '../../assets/logo/process.png'
import Logo from '../Logo/Logo'
import styles from './Footer.module.css'

function Footer() {
  const isIntro = useLocation().pathname === '/'

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.about}>
          <div className={styles.logos}>
            <Logo />
            {isIntro && (
              <>
                <span className={styles.with}>X</span>
                <img className={styles.process} src={process} alt="PROCESS" />
              </>
            )}
          </div>
          <p className={styles.description}>
            대구소프트웨어마이스터고등학교 창체동아리 PROCESS 관리 플랫폼
          </p>
        </div>
        <nav className={styles.nav} aria-labelledby="footer-nav-title">
          <p className={styles.title} id="footer-nav-title">
            바로가기
          </p>
          <Link className={styles.link} to="/">
            서비스 소개
          </Link>
          <Link className={styles.link} to="/team">
            팀 구성
          </Link>
          <a
            className={styles.link}
            href="https://github.com/teamtoggle"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
