import styles from './EventBanner.module.css'
import type { Banner } from './eventData'

function EventBanner({ banner }: { banner: Banner }) {
  return (
    <div className={styles.banner}>
      <img className={styles.image} src={banner.image} alt="" />
      {banner.texts?.map(({ text, left, top, size, color }) => (
        <span className={styles.text} style={{ left, top, fontSize: size, color }} key={text}>
          {text}
        </span>
      ))}
    </div>
  )
}

export default EventBanner
