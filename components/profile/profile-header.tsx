import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Trophy, Settings, Share2 } from "lucide-react"

export function ProfileHeader() {
  return (
    <Card className="mb-6 overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-secondary to-secondary/90 p-6 text-secondary-foreground shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="h-20 w-20 border-4 border-white/20">
            <AvatarImage src="/placeholder-avatar.jpg" alt="John Doe" />
            <AvatarFallback className="bg-primary text-2xl font-bold text-primary-foreground">
              ЖД
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-xl font-bold">Железно Дорожный</h1>
            <p className="text-sm text-secondary-foreground/70">zhel.dor@mail.ru</p>
            <div className="mt-2 flex items-center gap-2">
              <Badge className="bg-yellow-500/20 text-yellow-300">
                <Trophy className="mr-1 h-3 w-3" />
                Золотой участник
              </Badge>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <Button
          variant="secondary"
          size="sm"
          className="flex-1 rounded-xl bg-white/10 text-secondary-foreground hover:bg-white/20"
        >
          <Settings className="mr-2 h-4 w-4" />
          Настройки
        </Button>
        <Button
          variant="secondary"
          size="sm"
          className="flex-1 rounded-xl bg-white/10 text-secondary-foreground hover:bg-white/20"
        >
          <Share2 className="mr-2 h-4 w-4" />
          Поделиться
        </Button>
      </div>
    </Card>
  )
}
