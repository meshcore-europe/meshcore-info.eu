// The help file per language (/help/<lang>.json): the common questions of data/help.yaml, by subject, each with
// its answer as plain paragraphs, the page that explains more and the links the answer holds. Other MeshCore
// sites read it and show the answers next to their own pages. The text comes from the Help page of the subject: every question is a heading
// with the question's id, the paragraphs under it are the answer, and the last one is the "Read more" line, which
// stays on the page. A page not translated yet gives its questions in English, and each says so in its lang.
// An answer with commands or bold words also comes as `blocks` (help-blocks.mjs), one per paragraph of `a`, so
// another site can show a command as code; its links are plain words there, as `links` holds them.
// The file also holds the getting started guide in steps, read from the sections of that guide: `blocks` is the
// section as the page shows it (help-blocks.mjs), `text` and `links` the same words as plain paragraphs. `intro`
// is what the guide says above its first step, and `after` the sections under the last one.
import { readFileSync } from 'node:fs';
import { parse as parseYaml } from 'yaml';
import { BASE_URL, ROOT, contentFile, loadData } from './site.mjs';
import { localize } from './shell.mjs';
import { blocksOf } from './help-blocks.mjs';

const FRONT_MATTER = /^---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|$)/m;
const HEADING = /^## (?:\d+\. )?(.+?)[ \t]*\{#([a-z0-9-]+)\}[ \t]*$/;
const SHORTCODE = /^\{\{<[^>]*>\}\}$/;
const ITEM = /^(?:[-*+]|\d+\.) /;
// What an answer is not made of: a list, a table, a code block, a shortcode or a heading. An answer is running
// text, so it can be shown as plain paragraphs anywhere.
const NOT_A_PARAGRAPH = /^(?:[-*+] |\d+\. |\||```|\{\{<|#)/;

// A paragraph without its Markdown: the text of a link, the words in bold, the code without its backticks.
export function plain(block) {
  return block
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

// A Help page: its title, and per heading id the question and the paragraphs under it.
export function helpPage(text) {
  const front = FRONT_MATTER.exec(text);
  const sections = new Map();
  const intro = { lines: [] };
  let current = intro;
  for (const line of text.slice(front ? front[0].length : 0).split(/\r?\n/)) {
    const h = HEADING.exec(line);
    if (h) {
      current = { q: plain(h[1]), lines: [] };
      sections.set(h[2], current);
    } else {
      current.lines.push(line);
    }
  }
  for (const s of [intro, ...sections.values()]) {
    s.blocks = s.lines.join('\n').split(/\n[ \t]*\n/).map((b) => b.trim()).filter(Boolean);
    delete s.lines;
  }
  return { title: front ? parseYaml(front[1]).title : null, intro: intro.blocks, sections };
}

// The text of a section of a guide as plain paragraphs: a list gives one paragraph per item, with its number
// when it has one, a callout gives its text, and a figure or a table of the site stays on the page.
export function plainBlocks(blocks) {
  const out = [];
  for (const block of blocks) {
    const lines = block.split('\n').filter((l) => !SHORTCODE.test(l.trim()));
    if (!lines.length || /^(?:\||```)/.test(lines[0])) continue;
    if (!ITEM.test(lines[0])) {
      out.push(plain(lines.join(' ')));
      continue;
    }
    let item = [];
    for (const line of lines) {
      if (ITEM.test(line) && item.length) {
        out.push(plain(item.join(' ').replace(/^[-*+] /, '')));
        item = [];
      }
      item.push(line.trim());
    }
    out.push(plain(item.join(' ').replace(/^[-*+] /, '')));
  }
  return out.filter(Boolean);
}

// The links of an answer, for a site that shows them as buttons under it: every link in its paragraphs and
// in its "Read more" line, once per address. `to` says where it goes without naming a host: analyzer:<hash>
// for a page of the MeshCore Analyzer, info:<path> for a page of this site in the reader's language. The
// label is the text of the link. A link to anywhere else stays on the page.
// A step of the guide names its pages in running text ("Open the flasher"), so its links are for the words
// themselves: `inText` keeps each label as the text has it, in the order of the text, and gives a link to
// another site with its full https address.
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const ANALYZER = 'https://meshcore-analyzer.eu/';
function addressOf(target, lang) {
  if (target.startsWith(`${ANALYZER}#`)) return `analyzer:${target.slice(ANALYZER.length)}`;
  if (target.startsWith('/') && !target.startsWith('//')) {
    const [page, anchor] = target.split('#');
    return `info:${localize(page, lang)}${anchor ? `#${anchor}` : ''}`;
  }
  return target.startsWith('https://') ? target : null;
}
export function linksOf(blocks, lang, { inText = false } = {}) {
  const links = new Map();
  for (const [, text, target] of blocks.join('\n').matchAll(LINK)) {
    let to = addressOf(target, lang);
    if (!inText && to === target) to = null;
    const label = plain(text);
    if (to && label && !links.has(to)) links.set(to, { label: inText ? label : label[0].toLocaleUpperCase(lang) + label.slice(1), to });
  }
  return [...links.values()];
}

