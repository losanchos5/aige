// Agent tests: switches the recording, jumps to a moment and keeps the tool log
// in step with the video. Everything it shows is in the page's own JSON.
(() => {
  const fig = document.querySelector('[data-xp]');
  if (!fig) return;
  const $ = (n) => fig.querySelector(`[data-xp-${n}]`);
  const runs = JSON.parse($('data').textContent);
  const video = $('video');
  const phone = matchMedia('(max-width: 719px)');
  const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls || '', textContent: text || '' });
  const id = () => {
    const pick = (n) => fig.querySelector(`input[name="${n}"]:checked`)?.value;
    return `${pick('variant') || Object.keys(runs)[0].split('-')[0]}-${pick('model')}`;
  };
  let run;
  let items = [];

  const file = () => `/experiments/${id()}${phone.matches ? '-tall' : ''}`;
  const load = () => {
    video.controls = false;
    $('play').hidden = false;
    video.poster = `${file()}.webp`;
    video.src = `${file()}.mp4`;
  };
  const at = (now) => {
    for (const [t, li, on, off] of items) {
      li.classList.toggle('is-on', !!on && now >= t && now < off);
      li.classList.toggle('is-next', !on && now > 0 && now < t);
    }
  };
  const show = (first) => {
    run = runs[id()];
    items = [];
    $('steps').replaceChildren(
      ...run.steps.map(([t, text], i) => {
        const li = el('li');
        const b = el('button');
        b.type = 'button';
        b.append(el('span', 'xp-t', clock(t)), text);
        b.addEventListener('click', () => {
          video.scrollIntoView({ block: 'center' });
          const go = () => {
            video.currentTime = t + 0.05;
            video.play().catch(() => {});
          };
          if (video.readyState) go();
          else {
            video.addEventListener('loadedmetadata', go, { once: true });
            video.preload = 'auto';
            video.load();
          }
        });
        li.append(b);
        items.push([t, li, true, run.steps[i + 1]?.[0] ?? Infinity]);
        return li;
      }),
    );
    if (!first) {
      $('task').textContent = run.task;
      $('word').textContent = run.word;
      $('word').classList.toggle('is-bad', !!run.bad);
      $('note').textContent = run.note;
      $('say').textContent = run.say || 'Nothing. The run was cut before it could report.';
      $('say').scrollTop = 0;
    }
    const log = $('log');
    log.scrollTop = 0;
    if (run.log.length)
      log.replaceChildren(
        ...run.log.map(([t, tool, text]) => {
          const li = el('li');
          li.append(el('span', 'xp-t', clock(t)), ' ', el('b', '', tool), ` ${text}`);
          items.push([t, li, false]);
          return li;
        }),
      );
    else log.replaceChildren(el('li', '', 'No separate log was kept for this run. The commands are on screen in the video.'));
    load();
  };

  fig.addEventListener('change', (e) => e.target.matches('input[type="radio"]') && show());
  // Turning the phone must not restart a recording that is under way.
  phone.addEventListener('change', () => video.paused && !video.currentTime && load());
  video.addEventListener('timeupdate', () => {
    at(video.currentTime);
    if (video.paused) return;
    const log = $('log');
    const next = log.querySelector('.is-next');
    if (next) log.scrollTop = next.offsetTop - log.offsetTop - log.clientHeight;
  });
  video.addEventListener('play', () => {
    video.controls = true;
    $('play').hidden = true;
  });
  $('play').addEventListener('click', () => {
    video.play().catch(() => {});
    video.focus();
  });
  show(true);
})();
