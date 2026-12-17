(() => {
  "use strict";

  const TOTAL_DURATION = 56.7;

  const SCENES = [
    { id: 0, title: "Scene 1: In the Air", emoji: "☁️", startCue: 0 },
    { id: 1, title: "Scene 2: In the Water", emoji: "🌊", startCue: 5 },
    { id: 2, title: "Scene 3: On Land", emoji: "🌿", startCue: 8 },
    { id: 3, title: "Story Quiz Time!", emoji: "⭐", startCue: null }
  ];

  // Story cues synchronized with story_audio.mp3 (56.633s)
  const CUES = [
    {
      id: 0,
      scene: 0,
      start: 0.0,
      end: 3.0,
      parts: [{ text: "The flying golden flower." }]
    },
    {
      id: 1,
      scene: 0,
      start: 3.0,
      end: 9.0,
      parts: [
        { text: "One breezy morning, a strong wind blows a little bee's favorite golden flower " },
        { text: "in the air", vocab: { category: "habitat", key: "air", tip: "Habitat: in the air (di udara)" } },
        { text: "." }
      ]
    },
    {
      id: 2,
      scene: 0,
      start: 9.0,
      end: 14.0,
      parts: [
        { text: "The bee, with her " },
        { text: "yellow and black stripes", vocab: { category: "body", key: "stripes", tip: "Body Part: yellow & black stripes" } },
        { text: ", buzzes with worry." }
      ]
    },
    {
      id: 3,
      scene: 0,
      start: 14.0,
      end: 21.0,
      parts: [
        { text: "A butterfly flaps her " },
        { text: "colorful wings", vocab: { category: "body", key: "wings", tip: "Body Part: colorful wings" } },
        { text: " to chase it, while an eagle flies high with " },
        { text: "wide wings", vocab: { category: "body", key: "wide-wings", tip: "Body Part: wide wings" } },
        { text: " and a " },
        { text: "sharp beak", vocab: { category: "body", key: "beak", tip: "Body Part: sharp beak" } },
        { text: "." }
      ]
    },
    {
      id: 4,
      scene: 0,
      start: 21.0,
      end: 25.0,
      parts: [
        { text: '"Look! It fell into ' },
        { text: "the sea", vocab: { category: "habitat", key: "sea", tip: "Habitat: the sea (laut)" } },
        { text: '!" cries the eagle.' }
      ]
    },
    {
      id: 5,
      scene: 1,
      start: 25.0,
      end: 29.2,
      parts: [
        { text: "In the water", vocab: { category: "habitat", key: "water", tip: "Habitat: in the water (di air)" } },
        { text: ", a fast fish swims with its " },
        { text: "shiny scales", vocab: { category: "body", key: "scales", tip: "Body Part: shiny scales" } },
        { text: " and " },
        { text: "fins", vocab: { category: "body", key: "fins", tip: "Body Part: fins" } },
        { text: "." }
      ]
    },
    {
      id: 6,
      scene: 1,
      start: 29.2,
      end: 34.2,
      parts: [
        { text: "An octopus reaches out with its " },
        { text: "eight long arms", vocab: { category: "body", key: "arms", tip: "Body Part: eight long arms" } },
        { text: " and catches the flower." }
      ]
    },
    {
      id: 7,
      scene: 1,
      start: 34.2,
      end: 40.0,
      parts: [
        { text: "Then, a whale uses its " },
        { text: "huge body", vocab: { category: "body", key: "body", tip: "Body Part: huge body" } },
        { text: " and " },
        { text: "big tail", vocab: { category: "body", key: "tail", tip: "Body Part: big tail" } },
        { text: " to splash it back toward " },
        { text: "the beach", vocab: { category: "habitat", key: "beach", tip: "Habitat: the beach (pantai)" } },
        { text: "." }
      ]
    },
    {
      id: 8,
      scene: 2,
      start: 40.0,
      end: 43.0,
      parts: [
        { text: "The flower lands safely " },
        { text: "on land", vocab: { category: "habitat", key: "land", tip: "Habitat: on land (di darat)" } },
        { text: "." }
      ]
    },
    {
      id: 9,
      scene: 2,
      start: 43.0,
      end: 46.4,
      parts: [
        { text: "A lion with a " },
        { text: "thick golden mane", vocab: { category: "body", key: "mane", tip: "Body Part: thick golden mane" } },
        { text: " watches over it." }
      ]
    },
    {
      id: 10,
      scene: 2,
      start: 46.4,
      end: 53.0,
      parts: [
        { text: "A giraffe peeks down with her " },
        { text: "long neck", vocab: { category: "body", key: "neck", tip: "Body Part: long neck" } },
        { text: " and " },
        { text: "brown spots", vocab: { category: "body", key: "spots", tip: "Body Part: brown spots" } },
        { text: ", and an elephant gently hands it back with its " },
        { text: "long trunk", vocab: { category: "body", key: "trunk", tip: "Body Part: long trunk" } },
        { text: "." }
      ]
    },
    {
      id: 11,
      scene: 2,
      start: 53.0,
      end: TOTAL_DURATION,
      parts: [
        { text: '"Thank you, friends!" buzzes the happy bee.' }
      ]
    }
  ];

  // 4 Simple Grade-1 Quiz Questions
  const QUIZ_QUESTIONS = [
    {
      id: "q1",
      question: "Where does the golden flower fly first?",
      choices: ["☁️ In the air", "🌊 In the water", "🪨 Under a rock"],
      answerIndex: 0
    },
    {
      id: "q2",
      question: "Which animal uses eight long arms to catch the flower?",
      choices: ["🐟 Fish", "🐙 Octopus", "🦁 Lion"],
      answerIndex: 1
    },
    {
      id: "q3",
      question: "What does the whale use to splash the flower toward the beach?",
      choices: ["🦅 Sharp beak", "🐳 Big tail", "🦋 Colorful wings"],
      answerIndex: 1
    },
    {
      id: "q4",
      question: "Which animal hands the flower back with its long trunk?",
      choices: ["🦒 Giraffe", "🦁 Lion", "🐘 Elephant"],
      answerIndex: 2
    }
  ];

  // DOM References
  const stageFrame = document.querySelector(".stage-frame");
  const sceneEls = [0, 1, 2, 3].map((i) => document.getElementById(`scene-${i}`));
  const scenePills = Array.from(document.querySelectorAll(".scene-pill"));
  const habitatBadge = document.getElementById("habitatBadge");
  const habitatEmoji = document.getElementById("habitatEmoji");
  const habitatTitle = document.getElementById("habitatTitle");
  const modeDot = document.getElementById("modeDot");
  const modeLabel = document.getElementById("modeLabel");
  const bottomDeck = document.getElementById("bottomDeck");

  const toggleHighlightBtn = document.getElementById("toggleHighlightBtn");
  const highlightStateText = document.getElementById("highlightStateText");
  const filterChips = Array.from(document.querySelectorAll(".filter-chip"));

  const cueCounter = document.getElementById("cueCounter");
  const vocabHintTip = document.getElementById("vocabHintTip");
  const subtitleText = document.getElementById("subtitleText");

  const prevBtn = document.getElementById("prevBtn");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const playIcon = document.getElementById("playIcon");
  const playText = document.getElementById("playText");
  const nextBtn = document.getElementById("nextBtn");
  const restartBtn = document.getElementById("restartBtn");

  const timelineTrack = document.getElementById("timelineTrack");
  const timelineFill = document.getElementById("timelineFill");
  const currentTimeLabel = document.getElementById("currentTimeLabel");
  const durationLabel = document.getElementById("durationLabel");

  const storyAudio = document.getElementById("storyAudio");

  const quizGrid = document.getElementById("quizGrid");
  const quizScoreText = document.getElementById("quizScoreText");
  const quizVictory = document.getElementById("quizVictory");
  const starBurstLayer = document.getElementById("starBurstLayer");
  const replayStoryBtn = document.getElementById("replayStoryBtn");
  const resetQuizBtn = document.getElementById("resetQuizBtn");

  // App State
  const state = {
    currentScene: 0,
    currentCueIndex: 0,
    highlightsOn: true,
    vocabFilter: "all", // 'all' | 'habitat' | 'body'
    isPlaying: false,
    audioAvailable: true,
    audioDuration: TOTAL_DURATION,
    virtualTime: 0,
    lastRafTime: 0,
    rafId: null,
    endTimeoutId: null,
    spotlightTimer: null,
    solvedQuestions: new Set()
  };

  // ==================== WEB AUDIO SOUND EFFECTS ====================
  let audioCtx = null;

  function getAudioContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        audioCtx = new Ctx();
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, type = "sine", peakGain = 0.14) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playStarChime() {
    playTone(523.25, 0.0, 0.16, "triangle", 0.16);   // C5
    playTone(659.25, 0.08, 0.18, "triangle", 0.16);  // E5
    playTone(783.99, 0.16, 0.2, "triangle", 0.16);   // G5
    playTone(1046.5, 0.24, 0.35, "sine", 0.18);      // C6
  }

  function playVictoryFanfare() {
    playTone(523.25, 0.0, 0.14, "triangle", 0.15);
    playTone(659.25, 0.1, 0.14, "triangle", 0.15);
    playTone(783.99, 0.2, 0.14, "triangle", 0.15);
    playTone(1046.5, 0.3, 0.45, "triangle", 0.18);
    playTone(1318.5, 0.42, 0.5, "sine", 0.14);
  }

  function playGentleRetry() {
    playTone(310, 0.0, 0.14, "sine", 0.1);
    playTone(255, 0.11, 0.18, "sine", 0.09);
  }

  function playTapChime() {
    playTone(740, 0.0, 0.12, "sine", 0.08);
  }

  // ==================== HELPERS ====================
  function formatTime(seconds) {
    const clamped = Math.max(0, Math.floor(seconds));
    const m = Math.floor(clamped / 60);
    const s = clamped % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function setModeIndicator(audioOk, message) {
    state.audioAvailable = audioOk;
    modeDot.classList.toggle("manual", !audioOk);
    modeLabel.textContent = message;
  }

  function clearSpotlight() {
    document.querySelectorAll(".highlight-target.spotlight-active").forEach((el) => {
      el.classList.remove("spotlight-active");
    });
    if (state.spotlightTimer) {
      clearTimeout(state.spotlightTimer);
      state.spotlightTimer = null;
    }
  }

  function triggerVocabSpotlight(vocab) {
    clearSpotlight();
    playTapChime();
    vocabHintTip.textContent = `✨ ${vocab.tip}`;

    if (vocab.category === "body") {
      const targets = document.querySelectorAll(`.highlight-target[data-vocab-key="${vocab.key}"]`);
      targets.forEach((el) => el.classList.add("spotlight-active"));
      state.spotlightTimer = setTimeout(clearSpotlight, 2200);
    } else {
      habitatBadge.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.1)" },
          { transform: "scale(1)" }
        ],
        { duration: 500, easing: "ease-out" }
      );
    }
  }

  // ==================== SCENE & SUBTITLE RENDERING ====================
  function setActiveScene(sceneIdx) {
    if (state.currentScene !== sceneIdx) {
      clearSpotlight();
    }
    state.currentScene = sceneIdx;

    sceneEls.forEach((el, idx) => {
      el.classList.toggle("active", idx === sceneIdx);
    });

    scenePills.forEach((pill, idx) => {
      pill.classList.toggle("active", idx === sceneIdx);
    });

    const meta = SCENES[sceneIdx];
    habitatEmoji.textContent = meta.emoji;
    habitatTitle.textContent = meta.title;

    // Hide bottom subtitle deck on Quiz slide for full quiz room
    bottomDeck.classList.toggle("hidden", sceneIdx === 3);
  }

  function renderSubtitleForCue(cueIndex) {
    const cue = CUES[cueIndex];
    if (!cue) return;

    state.currentCueIndex = cueIndex;
    stageFrame.setAttribute("data-cue", String(cue.id));
    cueCounter.textContent = `Line ${cueIndex + 1} / ${CUES.length}`;

    // Build subtitle DOM nodes safely
    subtitleText.textContent = "";
    for (const part of cue.parts) {
      if (!part.vocab) {
        subtitleText.appendChild(document.createTextNode(part.text));
      } else {
        const span = document.createElement("span");
        span.textContent = part.text;
        span.className = `vocab-word ${part.vocab.category === "habitat" ? "is-habitat" : "is-body"}`;
        if (state.vocabFilter !== "all" && state.vocabFilter !== part.vocab.category) {
          span.classList.add("filtered-out");
        }
        span.setAttribute("role", "button");
        span.setAttribute("tabindex", "0");
        span.title = part.vocab.tip;
        span.addEventListener("click", () => {
          if (!state.highlightsOn) return;
          triggerVocabSpotlight(part.vocab);
        });
        span.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (state.highlightsOn) triggerVocabSpotlight(part.vocab);
          }
        });
        subtitleText.appendChild(span);
      }
    }

    if (state.currentScene !== cue.scene && state.currentScene !== 3) {
      setActiveScene(cue.scene);
    } else if (state.currentScene === 3 && state.isPlaying) {
      setActiveScene(cue.scene);
    }
  }

  function getCueIndexForTime(t) {
    for (let i = CUES.length - 1; i >= 0; i--) {
      if (t >= CUES[i].start) {
        return i;
      }
    }
    return 0;
  }

  function updateTimelineUI(timeSec) {
    const dur = state.audioDuration || TOTAL_DURATION;
    const pct = Math.min(100, Math.max(0, (timeSec / dur) * 100));
    timelineFill.style.width = `${pct}%`;
    currentTimeLabel.textContent = formatTime(timeSec);
    durationLabel.textContent = formatTime(dur);
    timelineTrack.setAttribute("aria-valuenow", String(Math.floor(timeSec)));
  }

  function syncToTime(timeSec) {
    state.virtualTime = timeSec;
    const cueIdx = getCueIndexForTime(timeSec);
    const targetCue = CUES[cueIdx];
    if (cueIdx !== state.currentCueIndex || state.currentScene !== targetCue.scene) {
      setActiveScene(targetCue.scene);
      renderSubtitleForCue(cueIdx);
    }
    updateTimelineUI(timeSec);
  }

  // ==================== PLAYBACK ENGINE (AUDIO + MANUAL FALLBACK) ====================
  function updatePlayButtonUI() {
    playIcon.textContent = state.isPlaying ? "⏸" : "▶";
    playText.textContent = state.isPlaying ? "Pause" : "Play Story";
  }

  function cancelPendingEnd() {
    if (state.endTimeoutId) {
      clearTimeout(state.endTimeoutId);
      state.endTimeoutId = null;
    }
  }

  function handleStoryFinished() {
    pausePlayback();
    updateTimelineUI(state.audioDuration);
    cancelPendingEnd();
    state.endTimeoutId = setTimeout(() => {
      setActiveScene(3);
    }, 1000);
  }

  function rafStep(now) {
    if (!state.isPlaying) return;

    if (state.audioAvailable && !storyAudio.paused) {
      syncToTime(storyAudio.currentTime);
    } else {
      // Manual timer playback fallback
      const dt = Math.min(0.25, (now - state.lastRafTime) / 1000);
      state.lastRafTime = now;
      const nextTime = state.virtualTime + dt;
      if (nextTime >= state.audioDuration) {
        syncToTime(state.audioDuration);
        handleStoryFinished();
        return;
      }
      syncToTime(nextTime);
    }

    state.rafId = requestAnimationFrame(rafStep);
  }

  async function startPlayback() {
    cancelPendingEnd();
    if (state.currentScene === 3 || state.virtualTime >= state.audioDuration - 0.25) {
      seekToTime(0);
    }

    const resumeTime = state.virtualTime;
    state.isPlaying = true;
    state.lastRafTime = performance.now();
    updatePlayButtonUI();

    if (state.audioAvailable) {
      try {
        if (Math.abs(storyAudio.currentTime - resumeTime) > 0.35) {
          storyAudio.currentTime = resumeTime;
        }
        await storyAudio.play();
        if (!state.isPlaying) {
          storyAudio.pause();
          return;
        }
        if (Math.abs(storyAudio.currentTime - resumeTime) > 0.5) {
          storyAudio.currentTime = resumeTime;
        }
        setModeIndicator(true, "Audio Sync Active");
      } catch (_err) {
        // Fallback smoothly to manual timed playback if audio cannot play
        setModeIndicator(false, "Manual Timed Mode");
      }
    } else {
      setModeIndicator(false, "Manual Timed Mode");
    }

    if (!state.isPlaying) return;
    if (state.rafId) cancelAnimationFrame(state.rafId);
    state.rafId = requestAnimationFrame(rafStep);
  }

  function pausePlayback() {
    cancelPendingEnd();
    state.isPlaying = false;
    updatePlayButtonUI();
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    if (!storyAudio.paused) {
      storyAudio.pause();
    }
  }

  function seekToTime(targetSec) {
    cancelPendingEnd();
    const clamped = Math.max(0, Math.min(state.audioDuration - 0.05, targetSec));
    if (state.audioAvailable && storyAudio.readyState >= 1) {
      try {
        storyAudio.currentTime = clamped;
      } catch (_e) {
        // Ignore seek errors before metadata is loaded
      }
    }
    syncToTime(clamped);
  }

  function jumpToCue(cueIndex) {
    const safeIdx = Math.max(0, Math.min(CUES.length - 1, cueIndex));
    const cue = CUES[safeIdx];
    setActiveScene(cue.scene);
    renderSubtitleForCue(safeIdx);
    state.virtualTime = cue.start;
    if (state.audioAvailable && storyAudio.readyState >= 1) {
      try {
        storyAudio.currentTime = cue.start;
      } catch (_e) {}
    }
    updateTimelineUI(cue.start);
  }

  // Audio Element Listeners
  storyAudio.addEventListener("loadedmetadata", () => {
    if (Number.isFinite(storyAudio.duration) && storyAudio.duration > 1) {
      state.audioDuration = storyAudio.duration;
      CUES[CUES.length - 1].end = storyAudio.duration;
      updateTimelineUI(state.virtualTime);
    }
    setModeIndicator(true, "Audio Ready");
  });

  storyAudio.addEventListener("error", () => {
    setModeIndicator(false, "Manual Mode (No Audio)");
  });

  storyAudio.addEventListener("ended", () => {
    handleStoryFinished();
  });

  // Control Listeners
  playPauseBtn.addEventListener("click", () => {
    if (state.isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  });

  prevBtn.addEventListener("click", () => {
    cancelPendingEnd();
    if (state.currentCueIndex > 0) {
      jumpToCue(state.currentCueIndex - 1);
    } else {
      jumpToCue(0);
    }
  });

  nextBtn.addEventListener("click", () => {
    cancelPendingEnd();
    if (state.currentCueIndex < CUES.length - 1) {
      jumpToCue(state.currentCueIndex + 1);
    } else {
      pausePlayback();
      setActiveScene(3);
    }
  });

  restartBtn.addEventListener("click", () => {
    jumpToCue(0);
    startPlayback();
  });

  scenePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      cancelPendingEnd();
      const targetScene = Number(pill.dataset.scene);
      if (targetScene === 3) {
        pausePlayback();
        setActiveScene(3);
      } else {
        const startCue = SCENES[targetScene].startCue;
        jumpToCue(startCue);
      }
    });
  });

  timelineTrack.addEventListener("click", (e) => {
    const rect = timelineTrack.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    seekToTime(ratio * state.audioDuration);
  });

  timelineTrack.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      seekToTime(state.virtualTime + 3);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      seekToTime(state.virtualTime - 3);
    }
  });

  // ==================== VOCAB HIGHLIGHT CONTROLS ====================
  function applyHighlightClasses() {
    document.body.classList.toggle("highlights-off", !state.highlightsOn);
    toggleHighlightBtn.classList.toggle("active", state.highlightsOn);
    toggleHighlightBtn.setAttribute("aria-pressed", String(state.highlightsOn));
    highlightStateText.textContent = state.highlightsOn ? "ON" : "OFF";
    renderSubtitleForCue(state.currentCueIndex);
  }

  toggleHighlightBtn.addEventListener("click", () => {
    state.highlightsOn = !state.highlightsOn;
    if (!state.highlightsOn) {
      clearSpotlight();
      vocabHintTip.textContent = "Highlight is OFF — click button to show vocab!";
    } else {
      vocabHintTip.textContent = "Tap highlighted words to spotlight!";
    }
    applyHighlightClasses();
  });

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      state.vocabFilter = chip.dataset.filter;
      filterChips.forEach((c) => c.classList.toggle("active", c === chip));
      renderSubtitleForCue(state.currentCueIndex);
    });
  });

  // ==================== QUIZ ENGINE & STAR BURST ====================
  function spawnStarBurst(originEl) {
    const stageRect = stageFrame.getBoundingClientRect();
    const btnRect = originEl.getBoundingClientRect();
    const originX = btnRect.left - stageRect.left + btnRect.width / 2;
    const originY = btnRect.top - stageRect.top + btnRect.height / 2;
    const symbols = ["⭐", "🌟", "✨", "💛"];

    for (let i = 0; i < 14; i++) {
      const star = document.createElement("span");
      star.className = "flying-star";
      star.textContent = symbols[i % symbols.length];
      const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.35;
      const dist = 55 + Math.random() * 95;
      star.style.left = `${originX}px`;
      star.style.top = `${originY}px`;
      star.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      star.style.setProperty("--dy", `${Math.sin(angle) * dist - 25}px`);
      star.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 260)}deg`);
      starBurstLayer.appendChild(star);
      setTimeout(() => star.remove(), 1200);
    }
  }

  function updateQuizScoreUI() {
    const count = state.solvedQuestions.size;
    quizScoreText.textContent = `${count} / ${QUIZ_QUESTIONS.length} Stars`;
    if (count === QUIZ_QUESTIONS.length) {
      quizVictory.classList.remove("hidden");
      playVictoryFanfare();
    } else {
      quizVictory.classList.add("hidden");
    }
  }

  function buildQuiz() {
    state.solvedQuestions.clear();
    quizGrid.textContent = "";
    updateQuizScoreUI();

    QUIZ_QUESTIONS.forEach((item, qIdx) => {
      const card = document.createElement("article");
      card.className = "quiz-card";
      card.dataset.qid = item.id;

      const title = document.createElement("h3");
      title.className = "q-title";
      const badge = document.createElement("span");
      badge.className = "q-num";
      badge.textContent = String(qIdx + 1);
      const qSpan = document.createElement("span");
      qSpan.textContent = item.question;
      title.appendChild(badge);
      title.appendChild(qSpan);

      const optionsBox = document.createElement("div");
      optionsBox.className = "q-options";

      item.choices.forEach((choiceText, cIdx) => {
        const label = document.createElement("label");
        label.className = "q-option";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = item.id;
        radio.value = String(cIdx);

        radio.addEventListener("change", () => {
          optionsBox.querySelectorAll(".q-option").forEach((opt) => opt.classList.remove("selected"));
          label.classList.add("selected");
        });

        const textSpan = document.createElement("span");
        textSpan.textContent = choiceText;

        label.appendChild(radio);
        label.appendChild(textSpan);
        optionsBox.appendChild(label);
      });

      const footer = document.createElement("div");
      footer.className = "q-footer";

      const checkBtn = document.createElement("button");
      checkBtn.type = "button";
      checkBtn.className = "check-btn";
      checkBtn.textContent = "Check Answer";

      const feedback = document.createElement("span");
      feedback.className = "q-feedback";

      checkBtn.addEventListener("click", () => {
        if (state.solvedQuestions.has(item.id)) return;
        const selected = card.querySelector(`input[name="${item.id}"]:checked`);
        if (!selected) {
          feedback.textContent = "Pick an answer first!";
          feedback.className = "q-feedback retry";
          card.classList.remove("shake");
          void card.offsetWidth;
          card.classList.add("shake");
          return;
        }

        const pickedIndex = Number(selected.value);
        if (pickedIndex === item.answerIndex) {
          state.solvedQuestions.add(item.id);
          card.classList.add("solved");
          selected.closest(".q-option").classList.add("correct-choice");
          card.querySelectorAll("input[type='radio']").forEach((r) => {
            r.disabled = true;
          });
          checkBtn.disabled = true;
          checkBtn.textContent = "⭐ Correct!";
          feedback.textContent = "Great job! +1 ⭐";
          feedback.className = "q-feedback ok";
          playStarChime();
          spawnStarBurst(checkBtn);
          updateQuizScoreUI();
        } else {
          playGentleRetry();
          feedback.textContent = "Almost! Try again!";
          feedback.className = "q-feedback retry";
          card.classList.remove("shake");
          void card.offsetWidth;
          card.classList.add("shake");
        }
      });

      footer.appendChild(checkBtn);
      footer.appendChild(feedback);

      card.appendChild(title);
      card.appendChild(optionsBox);
      card.appendChild(footer);
      quizGrid.appendChild(card);
    });
  }

  replayStoryBtn.addEventListener("click", () => {
    jumpToCue(0);
    startPlayback();
  });

  resetQuizBtn.addEventListener("click", () => {
    buildQuiz();
  });

  // ==================== INITIALIZE ====================
  setActiveScene(0);
  renderSubtitleForCue(0);
  updateTimelineUI(0);
  applyHighlightClasses();
  buildQuiz();
})();
