// Charts of the ISS through time. Numbers: issTrends.json (to 23 December 2026).
// People, countries, modules and flights are counted from Wikipedia's ISS lists (CC BY-SA 4.0).
// Money is NASA's "International Space Station" budget line, from the US Congressional Research
// Service report R43419. It leaves out crew and cargo transport and every other space agency.
// There is no yearly series of payload mass or experiments, so cargo flights stand in for payloads.
import data from './issTrends.json'

type Points = [number, number][]

interface Chart {
  title: string
  note: string
  points: Points
  kind: 'line' | 'bars'
  format?: (value: number) => string
}

const series = data as unknown as Record<keyof typeof data, Points>
const peak = new Map(series.peakOnBoard)

const CHARTS: Chart[] = [
  { title: 'People who have visited', note: 'Each person counted once', points: series.cumulativeVisitors, kind: 'line' },
  { title: 'Countries represented', note: 'Countries of the people who visited, so far', points: series.cumulativeCountries, kind: 'line' },
  { title: 'People on board', note: 'Average over each year; point at a bar for the busiest day', points: series.avgOnBoard, kind: 'bars', format: (v) => v.toFixed(1) },
  { title: 'Modules', note: 'Pressurised modules attached', points: series.pressurisedModules, kind: 'line' },
  { title: 'Crew ships arriving', note: 'Flights per year', points: series.crewedFlights, kind: 'bars' },
  { title: 'Cargo ships arriving', note: 'Flights per year', points: series.cargoFlights, kind: 'bars' },
  {
    title: "NASA's station budget",
    note: 'Per budget year, without crew and cargo transport. In all, NASA had put about $118 billion into the station by 2022',
    points: series.nasaBudget,
    kind: 'bars',
    format: (v) => `$${(v / 1000).toFixed(2)} billion`,
  },
]

const W = 300
const H = 96
const SVG = 'http://www.w3.org/2000/svg'

function el<K extends keyof HTMLElementTagNameMap>(tag: K, text = '', className = '') {
  const node = document.createElement(tag)
  node.textContent = text
  node.className = className
  return node
}

function shape(parent: SVGElement, tag: string, attributes: Record<string, string | number>) {
  const node = document.createElementNS(SVG, tag)
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value))
  parent.append(node)
  return node
}

function draw(chart: Chart) {
  const { points, kind, format = String } = chart
  const box = el('section')
  const head = el('h3', chart.title)
  const readout = el('output')
  head.append(readout)
  box.append(head, el('p', chart.note))

  const top = Math.max(...points.map(([, v]) => v))
  const step = W / points.length
  const x = (i: number) => step * (i + 0.5)
  const y = (v: number) => H - (v / top) * (H - 6)

  const svg = document.createElementNS(SVG, 'svg')
  svg.setAttribute('viewBox', `0 0 ${W} ${H + 1}`)
  svg.setAttribute('role', 'img')
  svg.setAttribute('aria-label', chart.title)
  shape(svg, 'line', { x1: 0, x2: W, y1: H, y2: H, class: 'axis' })
  if (kind === 'line') {
    shape(svg, 'path', { d: points.map(([, v], i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join(''), class: 'line' })
  } else {
    const width = Math.min(step - 2, 22)
    points.forEach(([, v], i) =>
      shape(svg, 'rect', { x: x(i) - width / 2, y: y(v), width, height: H - y(v), rx: 2, class: 'bar' }),
    )
  }
  const cursor = shape(svg, 'line', { y1: 0, y2: H, class: 'cursor' })

  const show = (i: number) => {
    const [year, value] = points[i]
    const busiest = chart.title === 'People on board' ? `, busiest day ${peak.get(year)}` : ''
    readout.textContent = `${year}: ${format(value)}${busiest}`
    cursor.setAttribute('x1', String(x(i)))
    cursor.setAttribute('x2', String(x(i)))
  }
  const last = points.length - 1
  const move = (e: PointerEvent) => {
    const rect = svg.getBoundingClientRect()
    show(Math.max(0, Math.min(last, Math.floor(((e.clientX - rect.left) / rect.width) * points.length))))
  }
  svg.addEventListener('pointermove', move)
  svg.addEventListener('pointerdown', move)
  svg.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && show(last))
  show(last)

  const years = el('div', '', 'years')
  years.append(el('span', String(points[0][0])), el('span', String(points[last][0])))

  const table = el('details')
  table.append(el('summary', 'All years'))
  const rows = el('table')
  for (const [year, value] of points) {
    const row = rows.insertRow()
    row.insertCell().textContent = String(year)
    row.insertCell().textContent = format(value)
  }
  table.append(rows)

  box.append(svg, years, table)
  return box
}

export function fillTrends(panel: HTMLElement) {
  panel.append(...CHARTS.map(draw))
  panel.append(
    el('p', 'Sources: Wikipedia lists of ISS flights and modules (CC BY-SA 4.0); US Congressional Research Service, R43419; NASA Inspector General, IG-24-020. 2026 runs to 23 December.', 'sources'),
  )
}
