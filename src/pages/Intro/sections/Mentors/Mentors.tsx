import section from '../section.module.css'
import MentorCard from './MentorCard'
import { leftMentors, rightMentors } from './mentorData'
import styles from './Mentors.module.css'

function Mentors() {
  return (
    <section className={styles.mentors}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <h2 className={section.title}>
            나와 맞는 멘토를
            <br />
            직접 골라요
          </h2>
          <p className={section.description}>
            분야와 쓰는 도구, 소개를 보고
            <br />
            마음에 드는 멘토 한 명에게 지원해요
            <br />
            남은 자리도 바로 보여요
          </p>
        </div>
        <div className={styles.box} aria-hidden="true">
          <div className={`${styles.column} ${styles.left}`}>
            {leftMentors.map((mentor) => (
              <MentorCard mentor={mentor} key={mentor.name} />
            ))}
          </div>
          <div className={`${styles.column} ${styles.right}`}>
            {rightMentors.map((mentor) => (
              <MentorCard mentor={mentor} key={mentor.name} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Mentors
