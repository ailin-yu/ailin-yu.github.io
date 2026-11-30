export type ChallengeKind = 'depth' | 'silos' | 'gap'
export interface ChallengeHandle { count: number; select(index: number): void; move(clientX: number, clientY: number): void; destroy(): void }
export function mountChallengeFigure(stage: HTMLElement, kind: ChallengeKind): ChallengeHandle
