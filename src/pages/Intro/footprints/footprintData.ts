export type Trail = {
  side: 'left' | 'right'
  /** 걸어가는 방향 */
  direction: 'up' | 'down'
  /** 화면 맨 위에서 떨어진 거리(px) */
  top: number
  /** 가장 위 발자국부터 가장 아래 발자국까지의 거리(px) */
  height: number
  /** 첫 발자국이 나오는 시간(초) */
  start: number
  /** 다음 발자국이 나올 때까지의 시간(초) */
  interval: number
  /** 걸어가는 순서대로 적은 발자국의 왼쪽 위치(px) */
  steps: number[]
}

const steps = [
  27, 66.22, 36.4, 72.71, 38.69, 70.34, 32.13, 60.9, 21.69, 51.54, 15.27, 49.34, 17.73, 55.96, 27.2,
  66.4, 36.52, 72.75, 38.64, 70.21, 31.95, 60.7, 21.51, 51.41, 15.23, 49.39, 17.86, 56.15, 27.4,
]

const upper = { interval: 0.25, steps }
const lower = { interval: 0.45, steps: steps.slice(0, 16) }

// 한쪽이 다 걸어간 뒤 반대쪽이 걸어온다
export const trails: Trail[] = [
  { ...upper, side: 'right', direction: 'down', top: 830, height: 2128, start: 0.2 },
  { ...upper, side: 'left', direction: 'up', top: 870, height: 2128, start: 10.2 },
  { ...lower, side: 'left', direction: 'up', top: 3808, height: 1140, start: 0.2 },
  { ...lower, side: 'right', direction: 'down', top: 3760, height: 1140, start: 10.2 },
]
