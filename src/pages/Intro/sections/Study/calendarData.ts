export type CalendarEvent = {
  name: string
  color: string
  /** 시작하는 날 */
  date: number
  /** 이 줄에서 이어지는 날 수. 없으면 하루 일정 */
  days?: number
  /** 같은 날 일정 중 위에서 몇 번째 줄인지 */
  line: 0 | 1
}

/** 2027년 3월 일정. 날짜 순서대로 적는다 */
export const events: CalendarEvent[] = [
  { name: '멘토 찾기 기간', color: '#5d9eff', date: 2, days: 5, line: 0 },
  { name: '정기 모임', color: '#58dcb4', date: 3, line: 1 },
  { name: '멘토 찾기 기간', color: '#5d9eff', date: 7, days: 2, line: 0 },
  { name: '과제 제출', color: '#fa5252', date: 7, line: 1 },
  { name: '챌린지 시작', color: '#2f78e6', date: 12, line: 0 },
  { name: '백엔드 멘토링', color: '#009e5c', date: 12, line: 1 },
  { name: '스프링 공부', color: '#e8702e', date: 13, line: 0 },
  { name: '과제 제출', color: '#fa5252', date: 14, line: 0 },
  { name: '정기 모임', color: '#58dcb4', date: 17, line: 0 },
  { name: '구경모 결석', color: '#7f7f7f', date: 17, line: 1 },
  { name: '챌린지 마감', color: '#2f78e6', date: 19, line: 0 },
  { name: '백엔드 멘토링', color: '#009e5c', date: 19, line: 1 },
  { name: '목표 마감', color: '#e8702e', date: 20, line: 0 },
  { name: '과제 제출', color: '#fa5252', date: 21, line: 0 },
  { name: '시험 공부', color: '#ffad36', date: 22, days: 3, line: 0 },
  { name: '교내 해커톤', color: '#2f78e6', date: 26, days: 2, line: 0 },
  { name: '백엔드 멘토링', color: '#009e5c', date: 26, line: 1 },
  { name: '일지 제출', color: '#e8702e', date: 28, line: 0 },
  { name: '알고리즘 모임', color: '#7c58dc', date: 30, line: 0 },
]
