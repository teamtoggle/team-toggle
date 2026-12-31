import section from '../section.module.css'
import Chat from './Chat'
import Members from './Members'
import styles from './Room.module.css'
import RoomList from './RoomList'

function Room() {
  return (
    <section className={styles.room}>
      <div className={`${styles.box} ${section.beside}`}>
        <div className={styles.title}>
          <h2 className={section.title}>
            방에서 편하게
            <br />
            묻고 답해요
          </h2>
        </div>
        <div className={styles.description}>
          <p className={section.description}>
            방을 만들어 이야기하고,
            <br />
            질문마다 답글이 따로 모여요
            <br />
            답변을 기다리는 질문도 한눈에 보여요
          </p>
        </div>
        <div className={styles.window} aria-hidden="true">
          <RoomList />
          <Chat />
          <Members />
        </div>
      </div>
    </section>
  )
}

export default Room
