import coffee from '../../../../assets/cat/coffee.svg'
import cheer from '../../../../assets/cat/cheer.svg'
import curious from '../../../../assets/cat/curious.svg'
import section from '../section.module.css'
import styles from './Roles.module.css'

const roles = [
  {
    name: '멘티',
    cat: curious,
    description: '멘토 한 명에게 지원하고 방에서 질문해요.\n학습일지에는 멘토의 피드백이 달려요',
  },
  {
    name: '멘토',
    cat: cheer,
    description: '내 멘티의 질문과 목표를 한곳에서 보면서 도와줘요',
  },
  {
    name: '멘토링에 참여하지 않는 학생',
    cat: coffee,
    description: '게시판, 학습 자료, 캘린더, 이벤트, 상점을 그대로 쓸 수 있어요',
  },
]

function Roles() {
  return (
    <section className={styles.roles}>
      <div className={styles.inner}>
        <h2 className={section.title}>
          역할이 달라도
          <br />
          함께 쓸 수 있어요
        </h2>
        <ul className={styles.list}>
          {roles.map(({ name, cat, description }) => (
            <li className={styles.role} key={name}>
              <img className={styles.cat} src={cat} alt="" />
              <div className={styles.text}>
                <h3 className={styles.name}>{name}</h3>
                <p className={styles.description}>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Roles
