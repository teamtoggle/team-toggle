import paw from '../../../../assets/icon/paw.svg'
import profile from '../../../../assets/profile/hello.svg'
import styles from './Members.module.css'
import { mentees, questionCounts } from './roomData'
import StatusBadge from './StatusBadge'

function Members() {
  return (
    <div className={styles.members}>
      <div className={styles.group}>
        <p className={styles.title}>질문</p>
        {questionCounts.map(({ status, count }) => (
          <p className={styles.count} key={status}>
            <StatusBadge status={status} />
            {count}개
          </p>
        ))}
      </div>
      <div className={styles.group}>
        <p className={styles.title}>멘토 1명</p>
        <p className={styles.member}>
          <img className={styles.profile} src={profile} alt="" />
          <span className={styles.mentor}>
            권아인
            <img className={styles.paw} src={paw} alt="" />
          </span>
        </p>
      </div>
      <div className={styles.group}>
        <p className={styles.title}>멘티 3명</p>
        {mentees.map((name) => (
          <p className={styles.member} key={name}>
            <img className={styles.profile} src={profile} alt="" />
            {name}
          </p>
        ))}
      </div>
    </div>
  )
}

export default Members
