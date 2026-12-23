// One bar per year, one coloured section per partner. Estimates are striped.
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

const billions = (millions: number) => `€${(millions / 1000).toFixed(2)} bn`

export function moneyChart() {
  const box = el('section', '', 'money')
  box.append(el('h3', 'Money spent each year'))

  const choice = el('label', '', 'estimates')
  const tick = el('input')
  tick.type = 'checkbox'
  choice.append(tick, ' Add estimates (striped)')
  const svg = document.createElementNS(SVG, 'svg')
  svg.setAttribute('viewBox', `0 0 ${W} ${H + 12}`)
  svg.setAttribute('role', 'img')
  svg.setAttribute('aria-label', 'Money spent on the station each year, by partner')
  const readout = el('output')
  const key = el('ul')
  const table = el('details')
  box.append(choice, svg, readout, key, table)

  const step = (W - LEFT) / YEARS.length
  let picked = LAST

  const render = () => {
    const estimates = tick.checked
    const stacks = YEARS.map((year) =>
      PARTNERS.map((partner) => ({ partner, ...spent(partner, year, estimates) })).filter((s) => s.euros !== undefined),
    )
    // The scale stays put when estimates are switched on, so the two views compare.
    const most = Math.max(...YEARS.map((year) => PARTNERS.reduce((sum, p) => sum + (spent(p, year, true)?.euros ?? 0), 0)))
    const top = Math.ceil(most / 1000) * 1000
    const y = (value: number) => H - (value / top) * (H - 8)

    svg.replaceChildren()
    const defs = shape(svg, 'defs', {})
    PARTNERS.forEach((partner, i) => {
      const stripes = shape(defs, 'pattern', { id: `stripes${i}`, width: 3, height: 3, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' })
      shape(stripes, 'rect', { width: 1.5, height: 3, fill: partner.color })
    })
    for (let value = 0; value <= top; value += 1000) {
      shape(svg, 'line', { x1: LEFT, x2: W, y1: y(value), y2: y(value), class: value ? 'grid' : 'axis' })
      const text = shape(svg, 'text', { x: LEFT - 4, y: y(value) + 3, 'text-anchor': 'end' })
      text.textContent = value ? `€${value / 1000}bn` : '0'
    }
    stacks.forEach((stack, i) => {
      let sum = 0
      for (const { partner, euros, estimated } of stack) {
        const height = y(sum) - y(sum + euros!)
        sum += euros!
        shape(svg, 'rect', {
          x: LEFT + i * step + 0.6,
          y: y(sum),
          width: step - 1.2,
          height: Math.max(0.5, height - 0.6),
          fill: estimated ? `url(#stripes${PARTNERS.indexOf(partner)})` : partner.color,
        })
      }
    })
    for (const year of [FIRST, 1998, 2010, LAST]) {
      const text = shape(svg, 'text', { x: LEFT + (year - FIRST + 0.5) * step, y: H + 10, 'text-anchor': year === LAST ? 'end' : 'middle' })
      text.textContent = String(year)
    }
    const cursor = shape(svg, 'line', { y1: 4, y2: H, class: 'cursor' })

    const show = (year: number) => {
      picked = year
      const x = LEFT + (year - FIRST + 0.5) * step
      cursor.setAttribute('x1', String(x))
      cursor.setAttribute('x2', String(x))
      const stack = stacks[year - FIRST]
      const parts = stack.map((s) => `${s.partner.name} ${billions(s.euros!)}${s.estimated ? ' (estimate)' : ''}`)
      readout.replaceChildren(el('b', String(year)), ...(parts.length ? parts : ['No published figure']).map((p) => el('span', p)))
    }
    svg.onpointermove = svg.onpointerdown = (e) => {
      const rect = svg.getBoundingClientRect()
      const at = (((e as PointerEvent).clientX - rect.left) / rect.width) * W
      show(FIRST + Math.max(0, Math.min(YEARS.length - 1, Math.floor((at - LEFT) / step))))
    }
    show(picked)

    key.replaceChildren(
      ...PARTNERS.map((partner) => {
        const item = el('li')
        const swatch = el('i')
        const none = !estimates && Object.keys(partner.real).length === 0
        swatch.style.background = none ? 'transparent' : partner.color
        swatch.style.borderColor = partner.color
        item.append(swatch, el('span', partner.name), el('small', none ? `${partner.total}, no yearly figures` : partner.total))
        return item
      }),
    )

    const rows = el('table')
    const head = rows.insertRow()
    for (const name of ['Year', ...PARTNERS.map((p) => p.name)]) head.append(el('th', name))
    for (const year of YEARS) {
      const row = rows.insertRow()
      row.insertCell().textContent = String(year)
      for (const partner of PARTNERS) {
        const s = spent(partner, year, estimates)
        row.insertCell().textContent = s ? `${billions(s.euros)}${s.estimated ? '*' : ''}` : ''
      }
    }
    table.replaceChildren(el('summary', 'All years'), rows, el('p', 'Blank: no published figure. * Estimate: a total spread evenly over its years.'))
  }

  tick.addEventListener('change', render)
  render()
  box.append(el('p', 'A missing section means no published figure, not that nothing was spent. NASA without crew and cargo transport.'))
  return box
}
