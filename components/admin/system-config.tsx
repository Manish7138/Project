"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"

export function SystemConfig() {
  const [maintenance, setMaintenance] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const cfg = JSON.parse(localStorage.getItem("system_config") || "{}")
    setMaintenance(Boolean(cfg.maintenanceMode))
  }, [])

  const save = () => {
    setSaving(true)
    const cfg = { maintenanceMode: maintenance }
    localStorage.setItem("system_config", JSON.stringify(cfg))
    // small delay to simulate save
    setTimeout(() => setSaving(false), 300)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>System Configuration</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Maintenance Mode</p>
            <p className="text-xs text-gray-500">Toggle to place system in maintenance for demo users</p>
          </div>
          <div className="flex items-center gap-4">
            <Switch checked={maintenance} onCheckedChange={(v) => setMaintenance(Boolean(v))} />
            <Button onClick={save} disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
