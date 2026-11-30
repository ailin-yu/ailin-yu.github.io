import { HL } from './kernel.js'

// Each station has its own footing in the same 2:1 projection.
export function mount({ stage, svg, read }, strength) {
  const centers = [-40, 0, 40]
  const deck = 5
  const camera = HL.Cam(45, .5, 2.24)
  HL.fit(camera, [[-54,54,0],[54,-54,0],[14,14,0],[-14,-4,44]], 200, 164)
  const project = HL.proj(camera)
  const front = HL.facing(camera)
  const path = (parent, d, tone) => HL.mk('path', { d, class: tone }, parent)
  const station = offset => (x,y,z) => project(offset+x,-offset+y,z)
  // Give the objects enough height to balance the stacked illustrations beside them.
  // Scaling from deck height keeps their feet and the two ground-level links fixed.
  const objectPlane = offset => (x,y,z) => project(offset+x*1.32,-offset+y*1.32,deck+(z-deck)*1.62)
  const radius = 14
  const [outer,inset] = HL.rings(-radius,-radius,radius,radius,2.4,.7)
  for (const offset of centers) {
    HL.put(HL.solid(svg),HL.prism(station(offset),front,outer,inset,0,deck))
  }

  // Anchor the arrows to the facing corners, leaving space around each arrowhead.
  const route = t => project(t,-t,deck/2)
  const links = centers.slice(1).map((offset,i)=>{
    const start = centers[i]+radius+1.4, end = offset-radius-1.4
    const [x,y] = route(end)
    path(svg,HL.seg(route(start),[x,y]),'nf sil')
    path(svg,HL.open([[x-8,y-5],[x,y],[x-8,y+5]]),'nf sil')
    return { start, end, trace:path(svg,'','nf hi') }
  })

  const drumPlane = objectPlane(centers[0])
  const drums = [0,1,2].map(i=>{
    const shell = HL.solid(svg)
    const bottom = deck+i*9
    HL.put(shell,HL.prism(drumPlane,front,HL.circ(10.5,60),HL.circ(10,60),bottom,bottom+9))
    return shell
  })

  const dialoguePlane = objectPlane(centers[1])
  function bubble(x, y, z, flipped) {
    const group = HL.mk('g',{},svg)
    const contour = [[-15,-9],[15,-9],[15,7],[7,7],[7,12],[1,7],[-15,7]]
    const ring = HL.fillet(contour,[2,2,2,.7,.45,.45,2],6)
    const plane = ([u,v],depth=0) => dialoguePlane(x+(flipped ? -u : u),y-depth,z-v)
    const body = HL.rrect(-15,-9,15,7,2,6)
    const bodyFace = depth => body.map(p=>plane([p.u,p.v],depth))
    path(group, HL.poly(HL.hull([...bodyFace(0),...bodyFace(3.5)])), 'sil')
    const edge = path(group,HL.poly(ring.map(p=>plane(p))),'sil')
    path(group, HL.seg(plane([-8,-3]),plane([7,-3]))+HL.seg(plane([-8,0]),plane([2,0])),'nf lo')
    return {group,edge}
  }
  const question = bubble(-6,-2,deck+26,false)
  const reply = bubble(4,2,deck+12,true)

  const report = HL.mk('g',{},svg)
  const reportPlane = objectPlane(centers[2])
  const sheet = (u,v,depth=0) => reportPlane(u,3-depth,deck+36-v)
  const outline = HL.rrect(-15,0,15,36,1.7,7)
  const corners = depth => outline.map(p=>sheet(p.u,p.v,depth))
  path(report, HL.poly(HL.hull([...corners(0),...corners(5)])), 'sil')
  path(report, HL.open([sheet(-14,0,2.5),sheet(14,0,2.5),sheet(15,1,2.5),sheet(15,35,2.5)]), 'nf lo')
  const reportEdge = path(report,HL.poly(corners(0)),'sil')
  path(report,HL.seg(sheet(-9,5),sheet(7,5))+HL.seg(sheet(-9,8),sheet(0,8)),'nf lo')
  const bars = [5,9,14].map(()=>path(report,'','nf lo'))
  const hitCenters = centers.map(offset=>objectPlane(offset)(0,0,deck+15))
  const names = ['input','dialogue','output']
  const motions = centers.map(()=>HL.tween(0))
  let active = -1, reach = strength, elapsed = 0, lastPose = ''
  const duration = 1.85
  function draw(dt, now) {
    elapsed = HL.reducedMotion() ? duration : Math.min(duration,elapsed+dt)
    const progress = elapsed/duration
    const head = HL.lerp(centers[0],centers[2],progress)
    const focus = active >= 0 ? active : 1
    const lifts = motions.map(clock=>HL.tval(clock,now))
    const key = [head,...lifts,focus].map(n=>n.toFixed(3)).join(',')
    if (key !== lastPose) {
      lastPose = key
      for (const {start,end,trace} of links) {
        const a=HL.clamp(head-8,start,end), b=HL.clamp(head,start,end)
        trace.setAttribute('d', b>a ? HL.seg(route(a),route(b)) : '')
      }
      drums.forEach((drum,i)=>{
        drum.g.setAttribute('transform',`translate(0 ${-i*lifts[0]*.16})`)
        drum.sil.classList.toggle('hi',focus===0 && i===2)
      })
      question.group.setAttribute('transform',`translate(0 ${-lifts[1]*.22})`)
      reply.edge.classList.toggle('hi',focus===1)
      reportEdge.classList.toggle('hi',focus===2)
      bars.forEach((bar,i)=>{
        const left = -10+i*7.5, height = [6,10,16][i]+lifts[2]*(i+1)*.08
        bar.setAttribute('d',HL.poly(HL.rrect(left,29-height,left+5.2,29,.6,5).map(p=>sheet(p.u,p.v))))
      })
    }
    return elapsed < duration || motions.some(clock=>!HL.tdone(clock,now))
  }
  const board = HL.register(stage,draw)
  function select(index, force=false) {
    if (index===active && !force) return
    if (active<0 && index>=0) elapsed=0
    active=index
    const now=performance.now()
    motions.forEach((clock,i)=>HL.tset(clock,i===index?reach:0,now,0))
    read.textContent = names[index] ?? 'rest'
    board.wake()
  }
  const bag=HL.disposer()
  bag.add(board.unregister)
  bag.add(HL.pointer(stage,{
    move:([x,y])=>{
      const distances = hitCenters.map(([cx,cy])=>Math.hypot(x-cx,y-cy))
      const nearest = Math.min(...distances)
      select(nearest < 73 ? distances.indexOf(nearest) : -1)
    },
    leave:()=>select(-1),
  }))
  bag.add(()=>svg.replaceChildren())
  read.textContent='rest'
  draw(0,performance.now())
  return { select, set(value){reach=value;select(active,true)}, destroy:bag.dispose }
}
