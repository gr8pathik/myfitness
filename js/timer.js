// ============================================================
// FitTrack — Rest Timer + Desk Break Reminder
// ============================================================

const Timer = {
  _interval: null,
  _startTime: null,
  _duration: 0,
  _onTick: null,
  _onComplete: null,
  _audioCtx: null,

  isRunning() {
    return this._interval !== null;
  },

  getRemaining() {
    if (!this._startTime) return 0;
    const elapsed = (Date.now() - this._startTime) / 1000;
    return Math.max(0, Math.ceil(this._duration - elapsed));
  },

  start(seconds, onTick, onComplete) {
    this.stop();
    this._duration = seconds;
    this._startTime = Date.now();
    this._onTick = onTick;
    this._onComplete = onComplete;

    if (this._onTick) this._onTick(seconds, seconds);

    this._interval = setInterval(() => {
      const remaining = this.getRemaining();
      if (this._onTick) this._onTick(remaining, this._duration);

      if (remaining <= 0) {
        this.stop();
        this._playBeep();
        this._vibrate();
        if (this._onComplete) this._onComplete();
      }
    }, 250); // Update 4x/sec for smooth display
  },

  stop() {
    if (this._interval) {
      clearInterval(this._interval);
      this._interval = null;
    }
    this._startTime = null;
  },

  _playBeep() {
    const settings = Store.getSettings();
    if (!settings.restTimerSound) return;

    try {
      if (!this._audioCtx) {
        this._audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      // Three ascending beeps
      [0, 200, 400].forEach((delay, i) => {
        const osc = this._audioCtx.createOscillator();
        const gain = this._audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = 660 + (i * 220);
        gain.gain.value = 0.3;
        osc.connect(gain);
        gain.connect(this._audioCtx.destination);
        const t = this._audioCtx.currentTime + delay / 1000;
        osc.start(t);
        osc.stop(t + 0.15);
      });
    } catch (e) {
      // Audio not available
    }
  },

  _vibrate() {
    if (navigator.vibrate) {
      navigator.vibrate([200, 100, 200]);
    }
  }
};

// ── Desk Break Reminder ─────────────────────────────────────

const DeskReminder = {
  _interval: null,
  _nextBreak: null,

  isRunning() {
    return this._interval !== null;
  },

  getTimeUntilBreak() {
    if (!this._nextBreak) return 0;
    return Math.max(0, this._nextBreak - Date.now());
  },

  start(intervalMinutes, onReminder) {
    this.stop();
    const ms = intervalMinutes * 60 * 1000;
    this._nextBreak = Date.now() + ms;

    this._interval = setInterval(() => {
      if (Date.now() >= this._nextBreak) {
        this._nextBreak = Date.now() + ms;
        Timer._vibrate();
        this._notify();
        if (onReminder) onReminder();
      }
    }, 10000); // Check every 10 seconds
  },

  stop() {
    if (this._interval) {
      clearInterval(this._interval);
      this._interval = null;
      this._nextBreak = null;
    }
  },

  snooze(minutes) {
    if (this._nextBreak) {
      this._nextBreak = Date.now() + (minutes * 60 * 1000);
    }
  },

  _notify() {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("Desk Break!", {
        body: "Time for your 3-5 min back stretches. Stand up and move!",
        icon: "./icons/icon-192.png",
        tag: "desk-break"
      });
    }
  }
};
