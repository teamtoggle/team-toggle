import section from '../section.module.css'
import MentorCard from './MentorCard'
import { leftMentors, rightMentors, type Mentor } from './mentorData'
import styles from './Mentors.module.css'

// 끊김 없이 반복되도록 같은 카드를 한 번 더 이어 붙인다
const repeat = (mentors: Mentor[]) => [...mentors, ...mentors]

// 휴대폰에서는 두 줄을 번갈아 섞어 한 줄로 보여 준다
const singleMentors = leftMentors.flatMap((mentor, index) => [mentor, rightMentors[index]])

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
            {/* 두 번째 바퀴부터 첫 카드 위로 지나가는 카드. 없으면 반복될 때 끊겨 보인다 */}
            <div className={styles.passed}>
              <MentorCard mentor={leftMentors[leftMentors.length - 1]} />
            </div>
            {repeat(leftMentors).map((mentor, index) => (
              <MentorCard mentor={mentor} key={index} />
            ))}
          </div>
          <div className={`${styles.column} ${styles.right}`}>
            {repeat(rightMentors).map((mentor, index) => (
              <MentorCard mentor={mentor} key={index} />
            ))}
          </div>
          <div className={`${styles.column} ${styles.single}`}>
            <div className={styles.passed}>
              <MentorCard mentor={singleMentors[singleMentors.length - 1]} />
            </div>
            {repeat(singleMentors).map((mentor, index) => (
              <MentorCard mentor={mentor} key={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Mentors
