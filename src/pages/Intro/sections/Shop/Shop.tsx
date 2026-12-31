import cookie from '../../../../assets/icon/cookie.svg'
import section from '../section.module.css'
import styles from './Shop.module.css'
import ShopCard from './ShopCard'
import { leftItems, rightItems } from './shopData'

const COOKIE_COUNT = 5

function Shop() {
  return (
    <section className={styles.shop}>
      <div className={styles.inner}>
        <div className={styles.box} aria-hidden="true">
          <div className={`${styles.column} ${styles.left}`}>
            {leftItems.map((item) => (
              <ShopCard item={item} key={item.name} />
            ))}
          </div>
          <div className={`${styles.column} ${styles.right}`}>
            {rightItems.map((item) => (
              <ShopCard item={item} key={item.name} />
            ))}
          </div>
        </div>
        <div className={styles.text}>
          <h2 className={section.title}>
            도울수록
            <br />
            쿠키가 쌓여요
          </h2>
          <p className={section.description}>
            질문을 해결하면 쿠키 50개를 받아요
            <br />
            모은 쿠키로 이름 색상과 프로필 테두리,
            <br />
            칭호를 바꿔요. 쿠키는 사라지지 않아요
          </p>
        </div>
        <div className={styles.cookies}>
          {Array.from({ length: COOKIE_COUNT }, (_, index) => (
            <img className={styles.cookie} src={cookie} alt="" key={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Shop
