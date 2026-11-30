import { HL } from '../data-agent-strategies/kernel.js'
import { challengeFigures } from './figures.js'
import { mountScene } from './scene.js'

export function mountChallengeFigure(stage, kind) {
  HL.inject(document)
  stage.dataset.hairline = 'aidbs-' + kind
  const svg = HL.mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, stage)
  const scene = mountScene({ stage, svg, read: {} }, 1, challengeFigures[kind]())
  return {
    count: scene.count,
    select: scene.select,
    move(clientX, clientY) {
      const rect = stage.getBoundingClientRect()
      if (rect.width && rect.height) scene.pick([(clientX-rect.left)*400/rect.width, (clientY-rect.top)*320/rect.height])
    },
    destroy() { scene.destroy(); svg.remove(); delete stage.dataset.hairline },
  }
}
