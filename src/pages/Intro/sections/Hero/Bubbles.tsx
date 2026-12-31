import { Fragment } from 'react'
import paw from '../../../../assets/icon/paw.svg'
import { bubblePairs } from './bubbleData'
import styles from './Bubbles.module.css'

const orders = [styles.first, styles.second, styles.third]

function Bubbles() {
  return bubblePairs.map(({ question, mentor, answer }, index) => (
    <Fragment key={question}>
      <p className={`${styles.bubble} ${styles.question} ${orders[index]}`}>{question}</p>
      <div className={`${styles.bubble} ${styles.answer} ${orders[index]}`}>
        <p className={styles.mentor}>
          {mentor} 멘토
          <img className={styles.paw} src={paw} alt="" />
        </p>
        <p className={styles.answerText}>{answer}</p>
      </div>
    </Fragment>
  ))
}

export default Bubbles
