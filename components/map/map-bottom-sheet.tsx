"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, MapPin, Users, Flag, ChevronUp, ChevronDown } from "lucide-react"

export function MapBottomSheet() {
  const [isExpanded, setIsExpanded] = useState(true)

  return (
    <Card className="absolute bottom-20 left-0 right-0 z-20 mx-4 overflow-hidden rounded-t-2xl border-0 bg-card/95 shadow-2xl backdrop-blur-sm">
      {/* Handle */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex w-full items-center justify-center py-2"
      >
        <div className="h-1 w-10 rounded-full bg-muted-foreground/30" />
      </button>

      {/* Content */}
      <div className={`overflow-hidden transition-all ${isExpanded ? "max-h-96" : "max-h-0"}`}>
        <div className="px-4 pb-4">
          {/* Selected Point Info */}
          <div className="mb-4 flex items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <AlertTriangle className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <div className="mb-1 flex items-center gap-2">
                <h3 className="font-semibold text-foreground">Слепая зона</h3>
                <Badge variant="destructive" className="text-xs">
                  Высокий риск
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Зона ограниченной видимости вблизи железнодорожных путей. Соблюдайте крайнюю осторожность.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="mb-4 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-muted/50 p-3 text-center">
              <MapPin className="mx-auto mb-1 h-4 w-4 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">Дистанция</p>
              <p className="font-semibold text-foreground">200м</p>
            </div>
            <div className="rounded-xl bg-muted/50 p-3 text-center">
              <Users className="mx-auto mb-1 h-4 w-4 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">Жалоб</p>
              <p className="font-semibold text-foreground">24</p>
            </div>
            <div className="rounded-xl bg-muted/50 p-3 text-center">
              <Flag className="mx-auto mb-1 h-4 w-4 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">Аппрув</p>
              <p className="font-semibold text-success">Да</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 rounded-xl">
              Построить маршрут
            </Button>
            <Button className="flex-1 rounded-xl">
              <Flag className="mr-2 h-4 w-4" />
              Репорт
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
