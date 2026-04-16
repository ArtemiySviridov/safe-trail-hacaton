import { MobileNav } from "@/components/mobile-nav"
import { MapView } from "@/components/map/map-view"
import { MapHeader } from "@/components/map/map-header"
import { MapLegend } from "@/components/map/map-legend"
import { MapBottomSheet } from "@/components/map/map-bottom-sheet"
import { ReportButton } from "@/components/map/report-button"
import { GeoNotification } from "@/components/map/geo-notification"

export default function MapPage() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-background">
      <MapHeader />
      <GeoNotification />
      <MapView />
      <MapLegend />
      <ReportButton />
      <MapBottomSheet />
      <MobileNav />
    </div>
  )
}
