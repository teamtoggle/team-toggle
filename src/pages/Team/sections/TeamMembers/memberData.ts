import angel from '../../../../assets/border/angel.svg'
import calicoCat from '../../../../assets/border/calico-cat.svg'
import cowCat from '../../../../assets/border/cow-cat.svg'
import mackerelCat from '../../../../assets/border/mackerel-cat.svg'
import siameseCat from '../../../../assets/border/siamese-cat.svg'
import silver from '../../../../assets/border/silver.svg'
import toggleCat from '../../../../assets/border/toggle-cat.svg'
import coffee from '../../../../assets/profile/coffee.svg'
import folder from '../../../../assets/profile/folder.svg'
import hello from '../../../../assets/profile/hello.svg'
import lightning from '../../../../assets/profile/lightning.svg'
import like from '../../../../assets/profile/like.svg'
import star from '../../../../assets/profile/star.svg'
import time from '../../../../assets/profile/time.svg'

export type Site = 'github' | 'velog' | 'linkedin'

export type Member = {
  name: string
  /** 직책. 한 줄에 하나씩 보인다 */
  roles: string[]
  profile: string
  /** 프로필 테두리 */
  border: string
  sites: Site[]
}

export const members: Member[] = [
  {
    name: '권아인',
    roles: ['Team Leader', 'Fullstack Developer'],
    profile: hello,
    border: toggleCat,
    sites: ['github', 'velog', 'linkedin'],
  },
  {
    name: '조준호',
    roles: ['Backend Developer'],
    profile: coffee,
    border: calicoCat,
    sites: ['github'],
  },
  {
    name: '류동우',
    roles: ['Backend Developer'],
    profile: lightning,
    border: angel,
    sites: ['github', 'linkedin'],
  },
  {
    name: '홍정민',
    roles: ['Backend Developer'],
    profile: star,
    border: silver,
    sites: ['github'],
  },
  {
    name: '이유찬',
    roles: ['Frontend Developer', 'App Developer'],
    profile: time,
    border: siameseCat,
    sites: ['github'],
  },
  {
    name: '구경모',
    roles: ['Frontend Developer'],
    profile: folder,
    border: cowCat,
    sites: ['github'],
  },
  {
    name: '이하랑',
    roles: ['Frontend Developer'],
    profile: like,
    border: mackerelCat,
    sites: ['github'],
  },
]
