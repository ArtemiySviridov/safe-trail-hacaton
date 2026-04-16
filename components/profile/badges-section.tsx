import { Card } from "@/components/ui/card"
import { Trophy, Shield, Star, Zap, Target, Award, Crown, Medal } from "lucide-react"

const badges = [
  {
    icon: Trophy,
    name: "Чемпион безопасности",
    earned: true,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
  },
  {
    icon: Shield,
    name: "Первый ответчик",
    earned: true,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    icon: Star,
    name: "Квиз Мастер",
    earned: true,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Zap,
    name: "Быстроучка",
    earned: true,
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Target,
    name: "Отличный счет",
    earned: true,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: Award,
    name: "Герой сообщества",
    earned: true,
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
  },
  {
    icon: Crown,
    name: "Ж/д эксперт",
    earned: true,
    color: "text-indigo-500",
    bgColor: "bg-indigo-500/10",
  },
  {
    icon: Medal,
    name: "Топ репортчик",
    earned: true,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
]

export function BadgesSection() {
  return (
    <section className="mb-6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Полученные бэйджи
        </h2>
        <span className="text-sm font-medium text-primary">8 / 15</span>
      </div>
      <Card className="rounded-2xl border-0 bg-card p-4 shadow-sm">
        <div className="grid grid-cols-4 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.name}
              className={`flex flex-col items-center gap-1 ${!badge.earned && "opacity-40"}`}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${badge.bgColor}`}
              >
                <badge.icon className={`h-6 w-6 ${badge.color}`} />
              </div>
              <span className="text-center text-[10px] text-muted-foreground leading-tight">
                {badge.name}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </section>
  )
}