const read = (file) => helpPage(readFileSync(ROOT + file, 'utf8'));
const sitePath = (path) => {
  const [page, anchor] = path.split('#');
  return `/${page}/${anchor ? `#${anchor}` : ''}`;
};
const urlOf = (path, lang) => {
  const [page, anchor] = path.split('#');
  return new URL(`${localize(`/${page}/`, lang)}${anchor ? `#${anchor}` : ''}`, BASE_URL).href;
};

// The English pages, checked: every question has its heading on the page of its subject and the other way
// round, an answer is paragraphs only, and its last paragraph links to the page that explains more.
function english(help) {
  const pages = new Map();
  for (const s of help.subjects) {
    const file = contentFile('en', s.path);
    if (!file) throw new Error(`help: subject "${s.id}" has no English page at ${s.path}`);
    const page = read(file);
    const ids = help.questions.filter((q) => q.subject === s.id).map((q) => q.id);
    for (const id of page.sections.keys()) {
      if (!ids.includes(id)) throw new Error(`help: ${file} has the heading {#${id}}, which is not a question of "${s.id}" in data/help.yaml`);
    }
    pages.set(s.id, page);
  }
  for (const q of help.questions) {
    const page = pages.get(q.subject);
    if (!page) throw new Error(`help: question "${q.id}" names the unknown subject "${q.subject}"`);
    const section = page.sections.get(q.id);
    if (!section) throw new Error(`help: question "${q.id}" has no heading {#${q.id}} on the page of "${q.subject}"`);
    if (section.blocks.length < 2) throw new Error(`help: question "${q.id}" needs an answer and a "Read more" line`);
    const odd = section.blocks.find((b) => NOT_A_PARAGRAPH.test(b));
    if (odd) throw new Error(`help: the answer to "${q.id}" holds something else than a paragraph: ${odd.slice(0, 40)}`);
    if (!section.blocks.at(-1).includes(`](${sitePath(q.path)})`)) {
      throw new Error(`help: the last paragraph of "${q.id}" must link to ${sitePath(q.path)}`);
    }
  }
  return pages;
}

// The paragraphs of an answer as blocks, or null when plain text says it all.
const MARKED = /`[^`]+`|\*[^*]+\*/;
export function answerBlocks(blocks, where) {
  if (!blocks.some((b) => MARKED.test(b))) return null;
  return blocksOf(blocks, { address: () => null, where });
}

export function helpFile(lang) {
  const help = loadData('help');
  const en = english(help);
  const own = new Map(help.subjects.map((s) => {
    const file = lang === 'en' ? null : contentFile(lang, s.path);
    return [s.id, file ? read(file) : null];
  }));
  const subjects = help.subjects.map((s) => {
    const title = own.get(s.id)?.title;
    return { id: s.id, title: title || en.get(s.id).title, lang: title ? lang : 'en', url: urlOf(s.path, lang) };
  });
  const questions = help.questions.map((q) => {
    const translated = own.get(q.subject)?.sections.get(q.id);
    // A translated page that lacks the question, or its "Read more" line, is behind the English one.
    const mine = translated && translated.blocks.length >= 2 ? translated : null;
    const section = mine || en.get(q.subject).sections.get(q.id);
    const answer = section.blocks.slice(0, -1);
    const blocks = answerBlocks(answer, q.id);
    return {
      id: q.id,
      subject: q.subject,
      q: section.q,
      a: answer.map(plain),
      ...(blocks ? { blocks } : {}),
      lang: mine ? lang : 'en',
      url: urlOf(q.path, lang),
      ...(q.related ? { related: q.related } : {}),
      ...(q.tool ? { tool: q.tool } : {}),
      links: linksOf(section.blocks, mine ? lang : 'en'),
    };
  });
  const guide = read(contentFile('en', help.start.path));
  const ownFile = lang === 'en' ? null : contentFile(lang, help.start.path);
  const ownGuide = ownFile ? read(ownFile) : null;
  // A part of the guide as blocks, in the language it is written in.
  const asBlocks = (blocks, own, where) => {
    const l = own ? lang : 'en';
    return blocksOf(blocks, { lang: l, address: (target) => addressOf(target, l), where: `${help.start.path} (${l}), ${where}` });
  };
  const steps = help.start.steps.map((s) => {
    if (!guide.sections.has(s.id)) throw new Error(`help: the getting started guide has no heading {#${s.id}}`);
    const mine = ownGuide?.sections.get(s.id);
    const section = mine || guide.sections.get(s.id);
    return {
      id: s.id,
      title: section.q,
      text: plainBlocks(section.blocks),
      blocks: asBlocks(section.blocks, mine, s.id),
      lang: mine ? lang : 'en',
      url: urlOf(`${help.start.path}#${s.id}`, lang),
      links: linksOf(section.blocks, mine ? lang : 'en', { inText: true }),
      ...(s.tool ? { tool: s.tool } : {}),
    };
  });
  const ids = [...guide.sections.keys()];
  const last = ids.indexOf(help.start.steps.at(-1).id);
  const after = ids.slice(last + 1).map((id) => {
    const mine = ownGuide?.sections.get(id);
    const section = mine || guide.sections.get(id);
    return { id, title: section.q, blocks: asBlocks(section.blocks, mine, id), lang: mine ? lang : 'en' };
  });
  const intro = { blocks: asBlocks((ownGuide || guide).intro, ownGuide, 'its opening'), lang: ownGuide ? lang : 'en' };
  const top = help.questions.filter((q) => q.top).sort((a, b) => a.top - b.top).map((q) => q.id);
  return { v: 1, lang, subjects, top, start: { url: urlOf(help.start.path, lang), intro, steps, after }, questions };
}
