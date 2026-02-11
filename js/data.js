// ============================================================
// FitTrack — Exercise Library, Weekly Plan & Safety Data
// All default data seeded into localStorage on first launch
// ============================================================

const DEFAULT_EXERCISES = {
  // ── Morning / Rehab Exercises ─────────────────────────────
  "mckenzie-prone-lying": {
    id: "mckenzie-prone-lying",
    name: "McKenzie Prone Lying",
    sets: 1, reps: "2 min", restSeconds: 0,
    videoUrl: "https://www.spine-health.com/wellness/exercise/7-mckenzie-method-exercises-back-pain-and-sciatica",
    notes: "Lie face down, completely relax. Reverses overnight disc swelling.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["back"]
  },
  "mckenzie-press-up": {
    id: "mckenzie-press-up",
    name: "McKenzie Prone Press-Up",
    sets: 2, reps: "10", restSeconds: 30,
    videoUrl: "https://www.spine-health.com/wellness/exercise/7-mckenzie-method-exercises-back-pain-and-sciatica",
    notes: "Cobra position — press upper body up, keep hips on ground. #1 exercise for your back pain type.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["back"]
  },
  "cat-cow": {
    id: "cat-cow",
    name: "Cat-Cow Stretch",
    sets: 1, reps: "10 slow", restSeconds: 0,
    videoUrl: "https://www.muscleandstrength.com/exercises/cat-cow",
    notes: "On hands and knees, alternate arching and rounding spine slowly.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["back"]
  },
  "knee-to-chest": {
    id: "knee-to-chest",
    name: "Supine Knee-to-Chest",
    sets: 1, reps: "30 sec/side", restSeconds: 0,
    videoUrl: "https://www.muscleandstrength.com/exercises/lying-knee-to-chest-stretch",
    notes: "One leg at a time. Decompresses lower back.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["back", "hips"]
  },
  "half-kneeling-hip-flexor-stretch": {
    id: "half-kneeling-hip-flexor-stretch",
    name: "Half-Kneeling Hip Flexor Stretch",
    sets: 1, reps: "30 sec/side", restSeconds: 0,
    videoUrl: "https://www.muscleandstrength.com/exercises/half-kneeling-hip-flexor-stretch",
    notes: "Keep torso upright, tuck pelvis. Releases psoas shortened from sitting.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["hip flexors"]
  },
  "glute-bridge": {
    id: "glute-bridge",
    name: "Glute Bridge",
    sets: 3, reps: "15", restSeconds: 45,
    videoUrl: "https://www.muscleandstrength.com/exercises/glute-bridge.html",
    notes: "Squeeze glutes 3 sec at top. Reactivates glutes that 'forgot' how to fire.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["glutes", "hamstrings"]
  },
  "single-leg-glute-bridge": {
    id: "single-leg-glute-bridge",
    name: "Single-Leg Glute Bridge",
    sets: 2, reps: "8/side", restSeconds: 45,
    videoUrl: "https://www.muscleandstrength.com/exercises/single-leg-glute-bridge",
    notes: "One leg extended. Focus on glute contraction, not back arching.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["glutes"]
  },
  "pelvic-tilt": {
    id: "pelvic-tilt",
    name: "Pelvic Tilts",
    sets: 1, reps: "10", restSeconds: 0,
    videoUrl: "https://www.muscleandstrength.com/exercises/pelvic-tilt",
    notes: "Lying on mat, press lower back into floor.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["core"]
  },
  "dead-bug": {
    id: "dead-bug",
    name: "Dead Bugs",
    sets: 3, reps: "8-10/side", restSeconds: 45,
    videoUrl: "https://www.muscleandstrength.com/exercises/dead-bug",
    notes: "Press lower back into floor. Stop if back arches. Core anti-extension.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["core"]
  },
  "bird-dog": {
    id: "bird-dog",
    name: "Bird-Dog",
    sets: 3, reps: "8-10/side", restSeconds: 45,
    videoUrl: "https://www.muscleandstrength.com/exercises/bird-dog",
    notes: "Extend opposite arm and leg. Zero torso movement. Anti-rotation stability.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["core", "back"]
  },
  "mcgill-curl-up": {
    id: "mcgill-curl-up",
    name: "McGill Curl-Up",
    sets: 3, reps: "6-4-2 pyramid", restSeconds: 45,
    videoUrl: "https://www.muscleandstrength.com/exercises/mcgill-curl-up",
    notes: "NOT a crunch! Hands under lower back, lift head/shoulders 1-2 inches only. Hold 8 sec.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["core"]
  },
  "pallof-press": {
    id: "pallof-press",
    name: "Cable Pallof Press",
    sets: 3, reps: "10/side", restSeconds: 45,
    videoUrl: "https://www.muscleandstrength.com/exercises/pallof-press",
    notes: "Stand perpendicular to cable. Press arms forward, resist rotation. Hold 5 sec.",
    warnings: [],
    weightTracked: true,
    muscleGroups: ["core"]
  },
  "forearm-plank": {
    id: "forearm-plank",
    name: "Forearm Plank",
    sets: 3, reps: "20-30 sec", restSeconds: 45,
    videoUrl: "https://www.muscleandstrength.com/exercises/front-plank",
    notes: "Keep body straight. Don't sag hips or pike up.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["core"]
  },
  "side-plank": {
    id: "side-plank",
    name: "Side Plank (Modified)",
    sets: 2, reps: "15-20 sec/side", restSeconds: 45,
    videoUrl: "https://www.muscleandstrength.com/exercises/side-plank",
    notes: "Modified from knees if needed. Build up duration gradually.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["core", "obliques"]
  },
  "glute-bridge-march": {
    id: "glute-bridge-march",
    name: "Glute Bridge with March",
    sets: 2, reps: "10/side", restSeconds: 45,
    videoUrl: "https://www.muscleandstrength.com/exercises/glute-bridge.html",
    notes: "Hold bridge position, alternate lifting knees. Maintain level hips.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["glutes", "core"]
  },

  // ── Stretches ─────────────────────────────────────────────
  "piriformis-stretch": {
    id: "piriformis-stretch",
    name: "Supine Piriformis Stretch (Figure-4)",
    sets: 2, reps: "30 sec/side", restSeconds: 0,
    videoUrl: "https://www.muscleandstrength.com/exercises/supine-piriformis-stretch",
    notes: "Cross ankle over opposite knee, pull thigh to chest. Releases muscle causing left leg pain.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["glutes", "hips"]
  },
  "hamstring-wall-stretch": {
    id: "hamstring-wall-stretch",
    name: "Supine Hamstring Wall Stretch",
    sets: 2, reps: "30 sec/side", restSeconds: 0,
    videoUrl: "https://www.muscleandstrength.com/exercises/supine-hamstring-stretch",
    notes: "NEVER bend forward to stretch hamstrings! Use wall only. Back stays flat.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["hamstrings"]
  },
  "supine-spinal-twist": {
    id: "supine-spinal-twist",
    name: "Supine Spinal Twist",
    sets: 1, reps: "30 sec/side", restSeconds: 0,
    videoUrl: "https://www.muscleandstrength.com/exercises/supine-spinal-twist",
    notes: "Gentle rotation to release tension. Keep shoulders flat on floor.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["back"]
  },
  "childs-pose": {
    id: "childs-pose",
    name: "Child's Pose",
    sets: 1, reps: "45 sec", restSeconds: 0,
    videoUrl: "https://www.muscleandstrength.com/exercises/childs-pose",
    notes: "Full back decompression. Breathe deeply.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["back"]
  },
  "knees-to-chest-both": {
    id: "knees-to-chest-both",
    name: "Knees-to-Chest (Both Knees)",
    sets: 1, reps: "30 sec", restSeconds: 0,
    videoUrl: "https://www.muscleandstrength.com/exercises/lying-knee-to-chest-stretch",
    notes: "Both knees to chest. Final decompression.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["back", "hips"]
  },
  "deep-breathing": {
    id: "deep-breathing",
    name: "Deep Belly Breathing",
    sets: 1, reps: "1 min", restSeconds: 0,
    videoUrl: "https://www.youtube.com/watch?v=UB3tSaiEbNY",
    notes: "4 sec inhale, 6 sec exhale. Activates parasympathetic recovery.",
    warnings: [],
    weightTracked: false,
    muscleGroups: []
  },
  "deep-breathing-478": {
    id: "deep-breathing-478",
    name: "Deep Breathing (4-7-8 Pattern)",
    sets: 1, reps: "1 min", restSeconds: 0,
    videoUrl: "https://www.youtube.com/watch?v=PmBYdfv5RSk",
    notes: "Inhale 4 sec, hold 7 sec, exhale 8 sec. Promotes sleep.",
    warnings: [],
    weightTracked: false,
    muscleGroups: []
  },

  // ── Warm-up Exercises ─────────────────────────────────────
  "recumbent-bike": {
    id: "recumbent-bike",
    name: "Recumbent Bike",
    sets: 1, reps: "4 min", restSeconds: 0,
    videoUrl: "https://www.youtube.com/watch?v=XLfMHJDqNCk",
    notes: "Easy pace. Back supported — excellent for spine health.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["cardio"]
  },
  "arm-circles": {
    id: "arm-circles",
    name: "Arm Circles + Shoulder Pass-throughs",
    sets: 1, reps: "30 sec each", restSeconds: 0,
    videoUrl: "https://www.youtube.com/watch?v=cJW1JzIRQC0",
    notes: "Simple circular motions to warm up shoulders.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["shoulders"]
  },

  // ── Day 1: Upper Body Push ────────────────────────────────
  "seated-chest-press": {
    id: "seated-chest-press",
    name: "Seated Machine Chest Press",
    sets: 3, reps: "12-15", restSeconds: 60,
    videoUrl: "https://www.muscleandstrength.com/exercises/machine-bench-press.html",
    notes: "Keep back against pad. Controlled movement.",
    warnings: [],
    weightTracked: true,
    muscleGroups: ["chest", "triceps"]
  },
  "cable-chest-flyes": {
    id: "cable-chest-flyes",
    name: "Cable Chest Flyes (Mid-Pulley)",
    sets: 3, reps: "12-15", restSeconds: 60,
    videoUrl: "https://www.muscleandstrength.com/exercises/cable-crossovers.html",
    notes: "Controlled squeeze at the center.",
    warnings: [],
    weightTracked: true,
    muscleGroups: ["chest"]
  },
  "seated-shoulder-press": {
    id: "seated-shoulder-press",
    name: "Seated Machine Shoulder Press",
    sets: 3, reps: "12-15", restSeconds: 60,
    videoUrl: "https://www.muscleandstrength.com/exercises/machine-shoulder-press.html",
    notes: "Seated with back support to prevent lumbar hyperextension.",
    warnings: [],
    weightTracked: true,
    muscleGroups: ["shoulders"]
  },
  "cable-lateral-raise": {
    id: "cable-lateral-raise",
    name: "Cable Lateral Raises",
    sets: 3, reps: "12-15", restSeconds: 45,
    videoUrl: "https://www.muscleandstrength.com/exercises/one-arm-cable-lateral-raise.html",
    notes: "Light weight, focus on mind-muscle connection.",
    warnings: [],
    weightTracked: true,
    muscleGroups: ["shoulders"]
  },
  "cable-tricep-pushdown": {
    id: "cable-tricep-pushdown",
    name: "Cable Tricep Pushdowns (Rope)",
    sets: 3, reps: "12-15", restSeconds: 45,
    videoUrl: "https://www.muscleandstrength.com/exercises/tricep-rope-pushdown.html",
    notes: "Keep elbows pinned to sides.",
    warnings: [],
    weightTracked: true,
    muscleGroups: ["triceps"]
  },

  // ── Day 2: Lower Body ─────────────────────────────────────
  "wall-sit": {
    id: "wall-sit",
    name: "Wall Sit",
    sets: 3, reps: "20-30 sec", restSeconds: 60,
    videoUrl: "https://www.muscleandstrength.com/exercises/wall-sit",
    notes: "Back flat against wall. Thighs parallel to floor. Spine-safe quad work.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["quads"]
  },
  "seated-leg-curl": {
    id: "seated-leg-curl",
    name: "Seated Leg Curl",
    sets: 3, reps: "12-15", restSeconds: 60,
    videoUrl: "https://www.muscleandstrength.com/exercises/seated-leg-curl.html",
    notes: "Controlled eccentric (slow on the way back).",
    warnings: [],
    weightTracked: true,
    muscleGroups: ["hamstrings"]
  },
  "seated-leg-extension": {
    id: "seated-leg-extension",
    name: "Seated Leg Extension",
    sets: 3, reps: "12-15", restSeconds: 60,
    videoUrl: "https://www.muscleandstrength.com/exercises/leg-extension.html",
    notes: "Don't lock out at top. Controlled movement.",
    warnings: [],
    weightTracked: true,
    muscleGroups: ["quads"]
  },
  "hip-abduction": {
    id: "hip-abduction",
    name: "Seated Hip Abduction",
    sets: 3, reps: "15", restSeconds: 45,
    videoUrl: "https://www.muscleandstrength.com/exercises/hip-abduction-machine.html",
    notes: "Strengthens gluteus medius — key for pelvic stability.",
    warnings: [],
    weightTracked: true,
    muscleGroups: ["glutes"]
  },
  "hip-adduction": {
    id: "hip-adduction",
    name: "Seated Hip Adduction",
    sets: 3, reps: "15", restSeconds: 45,
    videoUrl: "https://www.muscleandstrength.com/exercises/hip-adduction-machine.html",
    notes: "Controlled squeeze.",
    warnings: [],
    weightTracked: true,
    muscleGroups: ["adductors"]
  },
  "seated-calf-raise": {
    id: "seated-calf-raise",
    name: "Seated Calf Raise",
    sets: 2, reps: "15-20", restSeconds: 45,
    videoUrl: "https://www.muscleandstrength.com/exercises/seated-calf-raise.html",
    notes: "SKIP during any gout flare in feet/ankles!",
    warnings: ["gout"],
    weightTracked: true,
    muscleGroups: ["calves"]
  },

  // ── Day 3: Cardio Machines ────────────────────────────────
  "treadmill-walk": {
    id: "treadmill-walk",
    name: "Treadmill Walk",
    sets: 1, reps: "5 min @ 3.5 mph", restSeconds: 0,
    videoUrl: "https://www.youtube.com/watch?v=njeZ29umqVE",
    notes: "FLAT, no incline. Walking is safe and therapeutic. NO jogging yet.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["cardio"]
  },
  "elliptical": {
    id: "elliptical",
    name: "Elliptical",
    sets: 1, reps: "5 min moderate", restSeconds: 0,
    videoUrl: "https://www.youtube.com/watch?v=FhRiOyPKnFc",
    notes: "No ground impact — feet stay on pedals. Great for back pain.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["cardio"]
  },

  // ── Day 4: Upper Body Pull ────────────────────────────────
  "lat-pulldown": {
    id: "lat-pulldown",
    name: "Lat Pulldown (Wide Grip)",
    sets: 3, reps: "12-15", restSeconds: 60,
    videoUrl: "https://www.muscleandstrength.com/exercises/lat-pull-down.html",
    notes: "Pull to front of chest — NEVER behind neck.",
    warnings: [],
    weightTracked: true,
    muscleGroups: ["back", "biceps"]
  },
  "seated-cable-row": {
    id: "seated-cable-row",
    name: "Seated Cable Row (V-Grip)",
    sets: 3, reps: "12-15", restSeconds: 60,
    videoUrl: "https://www.muscleandstrength.com/exercises/seated-row.html",
    notes: "Keep chest up. Squeeze shoulder blades together.",
    warnings: [],
    weightTracked: true,
    muscleGroups: ["back", "biceps"]
  },
  "cable-face-pull": {
    id: "cable-face-pull",
    name: "Cable Face Pulls (Rope)",
    sets: 3, reps: "15", restSeconds: 45,
    videoUrl: "https://www.muscleandstrength.com/exercises/cable-face-pull",
    notes: "Pull rope to face level. Excellent for posture correction.",
    warnings: [],
    weightTracked: true,
    muscleGroups: ["rear delts", "upper back"]
  },
  "single-arm-cable-row": {
    id: "single-arm-cable-row",
    name: "Single-Arm Cable Row",
    sets: 3, reps: "12/side", restSeconds: 45,
    videoUrl: "https://fitbod.me/exercises/single-arm-cable-row",
    notes: "One arm at a time for balanced development.",
    warnings: [],
    weightTracked: true,
    muscleGroups: ["back"]
  },
  "machine-bicep-curl": {
    id: "machine-bicep-curl",
    name: "Machine Bicep Curl",
    sets: 3, reps: "12-15", restSeconds: 45,
    videoUrl: "https://www.muscleandstrength.com/exercises/bicep-machine-curl.html",
    notes: "Controlled movement. Full range of motion.",
    warnings: [],
    weightTracked: true,
    muscleGroups: ["biceps"]
  },
  "cable-hammer-curl": {
    id: "cable-hammer-curl",
    name: "Cable Hammer Curls (Rope)",
    sets: 2, reps: "12-15", restSeconds: 45,
    videoUrl: "https://www.muscleandstrength.com/exercises/rope-cable-curl.html",
    notes: "Neutral grip with rope attachment.",
    warnings: [],
    weightTracked: true,
    muscleGroups: ["biceps", "forearms"]
  },

  // ── Desk Routine ──────────────────────────────────────────
  "standing-back-extension": {
    id: "standing-back-extension",
    name: "Standing Back Extension",
    sets: 1, reps: "10 reps", restSeconds: 0,
    videoUrl: "https://www.youtube.com/watch?v=Ms-dXtOaWMk",
    notes: "Hands on lower back, gently lean backwards 15-20 degrees. Hold 2 sec. Standing McKenzie.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["back"]
  },
  "standing-hip-flexor-stretch": {
    id: "standing-hip-flexor-stretch",
    name: "Standing Hip Flexor Stretch",
    sets: 1, reps: "20 sec/side", restSeconds: 0,
    videoUrl: "https://www.youtube.com/watch?v=YQmpO9VT2go",
    notes: "Step one foot back in lunge position, tuck pelvis, feel stretch in front of hip.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["hip flexors"]
  },
  "seated-spinal-twist": {
    id: "seated-spinal-twist",
    name: "Seated Spinal Twist",
    sets: 1, reps: "15 sec/side", restSeconds: 0,
    videoUrl: "https://www.youtube.com/watch?v=V9xEDlOBj4Y",
    notes: "Sit upright, twist torso and hold chair armrest.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["back"]
  },
  "shoulder-blade-squeeze": {
    id: "shoulder-blade-squeeze",
    name: "Shoulder Blade Squeeze",
    sets: 1, reps: "10 reps", restSeconds: 0,
    videoUrl: "https://www.youtube.com/watch?v=fmLCPFQ-Mkg",
    notes: "Pull shoulder blades together, hold 3 sec. Fights desk posture.",
    warnings: [],
    weightTracked: false,
    muscleGroups: ["upper back"]
  }
};

