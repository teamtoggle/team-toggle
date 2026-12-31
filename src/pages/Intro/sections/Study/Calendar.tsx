import type { CSSProperties } from 'react'
import next from '../../../../assets/icon/next.svg'
import section from '../section.module.css'
import styles from './Calendar.module.css'
import { events, type CalendarEvent } from './calendarData'

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']
const TODAY = 12
const LAST_DATE = 31

// 2027년 3월 1일은 월요일이라, 날짜가 곧 달력 칸 번호가 된다
const cells = Array.from({ length: 35 }, (_, index) =>
  index >= 1 && index <= LAST_DATE ? index : null,
)

// 일정이 나오는 움직임. 한 바퀴가 20초라서 1%가 0.2초다
// 0.1초부터 0.45초까지 모두 같이 사라지고, 0.8초부터 날짜 순서대로 0.2초씩 늦게 올라오며 나온다
const keyframes = events
  .map(
    (_, index) => `@keyframes calendar-event-${index} {
      0.5% { opacity: 1; transform: none; }
      2.25% { opacity: 0; transform: none; }
      2.26%, ${4 + index}% { opacity: 0; transform: translateY(8px); }
      ${5.75 + index}% { opacity: 1; transform: none; }
    }`,
  )
  .join('\n')

function getPosition({ color, date, days = 1, line }: CalendarEvent) {
  return {
    '--color': color,
    '--column': date % 7,
    '--row': Math.floor(date / 7),
    '--days': days,
    '--line': line,
  } as CSSProperties
}

function Calendar() {
  return (
    <div className={styles.box}>
      <h2 className={section.smallTitle}>일정을 놓치지 않아요</h2>
      <p className={section.smallDescription}>
        모임, 시험, 결석까지 모두 적어 두고
        <br />
        누구에게 보일지도 정해요
      </p>
      <style>{keyframes}</style>
      <div className={styles.calendar} aria-hidden="true">
        <div className={styles.month}>
          <span className={styles.arrow}>
            <img className={styles.previous} src={next} alt="" />
          </span>
          <span className={styles.monthName}>2027년 3월</span>
          <span className={styles.arrow}>
            <img src={next} alt="" />
          </span>
        </div>
        <div className={styles.dates}>
          {WEEKDAYS.map((weekday) => (
            <span className={styles.weekday} key={weekday}>
              {weekday}
            </span>
          ))}
          {cells.map((date, index) => (
            <span className={styles.date} key={index}>
              {date === TODAY ? <span className={styles.today}>{date}</span> : date}
            </span>
          ))}
          {events.map((event, index) => (
            <span
              className={`${styles.event} ${event.days ? styles.long : styles.short}`}
              style={{ ...getPosition(event), animationName: `calendar-event-${index}` }}
              key={`${event.date}-${event.line}`}
            >
              {event.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Calendar
