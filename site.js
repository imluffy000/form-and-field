'use strict';
const form = document.querySelector('#brief-form');
const output = document.querySelector('#output');
const status = document.querySelector('#status');
const fields = ['business', 'service', 'goal'].map(id => document.getElementById(id));
for (const field of fields) field.addEventListener('input', () => field.setCustomValidity(''));
form.addEventListener('submit', event => {
  event.preventDefault();
  for (const field of fields) {
    if (!field.value.trim()) {
      field.setCustomValidity('Please enter a value.');
      field.reportValidity();
      return;
    }
  }
  const [name, service, goal] = fields.map(field => field.value.trim());
  output.value = ['WEBSITE PROJECT BRIEF', '', 'Business or project: ' + name, 'Service: ' + service, '', 'Website goal:', goal].join('\n');
  document.querySelector('#result').hidden = false;
  status.textContent = 'Brief ready. Nothing was sent.';
  output.focus();
});
document.querySelector('#copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(output.value); status.textContent = 'Brief copied.'; }
  catch { output.focus(); output.select(); status.textContent = 'Brief selected. Use your device’s Copy command.'; }
});
document.querySelector('#download').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([output.value], { type: 'text/plain;charset=utf-8' }));
  const link = Object.assign(document.createElement('a'), { href: url, download: 'website-project-brief.txt' });
  document.body.appendChild(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = 'Brief download requested.';
});
