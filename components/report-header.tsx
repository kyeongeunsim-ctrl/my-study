import { FileText } from "lucide-react"

export function ReportHeader() {
  return (
    <header className="flex flex-col items-start gap-4">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
          <FileText className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          Daily Report
        </span>
      </div>
      <div className="space-y-2">
        <h1 className="text-pretty text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          일일 근무 요약 보고서 생성기
        </h1>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
          산발적인 업무 메모를 제출용 일일 보고서로 자동 정리해드립니다.
        </p>
      </div>
    </header>
  )
}
