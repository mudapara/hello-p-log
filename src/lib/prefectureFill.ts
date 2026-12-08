import type { FartLog } from '../types'
import { getLogPrefecture } from './geocode'
import { PREFECTURES, type PrefectureName } from './prefectures'

export type PrefectureFillStats = {
  total: number
  filledCount: number
  emptyCount: number
  filled: PrefectureName[]
  empty: PrefectureName[]
  counts: Record<PrefectureName, number>
}

/** ユーザー投稿のみで都道府県うめつくしを集計（AIログは除外） */
export function buildPrefectureFill(logs: FartLog[]): PrefectureFillStats {
  const counts = Object.fromEntries(
    PREFECTURES.map((pref) => [pref.name, 0]),
  ) as Record<PrefectureName, number>

  for (const log of logs) {
    if (log.source !== 'user') continue
    const pref = getLogPrefecture(log) as PrefectureName
    if (pref in counts) {
      counts[pref] += 1
    }
  }

  const filled = PREFECTURES
    .map((pref) => pref.name)
    .filter((name) => counts[name] > 0)
  const empty = PREFECTURES
    .map((pref) => pref.name)
    .filter((name) => counts[name] === 0)

  return {
    total: PREFECTURES.length,
    filledCount: filled.length,
    emptyCount: empty.length,
    filled,
    empty,
    counts,
  }
}
