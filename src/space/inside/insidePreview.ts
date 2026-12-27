// Stand-alone page for looking at the model (inside.html, inside.html#cupola). Not part of the app.
import { showInside } from './insideViewer'
import type { PlaceId } from './places'

const viewer = showInside(document.getElementById('view') as HTMLCanvasElement, (location.hash.slice(1) || 'hatch') as PlaceId, {
  onReady: () => (document.title = 'ready'),
  onFailed: () => (document.title = 'failed'),
  onPlace: () => {}, onRoom: () => {}, onWait: () => {}, onFrame: () => {}, onBelow: () => {}, onLeave: () => {},
})
Object.assign(window, { viewer })
