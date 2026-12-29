'use strict';

const gate = document.getElementById('age-gate');
const yes = document.getElementById('age-yes');
const no = document.getElementById('age-no');
const storageKey = 'links.ageOk.v1';
let pending = null;

function allowed() {
  return sessionStorage.getItem(storageKey) === '1';
}

function openGate(link) {
  pending = link;
  if (typeof gate.showModal === 'function') gate.showModal();
  else gate.setAttribute('open', '');
  yes.focus();
}

function closeGate() {
  pending = null;
  if (typeof gate.close === 'function') gate.close();
  else gate.removeAttribute('open');
}

document.querySelectorAll('[data-gate]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (allowed()) return;
    event.preventDefault();
    openGate(link);
  });
});

yes.addEventListener('click', () => {
  sessionStorage.setItem(storageKey, '1');
  const link = pending;
  closeGate();
  if (link) window.open(link.href, '_blank', 'noopener,noreferrer');
});

no.addEventListener('click', closeGate);

gate.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeGate();
});
