"use client"

import { useState } from "react"
import { Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"

// Simulated map markers
const markers = [
  { id: 1, type: "crossing", x: 45, y: 35, label: "Главная улица" },
  { id: 2, type: "crossing", x: 65, y: 55, label: "Дубовая улица" },
  { id: 3, type: "danger", x: 30, y: 50, label: "Слепая зона" },
  { id: 4, type: "danger", x: 70, y: 30, label: "Зона высокого риска" },
  { id: 5, type: "report", x: 55, y: 65, label: "Пользовательский отчет" },
  { id: 6, type: "report", x: 25, y: 70, label: "Недавний отчет" },
  { id: 7, type: "partner", x: 50, y: 45, label: "NyamCaffee" },
  { id: 8, type: "partner", x: 75, y: 60, label: "МирКубиков" },
  { id: 9, type: "user", x: 48, y: 52, label: "Вы" },
]

const markerStyles: Record<string, { bg: string; border: string; icon: string }> = {
  crossing: { bg: "bg-success", border: "border-success", icon: "ОП" },
  danger: { bg: "bg-primary", border: "border-primary", icon: "!" },
  report: { bg: "bg-accent", border: "border-accent", icon: "?" },
  partner: { bg: "bg-blue-500", border: "border-blue-500", icon: "Д" },
  user: { bg: "bg-secondary", border: "border-secondary", icon: "" },
}

export function MapView() {
  const [selectedMarker, setSelectedMarker] = useState<number | null>(null)

  return (
    <div className="relative h-full w-full">
      {/* Simulated map background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-sky-50">
        {/* Grid pattern */}
        <svg className="h-full w-full opacity-30" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#94a3b8" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Simulated roads */}
        <div className="absolute left-0 right-0 top-1/2 h-8 -translate-y-1/2 bg-gray-300/50" />
        <div className="absolute bottom-0 left-1/2 top-0 w-8 -translate-x-1/2 bg-gray-300/50" />
        <div className="absolute left-1/4 top-0 h-full w-6 rotate-12 bg-gray-300/30" />
        <div className="absolute bottom-0 left-0 right-0 top-2/3 w-6 translate-x-[60%] rotate-45 bg-gray-300/30" />

        {/* Railway lines */}
        <div className="absolute left-0 right-0 top-[40%] h-2 bg-secondary/60">
          <div className="absolute inset-0 flex items-center">
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i} className="mx-2 h-3 w-1 bg-secondary" />
            ))}
          </div>
        </div>
        <div className="absolute bottom-[25%] left-0 right-0 h-2 bg-secondary/60">
          <div className="absolute inset-0 flex items-center">
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i} className="mx-2 h-3 w-1 bg-secondary" />
            ))}
          </div>
        </div>

        {/* Green areas */}
        <div className="absolute left-[10%] top-[15%] h-20 w-24 rounded-2xl bg-green-200/50" />
        <div className="absolute bottom-[35%] right-[15%] h-16 w-20 rounded-2xl bg-green-200/50" />
        <div className="absolute bottom-[10%] left-[5%] h-24 w-16 rounded-2xl bg-green-200/50" />
      </div>

      {/* Map markers */}
      {markers.map((marker) => (
        <button
          key={marker.id}
          onClick={() => setSelectedMarker(marker.id === selectedMarker ? null : marker.id)}
          className={`absolute z-10 flex items-center justify-center transition-all ${
            marker.type === "user"
              ? "h-6 w-6 rounded-full border-4 border-white shadow-xl"
              : "h-8 w-8 rounded-full border-2 border-white shadow-lg hover:scale-110"
          } ${markerStyles[marker.type].bg}`}
          style={{ left: `${marker.x}%`, top: `${marker.y}%`, transform: "translate(-50%, -50%)" }}
        >
          {marker.type === "user" ? (
            <div className="h-2 w-2 rounded-full bg-white" />
          ) : (
            <span className="text-xs font-bold text-white">{markerStyles[marker.type].icon}</span>
          )}
          {selectedMarker === marker.id && marker.type !== "user" && (
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-lg">
              {marker.label}
              <div className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-card" />
            </div>
          )}
        </button>
      ))}

      {/* User location pulse */}
      <div
        className="absolute z-0 h-16 w-16 rounded-full bg-secondary/20"
        style={{ left: "48%", top: "52%", transform: "translate(-50%, -50%)" }}
      >
        <div className="absolute inset-0 animate-ping rounded-full bg-secondary/30" />
      </div>

      {/* Current location button */}
      <Button
        size="icon"
        className="absolute bottom-44 right-4 z-20 h-12 w-12 rounded-full bg-card shadow-lg hover:bg-card"
      >
        <Navigation className="h-5 w-5 text-primary" />
      </Button>
    </div>
  )
}
