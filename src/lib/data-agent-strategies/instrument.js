import { HL } from './kernel.js'

// Each instrument has fixed picking points. Its moving geometry never changes which part is selected.
export function instrument(stage, svg, read, camera, targets, initial, paint, intensity) {
  const P = HL.proj(camera)
  const points = targets.map(({ at }) => P(...at))
  const rest = -1
  let active = rest
  const clocks = initial.map(value => HL.tween(value))
  let last = ''
  function draw(now) {
    const values = clocks.map(clock => HL.tval(clock, now))
    const pose = [active, ...values.map(v => v.toFixed(4))].join(',')
    if (pose !== last) {
      last = pose
      paint(values, active)
    }
    return clocks.some(clock => !HL.tdone(clock, now))
  }
  const board = HL.register(stage, (_dt, now) => draw(now))
  function select(index, force = false) {
    if (index === active && !force) return
    active = index
    const values = index === rest ? initial : targets[index].pose(intensity)
    const now = performance.now()
    values.forEach((value, i) => HL.tset(clocks[i], value, now, index < 0 ? 0 : 35 * Math.abs(i - index)))
    read.textContent = index === rest ? 'rest' : targets[index].name
    board.wake()
  }
  const bag = HL.disposer()
  bag.add(board.unregister)
  bag.add(HL.pointer(stage, {
    move: ([x, y]) => {
      const distances = points.map(([px, py]) => Math.hypot(x - px, y - py))
      const nearest = Math.min(...distances)
      select(nearest > 69 ? rest : distances.indexOf(nearest))
    },
    leave: () => select(rest),
  }))
  bag.add(() => svg.replaceChildren())
  read.textContent = 'rest'
  draw(performance.now())
  return { select, set(value) { intensity = value; select(active, true) }, destroy: bag.dispose }
}
