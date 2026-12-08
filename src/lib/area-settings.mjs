// Shared by the recommended settings (/guides/settings/) and the country pages (/country/<cc>/).
import { t } from './site.mjs';

// An area's radio: its preset, with the values its local group set by hand instead (radio in data/areas.yaml).
// changed holds the preset's own value of each of them, which the page shows beside the area's.
export const areaRadio = (p, a) => {
  const own = (a && a.radio) || {};
  return { ...p, ...own, changed: Object.fromEntries(Object.keys(own).map((k) => [k, p[k]])) };
};

// The commands the USB block sends for an area: the preset, then the repeater's changes.
export const usbCommands = (p, a) => [`set radio ${p.frequency},${p.bandwidth},${p.spreading_factor},${p.coding_rate}`,
  ...((a && a.changes) || []).filter((c) => c.device === 'repeater' && c.commands).flatMap((c) => c.commands)];

// The texts web/js/usb-settings.js shows, as data attributes on the element around the USB blocks.
export function usbText(lang) {
  const u = (k) => t(lang, `usb_${k}`);
  return {
    'data-usb-text': '', 'data-idle': u('status_idle'), 'data-connected': u('status_connected'), 'data-busy': u('status_busy'),
    'data-fill': u('status_fill'), 'data-reading': u('status_reading'), 'data-review': u('status_review'), 'data-sent': u('status_sent'),
    'data-sent_errors': u('status_sent_errors'), 'data-rebooted': u('status_rebooted'), 'data-no_answer': u('no_answer'),
  };
}
