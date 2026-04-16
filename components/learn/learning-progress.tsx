import { Card } from "@/components/ui/card"
import { Trophy, Zap, Target } from "lucide-react"

export function LearningProgress() {
  return (
    <Card className="mb-6 rounded-2xl border-0 bg-gradient-to-br from-secondary to-secondary/90 p-4 text-secondary-foreground shadow-lg">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-sm text-secondary-foreground/70">Ваш уровень</p>
          <p className="text-xl font-bold">Эксперт безопасности</p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
          <Trophy className="h-6 w-6 text-yellow-400" />
        </div>
      </div>
      <div className="mb-3">
        <div className="mb-1 flex justify-between text-sm">
          <span>Прогресс уровня</span>
          <span>2,450 / 3,000 XP</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/20">
          <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-success to-success/80" />
        </div>
      </div>
      <div className="flex justify-between">
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-accent" />
          <span className="text-sm">+50 сегодня</span>
        </div>
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-success" />
          <span className="text-sm">87% точность</span>
        </div>
      </div>
    </Card>
  )
}
