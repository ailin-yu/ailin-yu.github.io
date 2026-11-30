import { useEffect, useRef } from 'react'
import { mountStrategyFigure, type StrategyHandle, type StrategyKind } from '@/lib/data-agent-strategies'

const descriptions: Record<StrategyKind, string> = {
  steps: '选择分析步骤，展开细节并查看该步的对话',
  connect: '将数据源与业务知识接入同一底座',
  ready: '从托盘中提取开箱即用的分析应用',
}

export function DataAgentStrategyIllustration({ kind }: { kind: StrategyKind }) {
  const stage = useRef<HTMLDivElement>(null)
  const handle = useRef<StrategyHandle | null>(null)
  const selected = useRef(-1)

  useEffect(() => {
    if (!stage.current) return
    const figure = mountStrategyFigure(stage.current, kind)
    handle.current = figure
    return () => { handle.current = null; figure.destroy() }
  }, [kind])

  return <div
    className="da-media-slot da-strategy-illustration"
    role="img"
    aria-label={`${descriptions[kind]}。移动鼠标或按方向键查看，Escape 恢复。`}
    tabIndex={0}
    onFocus={() => {
      selected.current = kind === 'steps' ? 1 : 0
      handle.current?.point(selected.current)
    }}
    onBlur={() => { selected.current = -1; handle.current?.point(-1) }}
    onKeyDown={event => {
      if (event.key === 'Escape') {
        selected.current = kind === 'steps' ? 1 : -1; handle.current?.point(-1)
      } else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
        event.preventDefault()
        const direction = ['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 1
        const count = kind === 'connect' ? 2 : 3
        selected.current = (selected.current + direction + count) % count
        handle.current?.point(selected.current)
      }
    }}
  >
    <div ref={stage} className="da-strategy-stage" aria-hidden="true" />
  </div>
}
