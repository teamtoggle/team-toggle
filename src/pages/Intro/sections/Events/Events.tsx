import section from '../section.module.css'
import EventBanner from './EventBanner'
import { bottomBanners, topBanners, type Banner } from './eventData'
import styles from './Events.module.css'

// 끊김 없이 반복되도록 같은 배너를 이어 붙인다. 두 번만 붙이면 넓은 화면에서 오른쪽 끝이 비어 보인다
const repeat = (banners: Banner[]) => [...banners, ...banners, ...banners]

function Events() {
  return (
    <section className={styles.events}>
      <div className={`${styles.text} ${section.beside}`}>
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
          {repeat(topBanners).map((banner, index) => (
            <EventBanner banner={banner} key={index} />
          ))}
        </div>
        <div className={`${styles.row} ${styles.bottom}`}>
          {repeat(bottomBanners).map((banner, index) => (
            <EventBanner banner={banner} key={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Events
