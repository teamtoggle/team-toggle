import section from '../section.module.css'
import EventBanner from './EventBanner'
import { bottomBanners, topBanners } from './eventData'
import styles from './Events.module.css'

function Events() {
  return (
    <section className={styles.events}>
      <div className={styles.text}>
        <h2 className={section.title}>
          참여하고 싶은 이벤트가
          <br />
          계속 열려요
        </h2>
        <div className={styles.description}>
          <p className={section.description}>
            스터디 출석부터 해커톤까지 함께해요.
            <br />
            인증이 확인되면 쿠키를 받아요
          </p>
        </div>
      </div>
      <div aria-hidden="true">
        <div className={`${styles.row} ${styles.top}`}>
          {topBanners.map((banner) => (
            <EventBanner banner={banner} key={banner.name} />
          ))}
        </div>
        <div className={`${styles.row} ${styles.bottom}`}>
          {bottomBanners.map((banner) => (
            <EventBanner banner={banner} key={banner.name} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Events
