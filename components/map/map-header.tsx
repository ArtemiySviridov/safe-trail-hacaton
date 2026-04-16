"use client"

import { Search, Menu, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function MapHeader() {
  return (
    <header className="absolute left-0 right-0 top-0 z-30 px-4 pt-4">
      <div className="mx-auto flex max-w-md items-center gap-2">
        
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Поиск локаций..."
            className="w-full rounded-xl border-0 bg-card pl-9 shadow-lg"
          />
        </div>
        
      </div>
    </header>
  )
}
