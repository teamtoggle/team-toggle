import logo from '../../assets/logo/toggle.svg'
import styles from './Logo.module.css'

type LogoProps = {
  size?: 'large'
}

function Logo({ size }: LogoProps) {
  return (
    <span className={size ? `${styles.logo} ${styles[size]}` : styles.logo}>
      <img className={styles.image} src={logo} alt="" />
      Toggle
    </span>
  )
}

export default Logo
