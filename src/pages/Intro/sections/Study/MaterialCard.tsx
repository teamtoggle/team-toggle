import comment from '../../../../assets/icon/comment.svg'
import like from '../../../../assets/icon/like.svg'
import paw from '../../../../assets/icon/paw.svg'
import profile from '../../../../assets/profile/hello.svg'
import styles from './MaterialCard.module.css'
import MaterialCover from './MaterialCover'
import type { Material } from './materialData'

const kinds = {
  youtube: { name: '유튜브', className: styles.youtube },
  pdf: { name: 'PDF', className: styles.pdf },
  github: { name: '깃허브', className: styles.github },
}

function MaterialCard({ material }: { material: Material }) {
  const { cover, title, description, writer, isMentor, date, likes, comments } = material
  const kind = kinds[cover.kind]

  return (
    <div className={styles.card}>
      <MaterialCover cover={cover} />
      <div className={styles.content}>
        <p className={`${styles.kind} ${kind.className}`}>{kind.name}</p>
        <p className={styles.title}>{title}</p>
        <p>{description}</p>
        <div className={styles.bottom}>
          <img className={styles.profile} src={profile} alt="" />
          <p className={styles.writer}>
            {writer}
            {isMentor && <img className={styles.paw} src={paw} alt="" />}
            <span>· {date}</span>
          </p>
          <span className={styles.count}>
            <img className={styles.icon} src={like} alt="" />
            {likes}
          </span>
          <span className={styles.count}>
            <img className={styles.icon} src={comment} alt="" />
            {comments}
          </span>
        </div>
      </div>
    </div>
  )
}

export default MaterialCard
