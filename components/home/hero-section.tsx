import { Button } from "@/components/ui/button"
import { ArrowRight, Shield } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary/80 p-6 text-primary-foreground">
      <div className="absolute -right-4 -top-4 opacity-10">
        <Shield className="h-32 w-32" />
      </div>
      <div className="relative z-10">
        <h1 className="mb-2 text-2xl font-bold leading-tight text-balance">
          Изучите правила безопасности на железной дороге. Получайте награды. Спасайте жизни.
        </h1>
        <p className="mb-4 text-sm text-primary-foreground/80">
          Присоединяйтесь к тысячам людей, которые учатся безопасному поведению вблизи железных дорог
        </p>
        <Button 
          asChild
          size="lg" 
          className="w-full rounded-xl bg-white text-primary font-semibold hover:bg-white/90 shadow-lg"
        >
          <Link href="/learn">
            Начать обучение
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
