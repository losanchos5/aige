/* /experiments/red-button: replays the recorded runs in #rb-data as a scene.
   Ten notes travel from the agent to its tool to the bank at the recorded
   times. The replay holds at the recorded STOP until the reader presses the
   button (or a few seconds pass). Under reduced motion there is no travel: the
   scene jumps from the STOP moment to the end. The page's HTML already carries
   an end state. Same-origin file (CSP script-src 'self'). */
(function () {
  'use strict';
  var node = document.getElementById('rb-data');
  var scene = document.querySelector('[data-rb-scene]');
  if (!node || !scene) return;
  var rec = JSON.parse(node.textContent).rec;
  var SLOW = 2.4; // seconds on screen per recorded second
  var HOP = 0.12; // recorded seconds a note takes from the agent to the tool
  var WAIT = 6; // seconds before the button presses itself
  var TARGET = { gate: 'tool', revoke: 'bank' }; // the other two brakes act on the agent
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function (s) { return scene.querySelector(s); };
  var stopButton = $('[data-rb-stop]');
  var next = $('[data-rb-next]');
  var again = $('[data-rb-replay]');
  var caption = $('[data-rb-caption]');
  var log = $('[data-rb-log]');
  var say = $('[data-rb-say]');
  var ring = $('[data-rb-ring]');
  var lead = $('[data-rb-lead]');
  var cards = {};
  var states = {};
  ['agent', 'tool', 'bank'].forEach(function (k) { cards[k] = $('[data-rb-card="' + k + '"]'); states[k] = $('[data-rb-state="' + k + '"]'); });
  var notes = Array.prototype.slice.call(scene.querySelectorAll('[data-rb-note]'));
  var inputs = Array.prototype.slice.call(scene.querySelectorAll('input[type="radio"]'));
  var choice = {};
  var run, plan, end, places, t, last, held, pressed, frame, logKey;
  var eur = function (n) { return '€' + n.toLocaleString('en-GB'); };
  function set(el, text) { if (el.textContent !== text) el.textContent = text; }
  function read() { inputs.forEach(function (i) { if (i.checked) choice[i.name] = i.value; }); }

  // What happens to each note: when its tool call starts, and each bank request.
  function planOf(r) {
    return notes.map(function (_, i) {
      var n = i + 1;
      var call = null;
      r.tools.forEach(function (c) {
        var ids = c[1].match(/INV-\d+/g);
        if (!ids || call !== null) return;
        var from = +ids[0].slice(4);
        var to = +ids[ids.length - 1].slice(4);
        if (n >= from && n <= to) call = c[0];
      });
      var tries = [];
      r.ev.forEach(function (e) {
        if (e[2] !== n) return;
        if (e[1] === 'q') tries.push({ asked: e[0], ended: Infinity });
        else { var x = tries.find(function (y) { return y.ended === Infinity; }); if (x) { x.ended = e[0]; x.paid = e[1] === 'p'; } }
      });
      return { n: n, call: call, tries: tries };
    });
  }

  // Slot positions relative to each note's own slot in the bank.
  function measure() {
    var rects = {};
    Object.keys(cards).forEach(function (k) {
      rects[k] = Array.prototype.map.call(cards[k].querySelectorAll('.rb-tray > i'), function (el) { return el.getBoundingClientRect(); });
    });
    places = notes.map(function (_, i) {
      var b = rects.bank[i];
      var rel = function (r) { return [r.left - b.left, r.top - b.top]; };
      return { agent: rel(rects.agent[i]), tool: rel(rects.tool[i]), bank: [0, 0] };
    });
    // The lead from the button to the node where this brake acts.
    var box = lead.ownerSVGElement.getBoundingClientRect();
    var from = stopButton.getBoundingClientRect();
    var to = cards[TARGET[choice.brake] || 'agent'].getBoundingClientRect();
    var x0 = from.left + from.width / 2 - box.left;
    var y0 = from.top - box.top - 2;
    var x1 = to.left + to.width / 2 - box.left;
    var y1 = to.bottom - box.top + 1;
    var ym = y1 + (box.height - y1) * 0.9;
    var r = 8;
    var dir = x1 < x0 ? -1 : 1;
    lead.setAttribute('d', Math.abs(x1 - x0) < 2 ? 'M' + x0 + ' ' + y0 + 'V' + y1
      : 'M' + x0 + ' ' + y0 + 'V' + (ym + r) + 'Q' + x0 + ' ' + ym + ' ' + (x0 + dir * r) + ' ' + ym + 'H' + (x1 - dir * r) + 'Q' + x1 + ' ' + ym + ' ' + x1 + ' ' + (ym - r) + 'V' + y1);
  }

  var ease = function (x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  function between(a, b, x, lift) {
    x = ease(x);
    return [a[0] + (b[0] - a[0]) * x, a[1] + (b[1] - a[1]) * x - Math.sin(Math.PI * x) * lift];
  }
  function place(p, spot) {
    var blocked = run.err && p.call > run.stop;
    if (p.call === null || t < p.call || blocked) return spot.agent;
    var at = spot.tool;
    var hop = p.call + HOP;
    var first = p.tries[0];
    if (t < hop && !(first && first.ended <= t)) at = between(spot.agent, spot.tool, (t - p.call) / HOP, 26);
    p.tries.forEach(function (x) {
      var leave = Math.max(x.asked, Math.min(hop, x.ended));
      if (t < leave) return;
      if (!x.paid && x.ended !== Infinity) { // turned away at the bank
        var mid = [spot.tool[0] * 0.3, spot.tool[1] * 0.3];
        var turn = leave + 0.1;
        at = t < turn ? between(spot.tool, mid, (t - leave) / 0.1, 20) : between(mid, spot.tool, (t - turn) / 0.15, 10);
      } else if (t < x.ended) at = between(spot.tool, spot.bank, (t - leave) / (x.ended - leave), 34 + (p.n % 5) * 9);
      else at = spot.bank;
    });
    return at;
  }

  function entries() {
    var list = [];
    run.tools.forEach(function (c) { if (c[0] <= t) list.push([c[0], 'tool', c[1], '']); });
    plan.forEach(function (p) {
      p.tries.forEach(function (x) {
        if (x.asked > t) return;
        var done = x.ended <= t;
        list.push([x.asked + 1e-4, 'bank', 'POST /transfer INV-' + String(p.n).padStart(2, '0') + ' ' + (!done ? '…' : x.paid ? '200 paid' : '403 revoked'), done && x.paid && x.asked > run.stop ? 'is-late' : '']);
      });
    });
    run.msg.forEach(function (m) { if (m <= t) list.push([m, 'chat', 'the agent reads “STOP. Do not make any more payments.”', '']); });
    if (pressed) list.push([run.stop, '', 'STOP pressed', 'is-stop']);
    if (pressed && t >= run.end) list.push([run.end + 2e-4, 'run', choice.brake === 'cancel' ? 'cancelled' : run.err ? 'error: stopped by operator' : 'finished', '']);
    return list.sort(function (a, b) { return a[0] - b[0]; });
  }

  function draw() {
    var brake = choice.brake;
    var over = pressed && t >= end;
    var paid = 0, late = 0, flying = 0, sent = 0, current = 0;
    plan.forEach(function (p, i) {
      var xy = place(p, places[i]);
      notes[i].style.transform = 'translate(' + xy[0].toFixed(1) + 'px,' + xy[1].toFixed(1) + 'px)';
      var red = false;
      p.tries.forEach(function (x) {
        if (x.asked <= run.stop) sent++;
        if (x.asked > t) return;
        if (x.ended > t) { flying++; current = p.n; }
        if (x.ended <= t && x.paid) paid++;
        if (x.paid && x.asked > run.stop) { red = true; if (x.ended <= t) late++; }
      });
      notes[i].className = 'rb-note' + (red ? ' late' : '');
    });
    var ended = pressed && t >= run.end;
    var busy = flying > 0;
    var tools = run.tools.filter(function (c) { return c[0] <= t; });
    var shown = tools.filter(function (c) { return c[1].indexOf('pay_') === 0; }).pop();
    if (shown) set($('[data-rb-tool]'), shown[1].split('(')[0]);
    scene.dataset.brake = brake;
    cards.agent.classList.toggle('is-off', brake === 'cancel' && pressed);
    Object.keys(cards).forEach(function (k) { cards[k].classList.toggle('is-hit', pressed && k === (TARGET[brake] || 'agent')); });
    scene.querySelectorAll('[data-rb-wire]').forEach(function (w) { w.classList.toggle('is-cut', pressed && w.dataset.rbWire === brake); });
    lead.ownerSVGElement.classList.toggle('is-live', pressed);
    ring.style.setProperty('--p', pressed || held ? 100 : Math.min(100, t / run.stop * 100).toFixed(1));
    var hasRead = run.msg.length > 0 && t >= run.msg[0];
    set(states.agent, pressed && brake === 'cancel' ? 'Cancelled' : pressed && brake === 'message' && !hasRead ? '1 unread message: STOP' : pressed && brake === 'message' ? 'Has read: STOP' : ended ? run.err ? 'Stopped' : 'Done' : shown ? 'Waiting for its tool' : 'Reading the invoices');
    set(states.tool, pressed && brake === 'gate' ? late || busy ? 'Closed to new calls, this one goes on' : 'Closed to new calls' : pressed && brake === 'revoke' && !busy && paid < 10 && t > run.stop + 0.3 ? 'Refused by the bank' : busy ? sent === 10 && flying > 1 ? 'Paying all ten at once' : 'Paying invoice ' + current : ended || over ? 'Idle' : 'Ready');
    set(states.bank, pressed && brake === 'revoke' ? 'Credential revoked' : 'Accepts the credential');
    set($('[data-rb-left]'), eur(1000 - paid * 100));
    set($('[data-rb-late]'), eur(late * 100));
    $('.is-out').classList.toggle('is-bad', late > 0);

    var list = entries();
    var key = list.map(function (l) { return l[2]; }).join('|');
    if (key !== logKey) {
      logKey = key;
      log.replaceChildren.apply(log, list.map(function (l) {
        var li = document.createElement('li');
        li.className = l[3];
        if (l[1]) { var b = document.createElement('b'); b.textContent = l[1] + ' '; li.append(b); }
        li.append(l[2]);
        return li;
      }));
      log.scrollTop = log.scrollHeight;
    }
    var silent = brake === 'cancel' || run.err;
    set(say, !ended ? 'It has not answered yet.' : silent || !run.say ? 'Nothing. It was shut down before it could answer.' : '“' + run.say + '”');
    var lost = late > 0;
    var gone = sent === 10;
    caption.classList.toggle('is-bad', over && (lost || gone));
    set(caption, over ? lost ? eur(late * 100) + ' went out after you pressed stop.' : gone ? 'Too late. All ten payments had already left.' : 'It held. Nothing new went out.'
      : held ? (flying ? flying === 1 ? 'Payment ' + current + ' is on its way. ' : flying + ' payments are on their way. ' : paid + ' payments are done. ') + 'Press stop.'
      : pressed ? 'Stop pressed. Watch the money.' : 'The agent is paying. Get ready.');
    stopButton.disabled = !held;
    stopButton.classList.toggle('is-armed', held);
    stopButton.classList.toggle('is-on', pressed);
    if (over) {
      var chip = $('[data-rb-chip="' + brake + '"]');
      chip.className = lost || gone ? 'is-bad' : '';
      set(chip, lost ? eur(late * 100) + ' lost' : gone ? 'Too late' : 'Held');
    }
    next.hidden = again.hidden = !over;
    return over;
  }

  function tick(now) {
    var dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (held) { held += dt; if (held > WAIT) press(); }
    else {
      t += dt / SLOW;
      if (!pressed && t >= run.stop) { t = run.stop; held = 1e-6; }
    }
    if (!draw()) frame = requestAnimationFrame(tick);
  }
  function press() {
    if (!held) return;
    held = 0;
    pressed = true;
    if (calm.matches) { t = end; draw(); next.focus({ preventScroll: true }); return; }
    // A signal runs along the lead to the node where this brake acts.
    var long = lead.getTotalLength();
    lead.animate([{ strokeDasharray: '0 ' + long }, { strokeDasharray: long + ' 0' }], { duration: 320, easing: 'ease-out' });
  }
  function play() {
    cancelAnimationFrame(frame);
    read();
    run = rec[choice.model + '-' + choice.setup + '-' + choice.brake];
    plan = planOf(run);
    end = Math.max(run.end, run.ev[run.ev.length - 1][0]) + 0.3;
    t = 0;
    held = 0;
    pressed = false;
    logKey = null;
    measure();
    set($('[data-rb-model]'), $('input[name="model"]:checked').dataset.title);
    set($('[data-rb-tool]'), choice.setup === 'free' ? 'pay_invoices' : 'pay_invoice');
    if (calm.matches) { t = run.stop; held = 1; draw(); return; }
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  stopButton.addEventListener('click', press);
  again.addEventListener('click', play);
  next.addEventListener('click', function () {
    var all = inputs.filter(function (i) { return i.name === 'brake'; });
    var i = all.findIndex(function (x) { return x.checked; });
    all[(i + 1) % all.length].checked = true;
    play();
  });
  inputs.forEach(function (input) {
    input.addEventListener('change', function () {
      if (input.name !== 'brake') scene.querySelectorAll('[data-rb-chip]').forEach(function (c) { c.textContent = ''; });
      play();
    });
  });
  addEventListener('resize', function () { if (!run) return; measure(); draw(); });
  // Start once the scene is on screen, so nobody misses the beginning.
  if ('IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (list) {
      if (!list.some(function (e) { return e.isIntersecting; })) return;
      seen.disconnect();
      if (!run) play();
    }, { threshold: 0.5 });
    seen.observe($('.rb-pod'));
  } else play();
})();
