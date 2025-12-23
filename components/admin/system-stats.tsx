"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

export function SystemStats() {
  // Mock data for demonstration
  const monthlyData = [
    { month: "Jan", transactions: 45, newUsers: 12 },
    { month: "Feb", transactions: 52, newUsers: 18 },
    { month: "Mar", transactions: 61, newUsers: 15 },
    { month: "Apr", transactions: 58, newUsers: 22 },
    { month: "May", transactions: 70, newUsers: 28 },
    { month: "Jun", transactions: 85, newUsers: 35 },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>System Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="transactions" fill="#3b82f6" name="Transactions" />
            <Bar dataKey="newUsers" fill="#10b981" name="New Users" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
