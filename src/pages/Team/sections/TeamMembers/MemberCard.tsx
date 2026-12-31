import linkedin from '../../../../assets/icon/linkedin.svg'
import velog from '../../../../assets/icon/velog.svg'
import github from '../../../../assets/tool/github.svg'
import styles from './MemberCard.module.css'
import type { Member } from './memberData'

const siteIcons = { github, velog, linkedin }

function MemberCard({ member }: { member: Member }) {
  const { name, roles, profile, border, sites } = member

  return (
    <li className={styles.member}>
      <div className={styles.card}>
        <div className={styles.profile}>
          <img className={styles.picture} src={profile} alt="" />
          <img className={styles.border} src={border} alt="" />
        </div>
        <h2 className={styles.name}>{name}</h2>
        <p className={styles.roles}>
          {roles.map((role) => (
            <span key={role}>{role}</span>
          ))}
        </p>
        <div className={styles.sites}>
          {sites.map((site) => (
            <img className={styles[site]} src={siteIcons[site]} alt="" key={site} />
          ))}
        </div>
      </div>
    </li>
  )
}

export default MemberCard
