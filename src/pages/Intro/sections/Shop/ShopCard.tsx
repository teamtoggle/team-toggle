import cookie from '../../../../assets/icon/cookie.svg'
import styles from './ShopCard.module.css'
import type { ShopItem } from './shopData'
import ShopPreview from './ShopPreview'

function ShopCard({ item }: { item: ShopItem }) {
  const { name, description, price, preview, state } = item

  return (
    <div className={styles.card}>
      <ShopPreview item={item} />
      <div className={`${styles.content} ${preview.kind === 'title' ? styles.tall : ''}`}>
        <div>
          <p className={styles.name}>{name}</p>
          <p className={styles.description}>{description}</p>
        </div>
        <div className={styles.bottom}>
          <span className={`${styles.price} ${state === 'lacking' ? styles.lacking : ''}`}>
            <img className={styles.cookie} src={cookie} alt="" />
            {price}
          </span>
          <span className={`${styles.button} ${state ? styles.disabled : ''}`}>
            {state === 'owned' ? '보유 중' : '구매'}
          </span>
        </div>
      </div>
    </div>
  )
}

export default ShopCard
