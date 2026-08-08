import { useCallback, useEffect, useState } from 'react'
import type { FartLog } from '../types'
import { getErrorMessage } from '../lib/errors'
import { fetchAllLogs } from '../lib/logStore'

function formatLogsLoadError(error: unknown): string {
  const message = getErrorMessage(error, 'ログの読み込みに失敗しました')
  if (
    /Failed to fetch|NetworkError|fetch failed|ENOTFOUND|Load failed/i.test(message)
  ) {
    return 'データベースに接続できません。Supabase プロジェクトが停止・削除されていないか確認してください。'
  }
  return message
}

export function useLogs() {
  const [logs, setLogs] = useState<FartLog[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const reload = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchAllLogs()
      setLogs(data)
    } catch (e) {
      setError(formatLogsLoadError(e))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void reload()
  }, [reload])

  return { logs, loading, error, reload }
}
