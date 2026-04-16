import { Card } from "@/components/ui/card"
import { ChevronRight, Bell, Shield, MapPin, HelpCircle, LogOut } from "lucide-react"

const settingsItems = [
  {
    icon: Bell,
    title: "Уведомления",
    description: "Управление вашими уведомлениями",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: Shield,
    title: "Приватность",
    description: "Контроль ваших данных",
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    icon: MapPin,
    title: "Настройки локации",
    description: "Управление гео-трекингом",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: HelpCircle,
    title: "Помощь и поддержка",
    description: "Связь с админом",
    color: "text-indigo-500",
    bgColor: "bg-indigo-500/10",
  },
]

export function ProfileSettings() {
  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wide">
        Настройки
      </h2>
      <Card className="overflow-hidden rounded-2xl border-0 bg-card shadow-sm">
        {settingsItems.map((item, index) => (
          <button
            key={item.title}
            className={`flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-muted/50 ${
              index < settingsItems.length - 1 ? "border-b border-border" : ""
            }`}
          >
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.bgColor}`}>
              <item.icon className={`h-5 w-5 ${item.color}`} />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">{item.title}</p>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </button>
        ))}
      </Card>
      <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-destructive/20 bg-destructive/5 p-4 text-destructive transition-colors hover:bg-destructive/10">
        <LogOut className="h-5 w-5" />
        <span className="font-medium">Выход</span>
      </button>
    </section>
  )
}
