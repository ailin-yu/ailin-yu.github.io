import { HL } from './kernel.js'
import { instrument } from './instrument.js'

// A conversation stays attached to the selected step on a horizontal task card.
export function mount({ stage, svg, read }, reach) {
  const cam = HL.Cam(45, .5, 2.06)
  HL.fit(cam, [[-54,-39,0],[-54,39,0],[54,-39,0],[54,39,0],[43,-25,60]], 200, 160)
  const project = HL.proj(cam)
  const front = HL.facing(cam)
  const surface = 7
  const addPath = (parent, d, tone) => HL.mk('path', { d, class:tone }, parent)
  HL.put(HL.solid(svg), HL.prism(project, front, ...HL.rings(-54,-39,54,39,6,1.1), 0, surface))

  const spacing = 23
  const names = ['plan','execution','result']
  const rows = names.map((_,i) => {
    const y = (i-1)*spacing
    return {
      y, body:HL.solid(svg), shape:HL.rings(-45,y-9.5,45,y+9.5,3.3,.75),
      dot:addPath(svg,'','sil'), label:addPath(svg,'','nf sil'), detail:addPath(svg,'','nf lo')
    }
  })

  // The tip is part of the front contour. Only the rectangular body has a back edge.
  const bubble = HL.mk('g',{},svg)
  const face = (x,z,depth=0) => project(x,-depth,z)
  const profile = HL.fillet([[0,9],[8,9],[13,0],[21,9],[46,9],[46,41],[0,41]],
                            [3,1,.6,1,3,3,3],8)
  const body = HL.rrect(0,9,46,41,3,8)
  const bodyFace = depth => body.map(({u,v})=>face(u,v,depth))
  addPath(bubble,HL.poly(HL.hull([...bodyFace(0),...bodyFace(3)])),'sil')
  addPath(bubble,HL.poly(profile.map(([x,z])=>face(x,z))),'sil hi')
  addPath(bubble,HL.seg(face(8,30),face(37,30))+HL.seg(face(8,22),face(28,22)),'nf lo')

  const origin=face(0,0)
  function draw([focus,...lift]) {
    rows.forEach((row,i)=>{
      const z=surface+1+lift[i]
      HL.put(row.body,HL.prism(project,front,...row.shape,surface,z))
      const mark=HL.circ(2.5,32).map(({u,v})=>project(-36+u,row.y+v,z))
      row.dot.setAttribute('d',HL.poly(mark))
      row.label.setAttribute('d',HL.seg(project(-28,row.y-2,z),project([-3,4,-9][i],row.y-2,z)))
      row.detail.setAttribute('d',lift[i]>.1 ? HL.seg(project(-28,row.y+3,z),project(-28+lift[i]*1.9,row.y+3,z)) : '')
    })
    const lower=Math.floor(focus), upper=Math.ceil(focus)
    const z=surface+2+HL.lerp(lift[lower],lift[upper],focus-lower)
    const anchor=project(0,(focus-1)*spacing,z)
    bubble.setAttribute('transform',`translate(${anchor[0]-origin[0]} ${anchor[1]-origin[1]})`)
  }
  const targets=rows.map((row,i)=>({
    name:names[i], at:[-18,row.y,surface+3],
    pose:amount=>[i,...rows.map((_,j)=>i===j?amount:0)]
  }))
  return instrument(stage,svg,read,cam,targets,[1,0,reach,0],draw,reach)
}
