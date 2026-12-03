// countryAnchor of the map, kept per outline: the build asks it for every country again in each language, and
// the search for the point is slow. Apart from web/js/map-view.js, which the browser loads too.
import { countryAnchor as find } from '../../web/js/map-view.js';

const anchors = new Map();
export function countryAnchor(outline) {
  if (!anchors.has(outline)) anchors.set(outline, find(outline));
  return anchors.get(outline);
}
