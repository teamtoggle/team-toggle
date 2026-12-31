import type { CSSProperties } from 'react'
import profile from '../../../../assets/profile/hello.svg'
import type { ShopItem } from './shopData'
import styles from './ShopPreview.module.css'

function ShopPreview({ item }: { item: ShopItem }) {
  const { name, preview, state } = item

  return (
    <div
      className={`${styles.preview} ${styles[preview.kind]}`}
      style={{ '--glow': preview.glow } as CSSProperties}
    >
      {preview.kind === 'border' && (
        <>
          <img
            className={styles.profile}
            style={{ top: preview.profileTop }}
            src={profile}
            alt=""
          />
          <img className={styles.border} src={preview.image} alt="" />
        </>
      )}
      {preview.kind === 'nameColor' && (
        <>
          <span className={styles.bigName} style={{ backgroundImage: preview.bigName }}>
            이름
          </span>
          <div className={styles.comment}>
            <img className={styles.writer} src={profile} alt="" />
            <span className={styles.smallName} style={{ backgroundImage: preview.smallName }}>
              이름
            </span>
          </div>
        </>
      )}
      {preview.kind === 'title' && (
        <>
          <img className={styles.cat} src={preview.cat} alt="" />
          <span className={styles.badge} style={{ backgroundImage: preview.background }}>
            {name}
          </span>
        </>
      )}
      {state === 'owned' && <span className={styles.owned}>보유 중</span>}
    </div>
  )
}

export default ShopPreview
