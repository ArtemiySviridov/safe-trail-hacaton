import { BookCheck, Target, Zap, Flame } from "lucide-react"
import { Card } from "@/components/ui/card"

const stats = [
  {
    icon: BookCheck,
    value: "12",
    label: "Курсов выполнено",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Target,
    value: "87%",
    label: "Точность квизов",
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    icon: Zap,
    value: "2,450",
    label: "Пульсов",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Flame,
    value: "7",
    label: "Дней подряд в потоке",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
]

export function StatsCards() {
  return (
    <section className="mb-6">
      <h2 className="mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wide">
        Ваш прогресс
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat) => (
          <Card
            key={stat.label}
            className="flex items-center gap-3 rounded-2xl border-0 bg-card p-4 shadow-sm"
          >
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.bgColor}`}>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>

            <div>
              <p className="text-xl font-bold text-center text-foreground">
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground">
                {stat.label}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
