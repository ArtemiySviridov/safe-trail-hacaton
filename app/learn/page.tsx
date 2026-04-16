import { AppHeader } from "@/components/app-header"
import { MobileNav } from "@/components/mobile-nav"
import { CoursesList } from "@/components/learn/courses-list"
import { QuizPreview } from "@/components/learn/quiz-preview"
import { LearningProgress } from "@/components/learn/learning-progress"

export default function LearnPage() {
  return (
    <div className="min-h-screen bg-background pb-24">
      <AppHeader />
      <main className="mx-auto max-w-md px-4 py-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Обучающие курсы</h1>
          <p className="text-muted-foreground">Овладеть навыками безопасности</p>
        </div>
        <LearningProgress />
        <CoursesList />
        <QuizPreview />
      </main>
      <MobileNav />
    </div>
  )
}
