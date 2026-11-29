"use client"

import { AlertCircle, Clock, Loader2, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface InputSectionProps {
  workHours: string
  notes: string
  maxNotes: number
  showError: boolean
  isLoading: boolean
  onWorkHoursChange: (value: string) => void
  onNotesChange: (value: string) => void
  onGenerate: () => void
}

export function InputSection({
  workHours,
  notes,
  maxNotes,
  showError,
  isLoading,
  onWorkHoursChange,
  onNotesChange,
  onGenerate,
}: InputSectionProps) {
  const workHoursInvalid = showError && !workHours.trim()
  const notesInvalid = showError && notes.trim().length < 10

  return (
    <section
      aria-label="입력 영역"
      className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
    >
      <div className="space-y-5">
        {/* Work hours */}
        <div className="space-y-2">
          <label
            htmlFor="work-hours"
            className="flex items-center gap-1.5 text-sm font-medium text-foreground"
          >
            <Clock className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            근무 시간
          </label>
          <input
            id="work-hours"
            type="text"
            value={workHours}
            onChange={(e) => onWorkHoursChange(e.target.value)}
            placeholder="예: 09:00 ~ 18:00 (또는 9시 - 6시)"
            aria-invalid={workHoursInvalid}
            className={cn(
              "w-full rounded-xl border bg-background px-4 py-2.5 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:ring-2 focus:ring-ring/40",
              workHoursInvalid
                ? "border-destructive focus:border-destructive"
                : "border-border focus:border-ring",
            )}
          />
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <label
            htmlFor="work-notes"
            className="text-sm font-medium text-foreground"
          >
            업무 메모
          </label>
          <div className="relative">
            <textarea
              id="work-notes"
              value={notes}
              onChange={(e) => onNotesChange(e.target.value)}
              placeholder="오늘 작성한 자유로운 업무 메모, 미팅 내용, 발생한 이슈 등을 입력하세요."
              rows={10}
              maxLength={maxNotes}
              aria-invalid={notesInvalid}
              className={cn(
                "w-full resize-none rounded-xl border bg-background px-4 py-3 text-sm leading-relaxed text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:ring-2 focus:ring-ring/40",
                notesInvalid
                  ? "border-destructive focus:border-destructive"
                  : "border-border focus:border-ring",
              )}
            />
            <span className="pointer-events-none absolute bottom-3 right-3 text-xs tabular-nums text-muted-foreground">
              {notes.length} / {maxNotes}자
            </span>
          </div>
        </div>

        {/* Error message */}
        {showError && (workHoursInvalid || notesInvalid) && (
          <div className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/5 px-3.5 py-2.5 text-sm text-destructive">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>근무 시간과 업무 메모를 모두 입력해주세요. (메모는 10자 이상)</p>
          </div>
        )}

        {/* Submit */}
        <button
          type="button"
          onClick={onGenerate}
          disabled={isLoading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring/50 focus:ring-offset-2 focus:ring-offset-card disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              생성 중...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              보고서 생성하기
            </>
          )}
        </button>
      </div>
    </section>
  )
}