// ============================================================
// SHARED ROUTINES — Used across multiple days
// ============================================================

const DEFAULT_SHARED_ROUTINES = {
  morning: [
    { exerciseId: "mckenzie-prone-lying", setsOverride: 1, repsOverride: "2 min" },
    { exerciseId: "mckenzie-press-up", setsOverride: 1, repsOverride: "10 reps" },
    { exerciseId: "cat-cow", setsOverride: 1, repsOverride: "10 slow" },
    { exerciseId: "knee-to-chest", setsOverride: 1, repsOverride: "30 sec/side" },
    { exerciseId: "half-kneeling-hip-flexor-stretch", setsOverride: 1, repsOverride: "30 sec/side" },
    { exerciseId: "glute-bridge", setsOverride: 1, repsOverride: "10 reps" }
  ],
  warmup: [
    { exerciseId: "recumbent-bike", setsOverride: 1, repsOverride: "4 min easy" },
    { exerciseId: "cat-cow", setsOverride: 1, repsOverride: "10 reps" },
    { exerciseId: "mckenzie-press-up", setsOverride: 1, repsOverride: "5 reps" },
    { exerciseId: "pelvic-tilt", setsOverride: 1, repsOverride: "10 reps" },
    { exerciseId: "half-kneeling-hip-flexor-stretch", setsOverride: 1, repsOverride: "30 sec/side" },
    { exerciseId: "glute-bridge", setsOverride: 1, repsOverride: "10 reps" },
    { exerciseId: "arm-circles", setsOverride: 1, repsOverride: "30 sec each" }
  ],
  cooldown: [
    { exerciseId: "mckenzie-press-up", setsOverride: 1, repsOverride: "10 reps" },
    { exerciseId: "piriformis-stretch", setsOverride: 2, repsOverride: "30 sec/side" },
    { exerciseId: "hamstring-wall-stretch", setsOverride: 2, repsOverride: "30 sec/side" },
    { exerciseId: "half-kneeling-hip-flexor-stretch", setsOverride: 2, repsOverride: "30 sec/side" },
    { exerciseId: "supine-spinal-twist", setsOverride: 1, repsOverride: "30 sec/side" },
    { exerciseId: "childs-pose", setsOverride: 1, repsOverride: "45 sec" },
    { exerciseId: "knees-to-chest-both", setsOverride: 1, repsOverride: "30 sec" },
    { exerciseId: "deep-breathing", setsOverride: 1, repsOverride: "1 min" }
  ],
  evening: [
    { exerciseId: "mckenzie-press-up", setsOverride: 1, repsOverride: "10 reps" },
    { exerciseId: "cat-cow", setsOverride: 1, repsOverride: "10 slow" },
    { exerciseId: "piriformis-stretch", setsOverride: 1, repsOverride: "30 sec/side" },
    { exerciseId: "hamstring-wall-stretch", setsOverride: 1, repsOverride: "30 sec/side" },
    { exerciseId: "half-kneeling-hip-flexor-stretch", setsOverride: 1, repsOverride: "30 sec/side" },
    { exerciseId: "knee-to-chest", setsOverride: 1, repsOverride: "30 sec both" },
    { exerciseId: "supine-spinal-twist", setsOverride: 1, repsOverride: "20 sec/side" },
    { exerciseId: "childs-pose", setsOverride: 1, repsOverride: "45 sec" },
    { exerciseId: "deep-breathing-478", setsOverride: 1, repsOverride: "1 min" }
  ],
  desk: [
    { exerciseId: "standing-back-extension", setsOverride: 1, repsOverride: "10 reps" },
    { exerciseId: "standing-hip-flexor-stretch", setsOverride: 1, repsOverride: "20 sec/side" },
    { exerciseId: "seated-spinal-twist", setsOverride: 1, repsOverride: "15 sec/side" },
    { exerciseId: "shoulder-blade-squeeze", setsOverride: 1, repsOverride: "10 reps" }
  ]
};

