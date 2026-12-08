import { Link } from 'react-router-dom'
import type { PrefectureFillStats } from '../lib/prefectureFill'
import { buildPrefectureFillShareText, buildXIntentUrl } from '../lib/logShare'
import './PrefectureFillCard.css'

interface Props {
  stats: PrefectureFillStats
  /** トップ用の短い表示か、一覧多めか */
  compact?: boolean
  emptyLimit?: number
}

export function PrefectureFillCard({
  stats,
  compact = false,
  emptyLimit = compact ? 8 : 47,
}: Props) {
  const percent = Math.round((stats.filledCount / stats.total) * 100)
  const shownEmpty = stats.empty.slice(0, emptyLimit)
  const remaining = stats.emptyCount - shownEmpty.length
  const shareText = buildPrefectureFillShareText(stats)
  const shareUrl = buildXIntentUrl(shareText)

  return (
    <section className={`pref-fill ${compact ? 'pref-fill-compact' : ''}`} aria-label="都道府県うめつくし">
      <div className="pref-fill-header">
        <h2>都道府県うめつくし</h2>
        <p>ユーザー投稿だけの進捗です。AIログは数えません。</p>
      </div>

      <div className="pref-fill-progress" aria-label={`${stats.filledCount} / ${stats.total} 県`}>
        <div className="pref-fill-bar">
          <span style={{ width: `${percent}%` }} />
        </div>
        <strong>
          {stats.filledCount} / {stats.total} 県
        </strong>
      </div>

      {stats.emptyCount === 0 ? (
        <p className="pref-fill-complete">全区制覇！日本がユーザーの屁で埋まりました。</p>
      ) : (
        <>
          <p className="pref-fill-invite">
            まだ誰もこいてない県が <strong>{stats.emptyCount}</strong> あります。
          </p>
          <ul className="pref-fill-empty">
            {shownEmpty.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          {remaining > 0 && (
            <p className="hint">ほか {remaining} 県…</p>
          )}
        </>
      )}

      <div className="pref-fill-actions">
        <Link to="/log/new" className="btn btn-primary">
          空き県にログを残す
        </Link>
        <a className="btn" href={shareUrl} target="_blank" rel="noreferrer">
          進捗をXでシェア
        </a>
      </div>
    </section>
  )
}
