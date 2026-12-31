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

type Link = {
  site: 'github' | 'velog' | 'linkedin'
  url: string
}

export type Member = {
  name: string
  /** 직책. 한 줄에 하나씩 보인다 */
  roles: string[]
  profile: string
  /** 프로필 테두리 */
  border: string
  links: Link[]
}

export const members: Member[] = [
  {
    name: '권아인',
    roles: ['Team Leader', 'Fullstack Developer'],
    profile: hello,
    border: toggleCat,
    links: [
      { site: 'github', url: 'https://github.com/ahin042' },
      { site: 'velog', url: 'https://velog.io/@axhn/posts' },
      { site: 'linkedin', url: 'https://www.linkedin.com/in/ahin100422/' },
    ],
  },
  {
    name: '조준호',
    roles: ['Backend Developer'],
    profile: coffee,
    border: calicoCat,
    links: [{ site: 'github', url: 'https://github.com/6AM8NAB3' }],
  },
  {
    name: '류동우',
    roles: ['Backend Developer'],
    profile: lightning,
    border: angel,
    links: [
      { site: 'github', url: 'https://github.com/lyud333' },
      { site: 'linkedin', url: 'https://www.linkedin.com/in/lyud333' },
    ],
  },
  {
    name: '홍정민',
    roles: ['Backend Developer'],
    profile: star,
    border: silver,
    links: [
      { site: 'github', url: 'https://github.com/wjdals0314' },
      { site: 'linkedin', url: 'https://www.linkedin.com/in/정민-홍-58761a408/' },
    ],
  },
  {
    name: '이유찬',
    roles: ['Frontend Developer', 'App Developer'],
    profile: time,
    border: siameseCat,
    links: [{ site: 'github', url: 'https://github.com/b0kuyaba' }],
  },
  {
    name: '구경모',
    roles: ['Frontend Developer'],
    profile: folder,
    border: cowCat,
    links: [{ site: 'github', url: 'https://github.com/gkm100108' }],
  },
  {
    name: '이하랑',
    roles: ['Frontend Developer'],
    profile: like,
    border: mackerelCat,
    links: [{ site: 'github', url: 'https://github.com/lhr0920' }],
  },
]
