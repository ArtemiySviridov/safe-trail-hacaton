import { AppHeader } from "@/components/app-header"
import { MobileNav } from "@/components/mobile-nav"
import { ProfileHeader } from "@/components/profile/profile-header"
import { ProfileStats } from "@/components/profile/profile-stats"
import { BadgesSection } from "@/components/profile/badges-section"
import { ActivityChart } from "@/components/profile/activity-chart"
import { ProfileSettings } from "@/components/profile/profile-settings"

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background pb-24">
      <AppHeader />
      <main className="mx-auto max-w-md px-4 py-4">
        <ProfileHeader />
        <ProfileStats />
        <BadgesSection />
        <ActivityChart />
        <ProfileSettings />
      </main>
      <MobileNav />
    </div>
  )
}
