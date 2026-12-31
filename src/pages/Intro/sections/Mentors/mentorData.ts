import datagrip from '../../../../assets/tool/datagrip.svg'
import intellij from '../../../../assets/tool/intellij.svg'
import mysql from '../../../../assets/tool/mysql.svg'
import react from '../../../../assets/tool/react.svg'
import spring from '../../../../assets/tool/spring.svg'
import webstorm from '../../../../assets/tool/webstorm.svg'

const tools = {
  Spring: spring,
  IntelliJ: intellij,
  DataGrip: datagrip,
  MySQL: mysql,
  React: react,
  WebStorm: webstorm,
}

export type Mentor = {
  name: string
  field: string
  /** 남은 자리. 0이면 마감 */
  seats: number
  tools: (keyof typeof tools)[]
  introduction: string
}

export const toolIcon = (name: keyof typeof tools) => tools[name]

export const leftMentors: Mentor[] = [
  {
    name: '권아인',
    field: '백엔드',
    seats: 1,
    tools: ['Spring', 'IntelliJ', 'DataGrip'],
    introduction: 'Spring으로 서버를 만들어요',
  },
  {
    name: '조준호',
    field: '백엔드',
    seats: 2,
    tools: ['Spring', 'IntelliJ', 'MySQL'],
    introduction: '서버와 API를 맡아요',
  },
  {
    name: '이유찬',
    field: '프론트엔드',
    seats: 0,
    tools: ['React', 'WebStorm'],
    introduction: '웹과 앱 화면을 만들고 디자인해요',
  },
]

export const rightMentors: Mentor[] = [
  {
    name: '류동우',
    field: '풀스택',
    seats: 2,
    tools: ['Spring', 'IntelliJ', 'WebStorm'],
    introduction: '서버와 화면을 함께 만들어요',
  },
  {
    name: '홍정민',
    field: '백엔드',
    seats: 0,
    tools: ['Spring', 'MySQL', 'DataGrip'],
    introduction: '서버와 데이터베이스를 맡아요',
  },
  {
    name: '이하랑',
    field: '프론트엔드',
    seats: 1,
    tools: ['React', 'WebStorm'],
    introduction: 'React로 웹 화면을 만들어요',
  },
]
