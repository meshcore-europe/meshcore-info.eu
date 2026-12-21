// The next meetings on the home. The build writes them as they stood that day; here they move on to today's next
// dates, so a site that has not been published for a while never lists a meeting that is over. Same markup as
// src/components/HomeNear.astro: the rows by month, each row with its place in the list (site.css hides the last
// ones on a small screen), and the number of meetings planned in the head and the link.
import { nextDate, todayIn } from './meetings-core.js';

const list = document.querySelector('[data-home-meetings]');
if (list) {
  const meetings = JSON.parse(list.dataset.meetings);
  const kinds = JSON.parse(list.dataset.kinds);
  const format = new Intl.DateTimeFormat(list.dataset.locale, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
  const monthName = new Intl.DateTimeFormat(list.dataset.locale, { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const planned = meetings
    .map((meeting) => ({ meeting, next: nextDate(meeting, todayIn(meeting.timezone)) }))
    .filter((row) => row.next)
    .sort((a, b) => a.next.localeCompare(b.next) || a.meeting.time.localeCompare(b.meeting.time));
  const groups = [];
  planned.slice(0, Number(list.dataset.shown)).forEach(({ meeting, next }, i) => {
    const month = next.slice(0, 7);
    if (groups.at(-1)?.month !== month) {
      const item = document.createElement('li');
      item.className = 'near-month';
      item.dataset.first = String(i + 1);
      const name = document.createElement('span');
      name.className = 'near-month-name';
      name.textContent = monthName.format(new Date(`${month}-15T12:00:00Z`));
      const rows = document.createElement('ul');
      item.append(name, rows);
      groups.push({ month, item, rows });
    }
    const row = document.createElement('li');
    row.className = 'near-meeting';
    row.dataset.n = String(i + 1);
    const when = document.createElement('time');
    when.className = 'mono';
    when.dateTime = next;
    when.textContent = format.format(new Date(`${next}T12:00:00Z`));
    const name = document.createElement('b');
    name.textContent = meeting.name;
    name.title = meeting.name;
    const how = document.createElement('small');
    how.textContent = [...meeting.join.map((way) => kinds[way.kind]), meeting.country.toUpperCase()].join(' · ');
    row.append(when, name, how);
    groups.at(-1).rows.append(row);
  });
  list.replaceChildren(...groups.map((g) => g.item));
  for (const el of document.querySelectorAll('[data-home-meetings-count], [data-home-meetings-all]')) {
    const text = el.dataset.text.replace('{n}', String(planned.length));
    el.textContent = el.hasAttribute('data-home-meetings-all') ? `${text} →` : text;
  }
}
