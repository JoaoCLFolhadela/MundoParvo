// The way down from Mars to the floor of Jezero: orbital pictures, each a closer look at the middle of the one
// before, all centred on the place where Perseverance landed. Stands in for flyIn.ts, so zoom drives it both ways.

/** How much ground each picture is across, in km (scripts/mars-rover.py) */
const ACROSS = [1500, 240, 60, 15, 5, 0.7]
const PIXELS = 1024
const [FROM, TO] = [Math.log(1500), Math.log(0.45)]
const picture = (i: number) => `${import.meta.env.BASE_URL}space/mars/${i}.webp`

/** Fetched while Mars is looked at, so the way down is sharp */
export function preloadDescent() {
  for (const i of ACROSS.keys()) new Image().src = picture(i)
}

const clamp = (v: number) => Math.max(0, Math.min(1, v))
const smooth = (v: number) => v * v * (3 - 2 * v)

export function descend(view: HTMLElement, sheet: HTMLElement, stage: HTMLElement, spot: DOMRect | undefined) {
  const whole = view.getBoundingClientRect()
  const at = spot
    ? { x: spot.left + spot.width / 2, y: spot.top + spot.height / 2 }
    : { x: whole.left + whole.width / 2, y: whole.top + whole.height / 2 }
  view.style.transformOrigin = `${at.x - whole.left}px ${at.y - whole.top}px`
  const ground = document.createElement('div')
  ground.className = 'descent'
  ground.setAttribute('aria-hidden', 'true')
  const pictures = ACROSS.map((_, i) => {
    const img = document.createElement('img')
    img.src = picture(i)
    img.alt = ''
    img.draggable = false
    ground.appendChild(img)
    return img
  })
  const scale = document.createElement('p')
  ground.appendChild(scale)
  stage.parentElement!.insertBefore(ground, stage)
  let before = -1
  return {
    /** `away` is 0 on the ground and 1 out by the planet. True if it has moved */
    move(away: number) {
      if (away === before) return false
      before = away
      const p = 1 - away
      // Mars grows about the landing place until its pictures take over
      const near = clamp(p / 0.2)
      view.style.transform = away ? `scale(${1 + 4 * near * near})` : ''
      view.style.visibility = p < 0.2 && away ? '' : 'hidden'
      sheet.style.backgroundColor = `rgba(42, 22, 13, ${smooth(clamp((p - 0.04) / 0.16))})`
      const landed = smooth(clamp((p - 0.8) / 0.15))
      stage.style.opacity = String(landed)
      ground.style.opacity = String(smooth(clamp((p - 0.04) / 0.14)))
      ground.style.visibility = landed === 1 ? 'hidden' : ''
      if (landed === 1) return true
      const box = stage.parentElement!.getBoundingClientRect()
      const long = Math.max(box.width, box.height)
      const across = Math.exp(FROM + (TO - FROM) * clamp((p - 0.06) / 0.86))
      const to = smooth(clamp(p / 0.35))
      const x = (at.x - box.left) * (1 - to) + (box.width / 2) * to
      const y = (at.y - box.top) * (1 - to) + (box.height / 2) * to
      pictures.forEach((img, i) => {
        const size = (long * ACROSS[i]) / across
        // Each comes in as its ground fills the view; one far bigger than the screen has nothing left to show
        const shown = i ? smooth(clamp((1.9 - across / ACROSS[i]) / 0.9)) : 1
        const gone = i + 1 < ACROSS.length && across < ACROSS[i + 1] * 0.55
        img.style.display = shown && !gone ? '' : 'none'
        if (!shown || gone) return
        img.style.opacity = String(shown)
        img.style.transform = `translate(${x - PIXELS / 2}px, ${y - PIXELS / 2}px) scale(${size / PIXELS})`
      })
      scale.textContent = across >= 1 ? `${Number(across.toPrecision(2)).toLocaleString('en')} km across` : `${Math.round(across * 100) * 10} m across`
      scale.style.opacity = String(1 - landed)
      return true
    },
    end() {
      ground.remove()
      view.style.transform = view.style.transformOrigin = view.style.visibility = ''
    },
  }
}
