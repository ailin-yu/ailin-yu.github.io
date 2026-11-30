import { HL } from '../data-agent-strategies/kernel.js'

// All dimensions are world units. Paint solids back to front so nearby faces mask hidden edges.
export function drawing(scale, bounds, cx, cy) {
  const camera = HL.Cam(45, .5, scale)
  HL.fit(camera, bounds, cx, cy)
  const P = HL.proj(camera)
  const front = HL.facing(camera)
  const parts = []
  function part(name, center, motion = [0, 0, 0], rest = false) {
    const start = P(0, 0, 0), end = P(...motion)
    const paths = []
    const group = { name, paths, center: center && P(...center), move: [end[0] - start[0], end[1] - start[1]], rest }
    parts.push(group)
    function path(d, tone, accent = false) { paths.push({ d, tone, accent }) }
    function solid(rings, low, high, accent = false) {
      const body = HL.prism(P, front, ...rings, low, high)
      path(body.sil, 'sil', accent)
      path(body.crease, 'nf lo')
    }
    function box(x0, y0, x1, y1, z0, z1, radius, accent) {
      solid(HL.rings(x0, y0, x1, y1, radius, .85), z0, z1, accent)
    }
    function cylinder(x, y, radius, low, high, accent) {
      const ring = r => HL.circ(r, 64).map(q => ({ ...q, u: q.u + x, v: q.v + y }))
      solid([ring(radius), ring(radius - .85)], low, high, accent)
    }
    function outline(points, tone = 'nf lo') { path(HL.open(points.map(v => P(...v))), tone) }
    function surface(points, tone, accent) { path(HL.poly(points.map(v => P(...v))), tone, accent) }
    function inset(x, y, w, h, radius, z) {
      path(HL.poly(HL.ringAt(P, HL.rrect(x, y, x + w, y + h, radius, 6), z)), 'nf lo')
    }
    return { group, box, cylinder, path, outline, surface, inset }
  }
  return { P, parts, part }
}

// The further the drawer extends, the deeper the exposed level of the cabinet.
export function consoleNavigation() {
  const { P, parts, part } = drawing(1.80, [[0,0,59],[68,0,59],[0,82,0],[68,82,0]], 200, 161)
  const cabinet = part('index-cabinet')
  cabinet.box(0,0,68,32,0,59,4)
  // Paint the lower drawer first. Each higher front masks the rear rim below it, even during a pull.
  for (const [z, extension, name] of [[4,49,'operation-index'],[22,29,'instance-index'],[40,8,'product-index']]) {
    const end = 32 + extension, travel = 25
    const drawer = part(name, [34,end,z+8], [0,0,0], z === 4)
    function front(at) {
      return [P(2,at,z-1), P(66,at,z-1), P(66,at,z+15), P(2,at,z+15)]
    }
    const face = front(end+1), openFace = front(end+1+travel)
    drawer.group.hit = HL.hull([...face, P(2,32,z+14), P(66,32,z+14)])
    drawer.group.pullBand = HL.hull([...face, ...openFace])
    function draw(amount) {
      // The rear of the drawer stays inside its slot while its exposed side rails lengthen.
      const lip = end + amount*travel
      drawer.group.paths.length = 0
      drawer.box(2,30,66,lip,z,z+14,2.5)
      drawer.inset(6,32,56,lip-34,2,z+14)
      drawer.box(2,lip-3,66,lip+1,z-1,z+15,2,true)
      drawer.path(HL.poly(HL.rrect(24,z+5,44,z+9,2,6).map(q => P(q.u,lip+1,q.v))), 'nf lo')
      if (extension > 10) drawer.outline([[12,lip-8,z+14],[34,lip-8,z+14],[38,lip-12,z+14],[55,lip-12,z+14]])
      return drawer.group.paths
    }
    draw(0)
    drawer.group.draw = draw
  }
  return parts
}

