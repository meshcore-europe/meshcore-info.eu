// The getting started guide as steps (src/lib/rehype-steps.mjs): one step open at a time, a "Done" button that
// ticks it and opens the next one, and the page opens on the first step without a tick. The ticks stay in this
// browser (localStorage) and are never sent. A link to a step (#flash) opens that step. A tool on the MeshCore
// Analyzer sends the visitor back with #done-<step>: that step is ticked and the next one opens. Without
// JavaScript every step stays open.
(function () {
  var root = document.querySelector('[data-steps]');
  if (!root) return;
  var KEY = 'steps:get-started';
  var store = null;
  try { store = window.localStorage; } catch (e) { /* storage blocked: ticks last until the page closes */ }
  var steps = Array.prototype.map.call(root.querySelectorAll('[data-step]'), function (el) {
    return { id: el.getAttribute('data-step'), el: el, body: el.querySelector('.step-body') };
  });
  var ids = steps.map(function (s) { return s.id; });
  var all = root.querySelector('.steps-all');
  var ticks = [];
  try { ticks = JSON.parse((store && store.getItem(KEY)) || '[]'); } catch (e) { ticks = []; }
  ticks = Array.isArray(ticks) ? ids.filter(function (id) { return ticks.indexOf(id) !== -1; }) : [];
  var open = null;

  function save() { try { if (store) store.setItem(KEY, JSON.stringify(ticks)); } catch (e) { /* full or blocked */ } }
  function isDone(id) { return ticks.indexOf(id) !== -1; }
  // The first step after `id` without a tick, else the first one anywhere, else none.
  function nextAfter(id) {
    var at = ids.indexOf(id);
    return ids.slice(at + 1).concat(ids.slice(0, at + 1)).filter(function (x) { return !isDone(x); })[0] || null;
  }

  steps.forEach(function (s) {
    var h2 = s.el.querySelector('h2');
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'step-head';
    button.setAttribute('aria-controls', s.body.id);
    var anchor = h2.querySelector('.anchor');
    while (h2.firstChild && h2.firstChild !== anchor) button.appendChild(h2.firstChild);
    s.state = document.createElement('span');
    s.state.className = 'step-state';
    s.state.textContent = root.getAttribute('data-done');
    button.appendChild(s.state);
    h2.insertBefore(button, h2.firstChild);
    s.button = button;
    button.addEventListener('click', function () { open = open === s.id ? null : s.id; paint(); });
    var row = s.el.querySelector('.step-done');
    row.hidden = false;
    row.querySelector('[data-step-done]').addEventListener('click', function () { done(s.id); });
    // A search in the page that lands in a closed step opens it, where the browser can.
    s.body.addEventListener('beforematch', function () { open = s.id; paint(); });
  });

  function paint() {
    steps.forEach(function (s) {
      var isOpen = s.id === open;
      s.el.classList.toggle('is-open', isOpen);
      s.el.classList.toggle('is-done', isDone(s.id));
      s.state.hidden = !isDone(s.id);
      s.button.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) s.body.removeAttribute('hidden');
      else s.body.setAttribute('hidden', 'until-found');
    });
    all.hidden = ticks.length < ids.length;
  }
  function show(id, focus) {
    var s = steps[ids.indexOf(id)];
    if (!s) return;
    s.el.scrollIntoView({ block: 'start' });
    if (focus) s.button.focus({ preventScroll: true });
  }
  function tick(id) {
    if (!isDone(id)) ticks = ids.filter(function (x) { return x === id || isDone(x); });
    save();
  }
  function done(id) {
    tick(id);
    open = nextAfter(id);
    paint();
    show(open || id, true);
  }
  // The address: a step to open, or a step a tool finished. The second is replaced by the step that opens, so
  // a reload does not tick it again.
  function follow() {
    var hash = location.hash.slice(1);
    var back = /^done-(.+)$/.exec(hash);
    if (back && ids.indexOf(back[1]) !== -1) {
      done(back[1]);
      history.replaceState(null, '', location.pathname + location.search + '#' + (open || back[1]));
      return true;
    }
    if (ids.indexOf(hash) === -1) return false;
    open = hash;
    paint();
    show(hash, false);
    return true;
  }

  root.classList.add('is-live');
  if (!follow()) {
    open = ids.filter(function (id) { return !isDone(id); })[0] || null;
    paint();
  }
  window.addEventListener('hashchange', follow);
})();
