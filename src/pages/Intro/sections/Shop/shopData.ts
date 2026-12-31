import cheeseCat from '../../../../assets/border/cheese-cat.svg'
import saturn from '../../../../assets/border/saturn.svg'
import search from '../../../../assets/cat/search.svg'
import time from '../../../../assets/cat/time.svg'

export type Preview =
  | { kind: 'border'; image: string; profileTop: number; glow: string }
  | { kind: 'nameColor'; bigName: string; smallName: string; glow: string }
  | { kind: 'title'; cat: string; background: string; glow: string }

export type ShopItem = {
  name: string
  description: string
  price: number
  preview: Preview
  /** 없으면 바로 살 수 있는 상품 */
  state?: 'lacking' | 'owned'
}

export const leftItems: ShopItem[] = [
  {
    name: '토성 테두리',
    description: '쿠키 130개가 더 필요해요',
    price: 850,
    preview: { kind: 'border', image: saturn, profileTop: 28.88, glow: '61 47 134' },
    state: 'lacking',
  },
  {
    name: '바다 블루',
    description: '하늘색에서 파란색으로 이어져요',
    price: 500,
    preview: {
      kind: 'nameColor',
      bigName: 'linear-gradient(90deg, #5ce1ff, #2f8bff 50%, #5b5bff)',
      smallName: 'linear-gradient(90deg, #0a84ff, #4b3df5)',
      glow: '18 58 122',
    },
  },
]

export const rightItems: ShopItem[] = [
  {
    name: '치즈 고양이 테두리',
    description: '줄무늬 치즈 고양이 귀예요',
    price: 550,
    preview: { kind: 'border', image: cheeseCat, profileTop: 30.4, glow: '122 74 32' },
  },
  {
    name: '꾸준한 학습자',
    description: '이미 가진 아이템은 다시 살 수 없어요',
    price: 500,
    preview: {
      kind: 'title',
      cat: time,
      background: 'linear-gradient(90deg, #00a862, #00c471)',
      glow: '0 168 98',
    },
    state: 'owned',
  },
  {
    name: '버그 사냥꾼',
    description: '버그를 끝까지 쫓는 사람에게',
    price: 650,
    preview: {
      kind: 'title',
      cat: search,
      background: 'linear-gradient(90deg, #b23a48, #f0727c)',
      glow: '178 58 72',
    },
  },
]
