"use client"

import { AlertTriangle, X } from "lucide-react"
import { useState } from "react"

export function GeoNotification() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="absolute left-4 right-4 top-20 z-30 mx-auto max-w-md">
      <div className="flex items-center gap-3 rounded-xl bg-accent/95 px-4 py-3 text-accent-foreground shadow-lg backdrop-blur-sm">
        <AlertTriangle className="h-5 w-5 shrink-0" />
        <p className="flex-1 text-sm font-medium">
          В 200 метрах впереди обнаружен железнодорожный переезд. Будьте внимательны!
        </p>
        <button
          onClick={() => setIsVisible(false)}
          className="shrink-0 rounded-lg p-1 hover:bg-black/10"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
