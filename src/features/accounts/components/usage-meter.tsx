import type { UsageWindow } from "@/shared/types"

type Props = {
  label: string
  window: UsageWindow | null | undefined
  className?: string
}

/** 계정 카드의 작은 사용량 막대 (라벨 · % · 막대) */
export function UsageMeter({ label, window, className }: Props) {
  const used = window ? Math.round(window.used) : null
  return (
    <div className={className}>
      <div className="text-muted-foreground flex justify-between text-[10.5px]">
        <span>{label}</span>
        <span className="tabular-nums">{used === null ? "—" : `${used}%`}</span>
      </div>
      <div className="bg-foreground/8 mt-1 h-1 overflow-hidden rounded-full">
        <i className="bg-primary block h-full rounded-full" style={{ width: `${used ?? 0}%` }} />
      </div>
    </div>
  )
}
