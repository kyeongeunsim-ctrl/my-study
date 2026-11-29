"use client"

import { CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface ToastProps {
  visible: boolean
  message: string
}

export function Toast({ visible, message }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4 transition-all duration-300",
        visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
      )}
    >
      <div className="flex items-center gap-2 rounded-full border border-border bg-foreground px-4 py-2.5 text-sm font-medium text-background shadow-lg">
        <CheckCircle2 className="h-4 w-4 text-primary-foreground" aria-hidden="true" />
        {message}
      </div>
    </div>
  )
}
