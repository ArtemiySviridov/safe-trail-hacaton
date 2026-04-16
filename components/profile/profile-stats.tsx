import { Card } from "@/components/ui/card"
import { BookCheck, Target, Zap, Flame, MapPin, Trophy } from "lucide-react"

const stats = [
  {
    icon: BookCheck,
    value: "12",
    label: "Курсов завершено",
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
    label: "Всего пульсов",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Flame,
    value: "42",
    label: "Самый длинный стрик",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
  {
    icon: MapPin,
    value: "18",
    label: "Жалоб сделано",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: Trophy,
    value: "8",
    label: "Бэйджей заработано",
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
  },
]

export function ProfileStats() {
  return (
    <section className="mb-6">
      <h2 className="mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wide">
        Ваша статистика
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

            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <p className="text-lg font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
