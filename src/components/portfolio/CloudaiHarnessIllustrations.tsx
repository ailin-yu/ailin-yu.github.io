import { useEffect, useRef, type PointerEvent } from 'react'
import { mountHarnessFigure, type HarnessHandle, type HarnessKind } from '@/lib/cloudai-harness'
import { useTheme } from './ThemeProvider'
import content from '@/content/figures/cloudai-engineering.json'

const kinds: HarnessKind[] = ['catalog', 'template', 'rendering', 'tuning']
const descriptions: Record<HarnessKind, string> = {
  catalog: 'Catalog 组件集合，包含输入框、图表与操作按钮，悬停时突出选中的组件',
  template: '模板叠页，选择纸页时展开任务结构',
  rendering: '版式校准框，悬停时将页面对齐到固定约束',
  tuning: '对照调节台，选择生成结果时切换对照并调节控制器',
}

function HarnessIllustration({ kind }: { kind: HarnessKind }) {
  const root = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const handle = useRef<HarnessHandle | null>(null)
  const selected = useRef(-1)
  const pointerInside = useRef(false)
  const { theme } = useTheme()

  useEffect(() => {
    if (!stage.current || !root.current) return
    const figure = mountHarnessFigure(stage.current, kind)
    handle.current = figure
    root.current.dataset.enhanced = 'true'
    return () => {
      handle.current = null
      figure.destroy()
      if (root.current) delete root.current.dataset.enhanced
    }
  }, [kind])

  function move(event: PointerEvent<HTMLDivElement>) {
    pointerInside.current = true
    selected.current = -1
    handle.current?.move(event.clientX, event.clientY)
  }
  function leave() {
    pointerInside.current = false
    selected.current = -1
    handle.current?.select(-1)
  }

  return <div ref={root} className="cloudai-harness-illustration" role="img" tabIndex={0}
    aria-label={`${descriptions[kind]}。悬停或用方向键体验，Escape 复位。`}
    onPointerEnter={move} onPointerMove={move} onPointerDown={move} onPointerLeave={leave} onPointerCancel={leave}
    onFocus={event => {
      if (!pointerInside.current && event.currentTarget.matches(':focus-visible')) {
        selected.current = 0; handle.current?.select(0)
      }
    }}
    onBlur={() => { if (!pointerInside.current) leave() }}
    onKeyDown={event => {
      if (event.key === 'Escape') { selected.current = -1; handle.current?.select(-1) }
      else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', ' '].includes(event.key)) {
        event.preventDefault()
        const count = handle.current?.count
        if (!count) return
        const direction = ['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 1
        selected.current = (selected.current + direction + count) % count
        handle.current?.select(selected.current)
      }
    }}>
    <img className="cloudai-harness-fallback" src={`/cases/cloudai/harness/${kind}-${theme}.svg`} alt="" aria-hidden="true" width={800} height={640} />
    <div ref={stage} className="cloudai-harness-stage" aria-hidden="true" />
  </div>
}

export function CloudaiHarnessIllustrations() {
  return <div className="cloudai-harness-grid">{content.harness.items.map((item, index) => <figure key={kinds[index]}>
    <HarnessIllustration kind={kinds[index]} />
    <figcaption><h5 className="type-heading-h4">{item.title}</h5><p className="type-body-default">{item.copy}</p></figcaption>
  </figure>)}</div>
}
