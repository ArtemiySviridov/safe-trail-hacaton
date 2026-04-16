import { Card } from "@/components/ui/card"
import { Zap, TrendingUp } from "lucide-react"

export function PulsesBalance() {
  return (
    <Card className="mb-6 overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-accent to-accent/80 p-6 text-accent-foreground shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="mb-1 text-sm text-accent-foreground/70">Доступно пульсов</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold">2,450</span>
            <Zap className="h-6 w-6" />
          </div>
        </div>
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
          <Zap className="h-8 w-8" />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2">
        <TrendingUp className="h-4 w-4" />
        <span className="text-sm">+350 Пульсов заработано на этой неделе</span>
      </div>
    </Card>
  )
}