// Two independent specialist modules share a manual A/B selector.
export function agentSwitch() {
  const { P, parts, part } = drawing(2.16, [[0,0,0],[104,0,0],[104,62,0],[0,62,0],[20,13,46]], 200, 151)
  const board = part('selector-board')
  board.box(0,0,104,62,0,6,5)
  board.inset(9,36,86,17,8,6)
  board.outline([[19,44.5,6],[85,44.5,6]])
  const db = part('data-socket', [25,16,38], [0,0,5], true)
  db.box(7,2,43,32,6,10,4)
  db.cylinder(25,17,12,10,37,true)
  for (const z of [20,29]) {
    const rim = HL.circ(12,64).map(q => ({ ...q, u:q.u+25, v:q.v+17 }))
    db.path(HL.open(HL.ringAt(P,HL.run(rim,q=>q.nu+q.nv>=0),z)),'nf lo')
  }
  const graph = part('diagnostic-socket', [77,17,25], [0,0,5])
  graph.box(56,2,96,32,6,10,4,true)
  for (const [x,h] of [[61,11],[72,25],[83,17]]) graph.box(x,11,x+7,24,10,10+h,1.3)
  const handle = part('manual-switch', null, [51,0,0])
  handle.group.follows = 1
  handle.box(16,38,34,51,6,13,5)
  for (const x of [22,25,28]) handle.outline([[x,41,13],[x,48,13]])
  return parts
}

// A single continuous manuscript. The feed advances the free end while the slot stays fixed.
export function executionGap() {
  const { P, parts, part } = drawing(2.0, [[0,0,0],[0,56,0],[160,0,0],[160,56,0],[48,15,37]], 212, 174)
  const printer = part('output-slot')
  printer.box(0,0,35,56,0,14,4)
  printer.inset(18,4,7,48,3,14)
  const sheet = part('long-manuscript', [83,27,18], [0,0,0], true)
  const count = 72, left = 7, right = 49
  const lengths = [31,22,28,0,31,26,0,24,31,17,0]
  function draw(amount) {
    sheet.group.paths.length = 0
    const length = 126 + amount*17
    const curve = t => {
      const phase = (2.15*t - .04*amount*Math.sin(t*Math.PI)**2)*Math.PI*2
      const z = 14 + (length/126)*(10*(Math.exp(-7*t)-1) + (1-Math.cos(phase))*(15-5*t))
      return [21 + length*t,z]
    }
    const point = ([x,z],y) => P(x,y,z)
    const sample = Array.from({length:count+1}, (_,i) => curve(i/count))
    // Split at the visible folds. Each nearer face masks both the far face and its text.
    const cuts = [0]
    const facingUp = i => {
      const a=point(sample[i],left), b=point(sample[i+1],left)
      return (b[1]-a[1]) + .5*(b[0]-a[0]) >= 0
    }
    for (let i=1; i<count; i++) if (facingUp(i) !== facingUp(i-1)) cuts.push(i)
    cuts.push(count)
    for (let k=0; k<cuts.length-1; k++) {
      const first=cuts[k], end=cuts[k+1]
      const strip=sample.slice(first,end+1)
      const far=strip.map(p=>point(p,left)), near=strip.map(p=>point(p,right))
      sheet.path(HL.poly([...far,...near.slice().reverse()]),'fo')
      sheet.path(HL.open(far),'nf sil')
      sheet.path(HL.open(near),'nf sil',true)
      sheet.path(HL.seg(far.at(-1),near.at(-1)),end===count?'nf sil':'nf lo')
      let ink=''
      if (facingUp(first)) {
        // Shorter last lines and breathing space separate the paragraphs.
        for (let i=first+1; i<end; i++) {
          if (i%2 || i>count-2) continue
          const width=lengths[(i/2)%lengths.length]
          if (width) ink+=HL.seg(point(sample[i],left+4),point(sample[i],left+4+width))
        }
      }
      sheet.path(ink,'nf lo')
    }
    return sheet.group.paths
  }
  draw(0)
  sheet.group.draw = draw
  sheet.group.hit = HL.hull([[18,3,14],[18,53,14],[46,3,37],[46,53,37],
    [150,3,12],[150,53,12],[116,3,0],[116,53,0]].map(v=>P(...v)))
  sheet.group.pullBand = sheet.group.hit
  return parts
}

export const challengeFigures = { depth: consoleNavigation, silos: agentSwitch, gap: executionGap }
