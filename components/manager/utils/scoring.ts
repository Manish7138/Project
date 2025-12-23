import { Security } from "@/lib/local-storage/db"
import { detectMACrossover } from "./trends"

export function scoreSecurity(s: Security) {
  // simple composite: momentum (pct change) + volatility penalty + MA signal bonus
  const pct = s.previous_close ? (s.current_price - s.previous_close) / s.previous_close : 0
  const momentum = Math.tanh(pct * 5)

  const vol = Math.max(1, s.volume || 1)
  const volPenalty = Math.min(0.5, 1 / Math.log10(vol + 10))

  // MA crossover bonus (prefer bullish)
  const ma = detectMACrossover(s.nav_history || [], 5, 20)
  const maBonus = ma.signal === "bullish" ? 0.3 : ma.signal === "bearish" ? -0.2 : 0

  const raw = momentum - volPenalty + maBonus
  // normalize roughly into 0..100
  const normalized = Math.round((raw + 1.5) / 3 * 100)
  return Math.max(0, Math.min(100, normalized))
}
import { LocalDB } from "@/lib/local-storage/db"

function mean(arr: number[]) {
  if (!arr.length) return 0
  return arr.reduce((s, v) => s + v, 0) / arr.length
}

function stddev(arr: number[]) {
  if (arr.length <= 1) return 0
  const m = mean(arr)
  const variance = arr.reduce((s, v) => s + (v - m) ** 2, 0) / (arr.length - 1)
  return Math.sqrt(variance)
}

export function computeMomentumFromNAV(navHistory: { nav: number; date: string }[]) {
  if (!navHistory || navHistory.length < 2) return 0
  const sorted = [...navHistory].sort((a, b) => a.date.localeCompare(b.date))
  const first = sorted[0].nav
  const last = sorted[sorted.length - 1].nav
  if (first === 0) return 0
  return ((last - first) / first) * 100
}

export function computeVolatilityFromNAV(navHistory: { nav: number; date: string }[]) {
  if (!navHistory || navHistory.length < 2) return 0
  const sorted = [...navHistory].sort((a, b) => a.date.localeCompare(b.date))
  const returns: number[] = []
  for (let i = 1; i < sorted.length; i++) {
    const prev = sorted[i - 1].nav
    const cur = sorted[i].nav
    if (prev === 0) continue
    returns.push((cur - prev) / prev)
  }
  return stddev(returns) * 100
}

export async function computeScoreForFund(fundId: string) {
  try {
    const navHistory = await LocalDB.getNAVHistory(fundId)
    if (!navHistory || navHistory.length < 2) return 0

    const momentum = computeMomentumFromNAV(navHistory)
    const volatility = computeVolatilityFromNAV(navHistory)

    const scoreRaw = volatility > 0 ? momentum / volatility : momentum
    const capped = Math.max(Math.min(scoreRaw, 20), -20)
    const scaled = (capped + 20) / 40
    const score = Math.round(scaled * 10000) / 100
    return score
  } catch (err) {
    console.error("computeScoreForFund", err)
    return 0
  }
}

export async function computeScoreForSecurity(security: { fund_id?: string; symbol?: string }) {
  if (security.fund_id) return computeScoreForFund(security.fund_id)
  const funds = await LocalDB.getFunds()
  const fund = funds.find((f) => f.fund_code === security.symbol)
  if (fund) return computeScoreForFund(fund.id)
  return 0
}
