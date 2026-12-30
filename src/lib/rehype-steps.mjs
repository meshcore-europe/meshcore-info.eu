// The getting started guide as steps to tick off. Each step named in data/help.yaml (start) is a section of
// content/<lang>/get-started.md, found by its heading id. This plugin puts a frame around that section: the
// number in front of the heading, the text in a body, a button to the tool that belongs to the step, and the
// "Done" button. Without JavaScript every step is open and the page reads from top to bottom; web/js/steps.js
// opens one step at a time and keeps the ticks.
// The tools run on the MeshCore Analyzer, on its live data. from=info in the address brings the visitor back to
// the step here (#done-<step>), and lang says in which language they read this page. Runs after rehypeHeadingAnchors, which adds the "#" link to the heading.
import { contentFile, loadData, t } from './site.mjs';

const PAGE = /(?:^|[\\/])content[\\/]([a-z]{2})[\\/]get-started\.md$/;
const NUMBER = /^(\d+)\.\s+/;
// A step's tool in data/help.yaml, its page on the Analyzer and the text of its button. The settings belong to
// the first paragraph, which asks for them, with the way by hand under it; the test comes after the whole step.
export const TOOLS = {
  'settings-check': { page: 'settings', label: 'steps_settings', first: true },
  'hear-me': { page: 'heard', label: 'steps_heard', first: false },
};

const el = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });
const text = (value) => ({ type: 'text', value });
const isEl = (node, name) => node.type === 'element' && node.tagName === name;

function toolButton(lang, tool) {
  return el('p', { className: ['step-tool'] }, [
    el('a', { className: ['btn', 'btn-primary'], href: `https://meshcore-analyzer.eu/#help?tool=${tool.page}&from=info&lang=${lang}` }, [text(t(lang, tool.label))]),
  ]);
}

// The heading: "1. Choose a board" keeps its text, with the number and the title each in a part of their own.
function splitHeading(h2) {
  const first = h2.children[0];
  const m = first && first.type === 'text' ? NUMBER.exec(first.value) : null;
  const anchor = h2.children.findIndex((c) => isEl(c, 'a') && (c.properties.className || []).includes('anchor'));
  const end = anchor < 0 ? h2.children.length : anchor;
  const title = h2.children.slice(0, end);
  if (m) title[0] = text(first.value.slice(m[0].length));
  h2.children = [
    ...(m ? [el('span', { className: ['step-n'] }, [text(m[1]), el('span', { className: ['step-dot'] }, [text('.')])]), text(' ')] : []),
    el('span', { className: ['step-t'] }, title),
    ...h2.children.slice(end),
  ];
}

export function rehypeSteps() {
  return (tree, file) => {
    const m = PAGE.exec(String(file.path || (file.history || [])[0] || ''));
    if (!m) return;
    const lang = m[1];
    const steps = loadData('help').start.steps;
    const found = tree.children.filter((n) => isEl(n, 'h2') && steps.some((s) => s.id === n.properties.id));
    if (!found.length) return;
    const from = tree.children.indexOf(found[0]);
    const sections = [];
    let to = from;
    for (const h2 of found) {
      const start = tree.children.indexOf(h2);
      if (start !== to) throw new Error(`get-started (${lang}): the steps must follow each other, "${h2.properties.id}" does not`);
      to = start + 1;
      while (to < tree.children.length && !isEl(tree.children[to], 'h2')) to += 1;
      const id = h2.properties.id;
      const body = tree.children.slice(start + 1, to);
      const tool = TOOLS[steps.find((s) => s.id === id).tool];
      if (tool) {
        const p = tool.first ? body.findIndex((n) => isEl(n, 'p')) : -1;
        body.splice(p < 0 ? body.length : p + 1, 0, toolButton(lang, tool));
      }
      const last = h2 === found.at(-1);
      body.push(el('p', { className: ['step-done'], hidden: true }, [
        el('button', { type: 'button', className: ['btn', ...(tool ? [] : ['btn-primary'])], dataStepDone: '' }, [text(t(lang, last ? 'steps_last' : 'steps_next'))]),
      ]));
      splitHeading(h2);
      sections.push(el('section', { className: ['step'], dataStep: id }, [h2, el('div', { className: ['step-body'], id: `step-${id}` }, body)]));
    }
    tree.children.splice(from, to - from, el('div', { className: ['steps'], dataSteps: '', dataDone: t(lang, 'steps_done') }, [
      ...sections,
      el('div', { className: ['steps-all'], role: 'status', hidden: true }, [
        el('p', {}, [text(t(lang, 'steps_all').replace('{n}', String(sections.length)))]),
        el('a', { className: ['btn'], href: `/${contentFile(lang, 'support') ? lang : 'en'}/support/` }, [text(t(lang, 'menu_support'))]),
      ]),
    ]));
  };
}
