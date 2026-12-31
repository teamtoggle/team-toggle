import MemberCard from './MemberCard'
import { members } from './memberData'
import styles from './TeamMembers.module.css'

function TeamMembers() {
  return (
    <section className={styles.teamMembers}>
      <ul className={styles.list}>
        {members.map((member) => (
          <MemberCard member={member} key={member.name} />
        ))}
      </ul>
    </section>
  )
}

export default TeamMembers
