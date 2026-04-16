"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Zap, Coffee, Percent, Film, Gamepad2, Bus, Gift } from "lucide-react"

const rewards = [
  {
    id: 1,
    title: "Бесплатный кофе",
    description: "В любом кафе-партнере SmartПУТЬ",
    partner: "SmartПУТЬ Кафе",
    points: 500,
    icon: Coffee,
    color: "text-amber-600",
    bgColor: "bg-amber-600/10",
    available: true,
  },
  {
    id: 2,
    title: "Скидка в магазине 10%",
    description: "Действительно в магазинах партнерах",
    partner: "Ж/д магазин",
    points: 750,
    icon: Percent,
    color: "text-success",
    bgColor: "bg-success/10",
    available: true,
  },
  {
    id: 3,
    title: "Доступ к мультикам",
    description: "1 месяц образовательных мультиков",
    partner: "МультОбр ТВ",
    points: 1000,
    icon: Film,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    available: true,
  },
  {
    id: 4,
    title: "Мини-Игры",
    description: "Откройте оригинальную Traily Road игру",
    partner: "SmartПУТЬ Игры",
    points: 1500,
    icon: Gamepad2,
    color: "text-primary",
    bgColor: "bg-primary/10",
    available: true,
  },
  {
    id: 5,
    title: "Транспортный бонус",
    description: "Бесплатный дневной проездной на общественный транспорт",
    partner: "Город транзит",
    points: 2000,
    icon: Bus,
    color: "text-indigo-500",
    bgColor: "bg-indigo-500/10",
    available: true,
  },
  {
    id: 6,
    title: "Мистический подарок",
    description: "Эксклюзивный мерч",
    partner: "SmartПУТЬ магазин",
    points: 3000,
    icon: Gift,
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    available: false,
  },
]

export function RewardsList() {
  const userPoints = 2450

  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wide">
        Доступные награды
      </h2>
      <div className="flex flex-col gap-3">
        {rewards.map((reward) => {
          const canRedeem = userPoints >= reward.points
          return (
            <Card
              key={reward.id}
              className={`overflow-hidden rounded-2xl border-0 bg-card shadow-sm transition-all ${
                !reward.available ? "opacity-60" : ""
              }`}
            >
              <div className="flex gap-4 p-4">
                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${reward.bgColor}`}>
                  <reward.icon className={`h-7 w-7 ${reward.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="mb-1 flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-foreground">{reward.title}</h3>
                    {!reward.available && (
                      <Badge variant="secondary" className="text-xs">
                        Скоро...
                      </Badge>
                    )}
                  </div>
                  <p className="mb-1 text-sm text-muted-foreground line-clamp-1">
                    {reward.description}
                  </p>
                  <p className="text-xs text-muted-foreground">Партнер: {reward.partner}</p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-border bg-muted/30 px-4 py-3">
                <div className="flex items-center gap-1">
                  <Zap className="h-4 w-4 text-accent" />
                  <span className="font-bold text-foreground">{reward.points}</span>
                  <span className="text-sm text-muted-foreground">Пульсы</span>
                </div>
                <Button
                  size="sm"
                  className="rounded-xl"
                  disabled={!canRedeem || !reward.available}
                  variant={canRedeem && reward.available ? "default" : "secondary"}
                >
                  {!reward.available
                    ? "Закрыто"
                    : canRedeem
                    ? "Получить"
                    : `Нужно ${reward.points - userPoints} больше`}
                </Button>
              </div>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
