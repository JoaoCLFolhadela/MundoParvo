// Stand-alone page for looking at the model (iss.html). Not part of the app.
import { showIss } from './issViewer'

const card = document.getElementById('part')!
const ships = document.getElementById('ships') as HTMLInputElement
const viewer = showIss(document.getElementById('view') as HTMLCanvasElement, (part) => {
  card.hidden = !part
  if (!part) return
  card.querySelector('h2')!.textContent = part.name
  card.querySelector('p')!.textContent = part.note
})
ships.addEventListener('change', () => viewer.showShips(ships.checked))
