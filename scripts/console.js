// DevYantra — a small terminal that answers questions about the community.
// Everything it prints is real site data (links, team, status). Typed input is only ever
// rendered with textContent, never as HTML.
import { LINKS, TEAM } from './data.js';
import { spawnSparkBurst } from './cursor.js';

export function initConsole(root, { basePath = '.' } = {}) {
  if (!root) return;
  const out = root.querySelector('.term__out');
  const form = root.querySelector('.term__form');
  const input = root.querySelector('.term__input');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));
  const history = [];
  let historyIndex = 0;
  let queue = Promise.resolve();

  // A line is a list of parts: plain strings, { cls, text } spans or { href, text } links.
  const line = (parts = []) => {
    const el = document.createElement('div');
    el.className = 'term__line';
    parts.forEach((part) => {
      if (typeof part === 'string') {
        el.appendChild(document.createTextNode(part));
      } else if (part.href) {
        const a = document.createElement('a');
        a.href = part.href;
        a.textContent = part.text;
        if (part.external) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        }
        el.appendChild(a);
      } else {
        const span = document.createElement('span');
        span.className = part.cls || '';
        span.textContent = part.text;
        el.appendChild(span);
      }
    });
    out.appendChild(el);
    out.scrollTop = out.scrollHeight;
    return el;
  };

  const prompt = () => ({ cls: 'term__ps', text: '$ ' });
  const ok = (text) => ({ cls: 't-green', text });
  const dim = (text) => ({ cls: 't-dim', text });
  const hi = (text) => ({ cls: 't-yellow', text });
  const pink = (text) => ({ cls: 't-pink', text });

  const typeOut = async (cmd) => {
    const el = line([prompt()]);
    const text = document.createTextNode('');
    el.appendChild(text);
    for (const ch of cmd) {
      text.textContent += ch;
      await wait(34);
    }
    await wait(160);
  };

  const COMMANDS = {
    help: () => [
      [hi('Try one of these:')],
      ['  status   ', dim("what's happening right now")],
      ['  events   ', dim('hackathons, build nights, workshops')],
      ['  join     ', dim('where the community hangs out')],
      ['  team     ', dim('who runs DevYantra')],
      ['  host     ', dim('run an event with us')],
      ['  notify   ', dim('get an email when dates drop')],
      ['  ship     ', dim('try it')],
      ['  clear    ', dim('clear the screen')]
    ],
    status: () => [
      [ok('▸ '), 'Community: ', hi('open, come say hi')],
      [ok('▸ '), 'First hackathon: ', pink('dates coming soon')],
      [ok('▸ '), 'Where: WhatsApp and Instagram'],
      [dim("Run 'join' to hop in, or 'notify' to hear first.")]
    ],
    events: () => [
      ['No events scheduled ', hi('yet'), '.'],
      [ok('▸ '), 'Hackathons      ', dim('coming soon')],
      [ok('▸ '), 'Build nights    ', dim('coming soon')],
      [ok('▸ '), 'Workshops       ', dim('coming soon')],
      [dim("First dates drop on WhatsApp and Instagram. Run 'notify' for an email.")]
    ],
    join: () => [
      ['WhatsApp  → ', { href: LINKS.whatsapp, text: 'join the group', external: true }],
      ['Instagram → ', { href: LINKS.instagram, text: '@devyantra.co', external: true }],
      ['Email     → ', { href: `mailto:${LINKS.email}`, text: LINKS.email }]
    ],
    team: () =>
      TEAM.map((m) => [
        hi(m.name),
        ` · ${m.role}`,
        ...(m.linkedin ? ['  ', { href: m.linkedin, text: 'LinkedIn', external: true }] : [])
      ]),
    host: () => [
      ['Companies: we plan and run hackathons and workshops end to end.'],
      ['→ ', { href: `${basePath}/companies/#contact`, text: 'plan an event with us' }]
    ],
    notify: async () => {
      line([dim('Opening the notify list…')]);
      await wait(700);
      window.location.href = `${basePath}/events/#notify-section`;
      return [];
    },
    ship: async () => {
      const el = line(['Shipping your idea ']);
      const bar = document.createElement('span');
      bar.className = 't-green';
      el.appendChild(bar);
      for (let i = 1; i <= 14; i++) {
        bar.textContent = `${'█'.repeat(i)}${'░'.repeat(14 - i)} ${Math.round((i / 14) * 100)}%`;
        await wait(60);
      }
      const r = root.getBoundingClientRect();
      spawnSparkBurst(r.left + r.width * 0.5, r.top + r.height * 0.4, 8);
      spawnSparkBurst(r.left + r.width * 0.3, r.top + r.height * 0.5, 6);
      return [[pink('Shipped.'), ' Now build the next one with us.']];
    },
    whoami: () => [['A builder. Probably. Prove it: run ', hi('ship'), '.']],
    ls: () => [[{ cls: 't-blue', text: 'hackathons/  build-nights/  workshops/  community/' }, '  ideas.txt']],
    'cat ideas.txt': () => [['1. Find your people.'], ['2. Build something real.'], ['3. Ship it. Repeat.']],
    sudo: () => [[pink('Nice try.'), ' No root here, just builders.']],
    clear: () => {
      out.textContent = '';
      return [];
    }
  };
  const ALIASES = { 'devyantra --status': 'status', devyantra: 'help', '?': 'help', 'ls -la': 'ls', hi: 'whoami', hello: 'whoami' };
  const NAMES = Object.keys(COMMANDS).filter((n) => !n.includes(' '));

  const resolve = (raw) => {
    const cmd = raw.trim().toLowerCase().replace(/\s+/g, ' ');
    if (COMMANDS[cmd]) return COMMANDS[cmd];
    if (ALIASES[cmd]) return COMMANDS[ALIASES[cmd]];
    if (cmd.startsWith('sudo')) return COMMANDS.sudo;
    return () => [[pink('command not found: '), raw.trim().slice(0, 40)], [dim("Try 'help'.")]];
  };

  const run = (raw, { typed = false } = {}) => {
    queue = queue.then(async () => {
      const cmd = raw.trim();
      if (!cmd) return;
      if (typed) await typeOut(cmd);
      else line([prompt(), cmd]);
      const result = await resolve(cmd)();
      for (const parts of result || []) {
        line(parts);
        await wait(55);
      }
    });
    return queue;
  };

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = input.value.slice(0, 60);
    input.value = '';
    if (!value.trim()) return;
    history.push(value);
    historyIndex = history.length;
    run(value);
  });

  input?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = history[historyIndex];
    } else if (e.key === 'ArrowDown' && history.length) {
      e.preventDefault();
      historyIndex = Math.min(history.length, historyIndex + 1);
      input.value = history[historyIndex] || '';
    } else if (e.key === 'Tab' && input.value.trim()) {
      // Only take over Tab when there is something to complete, so keyboard users can still tab out.
      const matches = NAMES.filter((n) => n.startsWith(input.value.trim().toLowerCase()));
      if (matches.length === 1) {
        e.preventDefault();
        input.value = matches[0];
      }
    }
  });

  root.querySelectorAll('[data-cmd]').forEach((chip) => {
    chip.addEventListener('click', () => run(chip.dataset.cmd, { typed: true }));
  });

  // Clicking the screen focuses the prompt (mouse only, so phones don't pop the keyboard)
  root.addEventListener('click', (e) => {
    if (e.target.closest('a, button, input')) return;
    if (window.matchMedia('(pointer: fine)').matches) input?.focus({ preventScroll: true });
  });

  // Boot the first time the terminal scrolls into view
  const boot = async () => {
    line([dim('DevYantra terminal · type a command or tap one below')]);
    await run('devyantra --status', { typed: true });
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        boot();
      },
      { threshold: 0.35 }
    );
    io.observe(root);
  } else {
    boot();
  }
}
