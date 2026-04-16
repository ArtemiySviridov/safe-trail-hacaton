import { AlertTriangle, MapPin } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function GeoAlert() {
  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wide">
        Гео-уведомление
      </h2>
      <Card className="overflow-hidden rounded-2xl border-2 border-accent/50 bg-accent/5 p-0 shadow-sm">
        <div className="flex items-start gap-3 p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/20">
            <AlertTriangle className="h-5 w-5 text-accent" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-foreground">Рядом железнодорожный переход</p>
            <p className="mb-3 text-sm text-muted-foreground">
              Вы рядом с ж/д переходом. Будьте бдительны и соблюдайте правила техники безопасности.
            </p>
            <Button asChild size="sm" variant="outline" className="rounded-xl border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              <Link href="/map">
                <MapPin className="mr-2 h-4 w-4" />
                Посмотреть на карте
              </Link>
            </Button>
          </div>
        </div>
        <div className="border-t border-accent/20 bg-accent/10 px-4 py-2">
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent"></span>
            </span>
            Службы определения местоположения активны
          </p>
        </div>
      </Card>
    </section>
  )
}
