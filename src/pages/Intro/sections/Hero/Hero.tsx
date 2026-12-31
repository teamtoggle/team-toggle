import cat from '../../../../assets/cat/hello.svg'
import paw from '../../../../assets/icon/paw.svg'
import Logo from '../../../../components/Logo/Logo'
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
        <p className={`${styles.bubble} ${styles.question}`}>연관관계 매핑에서 자꾸 오류가 나요</p>
        <div className={`${styles.bubble} ${styles.answer}`}>
          <p className={styles.mentor}>
            권아인 멘토
            <img className={styles.paw} src={paw} alt="" />
          </p>
          <p className={styles.answerText}>3장 예제부터 같이 볼까요?</p>
        </div>
      </div>
    </section>
  )
}

export default Hero
