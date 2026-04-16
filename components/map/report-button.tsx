"use client"

import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ReportButton() {
  return (
    <Button
      size="lg"
      className="absolute bottom-44 left-1/2 z-20 -translate-x-1/2 rounded-full px-6 shadow-xl"
    >
      <Plus className="mr-2 h-5 w-5" />
      Сообщить об опасной точке
    </Button>
  )
}
