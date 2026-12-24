// Charts of the ISS through time. Numbers: issTrends.json (to 23 December 2026).
// People, countries, modules and flights are counted from Wikipedia's ISS lists (CC BY-SA 4.0).
// Money has its own chart and sources: issMoney.ts.
// There is no yearly series of payload mass or experiments, so cargo flights stand in for payloads.
import type { Money } from '../data/money'
import data from './issTrends.json'
import { CARGO_SHIPS, CREW_SHIPS, MODULES_ADDED, NEW_COUNTRIES } from './issDetails'
import { moneyChart } from './issMoneyChart'

type Points = [number, number][]

interface Chart {
  title: string
  note: string
  points: Points
  kind: 'line' | 'bars'
  /** What the card says about one year: the value first, then a detail or two. */
  tell: (year: number, value: number, before: number) => (string | undefined)[]
  format?: (value: number) => string
}

const series = data as unknown as Record<keyof typeof data, Points>
const peak = new Map(series.peakOnBoard)

const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`
const named = (label: string, names?: string) => names && `${label}: ${names}`

const CHARTS: Chart[] = [
  {
    title: 'People who have visited', note: 'Each person counted once', points: series.cumulativeVisitors, kind: 'line',
    tell: (_, v, before) => [count(v, 'person', 'people'), `${v - before} new that year`],
  },
  {
    title: 'Countries represented', note: 'Countries of the people who visited', points: series.cumulativeCountries, kind: 'line',
    tell: (year, v) => [count(v, 'country', 'countries'), named('New', NEW_COUNTRIES[year]) ?? 'No new country'],
  },
  {
    title: 'People on board', note: 'Average over each year', points: series.avgOnBoard, kind: 'bars', format: (v) => v.toFixed(1),
    tell: (year, v) => [`${v.toFixed(1)} on an average day`, `${peak.get(year)} on the busiest day`],
  },
  {
    title: 'Modules', note: 'Pressurised modules attached', points: series.pressurisedModules, kind: 'line',
    tell: (year, v) => [count(v, 'module'), named('Added', MODULES_ADDED[year])],
  },
  {
    title: 'Crew ships arriving', note: 'Flights per year', points: series.crewedFlights, kind: 'bars',
    tell: (year, v) => [count(v, 'flight'), CREW_SHIPS[year]],
  },
  {
    title: 'Cargo ships arriving', note: 'Flights per year', points: series.cargoFlights, kind: 'bars',
    tell: (year, v) => [count(v, 'flight'), CARGO_SHIPS[year]],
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

function draw(chart: Chart, signal: AbortSignal) {
  const { points, kind, format = String } = chart
  const box = el('section')
  box.append(el('h3', chart.title), el('p', chart.note))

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
  cursor.setAttribute('visibility', 'hidden')

  const plot = el('div', '', 'plot')
  const card = el('div', '', 'card')
  card.hidden = true
  plot.append(svg, card)

  const close = () => {
    card.hidden = true
    cursor.setAttribute('visibility', 'hidden')
  }
  const show = (e: PointerEvent) => {
    const rect = svg.getBoundingClientRect()
    const i = Math.max(0, Math.min(points.length - 1, Math.floor(((e.clientX - rect.left) / rect.width) * points.length)))
    const [year, value] = points[i]
    const [main, ...more] = chart.tell(year, value, i ? points[i - 1][1] : 0)
    card.replaceChildren(el('h4', String(year)), el('b', main), ...more.flatMap((line) => (line ? [el('small', line)] : [])))
    // The card keeps to the side away from the year being read.
    card.classList.toggle('right', i < points.length / 2)
    card.hidden = false
    cursor.setAttribute('x1', String(x(i)))
    cursor.setAttribute('x2', String(x(i)))
    cursor.setAttribute('visibility', 'visible')
  }
  svg.addEventListener('pointermove', show)
  svg.addEventListener('pointerdown', show)
  svg.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && close())
  document.addEventListener('pointerdown', (e) => !plot.contains(e.target as Node) && close(), { signal })

  const years = el('div', '', 'years')
  years.append(el('span', String(points[0][0])), el('span', String(points[points.length - 1][0])))

  const table = el('details')
  table.append(el('summary', 'All years'))
  const rows = el('table')
  for (const [year, value] of points) {
    const row = rows.insertRow()
    row.insertCell().textContent = String(year)
    row.insertCell().textContent = format(value)
  }
  table.append(rows)

  box.append(plot, years, table)
  return box
}

/** None of these asks for its credit beside the chart, so they all sit in one closed menu. */
export const SOURCES = [
  ['NASA 3D Resources: station model, simplified', 'https://github.com/nasa/NASA-3D-Resources/tree/master/3D%20Models/International%20Space%20Station%20(ISS)%20(D)%20(IGOAL)'],
  ['Wikipedia: ISS flights (CC BY-SA 4.0)', 'https://en.wikipedia.org/wiki/List_of_human_spaceflights_to_the_International_Space_Station'],
  ['Wikipedia: ISS cargo flights (CC BY-SA 4.0)', 'https://en.wikipedia.org/wiki/Uncrewed_spaceflights_to_the_International_Space_Station'],
  ['Wikipedia: ISS expeditions (CC BY-SA 4.0)', 'https://en.wikipedia.org/wiki/List_of_International_Space_Station_expeditions'],
  ['Wikipedia: ISS assembly (CC BY-SA 4.0)', 'https://en.wikipedia.org/wiki/Assembly_of_the_International_Space_Station'],
  ['US Congressional Research Service', 'https://www.everycrsreport.com/files/2026-04-29_R43419_1b2c3e33791bbd087d55d0f51cfefe91d1eb1c0e.html'],
  ['NASA Inspector General', 'https://oig.nasa.gov/wp-content/uploads/2024/09/ig-24-020.pdf'],
  ['European Space Agency', 'https://www.esa.int/esaHS/ESAQHA0VMOC_iss_0.html'],
  ['JAXA, for Japan’s science ministry', 'https://www.mext.go.jp/b_menu/shingi/gijyutu/gijyutu2/071/shiryo/__icsFiles/afieldfile/2014/04/24/1344413_02.pdf'],
  ['Canadian Space Agency', 'https://asc-csa.gc.ca/eng/publications/er-1718-0201.asp'],
  ['RIA Novosti', 'https://ria.ru/20181121/1533179241.html'],
  ['Eurostat exchange rates', 'https://ec.europa.eu/eurostat/databrowser/view/ert_bil_eur_a/default/table'],
]

function sources() {
  const menu = el('details', '', 'sources')
  const list = el('ul')
  for (const [name, url] of SOURCES) {
    const link = el('a', name)
    link.href = url
    link.target = '_blank'
    link.rel = 'noreferrer'
    const item = el('li')
    item.append(link)
    list.append(item)
  }
  menu.append(el('summary', 'Sources'), list)
  return menu
}

/** Returns what takes the charts' listeners away again. The app lists the sources in the ledger instead */
export function fillTrends(panel: HTMLElement, { money, withSources = true }: { money?: Money; withSources?: boolean } = {}) {
  const off = new AbortController()
  panel.append(...CHARTS.map((c) => draw(c, off.signal)), moneyChart(money, off.signal))
  if (withSources) panel.append(sources())
  return () => {
    off.abort()
    panel.replaceChildren()
  }
}
