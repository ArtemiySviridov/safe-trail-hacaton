"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import { Card } from "@/components/ui/card"

const legendItems = [
  { label: "Официальный переход", color: "bg-success", icon: "ОП" },
  { label: "Опасная зона", color: "bg-primary", icon: "!" },
  { label: "Отметки пользователей", color: "bg-accent", icon: "?" },
  { label: "Местоположение товарища", color: "bg-blue-500", icon: "Д" },
]

export function MapLegend() {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <Card className="absolute bottom-40 left-4 z-20 overflow-hidden rounded-xl border-0 bg-card/95 shadow-lg backdrop-blur-sm">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex w-full items-center justify-between px-3 py-2 text-sm font-medium text-foreground"
      >
        <span>Легенда</span>
        {isExpanded ? (
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronUp className="h-4 w-4 text-muted-foreground" />
        )}
      </button>
      {isExpanded && (
        <div className="border-t border-border px-3 py-2">
          <div className="flex flex-col gap-2">
            {legendItems.map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <div
                  className={`flex h-5 w-5 items-center justify-center rounded-full ${item.color}`}
                >
                  <span className="text-[10px] font-bold text-white">{item.icon}</span>
                </div>
                <span className="text-xs text-muted-foreground">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  )
}
