import linkedin from '../../../../assets/icon/linkedin.svg'
import velog from '../../../../assets/icon/velog.svg'
import github from '../../../../assets/tool/github.svg'
import styles from './MemberCard.module.css'
import type { Member } from './memberData'

const sites = {
  github: { name: '깃허브', icon: github },
  velog: { name: '벨로그', icon: velog },
  linkedin: { name: '링크드인', icon: linkedin },
}

function MemberCard({ member }: { member: Member }) {
  const { name, roles, profile, border, links } = member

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
        <div className={styles.links}>
          {links.map(({ site, url }) => (
            <a href={url} target="_blank" rel="noreferrer" key={site}>
              <img className={styles[site]} src={sites[site].icon} alt={`${name} ${sites[site].name}`} />
            </a>
          ))}
        </div>
      </div>
    </li>
  )
}

export default MemberCard
