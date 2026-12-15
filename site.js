'use strict';
(() => {
  const byId = id => document.getElementById(id);
  const menu = document.querySelector('.menu');
  const navigation = byId('navigation');
  const compact = window.matchMedia('(max-width: 740px)');
  function setMenu(open) {
    navigation.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  function adaptMenu() {
    setMenu(false);
    menu.hidden = !compact.matches;
  }
  menu.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.mast')) setMenu(false);
  });
  compact.addEventListener('change', adaptMenu);
  adaptMenu();

  const directions = {
    mac: 'Open Browser Control from the AxonQuay menu. Choose an assistant, select Account and sign in with your provider.',
    ipad: 'Tap Browser Control on your iPad. Choose an assistant, select Account and sign in with your provider. On a wide screen, the controls sit beside the page.',
    iphone: 'Tap Browser Control at the top of the screen. Choose an assistant, select Account and sign in with your provider. Return to Browser Control to enter your task.'
  };
  const devices = [...document.querySelectorAll('[data-device]')];
  function chooseDevice(name) {
    devices.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.device === name)));
    byId('account').textContent = directions[name];
  }
  devices.forEach(button => button.addEventListener('click', () => chooseDevice(button.dataset.device)));
  if (compact.matches) chooseDevice('iphone');

  // A self-contained illustration. All links in the product view are sample addresses.
  const demo = byId('demo');
  const assistant = byId('assistant');
  const first = byId('original-tab');
  const second = byId('walk-tab');
  const close = byId('close-tab');
  const url = 'fieldnotes.example/norway';
  const taskURL = url + '/walks';
  let outcome = 'review';
  function selectTab(guide) {
    const onGuide = guide && outcome === 'opened';
    first.setAttribute('aria-pressed', String(!onGuide));
    second.setAttribute('aria-pressed', String(onGuide));
    byId('original').hidden = onGuide;
    byId('walks').hidden = !onGuide;
    byId('address').textContent = onGuide ? taskURL : url;
  }
  function render(next) {
    outcome = next;
    const reviewing = outcome === 'review';
    const opened = outcome === 'opened';
    const who = assistant.value;
    const state = reviewing
      ? ['task', 'Proposed action', who + ' wants to open a new tab.']
      : opened
        ? ['check', 'Walking guide opened', 'Switch between the two tabs to see both pages.']
        : ['close', 'Action declined', 'The original page is still open. No new tab was added.'];
    byId('state-icon').setAttribute('href', '#' + state[0]);
    byId('action-title').textContent = state[1];
    byId('action-info').textContent = state[2];
    byId('action-url').hidden = !reviewing;
    second.hidden = !opened;
    close.hidden = !opened;
    byId('options').hidden = !reviewing;
    byId('again').hidden = reviewing;
    byId('again').textContent = opened ? 'Restart demo' : 'Review again';
    selectTab(opened);
  }
  function reset(restoreSelection = false) {
    if (restoreSelection) assistant.selectedIndex = 0;
    render('review');
    assistant.focus({preventScroll: true});
  }
  first.addEventListener('click', () => selectTab(false));
  second.addEventListener('click', () => selectTab(true));
  close.addEventListener('click', () => {
    render('review');
    first.focus({preventScroll: true});
  });
  assistant.addEventListener('change', () => render('review'));
  byId('run').addEventListener('click', () => {
    render('opened');
    second.focus({preventScroll: true});
    if (compact.matches) demo.scrollIntoView({block:'start'});
  });
  byId('decline').addEventListener('click', () => {
    render('declined');
    byId('again').focus({preventScroll:true});
  });
  byId('again').addEventListener('click', () => reset());
  byId('reset').addEventListener('click', () => reset(true));
  demo.addEventListener('animationend', () => demo.removeAttribute('data-highlight'));
  byId('try').addEventListener('click', () => {
    render('review');
    demo.setAttribute('data-highlight', '');
    assistant.focus({preventScroll: true});
  });
  render('review');
})();
