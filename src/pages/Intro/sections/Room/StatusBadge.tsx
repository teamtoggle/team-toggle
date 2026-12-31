import type { Status } from './roomData'
import styles from './StatusBadge.module.css'

const colors: Record<Status, string> = {
  '답변 대기': styles.waiting,
  '답변 중': styles.progress,
  '답변 완료': styles.done,
}

function StatusBadge({ status }: { status: Status }) {
  return <span className={`${styles.badge} ${colors[status]}`}>{status}</span>
}

export default StatusBadge
