// Charts of the ISS through time. Numbers: issTrends.json (to 23 December 2026).
// People, countries, modules and flights are counted from Wikipedia's ISS lists (CC BY-SA 4.0).
// Money is shown in euros, turned from each currency at the European Central Bank's average rate
// (Eurostat ert_bil_eur_a) of the year the figure was given; 2026 is January to November.
// Partner totals are not alike (other years, other costs), so they are never added together:
//   US      $118 billion to 2022: NASA Inspector General IG-24-020
//   Japan   826 billion yen to 2013: JAXA, in a Japanese science ministry (MEXT) paper of April 2014
//   Canada  C$2.2 billion to 2017: Canadian Space Agency evaluation er-1718-0201
//   Europe  8 billion euros over the whole programme: ESA's page on the station (undated)
//   Russia  under $10 billion: Yuri Koptev of Roscosmos to RIA Novosti, 21 November 2018
// The yearly chart is NASA's "International Space Station" budget line (US Congressional Research
// Service R43419), which leaves out crew and cargo transport.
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
    title: "NASA's yearly station budget",
    note: 'Without crew and cargo transport',
    points: series.nasaBudget,
    kind: 'bars',
    format: (v) => `€${(v / 1000).toFixed(2)} billion`,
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

/** What each partner has put in, in billions of euros. */
const PAID = [
  { who: 'United States', euros: 112, shown: '€112 billion', detail: 'NASA, to 2022. With Space Shuttle flights' },
  { who: 'Europe', euros: 8, shown: '€8 billion', detail: 'ESA, its share of the whole programme' },
  { who: 'Russia', euros: 8.5, shown: 'Under €8.5 billion', detail: 'A Roscosmos adviser’s rough figure, 2018', limit: true },
  { who: 'Japan', euros: 6.4, shown: '€6.4 billion', detail: 'JAXA, to 2013' },
  { who: 'Canada', euros: 1.5, shown: '€1.5 billion', detail: 'Canadian Space Agency, to 2017' },
]

function paid() {
  const box = el('section')
  box.append(el('h3', 'Money put in'), el('p', 'Each figure covers different years and costs, so there is no total'))
  const most = Math.max(...PAID.map((p) => p.euros))
  for (const partner of PAID) {
    const row = el('div', '', 'paid')
    const head = el('h4', partner.who)
    head.append(el('output', partner.shown))
    const bar = el('i', '', partner.limit ? 'limit' : '')
    bar.style.width = `${(partner.euros / most) * 100}%`
    row.append(head, bar, el('p', partner.detail))
    box.append(row)
  }
  return box
}

export function fillTrends(panel: HTMLElement) {
  panel.append(...CHARTS.slice(0, -1).map(draw), paid(), ...CHARTS.slice(-1).map(draw))
  panel.append(
    el('p', 'Sources: Wikipedia lists of ISS flights and modules (CC BY-SA 4.0); NASA Inspector General; US Congressional Research Service; ESA; JAXA; Canadian Space Agency; RIA Novosti. Euros at the average European Central Bank rate of the year each figure was given. 2026 runs to 23 December.', 'sources'),
  )
}
