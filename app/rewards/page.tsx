import { AppHeader } from "@/components/app-header"
import { MobileNav } from "@/components/mobile-nav"
import { PulsesBalance } from "@/components/rewards/pulses-balance"
import { RewardLevel } from "@/components/rewards/reward-level"
import { RewardsList } from "@/components/rewards/rewards-list"

export default function RewardsPage() {
  return (
    <div className="min-h-screen bg-background pb-24">
      <AppHeader />
      <main className="mx-auto max-w-md px-4 py-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Награды</h1>
          <p className="text-muted-foreground">Потрать заработанные Пульсы</p>
        </div>
        <PulsesBalance />
        <RewardLevel />
        <RewardsList />
      </main>
      <MobileNav />
    </div>
  )
}
