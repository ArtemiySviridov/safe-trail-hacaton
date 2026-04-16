import { Card } from "@/components/ui/card"
import { Crown, Star, Trophy, Award } from "lucide-react"

const levels = [
  { name: "Бронза", icon: Award, minPoints: 0, color: "text-amber-600" },
  { name: "Серебро", icon: Star, minPoints: 1000, color: "text-slate-400" },
  { name: "Золото", icon: Trophy, minPoints: 2500, color: "text-yellow-500" },
  { name: "Платина", icon: Crown, minPoints: 5000, color: "text-indigo-400" },
]

export function RewardLevel() {
  const currentPoints = 2450
  const currentLevel = levels.filter((l) => currentPoints >= l.minPoints).pop()!
  const nextLevel = levels.find((l) => currentPoints < l.minPoints)
  const progress = nextLevel
    ? ((currentPoints - currentLevel.minPoints) / (nextLevel.minPoints - currentLevel.minPoints)) * 100
    : 100

  return (
    <Card className="mb-6 rounded-2xl border-0 bg-card p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-500/10">
            <currentLevel.icon className={`h-6 w-6 ${currentLevel.color}`} />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Текущий уровень</p>
            <p className="text-lg font-bold text-foreground">{currentLevel.name}</p>
          </div>
        </div>
        {nextLevel && (
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Следующий уровень</p>
            <p className="font-semibold text-foreground">{nextLevel.name}</p>
          </div>
        )}
      </div>

      {nextLevel && (
        <>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Прогресс</span>
            <span className="font-medium text-foreground">
              {currentPoints} / {nextLevel.minPoints}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent to-accent/80 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            {nextLevel.minPoints - currentPoints} Пульсов до {nextLevel.name}
          </p>
        </>
      )}

      <div className="mt-4 flex justify-between">
        {levels.map((level, index) => (
          <div
            key={level.name}
            className={`flex flex-col items-center gap-1 ${
              currentPoints >= level.minPoints ? "opacity-100" : "opacity-40"
            }`}
          >
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full ${
                currentPoints >= level.minPoints ? "bg-accent/20" : "bg-muted"
              }`}
            >
              <level.icon className={`h-4 w-4 ${level.color}`} />
            </div>
            <span className="text-[10px] text-muted-foreground">{level.name}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}
