"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LocalDB } from "@/lib/local-storage/db"

export default function ManagerTransactionsPage() {
  const [transactions, setTransactions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLoading(true)
      try {
        const tx = await LocalDB.getAllTransactions()
        if (!mounted) return
        setTransactions(tx || [])
      } catch (e) {
        console.error(e)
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
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto p-6">
        <Card>
          <CardHeader>
            <CardTitle>All Transactions (Demo)</CardTitle>
          </CardHeader>
          <CardContent>
            {loading && <div className="text-sm text-gray-500">Loading transactions...</div>}
            {!loading && transactions.length === 0 && <div className="text-sm text-gray-500">No transactions yet.</div>}
            {!loading && transactions.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b bg-gray-50">
                    <tr>
                      <th className="p-3 text-left text-xs font-semibold text-gray-600">ID</th>
                      <th className="p-3 text-left text-xs font-semibold text-gray-600">Investor</th>
                      <th className="p-3 text-left text-xs font-semibold text-gray-600">Fund</th>
                      <th className="p-3 text-left text-xs font-semibold text-gray-600">Type</th>
                      <th className="p-3 text-right text-xs font-semibold text-gray-600">Amount</th>
                      <th className="p-3 text-right text-xs font-semibold text-gray-600">Status</th>
                      <th className="p-3 text-right text-xs font-semibold text-gray-600">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((t) => (
                      <tr key={t.id} className="border-b hover:bg-gray-50">
                        <td className="p-3 text-sm">{t.id}</td>
                        <td className="p-3 text-sm">{t.investor_id}</td>
                        <td className="p-3 text-sm">{t.fund_id}</td>
                        <td className="p-3 text-sm">{t.transaction_type}</td>
                        <td className="p-3 text-sm text-right">{t.amount}</td>
                        <td className="p-3 text-sm text-right">{t.status}</td>
                        <td className="p-3 text-sm text-right">{t.created_at}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
