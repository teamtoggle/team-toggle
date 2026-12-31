import cat from '../../../../assets/cat/hello-white.svg'
import styles from './Closing.module.css'

function Closing() {
  return (
    <section className={styles.closing}>
      <div className={styles.inner}>
        <h2 className={styles.title}>
          혼자 막히지 않도록
          <br />
          토글이 함께할게요
        </h2>
        <img className={styles.cat} src={cat} alt="" />
      </div>
    </section>
  )
}

export default Closing
