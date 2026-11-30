import { HL } from '../data-agent-strategies/kernel.js'

// Both the portfolio and the standalone Hairline bench mount this scene.
export function mountScene({ stage, svg, read }, reach, parts) {
  const bag = HL.disposer(), moving = [], targets = []
  for (const part of parts) {
    const group = HL.mk('g', { 'data-part': part.name }, svg)
    const accents = [], nodes = []
    for (const { d, tone, accent } of part.paths) {
      const node = HL.mk('path', { d, class: tone }, group)
      nodes.push(node)
      if (accent) accents.push(node)
    }
    if (!part.center && part.follows == null) continue
    const target = { ...part, group, accents, nodes, last: 0, motion: HL.tween(0, part.draw ? 460 : 700) }
    moving.push(target)
    if (part.center) targets.push(target)
  }
  const board = HL.register(stage, (_dt, now) => {
    for (const target of moving) {
      const t = HL.tval(target.motion, now)
      if (t === target.last) continue
      target.last = t
      if (target.draw) {
        target.draw(t).forEach((path,i) => target.nodes[i].setAttribute('d',path.d))
      } else {
        target.group.setAttribute('transform', 'translate(' + t * target.move[0] + ' ' + t * target.move[1] + ')')
      }
    }
    return moving.some(target => !HL.tdone(target.motion, now))
  })
  bag.add(board.unregister)
  let selected
  function select(index) {
    if (selected === index) return
    selected = index
    stage.dataset.active = String(index)
    read.textContent = index < 0 ? 'rest' : targets[index].name
    const now = performance.now()
    for (const target of moving) {
      const active = target.follows === index || targets[index] === target
      target.accents.forEach(node => node.classList.toggle('hi', index < 0 ? target.rest : active))
      const delay = index < 0 ? 0 : Math.abs(index - (target.follows ?? targets.indexOf(target))) * 35
      const travel = target.follows == null ? reach : 1
      HL.tset(target.motion, active ? travel : 0, now, delay)
    }
    board.wake()
  }
  function pick([x,y]) {
    if (targets[0]?.hit) {
      // All hit polygons are fixed at build time, including the strip swept by a pulled handle.
      const inside = points => {
        let contained = false
        for (let i=0, j=points.length-1; i<points.length; j=i++) {
          const [ax,ay] = points[i], [bx,by] = points[j]
          if ((ay>y) !== (by>y) && x < (bx-ax)*(y-ay)/(by-ay)+ax) contained = !contained
        }
        return contained
      }
      if (selected >= 0 && inside(targets[selected].pullBand)) return
      for (let i=targets.length-1; i>=0; i--) {
        if (inside(targets[i].hit)) return select(i)
      }
      return select(-1)
    }
    const distances = targets.map(t => Math.hypot(x-t.center[0], y-t.center[1]))
    const nearest = Math.min(...distances)
    select(nearest < 74 ? distances.indexOf(nearest) : -1)
  }
  bag.add(HL.pointer(stage, { move: pick, leave: () => select(-1) }))
  bag.add(() => { svg.replaceChildren(); delete stage.dataset.active })
  select(-1)
  return {
    pick, select, count: targets.length,
    set(v) { const index = selected; reach = v; selected = undefined; select(index) },
    destroy: bag.dispose,
  }
}
