// ============================================================
// FitTrack — UI Renderers (Premium Design V3)
// ============================================================

const UI = {
  _currentSection: "main",
  _currentDate: null,
  _editMode: false,

  // ── Icons ────────────────────────────────────────────────
  _icons: {
    sun: `<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>`,
    flame: `<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"/></svg>`,
    dumbbell: `<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><rect x="2" y="10" width="4" height="4" rx="1"/><rect x="18" y="10" width="4" height="4" rx="1"/><line x1="6" y1="12" x2="18" y2="12"/><rect x="6" y="8" width="3" height="8" rx="1"/><rect x="15" y="8" width="3" height="8" rx="1"/></svg>`,
    wind: `<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M9.59 4.59A2 2 0 1111 8H2m10.59 11.41A2 2 0 1014 16H2m15.73-8.27A2.5 2.5 0 1119.5 12H2"/></svg>`,
    moon: `<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`,
  },

  _sectionIcon(sectionId) {
    const meta = SECTION_META[sectionId];
    return meta ? (this._icons[meta.icon] || "") : "";
  },

  _muscleIcon(muscleGroups) {
    const icon = getMuscleIcon(muscleGroups);
    return `<div class="muscle-icon" style="background:${icon.bg}; color:${icon.color}">${icon.svg}</div>`;
  },

  // ── Progress Ring SVG Helper ─────────────────────────────
  _progressRing(percent, size, strokeWidth, color) {
    const r = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * r;
    const offset = circumference - (percent / 100) * circumference;
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform:rotate(-90deg)">
      <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" class="progress-ring-bg" stroke-width="${strokeWidth}"/>
      <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${strokeWidth}" class="progress-ring-fill"
        stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"/>
    </svg>`;
  },

  // ══════════════════════════════════════════════════════════
  // TODAY Screen
  // ══════════════════════════════════════════════════════════
  renderToday(dateStr) {
    const data = Store.getData();
    dateStr = dateStr || Store.todayStr();
    this._currentDate = dateStr;
    const dow = Store.getDayOfWeek(dateStr);
    const plan = data.weeklyPlan[dow];

    // Set accent color
    document.documentElement.style.setProperty("--accent", plan.themeColor);
    document.documentElement.style.setProperty("--accent-glow", plan.themeColor.replace(")", ", 0.15)").replace("rgb", "rgba").replace("#", ""));

    // Update header
    const dateObj = new Date(dateStr + "T12:00:00");
    const dayName = dateObj.toLocaleDateString("en-US", { weekday: "long" });
    const dateFormatted = dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    document.getElementById("header-title").textContent = dayName;
    document.getElementById("header-subtitle").textContent = dateFormatted;

    // Header actions
    document.getElementById("header-actions").innerHTML = `
      <button onclick="UI.toggleEditMode()" class="p-2 rounded-xl transition-all ${this._editMode ? 'bg-base-200' : 'hover:bg-base-100'}" style="color: ${this._editMode ? plan.themeColor : 'var(--text-muted)'}">
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
      </button>
      <button onclick="UI.showLogModal('weight')" class="p-2 rounded-xl text-txt-muted hover:text-txt hover:bg-base-100 transition-all">
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M12 4v16m8-8H4"/></svg>
      </button>`;

    // Section pills
    const pillsContainer = document.getElementById("section-pills");
    pillsContainer.classList.remove("hidden");
    pillsContainer.innerHTML = plan.sections.map(s => {
      const meta = SECTION_META[s];
      const isActive = s === this._currentSection;
      return `<button class="section-pill px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${isActive ? 'active' : ''}"
        onclick="UI.switchSection('${s}')">
        ${this._sectionIcon(s)} ${meta.name}
      </button>`;
    }).join("");

    // Auto-select first available section
    if (!plan.sections.includes(this._currentSection)) {
      this._currentSection = plan.sections[0];
      this.renderToday(dateStr);
      return;
    }

    const content = document.getElementById("app-content");
    const exercises = this._getExercisesForView(this._currentSection, dow);
    const completion = Store._computeCompletion(dateStr);

    let html = "";

    // ── Hero Card ──────────────────────────────────────────
    html += `<div class="hero-card mb-5">
      <div class="hero-content">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-[22px] font-extrabold tracking-tight leading-tight" style="color:${plan.themeColor}">${plan.label}</p>
            ${plan.mainNote ? `<p class="text-xs mt-2 leading-relaxed" style="color:var(--text-secondary)">${plan.mainNote}</p>` : ''}
          </div>
          <div class="relative flex items-center justify-center">
            ${this._progressRing(completion, 56, 4, plan.themeColor)}
            <span class="absolute text-xs font-bold tabular-nums" style="color:${plan.themeColor}">${completion}%</span>
          </div>
        </div>
        <div class="flex items-center gap-4 mt-4">
          <div class="flex items-center gap-1.5">
            <svg class="w-3.5 h-3.5" style="color:var(--text-muted)" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
            <span class="text-[11px] font-medium" style="color:var(--text-secondary)">${exercises.length} exercises</span>
          </div>
          ${SECTION_META[this._currentSection] ? `<span class="text-[11px] font-medium" style="color:var(--text-muted)">${SECTION_META[this._currentSection].duration}</span>` : ''}
        </div>
      </div>
    </div>`;

    // ── Weight & Stats Bar ───────────────────────────────────
    const weightLog = Store.getWeightLog();
    const latestWeight = weightLog.length > 0 ? weightLog[weightLog.length - 1] : null;
    const streak = Store.getStreak();

    html += `<div class="grid grid-cols-3 gap-2 mb-5">
      <div class="stat-card stat-green py-3 px-3" style="cursor:pointer" onclick="UI.showLogModal('weight')">
        <p class="text-lg font-extrabold tabular-nums" style="color:var(--green)">${latestWeight ? latestWeight.weight + '<span class="text-[10px] font-semibold ml-0.5">kg</span>' : '—'}</p>
        <p class="text-[9px] font-bold uppercase tracking-wider mt-1" style="color:var(--text-muted)">Weight</p>
        ${latestWeight ? `<p class="text-[9px] tabular-nums mt-0.5" style="color:var(--text-muted)">${latestWeight.date.slice(5)}</p>` : ''}
      </div>
      <div class="stat-card stat-accent py-3 px-3">
        <p class="text-lg font-extrabold tabular-nums" style="color:var(--accent)">${streak.current}</p>
        <p class="text-[9px] font-bold uppercase tracking-wider mt-1" style="color:var(--text-muted)">Streak</p>
      </div>
      <button class="stat-card py-3 px-3 text-left" onclick="UI.showLogModal('weight')" style="border-style:dashed; border-color:var(--border-default)">
        <svg class="w-5 h-5 mx-auto mb-1" style="color:var(--text-muted)" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M12 4v16m8-8H4"/></svg>
        <p class="text-[9px] font-bold uppercase tracking-wider text-center" style="color:var(--text-muted)">Log</p>
      </button>
    </div>`;

    // ── Cardio Block Header ────────────────────────────────
    if (this._currentSection === "main" && plan.cardioBlock) {
      html += `<p class="section-label mb-3">Cardio Block</p>`;
      html += plan.cardioBlock.map((ex, i) => this._renderExerciseCard(ex, "main", dateStr, i, true)).join("");
      html += `<p class="section-label mb-3 mt-6">Core & Rehab</p>`;
    }

    // ── Exercise Cards ─────────────────────────────────────
    if (exercises.length === 0 && this._currentSection === "main") {
      html += `<div class="text-center py-20">
        <div class="w-20 h-20 mx-auto mb-5 rounded-2xl flex items-center justify-center" style="background:var(--bg-card); border:1px solid var(--border-subtle)">
          <svg class="w-10 h-10" style="color:var(--text-muted)" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
        </div>
        <p class="text-base font-semibold" style="color:var(--text-secondary)">Rest Day</p>
        <p class="text-xs mt-1" style="color:var(--text-muted)">Complete your morning & evening routines</p>
      </div>`;
    } else {
      html += exercises.map((ex, i) => this._renderExerciseCard(ex, this._currentSection, dateStr, i, false)).join("");
    }

    // ── Cardio Finisher ────────────────────────────────────
    if (this._currentSection === "main" && plan.cardio && !plan.cardioBlock) {
      html += `<p class="section-label mb-3 mt-6">Cardio Finisher</p>`;
      html += this._renderExerciseCard(plan.cardio, "main", dateStr, exercises.length, true);
    }

    // ── Add Exercise Button (edit mode) ────────────────────
    if (this._editMode) {
      html += `<button onclick="UI.showAddExerciseModal()" class="w-full mt-4 py-4 rounded-2xl text-sm font-bold transition-all" style="border: 2px dashed var(--border-default); color:var(--text-muted)">
        + Add Exercise
      </button>`;
    }

    // ── Day Notes ──────────────────────────────────────────
    const tracking = Store.getTracking(dateStr);
    html += `<div class="mt-6 mb-4">
      <p class="section-label mb-2">Notes</p>
      <textarea placeholder="How did your workout feel?" rows="2"
        class="form-input resize-none text-sm"
        onchange="Store.setDayNotes('${dateStr}', this.value)">${tracking.notes || ""}</textarea>
    </div>`;

    // ── Completion Footer ──────────────────────────────────
    html += `<div class="completion-bar fixed bottom-16 left-0 right-0 z-30 px-4 py-3">
      <div class="max-w-lg mx-auto flex items-center gap-3">
        <div class="completion-bar-track flex-1">
          <div class="completion-bar-fill" style="width:${completion}%"></div>
        </div>
        <span class="text-[11px] font-bold tabular-nums w-9 text-right" style="color:${completion >= 80 ? 'var(--green)' : completion > 0 ? plan.themeColor : 'var(--text-muted)'}">${completion}%</span>
      </div>
    </div>`;

    content.innerHTML = html;
  },

  _getExercisesForView(sectionId, dow) {
    const data = Store.getData();
    if (sectionId === "main") return data.weeklyPlan[dow].mainExercises || [];
    return data.sharedRoutines[sectionId] || [];
  },

  // ══════════════════════════════════════════════════════════
  // Exercise Card
  // ══════════════════════════════════════════════════════════
  _renderExerciseCard(exConfig, sectionId, dateStr, index, isCardio) {
    const data = Store.getData();
    const exDef = data.exercises[exConfig.exerciseId];
    if (!exDef) return `<div class="content-card p-4 mb-3"><p class="text-sm" style="color:var(--red)">Unknown: ${exConfig.exerciseId}</p></div>`;

    const sets = exConfig.setsOverride || exDef.sets;
    const reps = exConfig.repsOverride || exDef.reps;
    const tracked = Store.getExerciseTracking(dateStr, sectionId, exConfig.exerciseId);
    const prevData = Store.getPreviousExerciseData(exConfig.exerciseId, dateStr);
    const doneCount = tracked.sets.filter(s => s.done).length;
    const allDone = doneCount >= sets;
    const icon = getMuscleIcon(exDef.muscleGroups);

    // Card accent color from muscle group
    const cardAccent = icon.color;

    // Badges
    const badges = (exDef.warnings || []).map(w => {
      if (w === "gout") return `<span class="badge-pulse badge-gout inline-flex px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider">Gout</span>`;
      if (w === "back") return `<span class="badge-back inline-flex px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider">Back</span>`;
      return "";
    }).join(" ");

    // Video link
    const videoBtn = exDef.videoUrl
      ? `<a href="${exDef.videoUrl}" target="_blank" rel="noopener" class="video-btn-large">
          <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          Watch Form
        </a>`
      : "";

    // Edit controls
    const editControls = this._editMode ? `
      <div class="flex items-center gap-1 px-4 pt-2 pb-0">
        <button onclick="UI.moveExercise(${Store.getDayOfWeek(dateStr)},'${sectionId}',${index},-1)" class="p-1.5 rounded-lg hover:bg-base-200 transition-all" style="color:var(--text-muted)">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M5 15l7-7 7 7"/></svg>
        </button>
        <button onclick="UI.moveExercise(${Store.getDayOfWeek(dateStr)},'${sectionId}',${index},1)" class="p-1.5 rounded-lg hover:bg-base-200 transition-all" style="color:var(--text-muted)">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M19 9l-7 7-7-7"/></svg>
        </button>
        <div class="flex-1"></div>
        <button onclick="UI.showEditExerciseModal('${exConfig.exerciseId}')" class="p-1.5 rounded-lg hover:bg-base-200 transition-all" style="color:var(--text-muted)">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
        </button>
        <button onclick="UI.removeExercise(${Store.getDayOfWeek(dateStr)},'${sectionId}',${index})" class="p-1.5 rounded-lg hover:bg-red-500/10 transition-all" style="color:var(--red)">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
        </button>
      </div>` : "";

    // Header
    const header = `<div class="exercise-card-header">
      ${editControls}
      <div class="flex items-center gap-3">
        ${this._muscleIcon(exDef.muscleGroups)}
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 flex-wrap">
            <h3 class="font-bold text-[15px] tracking-tight leading-tight ${allDone ? 'line-through' : ''}" style="${allDone ? 'color:var(--text-muted)' : ''}">${exDef.name}</h3>
            ${badges}
          </div>
          <div class="flex items-center gap-3 mt-1.5">
            <span class="text-xs font-semibold tabular-nums" style="color:var(--text-secondary)">${sets} x ${reps}</span>
            ${exDef.restSeconds > 0 ? `<span class="text-[11px]" style="color:var(--text-muted)">${exDef.restSeconds}s rest</span>` : ""}
          </div>
        </div>
        <div class="flex items-center gap-2 flex-shrink-0">
          ${videoBtn}
          ${sets > 1 ? `<span class="text-[11px] font-bold tabular-nums px-2 py-1 rounded-lg" style="background:${allDone ? 'var(--green-dim)' : 'var(--bg-input)'}; color:${allDone ? 'var(--green)' : 'var(--text-muted)'}">${doneCount}/${sets}</span>` : ''}
        </div>
      </div>
    </div>`;

    // Sets
    let setsHtml = "";
    if (sets === 1 && !exDef.weightTracked) {
      const isDone = tracked.sets[0]?.done;
      setsHtml = `<div class="set-single">
        <button onclick="App.toggleSet('${dateStr}','${sectionId}','${exConfig.exerciseId}',0,${!isDone})"
          class="w-full py-3 rounded-xl text-sm font-bold transition-all"
          style="${isDone
            ? 'background:var(--green-dim); color:var(--green); border:1px solid rgba(34,197,94,0.25)'
            : 'background:var(--bg-input); color:var(--text-secondary); border:1px solid var(--border-default)'}">
          ${isDone ? '<svg class="w-4 h-4 inline mr-1.5 -mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path d="M5 13l4 4L19 7"/></svg>Completed' : 'Mark Complete'}
        </button>
      </div>`;
    } else {
      const showWeight = exDef.weightTracked;
      const cols = showWeight ? '36px 1fr 68px 58px 32px' : '36px 1fr 1fr 32px';

      setsHtml = `<div class="set-grid-header" style="grid-template-columns:${cols}">
        <span>SET</span><span>PREVIOUS</span>
        ${showWeight ? '<span>KG</span><span>REPS</span>' : '<span>TARGET</span>'}
        <span></span>
      </div>`;

      for (let i = 0; i < sets; i++) {
        const setData = tracked.sets[i] || {};
        const checked = setData.done ? "checked" : "";
        const weight = setData.weight || "";
        const prevSet = prevData?.[i];
        const prevText = prevSet ? (prevSet.weight ? `${prevSet.weight} x ${reps}` : `${reps}`) : "—";
        const isDone = setData.done;

        setsHtml += `<div class="set-grid ${isDone ? 'done' : ''}" style="grid-template-columns:${cols}">
          <span class="text-[13px] font-bold tabular-nums text-center" style="color:${isDone ? 'var(--green)' : 'var(--text-muted)'}">${i + 1}</span>
          <span class="text-[12px] tabular-nums" style="color:var(--text-muted)">${prevText}</span>`;

        if (showWeight) {
          setsHtml += `<input type="number" class="set-input" value="${weight}" placeholder="${prevSet?.weight || '—'}"
            inputmode="decimal" step="0.5"
            onchange="App.logSetWeight('${dateStr}','${sectionId}','${exConfig.exerciseId}',${i},this.value)">
          <input type="text" class="set-input" value="${setData.reps || ''}" placeholder="${reps}"
            onchange="App.logSetReps('${dateStr}','${sectionId}','${exConfig.exerciseId}',${i},this.value)">`;
        } else {
          setsHtml += `<span class="text-[12px] font-medium" style="color:var(--text-secondary)">${reps}</span>`;
        }

        setsHtml += `<input type="checkbox" class="set-check" ${checked}
            onchange="App.toggleSet('${dateStr}','${sectionId}','${exConfig.exerciseId}',${i},this.checked)">
        </div>`;
      }
    }

    // Rest timer
    const timerBtn = exDef.restSeconds > 0 && sets > 1
      ? `<div class="px-5 pb-3 pt-1">
          <button onclick="App.startRestTimer(${exDef.restSeconds})" class="rest-btn">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            Rest ${exDef.restSeconds}s
          </button>
        </div>`
      : "";

    // Notes
    const notesHtml = exDef.notes
      ? `<div class="px-5 pb-3"><p class="text-[11px] leading-relaxed" style="color:var(--text-muted)">${exDef.notes}</p></div>`
      : "";

    return `<div class="exercise-card ${allDone ? 'completed' : ''} mb-3" style="--card-accent:${cardAccent}">
      ${header}
      ${setsHtml}
      ${timerBtn}
      ${notesHtml}
    </div>`;
  },

  switchSection(sectionId) {
    this._currentSection = sectionId;
    this.renderToday(this._currentDate);
  },

  toggleEditMode() {
    this._editMode = !this._editMode;
    this.renderToday(this._currentDate);
  },

  moveExercise(dow, sectionId, index, direction) {
    const newIndex = index + direction;
    const list = sectionId === "main"
      ? Store.getDayPlan(dow).mainExercises
      : Store.getSharedRoutine(sectionId);
    if (newIndex < 0 || newIndex >= list.length) return;
    Store.moveExerciseInDay(dow, sectionId, index, newIndex);
    this.renderToday(this._currentDate);
  },

  removeExercise(dow, sectionId, index) {
    Store.removeExerciseFromDay(dow, sectionId, index);
    this.renderToday(this._currentDate);
  },

  // ══════════════════════════════════════════════════════════
  // Quick Log Modal
  // ══════════════════════════════════════════════════════════
  showLogModal(type) {
    const modal = document.getElementById("log-modal");
    const content = document.getElementById("log-modal-content");
    document.body.classList.add("modal-open");

    if (type === "weight") {
      const lastWeight = Store.getWeightLog().slice(-1)[0]?.weight || "";
      content.innerHTML = `
        <h3 class="text-lg font-extrabold tracking-tight mb-6">Quick Log</h3>

        <div class="mb-6">
          <label class="section-label block mb-2">Body Weight (kg)</label>
          <input type="number" id="weight-input" class="form-input text-lg font-bold tabular-nums" inputmode="decimal" step="0.1" value="${lastWeight}" autofocus>
          <button onclick="UI.submitWeightLog()" class="btn-accent w-full mt-3 text-sm">Save Weight</button>
        </div>

        <div class="h-px my-6" style="background:var(--border-subtle)"></div>

        <div class="mb-6">
          <label class="section-label block mb-2">Morning Stiffness (minutes)</label>
          <input type="number" id="stiffness-input" class="form-input tabular-nums" inputmode="numeric" placeholder="e.g. 15">
          <button onclick="UI.submitStiffnessLog()" class="w-full mt-3 btn-secondary text-sm">Log Stiffness</button>
        </div>

        <div class="h-px my-6" style="background:var(--border-subtle)"></div>

        <div class="mb-4">
          <label class="section-label block mb-2">Pain Level (0-10)</label>
          <input type="range" id="pain-input" min="0" max="10" value="3" class="w-full accent-red-500" oninput="document.getElementById('pain-val').textContent=this.value">
          <div class="flex justify-between text-[10px] mt-1 font-medium" style="color:var(--text-muted)">
            <span>None</span><span id="pain-val" class="text-sm font-bold" style="color:var(--red)">3</span><span>Severe</span>
          </div>
        </div>
        <div class="mb-3">
          <label class="section-label block mb-2">Location</label>
          <select id="pain-location" class="form-input">
            <option value="lower back">Lower Back</option>
            <option value="left leg">Left Leg</option>
            <option value="hip">Hip</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div class="mb-3">
          <input type="text" id="pain-notes" class="form-input text-sm" placeholder="Notes (optional)">
        </div>
        <button onclick="UI.submitPainLog()" class="w-full py-3 rounded-xl font-bold text-sm transition-all" style="background:var(--red-dim); color:var(--red); border:1px solid rgba(239,68,68,0.2)">Log Pain</button>

        <button onclick="UI.closeLogModal()" class="w-full mt-4 py-2.5 text-sm font-medium transition-all" style="color:var(--text-muted)">Cancel</button>
      `;
    }
    modal.classList.remove("hidden");
    modal.onclick = (e) => { if (e.target === modal) UI.closeLogModal(); };
  },

  closeLogModal() {
    document.getElementById("log-modal").classList.add("hidden");
    document.body.classList.remove("modal-open");
  },

  submitWeightLog() {
    const val = parseFloat(document.getElementById("weight-input").value);
    if (val > 0) {
      Store.logWeight(Store.todayStr(), val);
      this.closeLogModal();
      if (location.hash === "#progress") this.renderProgress();
    }
  },

  submitStiffnessLog() {
    const val = parseInt(document.getElementById("stiffness-input").value);
    if (val >= 0) {
      Store.logStiffness(Store.todayStr(), val);
      this.closeLogModal();
    }
  },

  submitPainLog() {
    const level = parseInt(document.getElementById("pain-input").value);
    const loc = document.getElementById("pain-location").value;
    const notes = document.getElementById("pain-notes").value;
    Store.logPain(Store.todayStr(), level, loc, notes);
    this.closeLogModal();
  },

  // ══════════════════════════════════════════════════════════
  // Add / Edit Exercise Modals
  // ══════════════════════════════════════════════════════════
  showAddExerciseModal() {
    const modal = document.getElementById("edit-modal");
    const content = document.getElementById("edit-modal-content");
    document.body.classList.add("modal-open");

    const data = Store.getData();
    const dow = Store.getDayOfWeek(this._currentDate);
    const currentExercises = this._getExercisesForView(this._currentSection, dow);
    const currentIds = new Set(currentExercises.map(e => e.exerciseId));
    const available = Object.values(data.exercises).filter(e => !currentIds.has(e.id));

    content.innerHTML = `
      <div class="flex items-center justify-between mb-5">
        <h3 class="text-lg font-extrabold tracking-tight">Add Exercise</h3>
        <button onclick="UI.closeEditModal()" class="p-1.5 rounded-xl hover:bg-base-200 transition-all" style="color:var(--text-muted)">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
      <input type="text" id="exercise-search" placeholder="Search exercises..." class="form-input text-sm mb-4" oninput="UI.filterExerciseList()">
      <div id="exercise-list" class="space-y-1.5 max-h-[50vh] overflow-y-auto">
        ${available.map(e => {
          const icon = getMuscleIcon(e.muscleGroups);
          return `<button onclick="UI.addExistingExercise('${e.id}')" class="exercise-list-item w-full text-left px-3 py-3 rounded-xl hover:bg-base-100 transition-all flex items-center gap-3" data-name="${e.name.toLowerCase()}" style="border:1px solid transparent">
            <div class="muscle-icon" style="background:${icon.bg}; color:${icon.color}; width:36px; height:36px; border-radius:10px; font-size:13px">${icon.svg}</div>
            <div class="min-w-0">
              <p class="text-sm font-semibold truncate">${e.name}</p>
              <p class="text-[11px]" style="color:var(--text-muted)">${e.sets} x ${e.reps} &middot; ${e.muscleGroups.join(", ")}</p>
            </div>
          </button>`;
        }).join("")}
      </div>
      <div class="h-px my-4" style="background:var(--border-subtle)"></div>
      <button onclick="UI.showCreateExerciseForm()" class="w-full py-3 text-sm font-bold transition-all" style="color:var(--accent)">+ Create New Exercise</button>
    `;
    modal.classList.remove("hidden");
    modal.onclick = (e) => { if (e.target === modal) UI.closeEditModal(); };
  },

  filterExerciseList() {
    const query = document.getElementById("exercise-search").value.toLowerCase();
    document.querySelectorAll(".exercise-list-item").forEach(item => {
      item.style.display = item.dataset.name.includes(query) ? "" : "none";
    });
  },

  addExistingExercise(exerciseId) {
    const dow = Store.getDayOfWeek(this._currentDate);
    Store.addExerciseToDay(dow, this._currentSection, exerciseId, {});
    this.closeEditModal();
    this.renderToday(this._currentDate);
  },

  showCreateExerciseForm() {
    const content = document.getElementById("edit-modal-content");
    content.innerHTML = `
      <div class="flex items-center justify-between mb-5">
        <h3 class="text-lg font-extrabold tracking-tight">Create Exercise</h3>
        <button onclick="UI.closeEditModal()" class="p-1.5 rounded-xl hover:bg-base-200 transition-all" style="color:var(--text-muted)">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="space-y-4">
        <div><label class="section-label block mb-1.5">Name *</label>
          <input type="text" id="new-ex-name" class="form-input text-sm"></div>
        <div class="grid grid-cols-3 gap-3">
          <div><label class="section-label block mb-1.5">Sets</label>
            <input type="number" id="new-ex-sets" value="3" class="form-input text-sm tabular-nums" inputmode="numeric"></div>
          <div><label class="section-label block mb-1.5">Reps</label>
            <input type="text" id="new-ex-reps" value="12" class="form-input text-sm"></div>
          <div><label class="section-label block mb-1.5">Rest (s)</label>
            <input type="number" id="new-ex-rest" value="60" class="form-input text-sm tabular-nums" inputmode="numeric"></div>
        </div>
        <div><label class="section-label block mb-1.5">Video URL</label>
          <input type="url" id="new-ex-video" class="form-input text-sm" placeholder="https://..."></div>
        <div><label class="section-label block mb-1.5">Notes</label>
          <input type="text" id="new-ex-notes" class="form-input text-sm"></div>
        <div class="flex items-center gap-5 pt-1">
          <label class="flex items-center gap-2 text-sm cursor-pointer" style="color:var(--text-secondary)">
            <input type="checkbox" id="new-ex-weight" class="set-check" style="width:22px;height:22px;border-radius:6px"> Track weight
          </label>
          <label class="flex items-center gap-2 text-sm cursor-pointer" style="color:var(--text-secondary)">
            <input type="checkbox" id="new-ex-gout" class="set-check" style="width:22px;height:22px;border-radius:6px"> Gout warning
          </label>
        </div>
        <button onclick="UI.createExercise()" class="btn-accent w-full text-sm mt-1">Create & Add</button>
      </div>
    `;
  },

  createExercise() {
    const name = document.getElementById("new-ex-name").value.trim();
    if (!name) return;
    const id = "custom-" + Date.now();
    const exercise = {
      id, name,
      sets: parseInt(document.getElementById("new-ex-sets").value) || 3,
      reps: document.getElementById("new-ex-reps").value || "12",
      restSeconds: parseInt(document.getElementById("new-ex-rest").value) || 60,
      videoUrl: document.getElementById("new-ex-video").value || "",
      notes: document.getElementById("new-ex-notes").value || "",
      warnings: document.getElementById("new-ex-gout").checked ? ["gout"] : [],
      weightTracked: document.getElementById("new-ex-weight").checked,
      muscleGroups: []
    };
    Store.saveExercise(exercise);
    const dow = Store.getDayOfWeek(this._currentDate);
    Store.addExerciseToDay(dow, this._currentSection, id, {});
    this.closeEditModal();
    this.renderToday(this._currentDate);
  },

  showEditExerciseModal(exerciseId) {
    const ex = Store.getExercise(exerciseId);
    if (!ex) return;
    const modal = document.getElementById("edit-modal");
    const content = document.getElementById("edit-modal-content");
    document.body.classList.add("modal-open");
    content.innerHTML = `
      <div class="flex items-center justify-between mb-5">
        <h3 class="text-lg font-extrabold tracking-tight">Edit Exercise</h3>
        <button onclick="UI.closeEditModal()" class="p-1.5 rounded-xl hover:bg-base-200 transition-all" style="color:var(--text-muted)">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="space-y-4">
        <div><label class="section-label block mb-1.5">Name</label>
          <input type="text" id="edit-ex-name" value="${ex.name}" class="form-input text-sm"></div>
        <div class="grid grid-cols-3 gap-3">
          <div><label class="section-label block mb-1.5">Sets</label>
            <input type="number" id="edit-ex-sets" value="${ex.sets}" class="form-input text-sm tabular-nums" inputmode="numeric"></div>
          <div><label class="section-label block mb-1.5">Reps</label>
            <input type="text" id="edit-ex-reps" value="${ex.reps}" class="form-input text-sm"></div>
          <div><label class="section-label block mb-1.5">Rest (s)</label>
            <input type="number" id="edit-ex-rest" value="${ex.restSeconds}" class="form-input text-sm tabular-nums" inputmode="numeric"></div>
        </div>
        <div><label class="section-label block mb-1.5">Video URL</label>
          <input type="url" id="edit-ex-video" value="${ex.videoUrl}" class="form-input text-sm"></div>
        <div><label class="section-label block mb-1.5">Notes</label>
          <input type="text" id="edit-ex-notes" value="${ex.notes}" class="form-input text-sm"></div>
        <label class="flex items-center gap-2 text-sm cursor-pointer pt-1" style="color:var(--text-secondary)">
          <input type="checkbox" id="edit-ex-weight" ${ex.weightTracked ? 'checked' : ''} class="set-check" style="width:22px;height:22px;border-radius:6px"> Track weight
        </label>
        <button onclick="UI.saveExerciseEdit('${exerciseId}')" class="btn-accent w-full text-sm mt-1">Save Changes</button>
      </div>
    `;
    modal.classList.remove("hidden");
    modal.onclick = (e) => { if (e.target === modal) UI.closeEditModal(); };
  },

  saveExerciseEdit(exerciseId) {
    const ex = Store.getExercise(exerciseId);
    ex.name = document.getElementById("edit-ex-name").value.trim() || ex.name;
    ex.sets = parseInt(document.getElementById("edit-ex-sets").value) || ex.sets;
    ex.reps = document.getElementById("edit-ex-reps").value || ex.reps;
    ex.restSeconds = parseInt(document.getElementById("edit-ex-rest").value) ?? ex.restSeconds;
    ex.videoUrl = document.getElementById("edit-ex-video").value;
    ex.notes = document.getElementById("edit-ex-notes").value;
    ex.weightTracked = document.getElementById("edit-ex-weight").checked;
    Store.saveExercise(ex);
    this.closeEditModal();
    this.renderToday(this._currentDate);
  },

  closeEditModal() {
    document.getElementById("edit-modal").classList.add("hidden");
    document.body.classList.remove("modal-open");
  },

  // ══════════════════════════════════════════════════════════
  // WEEK Screen
  // ══════════════════════════════════════════════════════════
  renderWeek() {
    document.getElementById("header-title").textContent = "This Week";
    document.getElementById("header-subtitle").textContent = "";
    document.getElementById("header-actions").innerHTML = "";
    document.getElementById("section-pills").classList.add("hidden");
    document.documentElement.style.setProperty("--accent", "#6366f1");

    const today = new Date();
    const todayStr = Store.todayStr();
    const dayOfWeek = today.getDay();
    const monday = new Date(today);
    monday.setDate(today.getDate() - ((dayOfWeek + 6) % 7));

    const streak = Store.getStreak();
    const data = Store.getData();
    const dayNames = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

    let html = "";

    // ── Week Day Cards ──────────────────────────────────────
    html += `<div class="grid grid-cols-7 gap-2 mb-6">`;
    for (let i = 0; i < 7; i++) {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const dStr = Store.dateStr(d);
      const dow = d.getDay();
      const plan = data.weeklyPlan[dow];
      const completion = Store._computeCompletion(dStr);
      const isToday = dStr === todayStr;

      let dotColor = "#3f3f46";
      if (completion >= 80) dotColor = "#22c55e";
      else if (completion >= 40) dotColor = "#eab308";
      else if (completion > 0) dotColor = "#f97316";

      html += `<button onclick="App.goToDay('${dStr}')" class="day-card ${isToday ? 'today' : ''}">
        <span class="text-[10px] font-bold" style="color:${isToday ? 'var(--text-primary)' : 'var(--text-muted)'}">${dayNames[dow]}</span>
        <span class="text-lg font-extrabold tabular-nums" style="color:${isToday ? 'var(--text-primary)' : 'var(--text-secondary)'}">${d.getDate()}</span>
        <div class="day-dot" style="background:${dotColor}"></div>
        ${completion > 0 ? `<span class="text-[9px] font-bold tabular-nums" style="color:${dotColor}">${completion}%</span>` : '<span class="h-3"></span>'}
      </button>`;
    }
    html += `</div>`;

    // ── Streak Stats ──────────────────────────────────────
    html += `<div class="grid grid-cols-2 gap-3 mb-6">
      <div class="stat-card stat-accent">
        <p class="stat-value" style="color:var(--accent)">${streak.current}</p>
        <p class="section-label mt-2">Current Streak</p>
      </div>
      <div class="stat-card stat-orange">
        <p class="stat-value" style="color:var(--orange)">${streak.longest}</p>
        <p class="section-label mt-2">Best Streak</p>
      </div>
    </div>`;

    // ── Weekly Schedule ─────────────────────────────────────
    html += `<div class="content-card p-5 mb-4">
      <p class="section-label mb-3">Weekly Schedule</p>`;

    const allDays = [1,2,3,4,5,6,0];
    for (const dow of allDays) {
      const plan = data.weeklyPlan[dow];
      const exCount = (plan.mainExercises || []).length;
      html += `<div class="schedule-row">
        <div class="schedule-dot" style="background:${plan.themeColor}"></div>
        <div class="flex-1">
          <p class="text-sm font-bold">${plan.dayName}</p>
          <p class="text-[11px]" style="color:var(--text-muted)">${plan.label}</p>
        </div>
        <span class="text-[11px] font-semibold tabular-nums px-2.5 py-1 rounded-lg" style="background:var(--bg-input); color:var(--text-secondary)">${exCount}</span>
      </div>`;
    }
    html += `</div>`;

    document.getElementById("app-content").innerHTML = html;
  },

  // ══════════════════════════════════════════════════════════
  // TIMER Screen
  // ══════════════════════════════════════════════════════════
  renderTimer() {
    document.getElementById("header-title").textContent = "Timers";
    document.getElementById("header-subtitle").textContent = "";
    document.getElementById("header-actions").innerHTML = "";
    document.getElementById("section-pills").classList.add("hidden");
    document.documentElement.style.setProperty("--accent", "#6366f1");

    const settings = Store.getSettings();
    const deskRunning = DeskReminder.isRunning();

    let html = `
      <div class="content-card p-5 mb-4">
        <div class="flex items-center gap-2 mb-5">
          <svg class="w-5 h-5" style="color:var(--accent)" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <h3 class="font-extrabold text-base tracking-tight">Rest Timer</h3>
        </div>
        <div class="grid grid-cols-4 gap-2 mb-4">
          ${[30, 45, 60, 90].map(s => `
            <button onclick="App.startRestTimer(${s})" class="py-3.5 rounded-xl font-bold text-sm tabular-nums transition-all" style="background:var(--bg-input); color:var(--text-secondary); border:1px solid var(--border-subtle)">${s}s</button>
          `).join("")}
        </div>
        <div class="flex items-center gap-2">
          <input type="number" id="custom-timer" value="60" class="form-input tabular-nums text-sm flex-1" inputmode="numeric" min="5" max="600">
          <button onclick="App.startRestTimer(parseInt(document.getElementById('custom-timer').value)||60)" class="btn-accent text-sm px-6 py-3">Start</button>
        </div>
      </div>

      <div class="content-card p-5 mb-4">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <svg class="w-5 h-5" style="color:var(--green)" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
            <h3 class="font-extrabold text-base tracking-tight">Desk Break</h3>
          </div>
          ${deskRunning ? '<span class="w-2.5 h-2.5 rounded-full badge-pulse" style="background:var(--green)"></span>' : ''}
        </div>
        <p class="text-xs mb-4" style="color:var(--text-muted)">Reminds you every ${settings.deskReminderMin} min to stand and stretch</p>
        ${deskRunning
          ? `<div class="text-center mb-5 py-3 rounded-xl" style="background:var(--bg-input)">
              <p class="text-3xl font-extrabold tabular-nums" id="desk-countdown"></p>
              <p class="section-label mt-1">until next break</p>
            </div>
            <div class="flex gap-2">
              <button onclick="DeskReminder.snooze(10); UI.renderTimer()" class="flex-1 btn-secondary text-sm py-3">Snooze 10m</button>
              <button onclick="DeskReminder.stop(); UI.renderTimer()" class="flex-1 py-3 rounded-xl text-sm font-bold transition-all" style="background:var(--red-dim); color:var(--red); border:1px solid rgba(239,68,68,0.2)">Stop</button>
            </div>`
          : `<button onclick="App.startDeskReminder()" class="btn-accent w-full text-sm">Start Reminder</button>`
        }
      </div>

      <div class="content-card p-5">
        <p class="section-label mb-4">Settings</p>
        <label class="flex items-center justify-between py-3" style="border-bottom:1px solid var(--border-subtle)">
          <span class="text-sm font-medium">Timer sound</span>
          <input type="checkbox" ${settings.restTimerSound ? 'checked' : ''} onchange="Store.saveSetting('restTimerSound', this.checked)" class="set-check" style="width:22px;height:22px;border-radius:6px">
        </label>
        <label class="flex items-center justify-between py-3">
          <span class="text-sm font-medium">Desk interval</span>
          <select onchange="Store.saveSetting('deskReminderMin', parseInt(this.value))" class="form-input w-24 text-sm text-center py-2">
            ${[30, 45, 60, 90].map(m => `<option value="${m}" ${settings.deskReminderMin === m ? 'selected' : ''}>${m} min</option>`).join("")}
          </select>
        </label>
      </div>
    `;

    document.getElementById("app-content").innerHTML = html;
    if (deskRunning) this._updateDeskCountdown();
  },

  _updateDeskCountdown() {
    const el = document.getElementById("desk-countdown");
    if (!el || !DeskReminder.isRunning()) return;
    const ms = DeskReminder.getTimeUntilBreak();
    const min = Math.floor(ms / 60000);
    const sec = Math.floor((ms % 60000) / 1000);
    el.textContent = `${min}:${sec.toString().padStart(2, "0")}`;
    setTimeout(() => this._updateDeskCountdown(), 1000);
  },

  // ══════════════════════════════════════════════════════════
  // PROGRESS Screen
  // ══════════════════════════════════════════════════════════
  renderProgress() {
    document.getElementById("header-title").textContent = "Progress";
    document.getElementById("header-subtitle").textContent = "";
    document.getElementById("header-actions").innerHTML = "";
    document.getElementById("section-pills").classList.add("hidden");
    document.documentElement.style.setProperty("--accent", "#6366f1");

    const streak = Store.getStreak();
    const weightLog = Store.getWeightLog();
    const latestWeight = weightLog.length > 0 ? weightLog[weightLog.length - 1].weight : null;

    let html = "";

    // ── Stats Row ──────────────────────────────────────────
    html += `<div class="grid grid-cols-3 gap-3 mb-6">
      <div class="stat-card stat-accent">
        <p class="stat-value" style="color:var(--accent)">${streak.current}</p>
        <p class="section-label mt-2">Streak</p>
      </div>
      <div class="stat-card stat-green">
        <p class="stat-value" style="color:var(--green)">${latestWeight ? latestWeight + '<span class="text-sm font-semibold">kg</span>' : '—'}</p>
        <p class="section-label mt-2">Weight</p>
      </div>
      <div class="stat-card stat-orange">
        <p class="stat-value" style="color:var(--orange)">${streak.longest}</p>
        <p class="section-label mt-2">Best</p>
      </div>
    </div>`;

    // ── Charts ─────────────────────────────────────────────
    html += `<div class="content-card p-5 mb-4">
      <div class="flex items-center justify-between mb-4">
        <h3 class="font-extrabold text-sm tracking-tight">Body Weight</h3>
        <span class="section-label">Last 30 days</span>
      </div>
      <canvas id="weight-chart" class="chart-canvas"></canvas>
      <p id="weight-empty" class="hidden text-center text-sm py-10" style="color:var(--text-muted)">No weight data yet. Tap + on Today to log.</p>
    </div>`;

    html += `<div class="content-card p-5 mb-4">
      <div class="flex items-center justify-between mb-4">
        <h3 class="font-extrabold text-sm tracking-tight">Morning Stiffness</h3>
        <span class="section-label">Last 14 days</span>
      </div>
      <canvas id="stiffness-chart" class="chart-canvas"></canvas>
      <p id="stiffness-empty" class="hidden text-center text-sm py-10" style="color:var(--text-muted)">No stiffness data yet.</p>
    </div>`;

    html += `<div class="content-card p-5 mb-4">
      <div class="flex items-center justify-between mb-4">
        <h3 class="font-extrabold text-sm tracking-tight">Pain Level</h3>
        <span class="section-label">Last 14 days</span>
      </div>
      <canvas id="pain-chart" class="chart-canvas"></canvas>
      <p id="pain-empty" class="hidden text-center text-sm py-10" style="color:var(--text-muted)">No pain data yet.</p>
    </div>`;

    // ── Backup ──────────────────────────────────────────────
    html += `<div class="content-card p-5 mb-4">
      <p class="section-label mb-4">Data Backup</p>
      <div class="flex gap-2">
        <button onclick="UI.exportData()" class="flex-1 btn-secondary text-sm py-3">Export JSON</button>
        <label class="flex-1 btn-secondary text-sm py-3 text-center cursor-pointer">
          Import
          <input type="file" accept=".json" class="hidden" onchange="UI.importData(event)">
        </label>
      </div>
      <button onclick="UI.confirmReset()" class="w-full mt-3 py-3 rounded-xl text-sm font-bold transition-all" style="background:var(--red-dim); color:var(--red); border:1px solid rgba(239,68,68,0.15)">Reset Plan to Defaults</button>
    </div>`;

    document.getElementById("app-content").innerHTML = html;
    requestAnimationFrame(() => this._drawCharts());
  },

  _drawCharts() {
    const weightData = Store.getWeightLog(30);
    if (weightData.length > 0) {
      Charts.drawLineChart("weight-chart", weightData.map(w => ({ label: w.date.slice(5), value: w.weight })), { yLabel: "kg", decimals: 1, color: "#6366f1" });
    } else {
      const wc = document.getElementById("weight-chart"); if (wc) wc.classList.add("hidden");
      const we = document.getElementById("weight-empty"); if (we) we.classList.remove("hidden");
    }

    const stiffData = Store.getStiffnessLog(14);
    if (stiffData.length > 0) {
      Charts.drawBarChart("stiffness-chart", stiffData.map(s => ({ label: s.date.slice(5), value: s.minutes })), { yLabel: "min", threshold: 30, yMax: Math.max(60, ...stiffData.map(s => s.minutes)) });
    } else {
      const sc = document.getElementById("stiffness-chart"); if (sc) sc.classList.add("hidden");
      const se = document.getElementById("stiffness-empty"); if (se) se.classList.remove("hidden");
    }

    const painData = Store.getPainLog(14);
    if (painData.length > 0) {
      Charts.drawLineChart("pain-chart", painData.map(p => ({ label: p.date.slice(5), value: p.level })), { yLabel: "pain", yMin: 0, yMax: 10, color: "#ef4444", fillColor: "rgba(239, 68, 68, 0.08)" });
    } else {
      const pc = document.getElementById("pain-chart"); if (pc) pc.classList.add("hidden");
      const pe = document.getElementById("pain-empty"); if (pe) pe.classList.remove("hidden");
    }
  },

  exportData() {
    const json = Store.exportAll();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `fittrack-backup-${Store.todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      if (Store.importAll(e.target.result)) {
        alert("Data imported successfully!");
        location.reload();
      } else {
        alert("Import failed. Invalid backup file.");
      }
    };
    reader.readAsText(file);
  },

  confirmReset() {
    if (confirm("Reset exercise plan to defaults? Your tracking data, weight logs, and pain logs will be preserved.")) {
      Store.resetToDefaults();
      location.reload();
    }
  },

  // ══════════════════════════════════════════════════════════
  // SAFETY Screen
  // ══════════════════════════════════════════════════════════
  renderSafety() {
    document.getElementById("header-title").textContent = "Safety Guide";
    document.getElementById("header-subtitle").textContent = "";
    document.getElementById("header-actions").innerHTML = "";
    document.getElementById("section-pills").classList.add("hidden");
    document.documentElement.style.setProperty("--accent", "#6366f1");

    let html = `
      <!-- Red Flags -->
      <div class="safety-card safety-card-danger p-5 mb-4">
        <div class="flex items-center gap-2 mb-4">
          <svg class="w-5 h-5" style="color:var(--red)" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
          <h3 class="font-extrabold text-sm" style="color:var(--red)">Stop & See Doctor If...</h3>
        </div>
        <div class="space-y-3">
          ${RED_FLAGS.map(f => `
            <div class="flex items-start gap-3">
              <span class="mt-1.5 w-2 h-2 rounded-full flex-shrink-0" style="background:${f.urgency === 'emergency' ? 'var(--red)' : f.urgency === 'high' ? 'var(--orange)' : '#eab308'}"></span>
              <span class="text-[13px] leading-relaxed" style="color:var(--text-secondary)">${f.symptom}</span>
              ${f.urgency === 'emergency' ? '<span class="text-[9px] px-1.5 py-0.5 rounded-md font-extrabold flex-shrink-0" style="background:var(--red); color:white">ER</span>' : ''}
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Never Do -->
      <div class="mb-5">
        <p class="section-label mb-3">Never Do These Exercises</p>
        <div class="space-y-2">
          ${NEVER_DO_EXERCISES.map(e => `
            <div class="safety-card safety-card-danger p-4">
              <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style="background:var(--red-dim)">
                  <svg class="w-4 h-4" style="color:var(--red)" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"/></svg>
                </div>
                <div>
                  <p class="font-bold text-[13px]">${e.name}</p>
                  <p class="text-[11px] mt-0.5 leading-relaxed" style="color:var(--text-muted)">${e.reason}</p>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Heat Belt -->
      <div class="safety-card safety-card-warning p-5 mb-4">
        <div class="flex items-center gap-2 mb-4">
          <svg class="w-5 h-5" style="color:var(--orange)" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"/></svg>
          <h3 class="font-extrabold text-sm" style="color:var(--orange)">Heat Belt Protocol</h3>
        </div>
        <div class="space-y-3 mb-4">
          ${HEAT_BELT_PROTOCOL.schedule.map(s => `
            <div class="flex justify-between items-start gap-3">
              <div class="flex-1">
                <p class="text-[13px] font-semibold">${s.when}</p>
                <p class="text-[11px] mt-0.5" style="color:var(--text-muted)">${s.why}</p>
              </div>
              <span class="text-[10px] font-bold px-2.5 py-1 rounded-lg flex-shrink-0" style="background:${s.duration === 'DO NOT USE' ? 'var(--red-dim)' : 'var(--orange-dim)'}; color:${s.duration === 'DO NOT USE' ? 'var(--red)' : 'var(--orange)'}">${s.duration}</span>
            </div>
          `).join("")}
        </div>
        <div class="pt-4" style="border-top:1px solid var(--border-subtle)">
          <p class="section-label mb-2" style="color:var(--orange)">Rules</p>
          <ul class="space-y-1.5">
            ${HEAT_BELT_PROTOCOL.rules.map(r => `<li class="text-[12px] flex gap-2 leading-relaxed" style="color:var(--text-secondary)"><span style="color:var(--orange)">-</span>${r}</li>`).join("")}
          </ul>
        </div>
      </div>

      <!-- Medical -->
      <div class="safety-card safety-card-info p-5 mb-4">
        <div class="flex items-center gap-2 mb-4">
          <svg class="w-5 h-5" style="color:var(--accent)" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
          <h3 class="font-extrabold text-sm" style="color:var(--accent)">Medical Action Items</h3>
        </div>
        <div class="space-y-4">
          ${MEDICAL_ACTION_ITEMS.map(m => `
            <div class="flex gap-3">
              <div class="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style="background:var(--accent-glow)">
                <svg class="w-4 h-4" style="color:var(--accent)" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
              </div>
              <div>
                <p class="text-[13px] font-bold">${m.task}</p>
                <p class="text-[11px] mt-0.5" style="color:var(--text-muted)">${m.details}</p>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Gout -->
      <div class="content-card p-5 mb-4" style="border-left:3px solid var(--purple)">
        <div class="flex items-center gap-2 mb-4">
          <svg class="w-5 h-5" style="color:var(--purple)" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
          <h3 class="font-extrabold text-sm" style="color:var(--purple)">Gout Management</h3>
        </div>
        <ul class="space-y-2.5">
          <li class="text-[12px] flex gap-2 leading-relaxed" style="color:var(--text-secondary)"><span style="color:var(--purple)">-</span>Skip calf raises during any gout flare in feet/ankles</li>
          <li class="text-[12px] flex gap-2 leading-relaxed" style="color:var(--text-secondary)"><span style="color:var(--purple)">-</span>Skip badminton on Saturday if flare active</li>
          <li class="text-[12px] flex gap-2 leading-relaxed" style="color:var(--text-secondary)"><span style="color:var(--purple)">-</span>Use COLD (not heat) on affected gout joints</li>
          <li class="text-[12px] flex gap-2 leading-relaxed" style="color:var(--text-secondary)"><span style="color:var(--purple)">-</span>Drink 1L+ water during every gym session</li>
          <li class="text-[12px] flex gap-2 leading-relaxed" style="color:var(--text-secondary)"><span style="color:var(--purple)">-</span>Monitor uric acid levels regularly</li>
        </ul>
      </div>
    `;

    document.getElementById("app-content").innerHTML = html;
  }
};
