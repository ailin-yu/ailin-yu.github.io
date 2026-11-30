import { HL } from './kernel.js'
import { mount as taskFlow } from './task-flow.js'
import { mount as depth } from './depth.js'
import { mount as ready } from './ready.js'

const figures = { taskFlow: [taskFlow, 17, null], depth: [depth, 18, [200, 212.765]], ready: [ready, 40, [208.065, 193.73]] }

export function mountStrategyFigure(stage, kind) {
  HL.inject(document)
  stage.dataset.hairline = kind
  const svg = HL.mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, stage)
  const [mount, intensity, restCenter] = figures[kind]
  const handle = mount({ stage, svg, read: { textContent: '' } }, intensity)
  const box = svg.getBBox()
  // The original illustrations draw their resting poses on the Hairline frame loop.
  const center = restCenter ?? [box.x + box.width / 2, box.y + box.height / 2]
  stage.style.setProperty('--strategy-center-x', `${-center[0] / 4}%`)
  stage.style.setProperty('--strategy-center-y', `${-center[1] / 3.2}%`)
  return { point: handle.select, destroy() { handle.destroy(); stage.replaceChildren() } }
}
