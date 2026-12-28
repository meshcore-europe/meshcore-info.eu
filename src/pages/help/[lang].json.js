// The help file per language: /help/en.json, /help/nl.json (src/lib/help.mjs).
import { LANG_KEYS } from '../../lib/site.mjs';
import { helpFile } from '../../lib/help.mjs';

export function getStaticPaths() {
  return LANG_KEYS.map((lang) => ({ params: { lang } }));
}

export function GET({ params }) {
  return new Response(JSON.stringify(helpFile(params.lang)), { headers: { 'content-type': 'application/json; charset=utf-8' } });
}
