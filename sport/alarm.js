// Wekker: lichtwekker (zonsopkomst op het scherm), zachte voorwekker en een melodische wekker die langzaam harder wordt.
// Werkt alleen zolang deze pagina open is op het scherm ("nachtkastje-modus"): browsers op telefoons laten een
// website niet op de achtergrond geluid afspelen of een wekker zetten. Daarom: telefoon aan de lader, app open laten.

const Wake = {
  ctx: null,
  master: null,
  keepAlive: null,
  lock: null,
  timer: null,
  state: 'off', // off | night | sunrise | ringing | mission | done
  target: null,
  lastChime: 0,
  lastPhrase: 0,
  ringStart: 0,
  snoozed: 0,

  // Volgende wektijd volgens de instellingen, of null.
  next(settings, from = new Date()) {
    if (!settings.alarmOn) return null;
    for (let i = 0; i < 8; i++) {
      const d = new Date(from);
      d.setDate(d.getDate() + i);
      const t = settings.alarmTimes[d.getDay()];
      if (!t) continue;
      const [h, m] = t.split(':').map(Number);
      d.setHours(h, m, 0, 0);
      if (d > from) return d;
    }
    return null;
  },

  // Geluid voorbereiden. Moet vanuit een tik van de gebruiker (iOS en Chrome laten anders geen geluid toe).
  async unlockAudio() {
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback'; // iOS: ook geluid met de stille modus aan
    } catch (e) {}
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 1;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state !== 'running') await this.ctx.resume();
    if (!this.keepAlive) {
      // Onhoorbare toon: houdt het geluid de hele nacht "wakker", zodat de wekker straks echt klinkt.
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      g.gain.value = 0.0001;
      o.frequency.value = 30;
      o.connect(g).connect(this.ctx.destination);
      o.start();
      this.keepAlive = o;
    }
  },

  async requestLock() {
    try {
      if ('wakeLock' in navigator) {
        this.lock = await navigator.wakeLock.request('screen');
        this.lock.addEventListener('release', () => (this.lock = null));
        return true;
      }
    } catch (e) {}
    return false;
  },

  // Eén zachte, houtachtige toon (marimba-achtig). Melodische wekkers geven minder slaapdronkenheid dan piepjes.
  note(freq, when, vol, len = 1.1) {
    const c = this.ctx;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(vol, when + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, when + len);
    g.connect(this.master);
    const o1 = c.createOscillator();
    o1.type = 'sine';
    o1.frequency.value = freq;
    o1.connect(g);
    const g2 = c.createGain();
    g2.gain.setValueAtTime(vol * 0.35, when);
    g2.gain.exponentialRampToValueAtTime(0.0001, when + 0.25);
    g2.connect(this.master);
    const o2 = c.createOscillator();
    o2.type = 'sine';
    o2.frequency.value = freq * 4;
    o2.connect(g2);
    o1.start(when);
    o2.start(when);
    o1.stop(when + len + 0.05);
    o2.stop(when + 0.3);
  },

  chime(vol) {
    const t = this.ctx.currentTime + 0.05;
    this.note(659.25, t, vol, 2.2);
    this.note(987.77, t + 0.6, vol * 0.8, 2.4);
  },

  // Vrolijke opgaande frase in C-pentatonisch. Hoger en sneller naarmate het langer duurt.
  phrase(vol, level) {
    const base = [523.25, 659.25, 783.99, 880, 1046.5, 880, 783.99, 1046.5];
    const step = level >= 2 ? 0.22 : 0.32;
    const mult = level >= 2 ? 1.5 : 1;
    const t = this.ctx.currentTime + 0.05;
    base.forEach((f, i) => this.note(f * mult, t + i * step, vol));
    return base.length * step + 0.6;
  },

  sunriseColor(p) {
    const stops = [
      [0, [0, 0, 0]],
      [0.15, [26, 2, 0]],
      [0.35, [90, 18, 0]],
      [0.55, [179, 58, 10]],
      [0.75, [240, 138, 42]],
      [0.9, [255, 210, 138]],
      [1, [255, 246, 228]],
    ];
    p = Math.max(0, Math.min(1, p));
    for (let i = 1; i < stops.length; i++) {
      if (p <= stops[i][0]) {
        const [p0, c0] = stops[i - 1];
        const [p1, c1] = stops[i];
        const f = (p - p0) / (p1 - p0);
        const c = c0.map((v, k) => Math.round(v + (c1[k] - v) * f));
        return `rgb(${c[0]},${c[1]},${c[2]})`;
      }
    }
    return 'rgb(255,246,228)';
  },

  // Start nachtkastje-modus. `test` = korte demo van 40 seconden (zonsopkomst, voorwekker en wekker).
  async start(settings, ui, test = false) {
    await this.unlockAudio();
    const locked = await this.requestLock();
    this.settings = settings;
    this.ui = ui;
    this.test = test;
    this.snoozed = 0;
    if (test) {
      this.testStart = Date.now();
      this.target = new Date(Date.now() + 25000);
    } else {
      this.target = this.next(settings);
    }
    if (!this.target) return { ok: false, reason: 'Er staat geen wektijd aan.' };
    this.state = 'night';
    this.lastChime = 0;
    clearInterval(this.timer);
    this.timer = setInterval(() => this.tick(), 500);
    this.tick();
    return { ok: true, locked };
  },

  stop() {
    clearInterval(this.timer);
    this.timer = null;
    this.state = 'off';
    if (this.lock) this.lock.release().catch(() => {});
    this.lock = null;
    if (this.master) this.master.gain.value = 1;
  },

  snooze() {
    this.snoozed++;
    this.target = new Date(Date.now() + 5 * 60000);
    this.state = 'sunrise';
    this.ringStart = 0;
  },

  tick() {
    if (this.state === 'off' || this.state === 'mission' || this.state === 'done') {
      if (this.state === 'mission' && this.ringStart) this.ring(true); // blijft zacht klinken tijdens de opdracht
      return;
    }
    const now = Date.now();
    const T = this.target.getTime();
    const sunriseMs = this.test ? 20000 : this.settings.sunriseMin * 60000;
    const preMs = this.test ? 10000 : this.settings.preMin * 60000;
    let p = (now - (T - sunriseMs)) / sunriseMs;
    if (now >= T) {
      if (this.state !== 'ringing') {
        this.state = 'ringing';
        this.ringStart = now;
        this.lastPhrase = 0;
      }
      this.ring(false);
      p = 1;
    } else if (now >= T - sunriseMs) {
      this.state = 'sunrise';
      if (this.settings.preSound && now >= T - preMs && this.ctx) {
        const every = this.test ? 4000 : 20000;
        if (now - this.lastChime > every) {
          this.lastChime = now;
          const q = 1 - (T - now) / preMs; // 0..1
          this.chime(0.02 + 0.12 * q);
        }
      }
    } else {
      this.state = 'night';
    }
    this.ui.render(this.state, p, this.target, now);
  },

  ring(quiet) {
    if (!this.ctx) return;
    const now = Date.now();
    const secs = (now - this.ringStart) / 1000;
    // Volume van zacht naar vol in 60 seconden; na 2 minuten sneller en hoger.
    const level = secs > 120 ? 2 : 1;
    const vol = quiet ? 0.06 : Math.min(0.9, 0.18 + (secs / 60) * 0.72);
    if (now - this.lastPhrase > (level >= 2 ? 2600 : 3600)) {
      this.lastPhrase = now;
      this.phrase(vol, level);
      if (navigator.vibrate && !quiet) navigator.vibrate([400, 200, 400]);
    }
  },
};

// Opdracht om de wekker uit te zetten: twee sommetjes. Wie moet nadenken, slaapt niet meteen verder.
function makeMission() {
  const qs = [];
  for (let i = 0; i < 2; i++) {
    const a = 12 + Math.floor(Math.random() * 38);
    const b = 6 + Math.floor(Math.random() * 30);
    qs.push({ q: `${a} + ${b}`, a: a + b });
  }
  return qs;
}

// Android: knop die de klok-app een gewone wekker als reserve laat zetten (via een intent-link in Chrome).
function androidAlarmIntent(time, label) {
  const [h, m] = time.split(':').map(Number);
  return (
    'intent:#Intent;action=android.intent.action.SET_ALARM;' +
    `i.android.intent.extra.alarm.HOUR=${h};i.android.intent.extra.alarm.MINUTES=${m};` +
    `S.android.intent.extra.alarm.MESSAGE=${encodeURIComponent(label)};end`
  );
}
