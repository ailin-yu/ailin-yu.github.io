export type StrategyKind = 'steps' | 'connect' | 'ready'
export interface StrategyHandle {
  point(index: number): void
  destroy(): void
}
export function mountStrategyFigure(stage: HTMLElement, kind: StrategyKind): StrategyHandle
