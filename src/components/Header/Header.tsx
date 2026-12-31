import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from '../Logo/Logo'
import styles from './Header.module.css'

function Header() {
  const { pathname } = useLocation()
  const isIntro = pathname === '/'

  return (
    <header className={isIntro ? `${styles.header} ${styles.overlay}` : styles.header}>
      <div className={styles.inner}>
        <Link className={styles.logo} to="/">
          <Logo />
        </Link>
        <nav className={styles.nav}>
          <NavLink className={styles.link} to="/" end>
            서비스 소개
          </NavLink>
          <NavLink className={styles.link} to="/team">
            팀 구성
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Header
