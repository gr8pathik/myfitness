// ============================================================
// FitTrack — localStorage Persistence Layer
// ============================================================

const Store = {
  _KEY: "fit_data",
  _cache: null,

  // ── Initialize ────────────────────────────────────────────
  init() {
    const raw = localStorage.getItem(this._KEY);
    if (raw) {
      this._cache = JSON.parse(raw);
      this._cache = this.migrate(this._cache);
    } else {
      this._cache = this._createDefault();
    }
    this._save();
    return this._cache;
  },

  _createDefault() {
    return {
      version: 1,
      exercises: JSON.parse(JSON.stringify(DEFAULT_EXERCISES)),
      weeklyPlan: JSON.parse(JSON.stringify(DEFAULT_WEEKLY_PLAN)),
      sharedRoutines: JSON.parse(JSON.stringify(DEFAULT_SHARED_ROUTINES)),
      tracking: {},
      weightLog: [],
      stiffnessLog: [],
      painLog: [],
      streak: { current: 0, longest: 0, lastActiveDate: null },
      settings: {
        deskReminderMin: 45,
        restTimerSound: true,
        weightUnit: "kg",
        theme: "auto"
      }
    };
  },

  _save() {
    localStorage.setItem(this._KEY, JSON.stringify(this._cache));
  },

  getData() {
    if (!this._cache) this.init();
    return this._cache;
  },

  // ── Schema Migration ──────────────────────────────────────
  migrate(data) {
    if (!data.version) data.version = 1;
    // v2: Backfill missing video URLs from defaults
    if (data.version < 2) {
      for (const [id, defaultEx] of Object.entries(DEFAULT_EXERCISES)) {
        if (data.exercises[id] && !data.exercises[id].videoUrl && defaultEx.videoUrl) {
          data.exercises[id].videoUrl = defaultEx.videoUrl;
        }
      }
      data.version = 2;
    }
    return data;
  },

  // ── Today's Date Helpers ──────────────────────────────────
  todayStr() {
    return new Date().toISOString().split("T")[0];
  },

  dateStr(date) {
    return date.toISOString().split("T")[0];
  },

  getDayOfWeek(dateStr) {
    return new Date(dateStr + "T12:00:00").getDay();
  },

  // ── Tracking ──────────────────────────────────────────────
  getTracking(dateStr) {
    const data = this.getData();
    if (!data.tracking[dateStr]) {
      data.tracking[dateStr] = { sections: {}, completionPct: 0, notes: "" };
    }
    return data.tracking[dateStr];
  },

  setSetComplete(dateStr, sectionId, exerciseId, setIndex, done, weight) {
    const tracking = this.getTracking(dateStr);
    if (!tracking.sections[sectionId]) tracking.sections[sectionId] = {};
    if (!tracking.sections[sectionId][exerciseId]) {
      tracking.sections[sectionId][exerciseId] = { sets: [] };
    }

    const exSets = tracking.sections[sectionId][exerciseId].sets;
    while (exSets.length <= setIndex) exSets.push({ done: false });

    exSets[setIndex].done = done;
    if (weight !== undefined && weight !== null) {
      exSets[setIndex].weight = parseFloat(weight);
    }

    tracking.completionPct = this._computeCompletion(dateStr);
    this._save();
    this.updateStreak(dateStr);
  },

  getExerciseTracking(dateStr, sectionId, exerciseId) {
    const tracking = this.getTracking(dateStr);
    return tracking.sections[sectionId]?.[exerciseId] || { sets: [] };
  },

  setDayNotes(dateStr, notes) {
    const tracking = this.getTracking(dateStr);
    tracking.notes = notes;
    this._save();
  },

  _computeCompletion(dateStr) {
    const data = this.getData();
    const dow = this.getDayOfWeek(dateStr);
    const plan = data.weeklyPlan[dow];
    if (!plan) return 0;

    let total = 0;
    let done = 0;
    const tracking = data.tracking[dateStr];

    // Count exercises across all sections for this day
    for (const sectionId of plan.sections) {
      const exercises = this._getExercisesForSection(sectionId, dow);
      for (const ex of exercises) {
        const exDef = data.exercises[ex.exerciseId];
        if (!exDef) continue;
        const numSets = ex.setsOverride || exDef.sets;
        total += numSets;
        const tracked = tracking?.sections?.[sectionId]?.[ex.exerciseId];
        if (tracked) {
          done += tracked.sets.filter(s => s.done).length;
        }
      }
    }

    return total > 0 ? Math.round((done / total) * 100) : 0;
  },

  _getExercisesForSection(sectionId, dow) {
    const data = this.getData();
    if (sectionId === "main") {
      const plan = data.weeklyPlan[dow];
      const exercises = [...(plan.mainExercises || [])];
      if (plan.cardio) exercises.push(plan.cardio);
      if (plan.cardioBlock) exercises.push(...plan.cardioBlock);
      return exercises;
    }
    return data.sharedRoutines[sectionId] || [];
  },

  // ── Weight Log ────────────────────────────────────────────
  logWeight(dateStr, weight) {
    const data = this.getData();
    const existing = data.weightLog.findIndex(w => w.date === dateStr);
    if (existing >= 0) {
      data.weightLog[existing].weight = weight;
    } else {
      data.weightLog.push({ date: dateStr, weight });
      data.weightLog.sort((a, b) => a.date.localeCompare(b.date));
    }
    this._save();
  },

  getWeightLog(days) {
    const data = this.getData();
    if (!days) return data.weightLog;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    const cutoffStr = this.dateStr(cutoff);
    return data.weightLog.filter(w => w.date >= cutoffStr);
  },

  // ── Stiffness Log ─────────────────────────────────────────
  logStiffness(dateStr, minutes) {
    const data = this.getData();
    const existing = data.stiffnessLog.findIndex(s => s.date === dateStr);
    if (existing >= 0) {
      data.stiffnessLog[existing].minutes = minutes;
    } else {
      data.stiffnessLog.push({ date: dateStr, minutes });
      data.stiffnessLog.sort((a, b) => a.date.localeCompare(b.date));
    }
    this._save();
  },

  getStiffnessLog(days) {
    const data = this.getData();
    if (!days) return data.stiffnessLog;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    const cutoffStr = this.dateStr(cutoff);
    return data.stiffnessLog.filter(s => s.date >= cutoffStr);
  },

  // ── Pain Log ──────────────────────────────────────────────
  logPain(dateStr, level, location, notes) {
    const data = this.getData();
    data.painLog.push({ date: dateStr, level, location, notes });
    data.painLog.sort((a, b) => a.date.localeCompare(b.date));
    this._save();
  },

  getPainLog(days) {
    const data = this.getData();
    if (!days) return data.painLog;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    const cutoffStr = this.dateStr(cutoff);
    return data.painLog.filter(p => p.date >= cutoffStr);
  },

  // ── Streak ────────────────────────────────────────────────
  updateStreak(dateStr) {
    const data = this.getData();
    const completion = this._computeCompletion(dateStr);
    if (completion < 50) return; // Need at least 50% to count

    const streak = data.streak;
    if (streak.lastActiveDate === dateStr) return; // Already counted today

    const yesterday = new Date(dateStr + "T12:00:00");
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = this.dateStr(yesterday);

    if (streak.lastActiveDate === yesterdayStr) {
      streak.current++;
    } else if (!streak.lastActiveDate) {
      streak.current = 1;
    } else {
      streak.current = 1;
    }

    streak.lastActiveDate = dateStr;
    if (streak.current > streak.longest) {
      streak.longest = streak.current;
    }
    this._save();
  },

  getStreak() {
    return this.getData().streak;
  },

  // ── Previous Workout Data ──────────────────────────────────
  getPreviousExerciseData(exerciseId, beforeDate) {
    const data = this.getData();
    // Search backwards through tracking dates to find the most recent
    // day before `beforeDate` where this exercise was tracked
    const dates = Object.keys(data.tracking).sort().reverse();
    for (const d of dates) {
      if (d >= beforeDate) continue;
      const dayTracking = data.tracking[d];
      for (const sectionId of Object.keys(dayTracking.sections || {})) {
        const exData = dayTracking.sections[sectionId]?.[exerciseId];
        if (exData && exData.sets && exData.sets.some(s => s.done)) {
          return exData.sets;
        }
      }
    }
    return null;
  },

  // ── Exercise CRUD ─────────────────────────────────────────
  getExercise(id) {
    return this.getData().exercises[id];
  },

  getAllExercises() {
    return this.getData().exercises;
  },

  saveExercise(exercise) {
    const data = this.getData();
    data.exercises[exercise.id] = exercise;
    this._save();
  },

  deleteExercise(id) {
    const data = this.getData();
    delete data.exercises[id];
    // Also remove from any plans
    for (const dow of Object.keys(data.weeklyPlan)) {
      const plan = data.weeklyPlan[dow];
      plan.mainExercises = plan.mainExercises.filter(e => e.exerciseId !== id);
    }
    for (const routine of Object.keys(data.sharedRoutines)) {
      data.sharedRoutines[routine] = data.sharedRoutines[routine].filter(e => e.exerciseId !== id);
    }
    this._save();
  },

  // ── Plan CRUD ─────────────────────────────────────────────
  getWeeklyPlan() {
    return this.getData().weeklyPlan;
  },

  getDayPlan(dow) {
    return this.getData().weeklyPlan[dow];
  },

  addExerciseToDay(dow, sectionId, exerciseId, config) {
    const data = this.getData();
    const entry = { exerciseId, ...config };
    if (sectionId === "main") {
      data.weeklyPlan[dow].mainExercises.push(entry);
    } else {
      data.sharedRoutines[sectionId].push(entry);
    }
    this._save();
  },

  removeExerciseFromDay(dow, sectionId, index) {
    const data = this.getData();
    if (sectionId === "main") {
      data.weeklyPlan[dow].mainExercises.splice(index, 1);
    } else {
      data.sharedRoutines[sectionId].splice(index, 1);
    }
    this._save();
  },

  moveExerciseInDay(dow, sectionId, fromIndex, toIndex) {
    const data = this.getData();
    const list = sectionId === "main"
      ? data.weeklyPlan[dow].mainExercises
      : data.sharedRoutines[sectionId];
    const [item] = list.splice(fromIndex, 1);
    list.splice(toIndex, 0, item);
    this._save();
  },

  getSharedRoutine(sectionId) {
    return this.getData().sharedRoutines[sectionId] || [];
  },

  // ── Settings ──────────────────────────────────────────────
  getSettings() {
    return this.getData().settings;
  },

  saveSetting(key, value) {
    const data = this.getData();
    data.settings[key] = value;
    this._save();
  },

  // ── Export / Import ───────────────────────────────────────
  exportAll() {
    return JSON.stringify(this.getData(), null, 2);
  },

  importAll(json) {
    try {
      const data = JSON.parse(json);
      if (!data.version) throw new Error("Invalid backup format");
      this._cache = this.migrate(data);
      this._save();
      return true;
    } catch (e) {
      console.error("Import failed:", e);
      return false;
    }
  },

  // ── Reset ─────────────────────────────────────────────────
  resetToDefaults() {
    const data = this.getData();
    // Preserve tracking data, logs, and streak
    const preserved = {
      tracking: data.tracking,
      weightLog: data.weightLog,
      stiffnessLog: data.stiffnessLog,
      painLog: data.painLog,
      streak: data.streak,
      settings: data.settings
    };
    this._cache = this._createDefault();
    Object.assign(this._cache, preserved);
    this._save();
  }
};
