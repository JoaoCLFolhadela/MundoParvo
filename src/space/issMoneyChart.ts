// One bar per year with a section per partner. Pointing at (or tapping) a bar or a name shows more.
import { EURO, convertText, type Money } from '../data/money'
import { FIRST, LAST, PARTNERS, spent } from './issMoney'

const SVG = 'http://www.w3.org/2000/svg'
const W = 300
const H = 150
const LEFT = 26 // room for the scale
const YEARS = Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST + i)

function el<K extends keyof HTMLElementTagNameMap>(tag: K, text = '', className = '') {
  const node = document.createElement(tag)
  node.textContent = text
  node.className = className
  return node
}

function shape(parent: Element, tag: string, attributes: Record<string, string | number>) {
  const node = document.createElementNS(SVG, tag)
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value))
  parent.append(node)
  return node
}

const dot = (color: string) => {
  const swatch = el('i')
  swatch.style.background = color
  return swatch
}

export function moneyChart(money: Money = EURO, signal?: AbortSignal) {
  const billions = (millions: number) => convertText(`€${(millions / 1000).toFixed(2)} bn`, money)
  const box = el('section', '', 'money')
  box.append(el('h3', 'Money spent each year'))

  const svg = document.createElementNS(SVG, 'svg')
  svg.setAttribute('viewBox', `0 0 ${W} ${H + 12}`)
  svg.setAttribute('role', 'img')
  svg.setAttribute('aria-label', 'Money spent on the station each year, by partner')
  const plot = el('div', '', 'plot')
  const card = el('div', '', 'card')
  card.hidden = true
  plot.append(svg, card)
  const key = el('ul')
  const table = el('details')
  box.append(plot, key, table)

  const step = (W - LEFT) / YEARS.length
  const stacks = YEARS.map((year) =>
    PARTNERS.map((partner) => ({ partner, euros: spent(partner, year) })).filter(
      (s): s is { partner: (typeof PARTNERS)[number]; euros: number } => s.euros !== undefined,
    ),
  )
  const total = (year: number) => stacks[year - FIRST].reduce((sum, s) => sum + s.euros, 0)
  const top = Math.ceil(Math.max(...YEARS.map(total)) / 1000) * 1000
  const y = (value: number) => H - (value / top) * (H - 8)

  for (let value = 0; value <= top; value += 1000) {
    shape(svg, 'line', { x1: LEFT, x2: W, y1: y(value), y2: y(value), class: value ? 'grid' : 'axis' })
    const text = shape(svg, 'text', { x: LEFT - 4, y: y(value) + 3, 'text-anchor': 'end' })
    text.textContent = value ? convertText(`€${value / 1000} bn`, money).replace(/\.\d+/, '').replace(' bn', 'bn') : '0'
  }
  stacks.forEach((stack, i) => {
    let sum = 0
    for (const { partner, euros } of stack) {
      const height = y(sum) - y(sum + euros)
      sum += euros
      shape(svg, 'rect', { x: LEFT + i * step + 0.6, y: y(sum), width: step - 1.2, height: Math.max(0.8, height - 0.5), fill: partner.color })
    }
  })
  for (const year of [FIRST, 1998, 2010, LAST]) {
    const text = shape(svg, 'text', { x: LEFT + (year - FIRST + 0.5) * step, y: H + 10, 'text-anchor': year === LAST ? 'end' : 'middle' })
    text.textContent = String(year)
  }
  const cursor = shape(svg, 'line', { y1: 4, y2: H, class: 'cursor' })
  cursor.setAttribute('visibility', 'hidden')

  const close = () => {
    card.hidden = true
    cursor.setAttribute('visibility', 'hidden')
  }
  const row = (name: string, value: string, color?: string) => {
    const line = el('p')
    line.append(color ? dot(color) : el('i'), el('span', name), el('b', value))
    return line
  }

  const showYear = (e: PointerEvent) => {
    const rect = svg.getBoundingClientRect()
    const at = ((e.clientX - rect.left) / rect.width) * W
    const year = FIRST + Math.max(0, Math.min(YEARS.length - 1, Math.floor((at - LEFT) / step)))
    const x = LEFT + (year - FIRST + 0.5) * step
    cursor.setAttribute('x1', String(x))
    cursor.setAttribute('x2', String(x))
    cursor.setAttribute('visibility', 'visible')
    // Listed top to bottom as they are stacked.
    const rows = [...stacks[year - FIRST]].reverse().map((s) => row(s.partner.name, billions(s.euros), s.partner.color))
    card.replaceChildren(el('h4', String(year)), ...rows, row('Total', billions(total(year))))
    // The card keeps to the side away from the bar being read.
    card.classList.toggle('right', x < LEFT + (W - LEFT) / 2)
    card.hidden = false
  }
  svg.addEventListener('pointermove', showYear)
  svg.addEventListener('pointerdown', showYear)
  svg.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && close())

  for (const partner of PARTNERS) {
    const item = el('li')
    const name = el('button')
    name.type = 'button'
    name.append(dot(partner.color), partner.name)
    const show = () => {
      cursor.setAttribute('visibility', 'hidden')
      card.replaceChildren(el('h4', partner.name), ...partner.about.map((line) => el('small', line)))
      card.classList.remove('right')
      card.hidden = false
    }
    name.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && show())
    name.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && close())
    name.addEventListener('click', show)
    name.addEventListener('blur', close)
    item.append(name)
    key.append(item)
  }
  document.addEventListener('pointerdown', (e) => {
    if (!plot.contains(e.target as Node) && !key.contains(e.target as Node)) close()
  }, { signal })

  const rows = el('table')
  const head = rows.insertRow()
  for (const name of ['Year', ...PARTNERS.map((p) => p.name)]) head.append(el('th', name))
  for (const year of YEARS) {
    const line = rows.insertRow()
    line.insertCell().textContent = String(year)
    for (const partner of PARTNERS) {
      const euros = spent(partner, year)
      line.insertCell().textContent = euros === undefined ? '' : billions(euros)
    }
  }
  table.append(el('summary', 'All years'), rows)
  return box
}
