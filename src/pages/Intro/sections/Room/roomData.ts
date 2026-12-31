export type Status = '답변 대기' | '답변 중' | '답변 완료'

type Question = {
  status: Status
  title: string
  content: string
  reply: string
  /** 내가 올린 질문이면 수정과 삭제가 보인다 */
  isMine?: boolean
}

export type Message = {
  name: string
  isMentor?: boolean
  time: string
  text?: string
  question?: Question
}

export const messages: Message[] = [
  {
    name: '권아인 멘토',
    isMentor: true,
    time: '오후 7:02',
    text: '이번 주는 JPA 3장까지 읽고 올게요. 막히면 여기에 편하게 적어 주세요.',
  },
  {
    name: '이유찬',
    time: '오후 7:10',
    text: '네! 저는 2장 실습부터 다시 해 볼게요.',
  },
  {
    name: '조준호',
    time: '오후 7:24',
    question: {
      status: '답변 중',
      title: 'JPA 연관관계 오류 질문',
      content: 'Member와 Team을 묶었는데 조회할 때마다 오류가 나요.',
      reply: '답글 4개 보기',
    },
  },
  {
    name: '이유찬',
    time: '오후 8:05',
    text: '저도 같은 오류가 났었어요. 답글 같이 볼게요.',
  },
  {
    name: '구경모',
    time: '오후 8:31',
    question: {
      status: '답변 대기',
      title: 'REST API 설계가 헷갈려요',
      content: '주소에 동사를 넣어도 되는지 모르겠어요.',
      reply: '첫 답글 달기',
      isMine: true,
    },
  },
]

export const questionCounts: { status: Status; count: number }[] = [
  { status: '답변 대기', count: 2 },
  { status: '답변 중', count: 3 },
  { status: '답변 완료', count: 5 },
]

export const mentees = ['구경모', '조준호', '이유찬']
