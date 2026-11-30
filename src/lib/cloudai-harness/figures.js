import { HL } from '../data-agent-strategies/kernel.js'
import { drawing } from '../aidbs-challenges/figures.js'

export function componentCatalog() {
  const { parts, part } = drawing(2.0, [[0,0,0],[108,0,53],[0,78,0],[108,78,53]], 200, 164)
  part('catalog-base').box(0,0,108,78,0,4,5)
  const input=part('input', [28,18,11], [0,0,9])
  input.box(4,4,50,32,8,11,3,true)
  input.inset(10,12,34,12,5,11)
  input.outline([[15,18,11],[29,18,11]])
  const chart=part('chart', [80,22,17], [0,0,9], true)
  chart.box(60,2,100,41,14,17,3,true)
  for (const [x,height] of [[67,7],[77,17],[87,11]]) chart.box(x,11,x+6,32,17,17+height,1.5)
  const action=part('action', [51,60,9], [0,0,9])
  action.box(12,45,90,74,6,9,3,true)
  action.outline([[20,53,9],[47,53,9]])
  action.outline([[20,61,9],[39,61,9]])
  action.box(58,53,82,67,9,12,5)
  return parts
}

export function templateLeaves() {
  const { parts, part } = drawing(1.89, [[-16,-12,0],[100,85,0],[100,85,53],[-16,-12,53]], 200, 164)
  for (const [x,y,z,name] of [[-12,12,3,'structure'],[0,4,17,'composition'],[12,-4,31,'template']]) {
    const leaf = part(name, [x+82,y+62,z+2], [0,-3,9], z===31)
    leaf.box(x,y,x+86,y+68,z,z+2.2,3,true)
    leaf.inset(x+8,y+8,70,13,2,z+2.2)
    leaf.inset(x+8,y+28,30,22,2,z+2.2)
    leaf.inset(x+46,y+28,32,22,2,z+2.2)
    leaf.outline([[x+8,y+58,z+2.2],[x+55,y+58,z+2.2]])
  }
  return parts
}

export function layoutGauge() {
  const { parts, part } = drawing(2.02, [[0,0,0],[112,0,25],[0,80,0],[112,80,25]], 200, 165)
  const frame = part('calibration-frame')
  frame.box(0,0,112,80,0,5,5)
  // The two fixed corner stops and inset rails are features of a physical alignment jig.
  frame.box(8,5,100,9,5,12,1.8)
  frame.box(8,5,12,68,5,12,1.8)
  frame.inset(16,13,82,52,2,5)
  const page = part('aligned-layout', [66,46,10], [-7,-6,0], true)
  page.box(24,21,106,73,7,10,3,true)
  page.inset(31,28,67,10,2,10)
  page.inset(31,44,29,20,2,10)
  page.inset(67,44,31,20,2,10)
  const clamps = part('guide-stops')
  clamps.cylinder(14,70,5,5,16)
  clamps.cylinder(104,13,5,5,16)
  return parts
}

export function tuningBench() {
  const { P, parts, part } = drawing(1.91, [[0,0,0],[116,0,68],[0,80,0],[116,80,68]], 200, 164)
  const bench = part('comparison-bench')
  bench.box(0,0,116,80,0,7,5)
  for (const [x,y,name] of [[9,28,'generated'],[66,25,'refined']]) {
    const panel = part(name, [x+18,y,46], [0,0,5], x===9)
    const outer=HL.rrect(x,17,x+38,65,3,8), inner=HL.rrect(x+1,18,x+37,64,2,8)
    panel.path(HL.poly(HL.hull([...outer.map(q=>P(q.u,y,q.v)),...outer.map(q=>P(q.u,y-4,q.v))])), 'sil', true)
    panel.path(HL.poly(inner.map(q=>P(q.u,y,q.v))), 'nf lo')
    if (x===9) {
      for (const z of [26,33,40,47,54]) panel.outline([[x+7,y,z],[x+31,y,z]])
    } else {
      panel.outline([[x+7,y,55],[x+31,y,55]])
      panel.outline([[x+7,y,48],[x+21,y,48]])
      panel.path(HL.poly(HL.rrect(x+7,25,x+31,40,2,6).map(q=>P(q.u,y,q.v))), 'nf lo')
    }
    panel.box(x+11,y-7,x+27,y+3,7,16,2)
  }
  const rail=part('tuning-rail')
  rail.inset(32,52,52,18,8,7)
  const dial=part('adjustment', null, [20,0,0])
  dial.group.follows=1
  dial.cylinder(45,61,7,7,16)
  dial.outline([[41,61,16],[49,61,16]])
  return parts
}

export const harnessFigures = { catalog:componentCatalog, template:templateLeaves, rendering:layoutGauge, tuning:tuningBench }
