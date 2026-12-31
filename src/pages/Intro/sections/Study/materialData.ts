type Cover =
  | { kind: 'youtube'; title: [string, string]; length: string; color: 'navy' | 'blue' }
  | { kind: 'pdf'; title: [string, string]; pages: string }
  | { kind: 'github'; repository: string; language: string }

export type Material = {
  cover: Cover
  title: string
  description: string
  writer: string
  isMentor?: boolean
  date: string
  likes: number
  comments: number
}

export const leftMaterials: Material[] = [
  {
    cover: { kind: 'youtube', title: ['JPA 연관관계', '10분 정리'], length: '10:24', color: 'navy' },
    title: 'JPA 연관관계 10분 정리',
    description: '양방향 매핑에서 자주 틀리는 부분을 알려 줘요',
    writer: '조준호',
    isMentor: true,
    date: '3월 10일',
    likes: 24,
    comments: 2,
  },
  {
    cover: { kind: 'github', repository: 'spring-board', language: 'Java' },
    title: '스프링 게시판 예제 코드',
    description: '로그인과 댓글까지 들어 있는 예제예요',
    writer: '조준호',
    isMentor: true,
    date: '3월 9일',
    likes: 18,
    comments: 3,
  },
]

export const rightMaterials: Material[] = [
  {
    cover: { kind: 'pdf', title: ['깃 사용', '규칙'], pages: '8쪽' },
    title: '동아리 깃 사용 규칙',
    description: '브랜치 이름과 커밋 메시지를 이렇게 써요',
    writer: '권아인',
    isMentor: true,
    date: '3월 2일',
    likes: 31,
    comments: 4,
  },
  {
    cover: { kind: 'youtube', title: ['리액트', '상태 관리'], length: '18:02', color: 'blue' },
    title: '리액트 상태 관리 한 번에',
    description: 'useState부터 차근차근 설명해 줘요',
    writer: '구경모',
    date: '3월 8일',
    likes: 15,
    comments: 2,
  },
]
