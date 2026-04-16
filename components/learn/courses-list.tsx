"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Zap, ChevronRight, CheckCircle2, PlayCircle } from "lucide-react"
import { JSX } from "react"

const courses = [
  {
    id: 1,
    title: "Основы безопасного перехода железной дороги",
    description: "Изучите основные правила безопасного перехода железнодорожных путей",
    duration: "15 мин",
    difficulty: "Начинающий",
    difficultyColor: "bg-success/10 text-success",
    progress: 100,
    points: 150,
    completed: true,
    thumbnail: "railway-crossing",
  },
  {
    id: 2,
    title: "Правила для детей",
    description: "Обучение правилам безопасности для детей в понятной и доступной форме",
    duration: "20 мин",
    difficulty: "Начальный",
    difficultyColor: "bg-success/10 text-success",
    progress: 65,
    points: 200,
    completed: false,
    thumbnail: "children-safety",
  },
  {
    id: 3,
    title: "Экстренные ситуации",
    description: "Что делать в случае чрезвычайных ситуаций на железной дороге",
    duration: "25 мин",
    difficulty: "Средний",
    difficultyColor: "bg-accent/10 text-accent",
    progress: 30,
    points: 250,
    completed: false,
    thumbnail: "emergency",
  },
  {
    id: 4,
    title: "Опасные слепые зоны",
    description: "Понимание и предотвращение опасностей в слепых зонах у железной дороги",
    duration: "18 мин",
    difficulty: "Средний",
    difficultyColor: "bg-accent/10 text-accent",
    progress: 0,
    points: 200,
    completed: false,
    thumbnail: "blind-spots",
  },
  {
    id: 5,
    title: "Поведение рядом с поездами",
    description: "Правила безопасного поведения рядом с движущимися поездами",
    duration: "22 мин",
    difficulty: "Продвинутый",
    difficultyColor: "bg-primary/10 text-primary",
    progress: 0,
    points: 300,
    completed: false,
    thumbnail: "train-behavior",
  },
]

function CourseIcon({ type, className }: { type: string; className?: string }) {
  const icons: Record<string, JSX.Element> = {
    "railway-crossing": (
      <svg viewBox="0 0 48 48" className={className} fill="none">
        <rect x="8" y="8" width="32" height="32" rx="4" className="fill-primary/20" />
        <path d="M24 16v16M16 24h16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="stroke-primary" />
        <circle cx="24" cy="24" r="4" className="fill-primary" />
      </svg>
    ),
    "children-safety": (
      <svg viewBox="0 0 48 48" className={className} fill="none">
        <circle cx="24" cy="14" r="6" className="fill-success" />
        <path d="M16 40v-12a8 8 0 0116 0v12" className="fill-success/30" />
        <path d="M20 32h8" stroke="currentColor" strokeWidth="2" className="stroke-success" />
      </svg>
    ),
    "emergency": (
      <svg viewBox="0 0 48 48" className={className} fill="none">
        <path d="M24 8l16 28H8L24 8z" className="fill-primary/20" />
        <path d="M24 20v8M24 32v2" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="stroke-primary" />
      </svg>
    ),
    "blind-spots": (
      <svg viewBox="0 0 48 48" className={className} fill="none">
        <circle cx="24" cy="24" r="12" className="fill-accent/20" />
        <path d="M16 24c0-4.4 3.6-8 8-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="stroke-accent" />
        <circle cx="24" cy="24" r="3" className="fill-accent" />
        <path d="M32 16l4-4M32 32l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="stroke-accent" />
      </svg>
    ),
    "train-behavior": (
      <svg viewBox="0 0 48 48" className={className} fill="none">
        <rect x="12" y="12" width="24" height="20" rx="4" className="fill-secondary/30" />
        <rect x="16" y="16" width="16" height="8" rx="2" className="fill-secondary" />
        <circle cx="18" cy="36" r="3" className="fill-secondary" />
        <circle cx="30" cy="36" r="3" className="fill-secondary" />
      </svg>
    ),
  }
  return icons[type] || icons["railway-crossing"]
}

export function CoursesList() {
  return (
    <section className="mb-6">
      <h2 className="mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wide">
        Доступные курсы
      </h2>
      <div className="flex flex-col gap-3">
        {courses.map((course) => (
          <Card
            key={course.id}
            className="overflow-hidden rounded-2xl border-0 bg-card shadow-sm transition-all hover:shadow-md active:scale-[0.99]"
          >
            <div className="flex gap-4 p-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-muted">
                <CourseIcon type={course.thumbnail} className="h-12 w-12" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="mb-1 flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-foreground leading-tight">{course.title}</h3>
                  {course.completed && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
                  )}
                </div>
                <p className="mb-2 text-sm text-muted-foreground line-clamp-1">
                  {course.description}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className={`text-xs ${course.difficultyColor}`}>
                    {course.difficulty}
                  </Badge>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-medium text-accent">
                    <Zap className="h-3 w-3" />
                    {course.points} пульсов
                  </span>
                </div>
              </div>
            </div>
            {!course.completed && (
              <div className="border-t border-border bg-muted/30 px-4 py-3">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Прогресс</span>
                  <span className="font-medium text-foreground">{course.progress}%</span>
                </div>
                <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
                <Button size="sm" className="w-full rounded-xl">
                  {course.progress > 0 ? (
                    <>
                      Продолжить
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </>
                  ) : (
                    <>
                      <PlayCircle className="mr-1 h-4 w-4" />
                      Начать курс
                    </>
                  )}
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </section>
  )
}
