import section from '../section.module.css'
import MaterialCard from './MaterialCard'
import { leftMaterials, rightMaterials } from './materialData'
import styles from './Materials.module.css'

function Materials() {
  return (
    <div className={styles.box}>
      <h2 className={section.smallTitle}>좋은 자료는 같이 봐요</h2>
      <p className={section.smallDescription}>
        유튜브, 깃허브, PDF를 올리면 <br className={section.phoneBreak} />
        좋아요와 댓글이 달려요
      </p>
      <div aria-hidden="true">
        <div className={`${styles.column} ${styles.left}`}>
          {leftMaterials.map((material) => (
            <MaterialCard material={material} key={material.title} />
          ))}
        </div>
        <div className={`${styles.column} ${styles.right}`}>
          {rightMaterials.map((material) => (
            <MaterialCard material={material} key={material.title} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Materials