// ============================================================
// WEEKLY PLAN — 7-day cycle
// ============================================================

const DEFAULT_WEEKLY_PLAN = {
  0: { // Sunday
    dayName: "Sunday",
    label: "Rest & Recovery",
    theme: "rest",
    themeColor: "#6b7280",
    sections: ["morning", "evening"],
    mainExercises: [],
    cardio: null
  },
  1: { // Monday
    dayName: "Monday",
    label: "Upper Body Push + Core",
    theme: "push",
    themeColor: "#3b82f6",
    sections: ["morning", "warmup", "main", "cooldown", "evening"],
    mainExercises: [
      { exerciseId: "seated-chest-press" },
      { exerciseId: "cable-chest-flyes" },
      { exerciseId: "seated-shoulder-press" },
      { exerciseId: "cable-lateral-raise" },
      { exerciseId: "cable-tricep-pushdown" },
      { exerciseId: "dead-bug" },
      { exerciseId: "bird-dog" }
    ],
    cardio: { exerciseId: "elliptical", repsOverride: "8 min moderate" }
  },
  2: { // Tuesday
    dayName: "Tuesday",
    label: "Lower Body (Back-Safe)",
    theme: "legs",
    themeColor: "#ef4444",
    sections: ["morning", "warmup", "main", "cooldown", "evening"],
    mainExercises: [
      { exerciseId: "wall-sit" },
      { exerciseId: "seated-leg-curl" },
      { exerciseId: "seated-leg-extension" },
      { exerciseId: "hip-abduction" },
      { exerciseId: "hip-adduction" },
      { exerciseId: "glute-bridge", setsOverride: 3, repsOverride: "15" },
      { exerciseId: "single-leg-glute-bridge" },
      { exerciseId: "seated-calf-raise" }
    ],
    cardio: { exerciseId: "recumbent-bike", repsOverride: "10 min" }
  },
  3: { // Wednesday
    dayName: "Wednesday",
    label: "Cardio + Core Rehab",
    theme: "cardio",
    themeColor: "#22c55e",
    sections: ["morning", "warmup", "main", "cooldown", "evening"],
    mainExercises: [
      { exerciseId: "mckenzie-press-up", setsOverride: 2, repsOverride: "10" },
      { exerciseId: "dead-bug", setsOverride: 3, repsOverride: "10/side" },
      { exerciseId: "bird-dog", setsOverride: 3, repsOverride: "10/side" },
      { exerciseId: "pallof-press" },
      { exerciseId: "mcgill-curl-up" },
      { exerciseId: "forearm-plank" },
      { exerciseId: "side-plank" },
      { exerciseId: "glute-bridge-march" }
    ],
    cardio: null,
    cardioBlock: [
      { exerciseId: "recumbent-bike", repsOverride: "3 min warm-up" },
      { exerciseId: "treadmill-walk", repsOverride: "5 min @ 3.5 mph FLAT" },
      { exerciseId: "recumbent-bike", repsOverride: "2 min recovery" },
      { exerciseId: "elliptical", repsOverride: "5 min moderate" },
      { exerciseId: "recumbent-bike", repsOverride: "2 min recovery" },
      { exerciseId: "recumbent-bike", repsOverride: "3 min cool-down" }
    ]
  },
  4: { // Thursday
    dayName: "Thursday",
    label: "Upper Body Pull",
    theme: "pull",
    themeColor: "#a855f7",
    sections: ["morning", "warmup", "main", "cooldown", "evening"],
    mainExercises: [
      { exerciseId: "lat-pulldown" },
      { exerciseId: "seated-cable-row" },
      { exerciseId: "cable-face-pull" },
      { exerciseId: "single-arm-cable-row" },
      { exerciseId: "machine-bicep-curl" },
      { exerciseId: "cable-hammer-curl" }
    ],
    cardio: { exerciseId: "elliptical", repsOverride: "8 min moderate" }
  },
  5: { // Friday
    dayName: "Friday",
    label: "Full-Body Circuit + Cardio",
    theme: "circuit",
    themeColor: "#eab308",
    sections: ["morning", "warmup", "main", "cooldown", "evening"],
    mainExercises: [
      { exerciseId: "wall-sit", repsOverride: "20 sec" },
      { exerciseId: "seated-chest-press", repsOverride: "12" },
      { exerciseId: "seated-cable-row", repsOverride: "12" },
      { exerciseId: "seated-leg-curl", repsOverride: "12" },
      { exerciseId: "pallof-press", repsOverride: "10/side" },
      { exerciseId: "dead-bug", repsOverride: "8/side" }
    ],
    mainNote: "Circuit — Do 3 Rounds (90 sec rest between rounds)",
    cardio: null,
    cardioBlock: [
      { exerciseId: "treadmill-walk", repsOverride: "5 min @ 3.5 mph" },
      { exerciseId: "elliptical", repsOverride: "5 min" },
      { exerciseId: "recumbent-bike", repsOverride: "5 min" }
    ]
  },
  6: { // Saturday
    dayName: "Saturday",
    label: "Badminton",
    theme: "sport",
    themeColor: "#f97316",
    sections: ["morning", "warmup", "cooldown", "evening"],
    mainExercises: [],
    mainNote: "Warm up 10 min, wear cushioned shoes, drink 1L+ water. Skip if gout flare.",
    cardio: null
  }
};

