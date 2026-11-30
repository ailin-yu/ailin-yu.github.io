import { HL } from '../data-agent-strategies/kernel.js'
import { mountScene } from '../aidbs-challenges/scene.js'
import { harnessFigures } from './figures.js'

export function mountHarnessFigure(stage, kind) {
  HL.inject(document)
  stage.dataset.hairline = 'cloudai-' + kind
  const svg = HL.mk('svg', { viewBox:'0 0 400 320', 'aria-hidden':'true' }, stage)
  const scene = mountScene({ stage, svg, read:{} }, 1, harnessFigures[kind]())
  return {
    count:scene.count,
    select:scene.select,
    move(clientX, clientY) {
      const rect=stage.getBoundingClientRect()
      if (rect.width && rect.height) scene.pick([(clientX-rect.left)*400/rect.width,(clientY-rect.top)*320/rect.height])
    },
    destroy() { scene.destroy(); svg.remove(); delete stage.dataset.hairline },
  }
}
