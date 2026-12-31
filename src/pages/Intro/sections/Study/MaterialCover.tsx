import cat from '../../../../assets/cat/popup.svg'
import play from '../../../../assets/icon/play.svg'
import contribution from '../../../../assets/study/contribution.svg'
import githubGreen from '../../../../assets/tool/github-green.svg'
import githubWhite from '../../../../assets/tool/github-white.svg'
import type { Material } from './materialData'
import styles from './MaterialCover.module.css'

function MaterialCover({ cover }: { cover: Material['cover'] }) {
  if (cover.kind === 'github') {
    return (
      <div className={`${styles.cover} ${styles.github}`}>
        <img className={styles.contribution} src={contribution} alt="" />
        <img className={styles.logo} src={githubWhite} alt="" />
        <p className={styles.repository}>{cover.repository}</p>
        <p className={styles.language}>{cover.language}</p>
      </div>
    )
  }

  const isPdf = cover.kind === 'pdf'

  return (
    <div className={`${styles.cover} ${isPdf ? styles.green : styles[cover.color]}`}>
      <img className={isPdf ? styles.octocat : styles.cat} src={isPdf ? githubGreen : cat} alt="" />
      <p className={styles.title}>
        {cover.title[0]}
        <br />
        {cover.title[1]}
      </p>
      <div className={styles.info}>
        {isPdf ? (
          <span className={styles.pdf}>PDF</span>
        ) : (
          <img className={styles.play} src={play} alt="" />
        )}
        <span className={styles.length}>{isPdf ? cover.pages : cover.length}</span>
      </div>
    </div>
  )
}

export default MaterialCover
