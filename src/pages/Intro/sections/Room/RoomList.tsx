import catFace from '../../../../assets/icon/cat-face.svg'
import paw from '../../../../assets/icon/paw.svg'
import plus from '../../../../assets/icon/plus.svg'
import profile from '../../../../assets/profile/hello.svg'
import styles from './RoomList.module.css'

function RoomList() {
  return (
    <div className={styles.list}>
      <div className={styles.top}>
        멘토링 방
        <img className={styles.plus} src={plus} alt="" />
      </div>
      <div className={styles.group}>
        <p className={styles.groupName}>함께 쓰는 방</p>
        <div className={`${styles.room} ${styles.selected}`}>
          <img className={styles.catFace} src={catFace} alt="" />
          백엔드 입문
        </div>
        <div className={styles.room}>
          <img className={styles.catFace} src={catFace} alt="" />
          스프링 스터디
          <span className={styles.unread}>3</span>
        </div>
      </div>
      <div className={styles.group}>
        <p className={styles.groupName}>1:1 방</p>
        <div className={`${styles.room} ${styles.direct}`}>
          <img className={styles.profile} src={profile} alt="" />
          <span className={styles.mentor}>
            권아인 멘토
            <img className={styles.paw} src={paw} alt="" />
          </span>
          <span className={styles.unread}>1</span>
        </div>
      </div>
    </div>
  )
}

export default RoomList
