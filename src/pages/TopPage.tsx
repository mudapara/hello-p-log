import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { JapanMap } from '../components/JapanMap'
import { PrefectureFillCard } from '../components/PrefectureFillCard'
import { useLogs } from '../hooks/useLogs'
import {
  APP_NAME,
  FEATURE_AR,
  FEATURE_LOG_POST,
  FEATURE_MAP,
  FEATURE_PHOTO,
} from '../lib/constants'
import { formatPlaceLabel } from '../lib/geocode'
import { formatDateTime } from '../lib/geo'
import { buildSiteXShareUrl, copySiteShareText } from '../lib/logShare'
import { buildPrefectureFill } from '../lib/prefectureFill'
import './TopPage.css'

const ENTRIES = [
  { to: '/photo', title: FEATURE_PHOTO.title, desc: FEATURE_PHOTO.desc },
  { to: '/ar', title: FEATURE_AR.title, desc: FEATURE_AR.desc },
  { to: '/map', title: FEATURE_MAP.title, desc: FEATURE_MAP.desc },
  { to: '/log/new', title: FEATURE_LOG_POST.title, desc: FEATURE_LOG_POST.desc },
  { to: '/ranking', title: 'ランキング', desc: '都道府県別・メタンポイント順位。' },
  { to: '/my-logs', title: 'マイ屁ログ', desc: '自分のログ・メタンポイント・称号・特別モヤ。' },
] as const

export function TopPage() {
  const { logs, loading, error } = useLogs()
  const [shareMessage, setShareMessage] = useState<string | null>(null)
  const recent = logs.slice(0, 6)
  const userCount = logs.filter((log) => log.source === 'user').length
  const fillStats = useMemo(() => buildPrefectureFill(logs), [logs])

  const handleCopySiteShare = async () => {
    try {
      await copySiteShareText()
      setShareMessage('シェア文言をコピーしました')
    } catch {
      setShareMessage('コピーに失敗しました')
    }
  }

  return (
    <div className="top-page">
      <section className="top-hero">
        <p className="top-kicker">今日もどこかで、誰かが残した</p>
        <h1 className="top-title">{APP_NAME}</h1>
        <p className="top-manifesto">
          おならをした場所に、黄色いログを残す——そんなサイトです。
        </p>
        <p className="top-sub">
          誰も求めていない。しかし放たれたのだ…
        </p>
        <div className="top-hero-actions">
          <Link to="/log/new" className="btn btn-primary">ログを残す</Link>
          <Link to="/map" className="btn">全国マップを見る</Link>
          <a
            className="btn"
            href={buildSiteXShareUrl()}
            target="_blank"
            rel="noreferrer"
          >
            このサイトをXでシェア
          </a>
          <button type="button" className="btn" onClick={() => void handleCopySiteShare()}>
            文言をコピー
          </button>
        </div>
        {shareMessage && <p className="top-share-message">{shareMessage}</p>}
      </section>

      <section className="top-live" aria-label="いまの地図">
        <div className="top-live-header">
          <h2>いまの全国マップ</h2>
          <p>
            {loading
              ? '読み込み中…'
              : error
                ? '接続できません'
                : `総ログ ${logs.length} 件（ユーザー ${userCount}）`}
          </p>
        </div>

        {error ? (
          <p className="error top-live-error">{error}</p>
        ) : (
          <JapanMap logs={logs} filter="all" height="280px" interactive={false} />
        )}

        <div className="top-recent">
          <div className="top-recent-header">
            <h3>最新ログ</h3>
            <Link to="/map">すべて見る →</Link>
          </div>
          {loading && <p className="hint">読み込み中…</p>}
          {!loading && !error && recent.length === 0 && (
            <p className="hint">まだログがありません。最初の1件を残してみよう。</p>
          )}
          {!loading && recent.length > 0 && (
            <ul className="top-recent-list">
              {recent.map((log) => (
                <li key={log.id}>
                  <span className={`badge-sm badge-${log.source}`}>
                    {log.source === 'ai' ? 'AI' : 'ユーザー'}
                  </span>
                  <strong>{log.nickname}</strong>
                  <span className="top-recent-place">{formatPlaceLabel(log)}</span>
                  <span className="top-recent-food">{log.mainComponent}</span>
                  <time dateTime={log.loggedAt}>{formatDateTime(log.loggedAt)}</time>
                </li>
              ))}
            </ul>
          )}
        </div>

        {!loading && !error && (
          <div className="top-fill">
            <PrefectureFillCard stats={fillStats} compact emptyLimit={10} />
          </div>
        )}
      </section>

      <nav className="top-nav" aria-label="メイン機能">
        {ENTRIES.map((item) => (
          <Link key={item.to} to={item.to} className="top-card">
            <span className="top-card-title">{item.title}</span>
            <span className="top-card-desc">{item.desc}</span>
            <span className="top-card-go">こいてみる →</span>
          </Link>
        ))}
      </nav>
    </div>
  )
}
