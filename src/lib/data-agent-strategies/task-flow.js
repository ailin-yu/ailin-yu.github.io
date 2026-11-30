import { HL } from './kernel.js'

// Each station has its own footing in the same 2:1 projection.
export function mount({ stage, svg, read }, strength) {
  const centers = [-45, 0, 45]
  const deck = 4
  const camera = HL.Cam(45, .5, 2.08)
  HL.fit(camera, [[-65,60,0],[65,-60,0],[20,15,0],[-24,-6,38]], 200, 162)
  const project = HL.proj(camera)
  const front = HL.facing(camera)
  const path = (parent, d, tone) => HL.mk('path', { d, class: tone }, parent)
  // Equal and opposite ground offsets project to one horizontal baseline.
  const station = offset => (x,y,z) => project(offset+x,y-offset,z)
  const halfWidth = 20
  const halfDepth = 15
  const [outer,inset] = HL.rings(-halfWidth,-halfDepth,halfWidth,halfDepth,3,1)
  for (const offset of centers) {
    HL.put(HL.solid(svg),HL.prism(station(offset),front,outer,inset,0,deck))
  }

  const route = t => station(t)(0,0,deck/2)
  // Clear the widest projected corners as well as the visible side faces.
  const arrowInset = (halfWidth + halfDepth) / 2 + 1.8
  const links = centers.slice(1).map((offset,i)=>{
    const start = centers[i]+arrowInset
    const end = offset-arrowInset
    const [x,y] = route(end)
    path(svg,HL.seg(route(start),[x,y]),'nf sil')
    path(svg,HL.open([[x-6,y-4],[x,y],[x-6,y+4]]),'nf sil')
    return {start,end,trace:path(svg,'','nf hi')}
  })

  // Lift the silhouettes above the low decks so the row has weight at card size.
  const objectPlane = offset => {
    const base = station(offset)
    return (x,y,z) => base(x,y,deck+(z-deck)*1.7)
  }
  const drumPlane = objectPlane(centers[0])
  const drums = [0,1,2].map(i=>{
    const shell = HL.solid(svg)
    const bottom = deck+i*11.3
    HL.put(shell,HL.prism(drumPlane,front,HL.circ(19.5,60),HL.circ(18.8,60),bottom,bottom+10.8))
    return shell
  })

  const dialoguePlane = objectPlane(centers[1])
  function bubble(x, y, z, flipped) {
    const group = HL.mk('g',{},svg)
    const contour = [[-21,-10],[21,-10],[21,8],[9,8],[9,14],[1,8],[-21,8]]
    const ring = HL.fillet(contour,[2,2,2,.7,.45,.45,2],6)
    const width = flipped ? 1.28 : 1.14
    const plane = ([u,v],depth=0) => dialoguePlane(x+(flipped ? -u : u)*width,y-depth,z-v)
    const body = HL.rrect(-21,-10,21,8,2,6)
    const bodyFace = depth => body.map(p=>plane([p.u,p.v],depth))
    path(group, HL.poly(HL.hull([...bodyFace(0),...bodyFace(3.5)])), 'sil')
    const edge = path(group,HL.poly(ring.map(p=>plane(p))),'sil')
    path(group, HL.seg(plane([-14,-3]),plane([10,-3]))+HL.seg(plane([-14,1]),plane([3,1])),'nf lo')
    return {group,edge}
  }
  const question = bubble(-5,-6,deck+23,false)
  const reply = bubble(4,5,deck+14,true)

  const report = HL.mk('g',{},svg)
  // A landscape report rests against the back of the station. Its lower edge sits on the deck.
  const reportPlane = objectPlane(centers[2])
  const sheet = (u,v,depth=0) => reportPlane(u*1.18,5-(30-v)*.35-depth,deck+(30-v)*1.08)
  const outline = HL.rrect(-21,0,21,30,2,7)
  const corners = depth => outline.map(p=>sheet(p.u,p.v,depth))
  path(report,HL.poly(HL.hull([...corners(0),...corners(3.5)])),'sil')
  const reportEdge = path(report,HL.poly(corners(0)),'sil')
  path(report,HL.seg(sheet(-15,5),sheet(9,5)),'nf lo')
  const bars = [6,10,15].map(()=>path(report,'','nf lo'))
  const hitCenters = centers.map(offset=>objectPlane(offset)(0,0,deck+17))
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
        const left = -15+i*10.5, height = [6,10,15][i]+lifts[2]*(i+1)*.08
        bar.setAttribute('d',HL.poly(HL.rrect(left,25-height,left+7,25,.6,5).map(p=>sheet(p.u,p.v))))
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
      select(nearest < 60 ? distances.indexOf(nearest) : -1)
    },
    leave:()=>select(-1),
  }))
  bag.add(()=>svg.replaceChildren())
  read.textContent='rest'
  draw(0,performance.now())
  return { select, set(value){reach=value;select(active,true)}, destroy:bag.dispose }
}
