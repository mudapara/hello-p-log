import { APP_NAME, SITE_URL } from './constants'

export type PageMeta = {
  title: string
  description: string
  path: string
}

const DEFAULT_DESCRIPTION =
  'おならをした場所に黄色いログを残すネタサイト。写真アナライズ、全国マップ、ログ投稿、メタンポイント。'

export const DEFAULT_PAGE_META: PageMeta = {
  title: `${APP_NAME} — おならの痕跡を、地図に残すサイト`,
  description: DEFAULT_DESCRIPTION,
  path: '/',
}

const PAGE_META: PageMeta[] = [
  DEFAULT_PAGE_META,
  {
    path: '/map',
    title: `全国屁マップ｜${APP_NAME}`,
    description: '全国の屁ログ分布を地図で見る。増えるほど日本が黄色くなります。',
  },
  {
    path: '/ranking',
    title: `屁ログ ランキング｜${APP_NAME}`,
    description: '都道府県別の投稿数やメタンポイントのランキング。',
  },
  {
    path: '/photo',
    title: `写真アナライズ｜${APP_NAME}`,
    description: '写真を選ぶと黄色いログが浮かぶ。タップでメタン情報を確認。',
  },
  {
    path: '/ar',
    title: `ARログ検出｜${APP_NAME}`,
    description: 'カメラを向けてタップ。映像の上に黄色いモヤが出ます。',
  },
  {
    path: '/log/new',
    title: `ログ投稿｜${APP_NAME}`,
    description: '都道府県やGPSで場所を選んで、おならの痕跡を地図に残そう。',
  },
  {
    path: '/log/edit',
    title: `ログ編集｜${APP_NAME}`,
    description: '自分の屁ログを編集します。',
  },
  {
    path: '/my-logs',
    title: `マイ屁ログ｜${APP_NAME}`,
    description: '自分のログ、メタンポイント、称号、特別モヤを確認。',
  },
  {
    path: '/login',
    title: `ログイン｜${APP_NAME}`,
    description: 'Googleログインしてメタンポイントや称号を管理。',
  },
  {
    path: '/about',
    title: `このサイトについて｜${APP_NAME}`,
    description: 'Hello屁ログの使い方、注意事項、作った人の話。',
  },
  {
    path: '/contact',
    title: `お問い合わせ｜${APP_NAME}`,
    description: '通報・削除依頼・その他のお問い合わせ。',
  },
  {
    path: '/admin',
    title: `管理｜${APP_NAME}`,
    description: '管理画面',
  },
]

export function getPageMeta(pathname: string): PageMeta {
  const exact = PAGE_META.find((page) => page.path === pathname)
  if (exact) return exact

  const prefix = PAGE_META.find(
    (page) => page.path !== '/' && pathname.startsWith(`${page.path}/`),
  )
  return prefix ?? DEFAULT_PAGE_META
}

export function absoluteUrl(path: string): string {
  if (path.startsWith('http')) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

export function ogImageUrl(): string {
  return absoluteUrl('/ogp.png')
}
