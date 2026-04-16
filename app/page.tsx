import { AppHeader } from "@/components/app-header"
import { MobileNav } from "@/components/mobile-nav"
import { HeroSection } from "@/components/home/hero-section"
import { StatsCards } from "@/components/home/stats-cards"
import { QuickActions } from "@/components/home/quick-actions"
import { RecentAchievements } from "@/components/home/recent-achievements"
import { GeoAlert } from "@/components/home/geo-alert"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background pb-24">
      <AppHeader />
      <main className="mx-auto max-w-md px-4 py-4">
        <HeroSection />
        <StatsCards />
        <QuickActions />
        <RecentAchievements />
        <GeoAlert />
      </main>
      <MobileNav />
    </div>
  )
}