// ============================================================
// SAFETY DATA
// ============================================================

const NEVER_DO_EXERCISES = [
  { name: "Deadlifts", reason: "Combines heavy load with spinal flexion — up to 10x bodyweight compression at L3-L4.", icon: "ban" },
  { name: "Leg Press", reason: "Bottom position rounds lower back under load, replicating disc herniation mechanism.", icon: "ban" },
  { name: "Sit-ups / Crunches", reason: "Repetitive spinal flexion causes disc damage. Use McGill curl-up instead.", icon: "ban" },
  { name: "Russian Twists", reason: "Flexion + rotation = worst loading pattern for discs.", icon: "ban" },
  { name: "Bent-Over Barbell Rows", reason: "Sustained lumbar flexion under load.", icon: "ban" },
  { name: "Good Mornings", reason: "Forward bending with weight on shoulders.", icon: "ban" },
  { name: "Toe Touches (Standing)", reason: "Never stretch by bending forward! Use wall stretches instead.", icon: "ban" },
  { name: "Treadmill Jogging", reason: "280kg impact per stride at 93kg bodyweight. Walk only for now.", icon: "ban" },
  { name: "Behind-Neck Pulldown", reason: "Dangerous for neck and shoulders.", icon: "ban" },
  { name: "Hyperextensions (Roman Chair)", reason: "Too much extension under load for your current condition.", icon: "ban" }
];

