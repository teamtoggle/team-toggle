import cat from '../../../../assets/cat/hello.svg'
import Logo from '../../../../components/Logo/Logo'
import styles from './TeamTitle.module.css'

function TeamTitle() {
  return (
    <section className={styles.teamTitle}>
      <div className={styles.inner}>
        <h1 className={styles.title}>
          <Logo size="large" /> <span className={styles.titleText}>팀 구성</span>
        </h1>
        <p className={styles.description}>
          <strong className={styles.name}>Toggle</strong>을 함께 만들고 있는 팀 멤버예요
        </p>
        <img className={styles.cat} src={cat} alt="" />
      </div>
    </section>
  )
}

export default TeamTitle
