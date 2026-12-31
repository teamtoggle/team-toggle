import award from '../../../../assets/event/award.svg'
import codeReview from '../../../../assets/event/code-review.svg'
import contribution from '../../../../assets/event/contribution.svg'
import cookie from '../../../../assets/event/cookie.svg'
import hackathon from '../../../../assets/event/hackathon.svg'
import presentation from '../../../../assets/event/presentation.svg'
import question from '../../../../assets/event/question.svg'
import study from '../../../../assets/event/study.svg'

/** 그림 위에 올라가는 글자. 위치와 크기는 배너 왼쪽 위 기준 px */
type BannerText = {
  text: string
  left: number
  top: number
  size: number
  color: string
}

export type Banner = {
  name: string
  image: string
  texts?: BannerText[]
}

export const topBanners: Banner[] = [
  { name: '코드 리뷰 데이', image: codeReview },
  { name: '스터디 출석 챌린지', image: study },
  {
    name: '교내 해커톤',
    image: hackathon,
    texts: [{ text: '24:00:00', left: 130.72, top: 50.16, size: 36.48, color: 'var(--color-text)' }],
  },
  { name: '프로젝트 발표회', image: presentation },
]

export const bottomBanners: Banner[] = [
  {
    name: '쿠키 두 배 주간',
    image: cookie,
    texts: [{ text: '2배', left: 279.68, top: 63.08, size: 25.84, color: 'var(--color-card)' }],
  },
  { name: '잔디 심기 챌린지', image: contribution },
  {
    name: '이달의 멘토 시상식',
    image: award,
    texts: [
      { text: '2', left: 117.8, top: 92, size: 21.28, color: '#5cc596' },
      { text: '1', left: 200.64, top: 73.72, size: 31.92, color: 'var(--color-primary)' },
      { text: '3', left: 290.7, top: 98, size: 18.24, color: '#5cc596' },
    ],
  },
  { name: '이달의 질문왕', image: question },
]
