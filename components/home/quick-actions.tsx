import { BookOpen, MapPin, Gift, UserCircle, ChevronRight } from "lucide-react"
import { Card } from "@/components/ui/card"
import Link from "next/link"

const actions = [
  {
    icon: BookOpen,
    title: "Обучающие курсы",
    description: "Продолжайте свое обучение",
    href: "/learn",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: MapPin,
    title: "Интерактивная карта",
    description: "Сообщайте об опасных зонах и узнавайте о них",
    href: "/map",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: Gift,
    title: "Награды",
    description: "Обменивайте заработанные Пульсы",
    href: "/rewards",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: UserCircle,
    title: "Профиль",
    description: "Просматривайте ваши достижения",
    href: "/profile",
    color: "text-success",
    bgColor: "bg-success/10",
  },
]

export function QuickActions() {
  return (
    <section className="mb-6">
      <h2 className="mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wide">
        Быстрые действия
      </h2>
      <div className="flex flex-col gap-2">
        {actions.map((action) => (
          <Link key={action.href} href={action.href}>
            <Card className="flex items-center gap-4 rounded-2xl border-0 bg-card p-4 shadow-sm transition-all hover:shadow-md active:scale-[0.98]">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${action.bgColor}`}>
                <action.icon className={`h-6 w-6 ${action.color}`} />
              </div>

              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <p className="font-semibold text-foreground">{action.title}</p>
                <p className="text-sm text-muted-foreground">{action.description}</p>
              </div>

              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </Card>
          </Link>
        ))}
      </div>
    </section>
  )
}
