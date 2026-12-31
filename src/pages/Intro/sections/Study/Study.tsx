import Calendar from './Calendar'
import Materials from './Materials'
import styles from './Study.module.css'

function Study() {
  return (
    <section className={styles.study}>
      <div className={styles.inner}>
        <Materials />
        <Calendar />
      </div>
    </section>
  )
}

export default Study
