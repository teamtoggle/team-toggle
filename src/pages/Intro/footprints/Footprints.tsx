import type { CSSProperties } from 'react'
import footprint from '../../../assets/icon/footprint.svg'
import { trails, type Trail } from './footprintData'
import styles from './Footprints.module.css'

const STEP_HEIGHT = 76
const TILT = 9

function getStep({ height, direction, start, interval }: Trail, left: number, index: number) {
  const distance = index * STEP_HEIGHT
  // 왼발과 오른발이 번갈아 바깥쪽으로 조금 기운다
  const tilt = index % 2 === 0 ? TILT : -TILT

  return {
    top: direction === 'down' ? distance : height - distance,
    left,
    rotate: `${direction === 'down' ? 180 - tilt : tilt}deg`,
    animationDelay: `${start + index * interval}s`,
  } as CSSProperties
}

function Footprints() {
  return (
    <div className={styles.footprints} aria-hidden="true">
      {trails.map((trail) => (
        <div
          className={`${styles.trail} ${styles[trail.side]}`}
          style={{ top: trail.top }}
          key={`${trail.side}-${trail.top}`}
        >
          {trail.steps.map((left, index) => (
            <img
              className={styles.step}
              src={footprint}
              alt=""
              style={getStep(trail, left, index)}
              key={index}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export default Footprints
