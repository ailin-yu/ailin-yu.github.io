import { HL } from './kernel.js'
import { instrument } from './instrument.js'

// One machined switch plate contains a forked groove. Only the two runners move.
export function mount({ stage, svg, read }, value) {
  const C = HL.Cam(42,.52,2.05)
  HL.fit(C,[[-53,-32,0],[53,-32,0],[-53,32,0],[53,32,0],[-28,-16,20]],200,160)
  const P=HL.proj(C), front=HL.facing(C)
  HL.put(HL.solid(svg), HL.prism(P,front,...HL.rings(-54,-33,55,33,7,1.4),0,7))
  function lane(x,side) {
    const u=HL.clamp((x+18)/43,0,1)
    return side*17*(1-u*u*(3-2*u))
  }
  // Draw the outer and inner banks as a single cut, with one mouth at the shared exit.
  const at=(x,y)=>P(x,y,7.15)
  function bank(side,offset,from,to) {
    const samples=[], count=Math.ceil(Math.abs(to-from)/2)
    for(let i=0;i<=count;i++) {
      const x=HL.lerp(from,to,i/count)
      samples.push(at(x,lane(x,side)+offset))
    }
    return samples
  }
  function endcap(x,y,a0,a1) {
    return Array.from({length:11},(_,i)=>{
      const a=HL.lerp(a0,a1,i/10)
      return at(x+4*Math.cos(a),y+4*Math.sin(a))
    })
  }
  const innerEnd=11.4
  const groove=[
    ...bank(-1,-4,-40,42),...endcap(42,0,-Math.PI/2,Math.PI/2),
    ...bank(1,4,42,-40),...endcap(-40,17,Math.PI/2,Math.PI*1.5),
    ...bank(1,-4,-40,innerEnd),...bank(-1,4,innerEnd,-40),
    ...endcap(-40,-17,Math.PI/2,Math.PI*1.5),
  ]
  HL.mk('path',{d:HL.poly(groove),class:'nf lo'},svg)
  const runners=[HL.solid(svg),HL.solid(svg)]
  function draw(values,selected) {
    values.forEach((x,i)=>{
      const y=lane(x,i===0?-1:1)
      HL.put(runners[i],HL.prism(P,front,...HL.rings(x-8,y-5.6,x+8,y+5.6,4.5,1),7.3,17))
      runners[i].sil.classList.toggle('hi',i===(selected===0?0:1))
    })
  }
  const targets=[
    {name:'advance',at:[-32,-17,13],pose:k=>[23+k,-24]},
    {name:'wait',at:[-6,15,13],pose:k=>[-30,7+k/2]},
    {name:'merge',at:[33,0,8],pose:k=>[-33,25+k]},
  ]
  return instrument(stage,svg,read,C,targets,[-31,0],draw,value)
}
