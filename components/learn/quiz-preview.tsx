"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle, Zap, ChevronRight } from "lucide-react"

const quizQuestions = [
  {
    id: 1,
    question: "Что необходимо сделать при приближении к железнодорожному переходу?",
    options: [
      { id: "a", text: "Ускориться, чтобы быстрее перейти", correct: false },
      { id: "b", text: "Остановиться, посмотреть и прислушаться", correct: true },
      { id: "c", text: "Постоянно сигналить", correct: false },
      { id: "d", text: "Закрыть глаза и надеяться на лучшее", correct: false },
    ],
    points: 25,
  },
  {
    id: 2,
    question: "На каком расстоянии следует находиться от железнодорожных путей?",
    options: [
      { id: "a", text: "Не менее 5 метров", correct: true },
      { id: "b", text: "Прямо у края", correct: false },
      { id: "c", text: "Достаточно 1 метра", correct: false },
      { id: "d", text: "Расстояние не имеет значения", correct: false },
    ],
    points: 25,
  },
  {
    id: 3,
    question: "Когда безопасно переходить железнодорожные пути?",
    options: [
      { id: "a", text: "Когда поезд виден далеко", correct: false },
      { id: "b", text: "Только в специально отведённых местах, если путь свободен", correct: true },
      { id: "c", text: "В любое время, если вы спешите", correct: false },
      { id: "d", text: "Когда другие люди переходят", correct: false },
    ],
    points: 30,
  },
]

export function QuizPreview() {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({})
  const [showResults, setShowResults] = useState<Record<number, boolean>>({})

  const handleSelectAnswer = (questionId: number, optionId: string) => {
    if (showResults[questionId]) return
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionId }))
  }

  const handleCheckAnswer = (questionId: number) => {
    setShowResults((prev) => ({ ...prev, [questionId]: true }))
  }

  const getOptionStyle = (questionId: number, option: { id: string; correct: boolean }) => {
    if (!showResults[questionId]) {
      return selectedAnswers[questionId] === option.id
        ? "border-primary bg-primary/5"
        : "border-border hover:border-primary/50"
    }
    if (option.correct) {
      return "border-success bg-success/10"
    }
    if (selectedAnswers[questionId] === option.id && !option.correct) {
      return "border-destructive bg-destructive/10"
    }
    return "border-border opacity-50"
  }

  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Быстрый Квиз
        </h2>
        <Badge variant="secondary" className="bg-accent/10 text-accent">
          <Zap className="mr-1 h-3 w-3" />
          80 пульсов доступно
        </Badge>
      </div>
      <div className="flex flex-col gap-4">
        {quizQuestions.map((quiz, index) => (
          <Card key={quiz.id} className="overflow-hidden rounded-2xl border-0 bg-card shadow-sm">
            <div className="border-b border-border bg-muted/30 px-4 py-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">
                  Вопрос {index + 1}
                </span>
                <Badge variant="outline" className="text-xs">
                  +{quiz.points} пульсов
                </Badge>
              </div>
            </div>
            <div className="p-4">
              <p className="mb-4 font-medium text-foreground">{quiz.question}</p>
              <div className="flex flex-col gap-2">
                {quiz.options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleSelectAnswer(quiz.id, option.id)}
                    disabled={showResults[quiz.id]}
                    className={`flex items-center justify-between rounded-xl border-2 p-3 text-left transition-all ${getOptionStyle(quiz.id, option)}`}
                  >
                    <span className="text-sm text-foreground">{option.text}</span>
                    {showResults[quiz.id] && option.correct && (
                      <CheckCircle2 className="h-5 w-5 text-success" />
                    )}
                    {showResults[quiz.id] &&
                      selectedAnswers[quiz.id] === option.id &&
                      !option.correct && <XCircle className="h-5 w-5 text-destructive" />}
                  </button>
                ))}
              </div>
              {!showResults[quiz.id] && selectedAnswers[quiz.id] && (
                <Button
                  onClick={() => handleCheckAnswer(quiz.id)}
                  className="mt-4 w-full rounded-xl"
                >
                  Проверить ответ
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              )}
              {showResults[quiz.id] && (
                <div
                  className={`mt-4 rounded-xl p-3 ${
                    quizQuestions
                      .find((q) => q.id === quiz.id)
                      ?.options.find((o) => o.id === selectedAnswers[quiz.id])?.correct
                      ? "bg-success/10 text-success"
                      : "bg-destructive/10 text-destructive"
                  }`}
                >
                  <p className="text-sm font-medium">
                    {quizQuestions
                      .find((q) => q.id === quiz.id)
                      ?.options.find((o) => o.id === selectedAnswers[quiz.id])?.correct
                      ? `Верно! +${quiz.points} пульсов заработано`
                      : "Неверно. Перечитайте курс заново и пройдите квиз!"}
                  </p>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