const RED_FLAGS = [
  { symptom: "Numbness or tingling in leg, foot, or groin", urgency: "high" },
  { symptom: "Sharp, shooting, or electric-shock pain down the leg", urgency: "high" },
  { symptom: "Weakness in foot (can't lift toes or walk on heels)", urgency: "high" },
  { symptom: "Any change in bladder or bowel control", urgency: "emergency" },
  { symptom: "Pain that wakes you from sleep and doesn't improve with position changes", urgency: "high" },
  { symptom: "Bilateral leg symptoms (both legs)", urgency: "high" },
  { symptom: "Swelling, redness, or heat in big toe joint (gout flare)", urgency: "medium" },
  { symptom: "Morning stiffness lasting more than 60 minutes", urgency: "medium" }
];

const HEAT_BELT_PROTOCOL = {
  schedule: [
    { when: "Morning (before stretching)", duration: "15 min", why: "Reduces overnight stiffness; makes stretches more effective" },
    { when: "Before gym", duration: "10-15 min", why: "Warms muscles, increases flexibility, reduces injury risk" },
    { when: "During desk work (if stiff)", duration: "15-20 min", why: "Maintains blood flow during prolonged sitting" },
    { when: "Evening (before stretching)", duration: "15 min", why: "Prepares muscles for evening stretch routine" },
    { when: "During gout flare", duration: "DO NOT USE", why: "Use COLD for gout flares, HEAT for back only" }
  ],
  rules: [
    "Maximum 20 minutes per session",
    "Always on medium heat, never maximum",
    "Never sleep with it on",
    "Place a thin cloth between belt and skin if it gets too hot",
    "Best results: heat THEN stretch (not just heat alone)"
  ]
};

