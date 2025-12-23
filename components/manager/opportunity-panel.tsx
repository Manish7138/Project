"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LocalDB } from "@/lib/local-storage/db"
import { computeScoreForSecurity } from "@/lib/analysis/scoring"
import { computeAndCacheScores } from "./score-cache"

interface Opportunity {
  id: string
  symbol: string
  name: string
  score: number
}

export function OpportunityPanel() {
  const [opps, setOpps] = useState<Opportunity[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLoading(true)
      try {
        const secs = await LocalDB.getSecurities()

        // use a simple sessionStorage cache keyed by date to avoid recalculating too often
        const cacheKey = "opportunity_scores"
        const cachedRaw = sessionStorage.getItem(cacheKey)
        let cache: Record<string, { score: number; ts: number }> = {}
        if (cachedRaw) {
          try {
            cache = JSON.parse(cachedRaw)
          } catch (e) {
            cache = {}
          }
        }


        // use shared cache helper to compute scores with TTL 30s
        const scoreMap = await computeAndCacheScores(secs, computeScoreForSecurity, 30 * 1000)
        const enriched = secs.map((s) => ({ id: s.id, symbol: s.symbol, name: s.name, score: scoreMap[s.id] ?? 0 }))

        if (!mounted) return
        const top = enriched
          .sort((a, b) => b.score - a.score)
          .slice(0, 5)
          .map((e) => ({ id: e.id, symbol: e.symbol, name: e.name, score: Math.round(e.score * 100) / 100 }))

        setOpps(top)
      } catch (err) {
        console.error(err)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    load()

    return () => {
      mounted = false
    }
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Opportunities</CardTitle>
      </CardHeader>
      <CardContent>
        {loading && <div className="text-sm text-gray-500">Scanning market...</div>}

        {!loading && opps.length === 0 && <div className="text-sm text-gray-500">No opportunities found.</div>}

        <ul className="space-y-2">
          {opps.map((o) => (
            <li key={o.id} className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{o.symbol}</div>
                <div className="text-xs text-gray-500">{o.name}</div>
              </div>
              <div className="text-sm font-medium text-right">
                <div className="text-blue-600">{o.score.toFixed(2)}</div>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
