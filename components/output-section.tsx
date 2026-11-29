"use client"

import { Check, ClipboardCopy, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

type Status = "idle" | "loading" | "completed"

interface OutputSectionProps {
  status: Status
  report: string
  onReportChange: (value: string) => void
  onCopy: () => void
}

const STATUS_MAP: Record<
  Status,
  { label: string; className: string; dot: string }
> = {
  idle: {
    label: "정보를 입력하고 생성 버튼을 눌러주세요.",
    className: "border-border bg-secondary text-secondary-foreground",
    dot: "bg-muted-foreground",
  },
  loading: {
    label: "보고서를 정리하고 있습니다...",
    className: "border-accent bg-accent text-accent-foreground",
    dot: "bg-primary animate-pulse",
  },
  completed: {
    label: "보고서 생성이 완료되었습니다.",
    className: "border-primary/20 bg-primary/10 text-primary",
    dot: "bg-primary",
  },
}

export function OutputSection({
  status,
  report,
  onReportChange,
  onCopy,
}: OutputSectionProps) {
  const statusInfo = STATUS_MAP[status]

  return (
    <section
      aria-label="출력 영역"
      className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
    >
      {/* Status */}
      <div
        className={cn(
          "flex items-center gap-2 self-start rounded-full border px-3 py-1.5 text-xs font-medium",
          statusInfo.className,
        )}
        role="status"
        aria-live="polite"
      >
        <span className={cn("h-1.5 w-1.5 rounded-full", statusInfo.dot)} aria-hidden="true" />
        {statusInfo.label}
      </div>

      {/* Result box */}
      <div className="relative mt-4 flex-1">
        {status === "loading" && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 rounded-xl bg-card/70 backdrop-blur-sm">
            <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden="true" />
            <p className="text-sm text-muted-foreground">보고서를 정리하고 있습니다...</p>
          </div>
        )}
        <textarea
          value={report}
          onChange={(e) => onReportChange(e.target.value)}
          placeholder="생성된 일일 보고서가 이곳에 표시됩니다."
          rows={16}
          aria-label="생성된 보고서"
          className="h-full min-h-[340px] w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm leading-relaxed text-foreground shadow-inner outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-ring focus:ring-2 focus:ring-ring/40"
        />
      </div>

      {/* Copy */}
      <button
        type="button"
        onClick={onCopy}
        disabled={!report}
        className={cn(
          "mt-4 flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-ring/50 focus:ring-offset-2 focus:ring-offset-card",
          report
            ? "border-border bg-secondary text-secondary-foreground hover:bg-accent"
            : "cursor-not-allowed border-border bg-secondary text-muted-foreground opacity-60",
        )}
      >
        {status === "completed" && report ? (
          <Check className="h-4 w-4" aria-hidden="true" />
        ) : (
          <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
        )}
        복사하기
      </button>
    </section>
  )
}
