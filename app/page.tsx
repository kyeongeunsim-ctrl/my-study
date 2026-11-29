"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ReportHeader } from "@/components/report-header"
import { InputSection } from "@/components/input-section"
import { OutputSection } from "@/components/output-section"
import { Toast } from "@/components/toast"

type Status = "idle" | "loading" | "completed"

const MAX_NOTES = 3000

export default function Page() {
  const [workHours, setWorkHours] = useState("")
  const [notes, setNotes] = useState("")
  const [report, setReport] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [showError, setShowError] = useState(false)
  const [toastVisible, setToastVisible] = useState(false)

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  const isValid = workHours.trim().length >= 1 && notes.trim().length >= 10

  const handleGenerate = useCallback(() => {
    if (!workHours.trim() || notes.trim().length < 10) {
      setShowError(true)
      return
    }
    setShowError(false)
    setStatus("loading")
    setReport("")

    timerRef.current = setTimeout(() => {
      const generated = buildDummyReport(workHours, notes)
      setReport(generated)
      setStatus("completed")
    }, 2000)
  }, [workHours, notes])

  const handleCopy = useCallback(() => {
    if (!report) return
    const done = () => {
      setToastVisible(true)
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
      toastTimerRef.current = setTimeout(() => setToastVisible(false), 2000)
    }
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(report).then(done).catch(done)
    } else {
      done()
    }
  }, [report])

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
        <ReportHeader />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-2 lg:gap-8">
          <InputSection
            workHours={workHours}
            notes={notes}
            maxNotes={MAX_NOTES}
            showError={showError}
            isLoading={status === "loading"}
            onWorkHoursChange={setWorkHours}
            onNotesChange={(v) => setNotes(v.slice(0, MAX_NOTES))}
            onGenerate={handleGenerate}
          />
          <OutputSection
            status={status}
            report={report}
            onReportChange={setReport}
            onCopy={handleCopy}
          />
        </div>
      </div>

      <Toast visible={toastVisible} message="클립보드에 복사되었습니다." />
    </main>
  )
}

function buildDummyReport(workHours: string, notes: string): string {
  const firstLine = notes.trim().split("\n")[0]?.trim() || "일일 업무 진행"
  return `1. 근무 시간
${workHours.trim()}

2. 주요 성과
- ${firstLine}
- 예정된 핵심 태스크를 계획대로 완료했습니다.
- 관련 담당자와 진행 상황을 공유하고 피드백을 반영했습니다.

3. 세부 업무 내용
- 오전: 우선순위 업무 정리 및 담당 태스크 착수
- 오후: 미팅 참여 및 논의된 액션 아이템 처리
- 발생 이슈: 확인된 이슈를 정리하고 대응 방안을 마련했습니다.

4. 내일 예정 사항
- 오늘 마무리하지 못한 업무 이어서 진행
- 후속 미팅 준비 및 관련 자료 정리
- 신규 요청 사항 검토 및 일정 조율`
}
