// A section of a guide as blocks, for a site that shows the guide with its own elements: what is bold, a list, a
// warning or the preset table on the page stays that on the other site, and nothing of it is HTML.
//
// A block is one of
//   { p: inline }                                    a paragraph
//   { ol: [inline, ...] } | { ul: [inline, ...] }    a list, one inline per item
//   { callout: 'tip' | 'warning' | 'legal', p: [inline, ...] }
//   { table: { caption, head: [text], rows: [[text]], note } }
// and an inline is a list of texts and marked texts: 'text', { b }, { i }, { code } and { a: words, to: address }.
import { loadData, t } from './site.mjs';

const CALLOUT = /^\{\{<\s*callout\b([^>]*)>\}\}\s*([\s\S]*?)\s*\{\{<\s*\/callout\s*>\}\}$/;
const TYPE = /\btype="([a-z]+)"/;
const PRESETS = /^\{\{<\s*presets\s*>\}\}$/;
const NUMBERED = /^\d+\. /;
const BULLET = /^[-*+] /;
const MARK = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`/g;

// The words of a marked text without the marks inside it, such as code in the words of a link.
const words = (s) => s.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1').replace(/`([^`]+)`/g, '$1');

// address(target) gives where a link goes, or null: then its words stay as text.
export function inline(source, address) {
  const text = source.replace(/\s+/g, ' ').trim();
  const out = [];
  const add = (s) => {
    if (!s) return;
    if (typeof s === 'string' && typeof out.at(-1) === 'string') out[out.length - 1] += s;
    else out.push(s);
  };
  let at = 0;
  for (const m of text.matchAll(MARK)) {
    add(text.slice(at, m.index));
    at = m.index + m[0].length;
    if (m[1]) {
      const to = address(m[2]);
      add(to ? { a: words(m[1]), to } : words(m[1]));
    } else if (m[3]) add({ b: words(m[3]) });
    else if (m[4]) add({ i: words(m[4]) });
    else add({ code: m[5] });
  }
  add(text.slice(at));
  return out;
}

// The rows of the preset table, as remark-shortcodes.mjs puts them on the page.
export function presetRows() {
  return loadData('presets').filter((p) => !p.other)
    .map((p) => [p.name, p.frequency, p.bandwidth, p.spreading_factor, p.coding_rate].map(String));
}
export const presetsChecked = () => loadData('presets').map((p) => p.last_checked).sort().at(-1);
export const PRESET_COLUMNS = ['name', 'frequency', 'bandwidth', 'sf', 'cr'];

function listItems(lines) {
  const items = [];
  for (const line of lines) {
    if (NUMBERED.test(line) || BULLET.test(line)) items.push(line.replace(NUMBERED, '').replace(BULLET, ''));
    else items[items.length - 1] += ` ${line.trim()}`;
  }
  return items;
}

// blocks: the parts of the section between blank lines (help.mjs, helpPage). `where` names it in an error.
export function blocksOf(blocks, { lang, address, where }) {
  const run = (s) => inline(s, address);
  return blocks.map((block) => {
    if (PRESETS.test(block)) {
      return { table: { caption: t(lang, 'presets_caption'), head: PRESET_COLUMNS.map((c) => t(lang, `presets_${c}`)), rows: presetRows(), note: `${t(lang, 'presets_source')} ${presetsChecked()}.` } };
    }
    const callout = CALLOUT.exec(block);
    if (callout) return { callout: TYPE.exec(callout[1])?.[1] || 'tip', p: [run(callout[2])] };
    if (/^(?:\{\{<|\||```|#)/.test(block)) throw new Error(`help: ${where} holds a part the help file has no block for: ${block.slice(0, 40)}`);
    const lines = block.split('\n');
    if (NUMBERED.test(lines[0])) return { ol: listItems(lines).map(run) };
    if (BULLET.test(lines[0])) return { ul: listItems(lines).map(run) };
    return { p: run(block) };
  });
}
