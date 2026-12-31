import catFace from '../../../../assets/icon/cat-face.svg'
import comment from '../../../../assets/icon/comment-green.svg'
import paw from '../../../../assets/icon/paw.svg'
import profile from '../../../../assets/profile/hello.svg'
import styles from './Chat.module.css'
import { messages, type Message } from './roomData'
import StatusBadge from './StatusBadge'

function ChatMessage({ message }: { message: Message }) {
  const { name, isMentor, time, text, question } = message

  return (
    <li className={styles.message}>
      <img className={styles.profile} src={profile} alt="" />
      <div className={styles.body}>
        <p className={styles.nameLine}>
          {name}
          {isMentor && <img className={styles.paw} src={paw} alt="" />}
          <span className={styles.time}>{time}</span>
        </p>
        {text && <p className={styles.text}>{text}</p>}
        {question && (
          <div className={styles.question}>
            <p className={styles.kind}>
              <StatusBadge status={question.status} />
              질문
            </p>
            <p className={styles.questionTitle}>{question.title}</p>
            <p className={styles.questionContent}>{question.content}</p>
            <p className={question.isMine ? `${styles.reply} ${styles.mine}` : styles.reply}>
              <img className={styles.comment} src={comment} alt="" />
              <span className={styles.replyText}>{question.reply}</span>
              {question.isMine && (
                <>
                  <span className={styles.action}>수정</span>
                  <span className={`${styles.action} ${styles.remove}`}>삭제</span>
                </>
              )}
            </p>
          </div>
        )}
      </div>
    </li>
  )
}

function Chat() {
  return (
    <div className={styles.chat}>
      <div className={styles.header}>
        <img className={styles.catFace} src={catFace} alt="" />
        <span className={styles.roomName}>백엔드 입문</span>
        <span className={styles.about}>스프링과 JPA를 같이 공부해요</span>
      </div>
      <p className={styles.date}>3월 7일 일요일</p>
      <ul className={styles.messages}>
        {messages.map((message) => (
          <ChatMessage message={message} key={message.time} />
        ))}
      </ul>
    </div>
  )
}

export default Chat
