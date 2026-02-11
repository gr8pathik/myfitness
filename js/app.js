// ============================================================
// FitTrack — App Bootstrap, Router, Event Handling
// ============================================================

const App = {
  _deferredPrompt: null,

  init() {
    // Initialize store
    Store.init();

    // Set up routing
    window.addEventListener("hashchange", () => this.handleRoute());
    window.addEventListener("DOMContentLoaded", () => this.handleRoute());

    // Register service worker
    this.registerSW();

    // PWA install prompt
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      this._deferredPrompt = e;
      document.getElementById("install-banner").classList.remove("hidden");
    });

    // Request notification permission (deferred)
    if ("Notification" in window && Notification.permission === "default") {
      // Ask after first interaction
      document.addEventListener("click", function askPerm() {
        Notification.requestPermission();
        document.removeEventListener("click", askPerm);
      }, { once: true });
    }

    // Handle route
    this.handleRoute();

    // Apply theme
    this.applyTheme();
  },

  // ── Routing ───────────────────────────────────────────────
  handleRoute() {
    const hash = location.hash.slice(1) || "today";
    const [route, ...params] = hash.split("/");

    const routes = {
      today: () => UI.renderToday(params[0]),
      week: () => UI.renderWeek(),
      timer: () => UI.renderTimer(),
      progress: () => UI.renderProgress(),
      safety: () => UI.renderSafety()
    };

    const renderer = routes[route] || routes.today;
    renderer();
    this.updateActiveTab(route);
  },

  updateActiveTab(route) {
    document.querySelectorAll(".nav-tab").forEach(tab => {
      const isActive = tab.dataset.tab === route;
      tab.classList.toggle("active-tab", isActive);
      tab.classList.toggle("text-txt-muted", !isActive);
    });
  },

  // ── Navigation ────────────────────────────────────────────
  goToDay(dateStr) {
    location.hash = `today/${dateStr}`;
  },

  // ── Exercise Actions ──────────────────────────────────────
  toggleSet(dateStr, sectionId, exerciseId, setIndex, done) {
    Store.setSetComplete(dateStr, sectionId, exerciseId, setIndex, done);
    UI.renderToday(dateStr);
  },

  logSetWeight(dateStr, sectionId, exerciseId, setIndex, weight) {
    const tracked = Store.getExerciseTracking(dateStr, sectionId, exerciseId);
    const done = tracked.sets[setIndex]?.done || false;
    Store.setSetComplete(dateStr, sectionId, exerciseId, setIndex, done, weight);
  },

  logSetReps(dateStr, sectionId, exerciseId, setIndex, reps) {
    const tracking = Store.getTracking(dateStr);
    if (!tracking.sections[sectionId]) tracking.sections[sectionId] = {};
    if (!tracking.sections[sectionId][exerciseId]) {
      tracking.sections[sectionId][exerciseId] = { sets: [] };
    }
    const exSets = tracking.sections[sectionId][exerciseId].sets;
    while (exSets.length <= setIndex) exSets.push({ done: false });
    exSets[setIndex].reps = reps;
    Store._save();
  },

  // ── Timer ─────────────────────────────────────────────────
  startRestTimer(seconds) {
    const overlay = document.getElementById("timer-overlay");
    const display = document.getElementById("timer-display");
    const ring = document.getElementById("timer-ring");
    const circumference = 2 * Math.PI * 90; // r=90

    overlay.classList.remove("hidden");
    document.body.classList.add("modal-open");

    Timer.start(seconds,
      (remaining, total) => {
        display.textContent = remaining;
        const progress = (1 - remaining / total) * circumference;
        ring.style.strokeDashoffset = progress;
      },
      () => {
        setTimeout(() => this.cancelTimer(), 1500);
      }
    );
  },

  cancelTimer() {
    Timer.stop();
    document.getElementById("timer-overlay").classList.add("hidden");
    document.body.classList.remove("modal-open");
    // Reset ring
    document.getElementById("timer-ring").style.strokeDashoffset = 0;
    document.getElementById("timer-display").textContent = "0";
  },

  startDeskReminder() {
    const settings = Store.getSettings();
    DeskReminder.start(settings.deskReminderMin, () => {
      UI.renderTimer();
    });
    UI.renderTimer();
  },

  // ── PWA Install ───────────────────────────────────────────
  installApp() {
    if (this._deferredPrompt) {
      this._deferredPrompt.prompt();
      this._deferredPrompt.userChoice.then(() => {
        this._deferredPrompt = null;
        this.hideInstallBanner();
      });
    }
  },

  hideInstallBanner() {
    document.getElementById("install-banner").classList.add("hidden");
  },

  // ── Service Worker ────────────────────────────────────────
  registerSW() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(err => {
        console.log("SW registration failed:", err);
      });
    }
  },

  // ── Theme ─────────────────────────────────────────────────
  applyTheme() {
    const settings = Store.getSettings();
    if (settings.theme === "light") {
      document.documentElement.classList.remove("dark");
    } else if (settings.theme === "dark") {
      document.documentElement.classList.add("dark");
    }
    // "auto" — leave it to system
  }
};

// Boot the app
App.init();
