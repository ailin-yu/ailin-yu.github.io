export type HarnessKind = 'catalog' | 'template' | 'rendering' | 'tuning'
export interface HarnessHandle { count:number; select(index:number):void; move(clientX:number, clientY:number):void; destroy():void }
export function mountHarnessFigure(stage:HTMLElement, kind:HarnessKind):HarnessHandle
