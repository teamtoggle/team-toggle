import logo from '../../assets/logo/toggle.svg'
import styles from './Logo.module.css'

function Logo() {
  return (
    <span className={styles.logo}>
      <img className={styles.image} src={logo} alt="" />
      Toggle
    </span>
  )
}

export default Logo
