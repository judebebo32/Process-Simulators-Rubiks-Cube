/* Shared helpers: progress (per browser), page header, multiple-choice engine */
(function () {
  const KEY = 'ps_cube_progress_v1';
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  let mem = load();
  const COLORS = ['#ffffff', '#f4c20d', '#c41e3a', '#ff7a1a', '#0a9b52', '#1b5fd1'];

  const LAB = {
    get(k) { return mem[k]; },
    set(k, v) { mem[k] = v; save(mem); },
    best(k, v) { if (!(k in mem) || v > mem[k]) { mem[k] = v; save(mem); } },
    all() { return mem; },
    reset() { mem = {}; save(mem); },
    rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); },
    pick(a) { return a[Math.floor(Math.random() * a.length)]; },
    shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); },

    header(title, sub, opts) {
      opts = opts || {};
      const h = document.createElement('header');
      h.className = 'top';
      const book = window.PS_BOOK ? `<a href="${window.PS_BOOK}" target="_blank" rel="noopener">Course book</a> · ` : '';
      h.innerHTML = '<div class="wrap"><div class="cubebar">' + COLORS.map(c => `<i style="background:${c};border:1px solid #0003"></i>`).join('') +
        `</div><h1>${title}</h1><p>${sub || ''}</p><p style="margin-top:6px;font-size:13.5px">${book}${opts.home ? '' : '<a href="index.html">All activities</a>'}</p></div>`;
      document.body.insertBefore(h, document.body.firstChild);
    },

    /* items: [{q, opts:[...], a:index, why, lo}]  */
    mcq(root, items, key, opts) {
      opts = opts || {};
      items = opts.noShuffle ? items.slice() : LAB.shuffle(items);
      let i = 0, score = 0; const lo = {};
      function render() {
        if (i >= items.length) return done();
        const it = items[i];
        const order = LAB.shuffle(it.opts.map((t, k) => ({ t, k })));
        root.innerHTML = `<div class="note">Question ${i + 1} of ${items.length}${it.lo ? ' · ' + LAB.esc(it.lo) : ''} · score <span class="score">${score}</span></div>
          <h3 style="margin-top:6px">${it.q}</h3><div class="opts"></div><div class="fb"></div><div class="btns"></div>`;
        const box = root.querySelector('.opts'), fb = root.querySelector('.fb'), bt = root.querySelector('.btns');
        let answered = false;
        order.forEach(o => {
          const b = document.createElement('button'); b.innerHTML = o.t;
          b.onclick = () => {
            if (answered) return; answered = true;
            const ok = o.k === it.a;
            if (ok) score++;
            const l = it.lo || 'General'; lo[l] = lo[l] || [0, 0]; lo[l][1]++; if (ok) lo[l][0]++;
            b.classList.add(ok ? 'ok' : 'bad');
            if (!ok) [...box.children].forEach((x, idx) => { if (order[idx].k === it.a) x.classList.add('ok'); });
            fb.className = 'fb ' + (ok ? 'ok' : 'bad');
            fb.innerHTML = (ok ? 'Correct.' : 'Not quite.') + `<small>${it.why || ''}</small>`;
            const n = document.createElement('button'); n.className = 'btn'; n.textContent = i + 1 < items.length ? 'Next' : 'See results';
            n.onclick = () => { i++; render(); }; bt.appendChild(n);
          };
          box.appendChild(b);
        });
      }
      function done() {
        const pct = Math.round(100 * score / items.length);
        if (key) LAB.best(key, pct);
        const rows = Object.keys(lo).map(k => `<tr><td>${LAB.esc(k)}</td><td>${lo[k][0]} / ${lo[k][1]}</td></tr>`).join('');
        root.innerHTML = `<h3>Result: ${score} / ${items.length} (${pct}%)</h3>
          <table class="t"><tr><th>Learning objective</th><th>Correct</th></tr>${rows}</table>
          <p class="note">${pct >= 80 ? 'Strong. You can explain how and why simulators solve flowsheets.' : 'Revisit the modules for the objectives with misses, then try again. Questions are reshuffled each time.'}</p>
          <div class="btns"><button class="btn" id="again">Try again</button></div>`;
        root.querySelector('#again').onclick = () => LAB.mcq(root, items, key, opts);
        if (opts.onDone) opts.onDone(pct);
      }
      render();
    }
  };
  window.LAB = LAB;
})();
