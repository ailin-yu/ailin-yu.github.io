import { HL } from './kernel.js'
import { instrument } from './instrument.js'

// Two page blocks share a binding. One lifted leaf does the whole turn.
export function mount({ stage, svg, read }, value) {
  const C = HL.Cam(43, .51, 2.05)
  HL.fit(C, [[-54,-34,0],[54,-34,0],[-54,43,0],[54,34,0],[0,-34,47]], 200, 151)
  const P = HL.proj(C)
  const path = (d, tone) => HL.mk('path', { d, class: tone }, svg)

  // The covers turn gently up from the low spine, so the silhouette itself reads as an open book.
  for (const side of [-1,1]) {
    const surface = (u,v,z) => P(side*u, v, z+u*.114)
    const rounded = HL.rrect(0,-34,52,34,3,8)
    const corners = rounded.map(p => surface(p.u,p.v,6))
    const foot = rounded.map(p => surface(p.u,p.v,.6))
    path(HL.poly(HL.hull([...corners,...foot])), 'sil')
    path(HL.open(HL.run(rounded, p => p.v>29 || side*p.nu>.8).map(p => surface(p.u,p.v,5))), 'nf lo')
  }
  // A single cut ribbon hangs over the fore edge. Its notch remains visible in every pose.
  path(HL.poly([[-29,21,9.8],[-22,21,9],[-22,34,9],[-21,43,2.3],[-25,40,4.5],[-29,43,2.3],[-29,34,9.8]].map(p=>P(...p))), 'sil')
  const sheet = path('', 'sil hi')
  const crease = path('', 'nf lo')
  function draw([degrees]) {
    const angle = HL.rad(degrees)
    function project(u,y) {
      const bend = 3.5 * Math.sin(Math.PI*u/49)
      return P(u*Math.cos(angle)-bend*Math.sin(angle), y, 6.4+u*Math.sin(angle)+bend*Math.cos(angle))
    }
    const perimeter = []
    for (let u=0;u<=46;u+=2) perimeter.push(project(u,-32))
    perimeter.push(project(48,-31.6),project(49,-30),project(49,30),project(48,31.6),project(46,32))
    for (let u=44;u>=0;u-=2) perimeter.push(project(u,32))
    sheet.setAttribute('d', HL.poly(perimeter))
    crease.setAttribute('d', HL.open([15,19,23,27,31,35].map(u=>project(u,-18))))
  }
  const targets = [
    { name:'bookmark', at:[-27,14,10], pose:k=>[107+k] },
    { name:'turn', at:[8,-4,28], pose:k=>[78+k/2] },
    { name:'continue', at:[39,12,12], pose:k=>[15+k/4] },
  ]
  return instrument(stage,svg,read,C,targets,[68],draw,value)
}
