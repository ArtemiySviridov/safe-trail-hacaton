import { Trophy, Star, Shield, Award } from "lucide-react"
import { Card } from "@/components/ui/card"

const achievements = [
  {
    icon: Trophy,
    title: "Чемпион Безопасности",
    points: "+150",
    time: "2ч назад",
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
  },
  {
    icon: Star,
    title: "Квиз Мастер",
    points: "+75",
    time: "Вчера",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Shield,
    title: "Первый ответчик",
    points: "+200",
    time: "2 дня назад",
    color: "text-success",
    bgColor: "bg-success/10",
  },
]

export function RecentAchievements() {
  return (
    <section className="mb-6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Недавние достижения
        </h2>
        <span className="flex items-center gap-1 text-sm font-medium text-primary">
          <Award className="h-4 w-4" />
          Посмотреть все
        </span>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {achievements.map((achievement, index) => (
          <Card
            key={index}
            className="flex min-w-[140px] flex-col items-center rounded-2xl border-0 bg-card p-4 shadow-sm"
          >
            <div className={`mb-2 flex h-12 w-12 items-center justify-center rounded-full ${achievement.bgColor}`}>
              <achievement.icon className={`h-6 w-6 ${achievement.color}`} />
            </div>
            <p className="text-center text-sm font-semibold text-foreground">{achievement.title}</p>
            <p className="text-xs font-bold text-success">{achievement.points}</p>
            <p className="text-xs text-muted-foreground">{achievement.time}</p>
          </Card>
        ))}
      </div>
    </section>
  )
}
