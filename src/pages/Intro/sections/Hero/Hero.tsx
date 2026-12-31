import cat from '../../../../assets/cat/hello.svg'
import Logo from '../../../../components/Logo/Logo'
import Bubbles from './Bubbles'
import styles from './Hero.module.css'

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`${styles.hill} ${styles.hillRight}`} />
      <div className={`${styles.hill} ${styles.hillLeft}`} />
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h1 className={styles.title}>
            막힐 때 물어볼
            <br />
            선배가 생겨요
          </h1>
          <p className={styles.description}>
            멘토 찾기부터 질문, 공부 기록까지
            <span className={styles.logoLine}>
              동아리 활동을 <Logo /> 한곳에서 해요
            </span>
          </p>
        </div>
        <img className={styles.cat} src={cat} alt="" />
        <Bubbles />
      </div>
    </section>
  )
}

export default Hero
