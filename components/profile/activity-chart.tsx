"use client"

import { Card } from "@/components/ui/card"

const activityData = [
  { day: "Пн", value: 40 },
  { day: "Вт", value: 65 },
  { day: "Ср", value: 85 },
  { day: "Чт", value: 55 },
  { day: "Пт", value: 90 },
  { day: "Сб", value: 70 },
  { day: "Вс", value: 45 },
]

const maxValue = Math.max(...activityData.map((d) => d.value))

export function ActivityChart() {
  return (
    <section className="mb-6">
      <h2 className="mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wide">
        Активности недели
      </h2>
      <Card className="rounded-2xl border-0 bg-card p-4 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-foreground">450</p>
            <p className="text-sm text-muted-foreground">Пульсы этой недели</p>
          </div>
          <div className="rounded-xl bg-success/10 px-3 py-1">
            <span className="text-sm font-medium text-success">+12%</span>
          </div>
        </div>
        <div className="flex items-end justify-between gap-2 h-32">
          {activityData.map((data) => (
            <div key={data.day} className="flex flex-1 flex-col items-center gap-2">
              <div className="relative w-full flex justify-center">
                <div
                  className="w-8 rounded-t-lg bg-gradient-to-t from-primary to-primary/60 transition-all"
                  style={{ height: `${(data.value / maxValue) * 100}px` }}
                />
              </div>
              <span className="text-xs text-muted-foreground">{data.day}</span>
            </div>
          ))}
        </div>
      </Card>
    </section>
  )
}
