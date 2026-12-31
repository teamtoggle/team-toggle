import paw from '../../../../assets/icon/paw.svg'
import profile from '../../../../assets/profile/hello.svg'
import styles from './MentorCard.module.css'
import { toolIcon, type Mentor } from './mentorData'

function MentorCard({ mentor }: { mentor: Mentor }) {
  const isClosed = mentor.seats === 0

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <img className={styles.profile} src={profile} alt="" />
        <div>
          <p className={styles.name}>
            {mentor.name}
            <img className={styles.paw} src={paw} alt="" />
          </p>
          <p className={styles.field}>{mentor.field}</p>
        </div>
        <p className={isClosed ? `${styles.seats} ${styles.closed}` : styles.seats}>
          {isClosed ? '마감' : `${mentor.seats}자리 남음`}
        </p>
      </div>
      <ul className={styles.tools}>
        {mentor.tools.map((tool) => (
          <li className={styles.tool} key={tool}>
            <img className={styles.toolIcon} src={toolIcon(tool)} alt="" />
            {tool}
          </li>
        ))}
      </ul>
      <p className={styles.introduction}>{mentor.introduction}</p>
      <span className={styles.button}>스펙 보기</span>
    </div>
  )
}

export default MentorCard