const MEDICAL_ACTION_ITEMS = [
  { task: "Book GP appointment", details: "Request: HLA-B27, CRP, ESR, Uric Acid, CBC, Vitamin D blood tests" },
  { task: "Book physiotherapist", details: "Show them your plan; they'll validate and customize further" },
  { task: "Track morning stiffness daily", details: "Note how many minutes it takes to feel normal after waking" },
  { task: "Monitor left leg", details: "If numbness/tingling/shooting pain ever starts, see doctor immediately" }
];

const SECTION_META = {
  morning:  { name: "Morning Routine",     icon: "sun",      duration: "10 min" },
  warmup:   { name: "Gym Warm-up",         icon: "flame",    duration: "10 min" },
  main:     { name: "Main Workout",        icon: "dumbbell", duration: "35-40 min" },
  cooldown: { name: "Cool-down Stretches", icon: "wind",     duration: "10 min" },
  evening:  { name: "Evening Routine",     icon: "moon",     duration: "10 min" }
};

// ============================================================
// MUSCLE GROUP ICONS — Inline SVGs for exercise identification
// ============================================================

const MUSCLE_ICONS = {
  chest: {
    color: "#6366f1",
    bg: "rgba(99, 102, 241, 0.12)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 9c0-1 1.5-3 6-3s6 2 6 3c0 2-2 5-6 4S6 11 6 9z"/><line x1="12" y1="6" x2="12" y2="17"/><path d="M8 15c1.5 1 2.5 1.5 4 1.5s2.5-.5 4-1.5"/></svg>`
  },
  back: {
    color: "#8b5cf6",
    bg: "rgba(139, 92, 246, 0.12)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 4c-1 0-2 1-2 3v10c0 2 1 3 2 3s2-1 2-3V7c0-2-1-3-2-3z"/><path d="M8 8c-1 .5-2 2-2 4s1 3.5 2 4"/><path d="M16 8c1 .5 2 2 2 4s-1 3.5-2 4"/></svg>`
  },
  shoulders: {
    color: "#06b6d4",
    bg: "rgba(6, 182, 212, 0.12)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="10" r="3"/><path d="M6 14c0-3 2.5-5 6-5s6 2 6 5"/><path d="M4 13c0-2 1-4 3-5"/><path d="M20 13c0-2-1-4-3-5"/></svg>`
  },
  biceps: {
    color: "#f59e0b",
    bg: "rgba(245, 158, 11, 0.12)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M7 18V8c0-2 1-4 3-4"/><path d="M7 8c-1 0-2 1-2 2v2c0 1 1 2 2 2"/><path d="M10 4c2 0 3 2 3 4v3c0 2-1.5 3-3 3"/><circle cx="9" cy="9" r="2"/></svg>`
  },
  triceps: {
    color: "#f97316",
    bg: "rgba(249, 115, 22, 0.12)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M14 5c1 0 3 1 3 4v5c0 2-1 4-3 4"/><path d="M14 18v-3"/><path d="M17 9c1 0 2 .5 2 2s-1 2-2 2"/><line x1="14" y1="5" x2="14" y2="8"/></svg>`
  },
  core: {
    color: "#22c55e",
    bg: "rgba(34, 197, 94, 0.12)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="7" y="5" width="10" height="14" rx="2"/><line x1="12" y1="5" x2="12" y2="19"/><line x1="7" y1="9" x2="17" y2="9"/><line x1="7" y1="12" x2="17" y2="12"/><line x1="7" y1="15" x2="17" y2="15"/></svg>`
  },
  quads: {
    color: "#ef4444",
    bg: "rgba(239, 68, 68, 0.12)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 4v4c0 2-.5 4-1 6l-1 6"/><path d="M15 4v4c0 2 .5 4 1 6l1 6"/><path d="M9 4h6"/><path d="M8 12h8"/></svg>`
  },
  hamstrings: {
    color: "#ec4899",
    bg: "rgba(236, 72, 153, 0.12)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 4v16"/><path d="M15 4v16"/><path d="M9 4c1 0 3 0 6 0"/><path d="M9 10c2 1 4 1 6 0"/><path d="M9 16c2 1 4 1 6 0"/></svg>`
  },
  glutes: {
    color: "#f43f5e",
    bg: "rgba(244, 63, 94, 0.12)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 10c0-3 2.5-5 6-5s6 2 6 5c0 4-2 8-6 8s-6-4-6-8z"/><path d="M12 5v13"/></svg>`
  },
  calves: {
    color: "#a855f7",
    bg: "rgba(168, 85, 247, 0.12)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M10 4c-1 3-2 6-2 9 0 2 .5 4 1 7"/><path d="M14 4c1 3 2 6 2 9 0 2-.5 4-1 7"/><path d="M10 11c1.5 1 2.5 1 4 0"/></svg>`
  },
  cardio: {
    color: "#ef4444",
    bg: "rgba(239, 68, 68, 0.12)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 21C12 21 4 15 4 9.5C4 6.5 6.5 4 9 4c1.5 0 2.5.5 3 2 .5-1.5 1.5-2 3-2 2.5 0 5 2.5 5 5.5C20 15 12 21 12 21z"/></svg>`
  },
  "hip flexors": {
    color: "#14b8a6",
    bg: "rgba(20, 184, 166, 0.12)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="5" r="2"/><path d="M12 7v5"/><path d="M12 12l-4 7"/><path d="M12 12l4 3v4"/><path d="M8 10h8"/></svg>`
  },
  hips: {
    color: "#14b8a6",
    bg: "rgba(20, 184, 166, 0.12)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="5" r="2"/><path d="M12 7v5"/><path d="M12 12l-4 7"/><path d="M12 12l4 3v4"/><path d="M8 10h8"/></svg>`
  },
  forearms: {
    color: "#f59e0b",
    bg: "rgba(245, 158, 11, 0.12)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M7 18V8c0-2 1-4 3-4"/><path d="M7 8c-1 0-2 1-2 2v2c0 1 1 2 2 2"/><path d="M10 4c2 0 3 2 3 4v3c0 2-1.5 3-3 3"/><circle cx="9" cy="9" r="2"/></svg>`
  },
  obliques: {
    color: "#22c55e",
    bg: "rgba(34, 197, 94, 0.12)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="7" y="5" width="10" height="14" rx="2"/><line x1="12" y1="5" x2="12" y2="19"/><line x1="7" y1="9" x2="17" y2="9"/><line x1="7" y1="12" x2="17" y2="12"/><line x1="7" y1="15" x2="17" y2="15"/></svg>`
  },
  "rear delts": {
    color: "#06b6d4",
    bg: "rgba(6, 182, 212, 0.12)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="10" r="3"/><path d="M6 14c0-3 2.5-5 6-5s6 2 6 5"/><path d="M4 13c0-2 1-4 3-5"/><path d="M20 13c0-2-1-4-3-5"/></svg>`
  },
  "upper back": {
    color: "#8b5cf6",
    bg: "rgba(139, 92, 246, 0.12)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 4c-1 0-2 1-2 3v10c0 2 1 3 2 3s2-1 2-3V7c0-2-1-3-2-3z"/><path d="M8 8c-1 .5-2 2-2 4s1 3.5 2 4"/><path d="M16 8c1 .5 2 2 2 4s-1 3.5-2 4"/></svg>`
  },
  adductors: {
    color: "#ec4899",
    bg: "rgba(236, 72, 153, 0.12)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 4v16"/><path d="M15 4v16"/><path d="M9 4c1 0 3 0 6 0"/><path d="M9 10c2 1 4 1 6 0"/><path d="M9 16c2 1 4 1 6 0"/></svg>`
  }
};

// Get muscle icon for an exercise (uses first muscle group)
function getMuscleIcon(muscleGroups) {
  if (!muscleGroups || muscleGroups.length === 0) {
    return MUSCLE_ICONS.core; // default
  }
  return MUSCLE_ICONS[muscleGroups[0]] || MUSCLE_ICONS.core;
}
