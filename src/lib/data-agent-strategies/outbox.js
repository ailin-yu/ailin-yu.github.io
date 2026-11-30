import { HL } from './kernel.js'

export function mount({stage,svg,read},value) {
  const C=HL.Cam(42,.50,2.45)
  HL.fit(C,[[-31,-23,0],[31,-23,54],[-31,58,0],[31,58,47]],200,160)
  const P=HL.proj(C),front=HL.facing(C)
  const shelves=[]
  // Each outlet is one folded tray with a recessed front lip. The open faces keep the stack quiet.
  for (const [i,z] of [3,20,37].entries()) {
    const tray=HL.mk('g',{},svg), y=(2-i)*4
    const body=HL.solid(tray)
    HL.put(body,HL.prism(P,front,...HL.rings(-32,-24+y,32,22+y,3,.9),z,z+3))
    const wall=HL.mk('path',{class:'sil'},tray)
    const rim=HL.rrect(-32,-24+y,32,22+y,3,8)
    const back=HL.run(rim,p=>p.nv <= 0)
    const rail=back.map(p=>P(p.u,p.v,z+8))
    wall.setAttribute('d',HL.poly([...rail,...back.slice().reverse().map(p=>P(p.u,p.v,z+3))]))
    shelves.push({tray,mouth:body,z})
  }
  const paper=HL.mk('g',{},svg)
  const paperFace=HL.solid(paper), marks=HL.mk('path',{class:'nf lo'},paper)
  // Geometry lives in the sheet's local space. Translation keeps its printed chart attached during delivery.
  HL.put(paperFace,HL.prism(P,front,...HL.rings(-25,-17,25,20,1.8,.55),0,.75))
  const bars=[7,13,9].map((h,i)=>HL.poly(HL.ringAt(P,HL.rrect(-16+i*8,9-h,-12+i*8,9,.6,4),.8)))
  marks.setAttribute('d',HL.seg(P(-17,-11,.8),P(12,-11,.8))+bars.join(''))
  const slots=[7,24,41], names=['report','infographic','slides']
  const targets=slots.map(z=>P(0,17,z+2))
  const origin=P(0,0,0), parked={y:15,z:41}
  let start=parked, current=parked, destination=parked, active=-1, last='',reach=value
  let travel=HL.tween(1)
  const bag=HL.disposer()
  const ease=t=>{const v=HL.clamp(t,0,1);return v*v*(3-2*v)}
  function paint(now) {
    const t=HL.tval(travel,now), outside=42+reach
    // Withdraw completely, align with the destination shelf, then feed the page into its mouth.
    const y=HL.lerp(start.y,outside,ease(t/.35))+(destination.y-outside)*ease((t-.64)/.36)
    const z=HL.lerp(start.z,destination.z,ease((t-.35)/.29))
    current={y,z}
    const key=[y.toFixed(3),z.toFixed(3),active].join(',')
    if(key!==last) {
      last=key
      const at=P(0,y,z)
      paper.setAttribute('transform',`translate(${at[0]-origin[0]} ${at[1]-origin[1]})`)
      const higher=shelves.find(s=>s.z>z)
      if(paper.nextSibling!==(higher?.tray??null)) svg.insertBefore(paper,higher?.tray??null)
      paperFace.sil.classList.toggle('hi',active<0)
      shelves.forEach((s,i)=>s.mouth.sil.classList.toggle('hi',i===active))
    }
    return !HL.tdone(travel,now)
  }
  const board=HL.register(stage,(_dt,now)=>paint(now))
  function select(index,force=false) {
    if(index===active&&!force)return
    active=index
    const now=performance.now()
    paint(now)
    start={...current}
    destination=index<0?parked:{y:3,z:slots[index]}
    // Restart the delivery from its current physical position if the pointer changes outlet mid-flight.
    travel=HL.tween(0)
    HL.tset(travel,1,now,0)
    read.textContent=index<0?'rest':names[index]
    board.wake()
  }
  bag.add(board.unregister)
  bag.add(HL.pointer(stage,{move:([x,y])=>{
    const d=targets.map(([px,py])=>Math.hypot(x-px,y-py)), min=Math.min(...d)
    select(min>74?-1:d.indexOf(min))
  },leave:()=>select(-1)}))
  bag.add(()=>svg.replaceChildren())
  read.textContent='rest'
  paint(performance.now())
  return {select,set(v){reach=v;select(active,true)},destroy:bag.dispose}
}
