/**
 * PCM Board Exam Prep App - Core Logic
 * 100% Offline, Vanilla ES6+, Zero Dependencies
 */

(function() {
  'use strict';

  // --- STATE ---
  let state = {
    currentView: 'practice',
    currentSubject: 'All',
    practiceIndex: 0,
    practicePool: [],
    practiceAnswered: false,

    sprint: {
      active: false,
      questions: [],
      currentIndex: 0,
      answers: {}, // index -> chosenIndex
      startTime: 0,
      endTime: 0,
      timerId: null
    },

    user: {
      version: 1,
      attempts: {},
      vault: {},
      customQuestions: [],
      sprintHistory: [],
      studyDays: []
    }
  };

  const STORAGE_KEY = 'pcm_board_prep_v1';

  // --- INITIALIZATION ---
  function init() {
    loadUserData();
    updateStats();
    switchView('practice');
    setupEventListeners();
    refreshPracticePool();
    renderPracticeQuestion();
    renderFormulas();
    updateStudyStreak();
  }

  // --- PERSISTENCE ---
  function loadUserData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          state.user = { ...state.user, ...parsed };
        }
      }
    } catch (e) {
      console.error('Failed to load user data', e);
      showToast('Error loading progress');
    }
  }

  function saveUserData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.user));
    } catch (e) {
      console.error('Failed to save user data', e);
      showToast('Error saving progress');
    }
  }

  // --- UI NAVIGATION ---
  function switchView(viewId) {
    state.currentView = viewId;

    // Update Nav Buttons
    document.querySelectorAll('.segmented-control button').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewId);
    });

    // Update Panels
    document.querySelectorAll('.view-panel').forEach(panel => {
      panel.classList.toggle('hidden', panel.id !== `view-${viewId}`);
    });

    if (viewId === 'vault') renderVault();
    if (viewId === 'practice') renderPracticeQuestion();
  }

  function setupEventListeners() {
    // Nav
    document.querySelector('.segmented-control').addEventListener('click', e => {
      if (e.target.tagName === 'BUTTON') switchView(e.target.dataset.view);
    });

    // Practice Filters
    document.getElementById('practice-filters').addEventListener('click', e => {
      if (e.target.classList.contains('pill-button')) {
        state.currentSubject = e.target.dataset.subject;
        document.querySelectorAll('#practice-filters .pill-button').forEach(b => b.classList.toggle('active', b === e.target));
        refreshPracticePool();
      }
    });

    // Practice Actions
    document.getElementById('btn-next-question').addEventListener('click', nextPracticeQuestion);
    document.getElementById('btn-vault-flag').addEventListener('click', toggleVaultFlag);

    // Sprint Setup
    document.querySelectorAll('#sprint-setup .primary-btn').forEach(btn => {
      btn.addEventListener('click', () => startSprint(parseInt(btn.dataset.time), parseInt(btn.dataset.count)));
    });

    // Sprint Actions
    document.getElementById('btn-sprint-prev').addEventListener('click', () => jumpSprint(-1));
    document.getElementById('btn-sprint-next').addEventListener('click', () => jumpSprint(1));
    document.getElementById('btn-sprint-submit').addEventListener('click', endSprint);
    document.getElementById('btn-sprint-finish').addEventListener('click', () => {
      document.getElementById('sprint-results').classList.add('hidden');
      document.getElementById('sprint-setup').classList.remove('hidden');
      switchView('practice');
    });

    // Formula Search
    document.getElementById('formula-search').addEventListener('input', renderFormulas);
    document.getElementById('formula-filters').addEventListener('click', e => {
      if (e.target.classList.contains('pill-button')) {
        document.querySelectorAll('#formula-filters .pill-button').forEach(b => b.classList.toggle('active', b === e.target));
        renderFormulas();
      }
    });

    // Modals
    document.getElementById('btn-add-custom').addEventListener('click', () => document.getElementById('modal-add').classList.remove('hidden'));
    document.getElementById('btn-modal-close').addEventListener('click', () => document.getElementById('modal-add').classList.add('hidden'));
    document.getElementById('btn-save-question').addEventListener('click', saveCustomQuestion);

    document.getElementById('btn-backup').addEventListener('click', openBackupModal);
    document.getElementById('btn-backup-close').addEventListener('click', () => document.getElementById('modal-backup').classList.add('hidden'));
    document.getElementById('btn-export').addEventListener('click', exportData);
    document.getElementById('btn-copy-json').addEventListener('click', copyJsonToClipboard);
    document.getElementById('btn-import').addEventListener('click', importData);
    document.getElementById('btn-reset-progress').addEventListener('click', resetProgress);

    // Global Key Events
    window.addEventListener('keydown', handleGlobalKeys);
  }

  // --- PRACTICE LOGIC ---
  function refreshPracticePool() {
    const allQuestions = [...window.QUESTION_BANK, ...state.user.customQuestions];
    state.practicePool = state.currentSubject === 'All'
      ? allQuestions
      : allQuestions.filter(q => q.subject === state.currentSubject);

    // Shuffle pool
    state.practicePool.sort(() => Math.random() - 0.5);
    state.practiceIndex = 0;
    state.practiceAnswered = false;
    renderPracticeQuestion();
  }

  function renderPracticeQuestion() {
    const q = state.practicePool[state.practiceIndex];
    const card = document.getElementById('quiz-card');
    const qText = document.getElementById('quiz-question-text');
    const optionsContainer = document.getElementById('quiz-options');
    const explanation = document.getElementById('quiz-explanation');
    const nextBtn = document.getElementById('btn-next-question');
    const flagBtn = document.getElementById('btn-vault-flag');

    if (!q) {
      qText.textContent = "No questions found for this selection.";
      optionsContainer.innerHTML = '';
      explanation.classList.add('hidden');
      return;
    }

    document.getElementById('quiz-chapter-label').textContent = q.chapter;
    document.getElementById('quiz-difficulty-label').textContent = q.difficulty;
    qText.textContent = q.question;
    optionsContainer.innerHTML = '';
    explanation.classList.add('hidden');
    state.practiceAnswered = false;
    nextBtn.textContent = "Next";

    // Update flag state
    const inVault = !!state.user.vault[q.id];
    flagBtn.textContent = inVault ? "Flagged" : "Flag";
    flagBtn.classList.toggle('active', inVault);

    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = opt;
      btn.onclick = () => selectPracticeOption(idx);
      optionsContainer.appendChild(btn);
    });
  }

  function selectPracticeOption(idx) {
    if (state.practiceAnswered) return;
    state.practiceAnswered = true;

    const q = state.practicePool[state.practiceIndex];
    const isCorrect = idx === q.answerIndex;
    const options = document.querySelectorAll('#quiz-options .option-btn');

    options[idx].classList.add(isCorrect ? 'correct' : 'wrong');
    if (!isCorrect) options[q.answerIndex].classList.add('correct');

    // Update attempts
    if (!state.user.attempts[q.id]) {
      state.user.attempts[q.id] = { solved: 0, correct: 0, lastCorrect: false, lastAttemptAt: 0 };
    }
    const att = state.user.attempts[q.id];
    att.solved++;
    if (isCorrect) att.correct++;
    att.lastCorrect = isCorrect;
    att.lastAttemptAt = Date.now();

    // Vault logic: streak 0/2 -> 1/2 -> Mastered
    if (!isCorrect) {
      addToVault(q.id, false);
    } else if (state.user.vault[q.id]) {
      const v = state.user.vault[q.id];
      v.streak = (v.streak || 0) + 1;
      if (v.streak >= 2 && !v.flagged) {
        delete state.user.vault[q.id]; // Mastered and removed
        showToast('Mastered! Removed from Vault.');
      }
    }

    // Show explanation
    const exp = document.getElementById('quiz-explanation');
    exp.textContent = q.explanation;
    exp.classList.remove('hidden');

    saveUserData();
    updateStats();
  }

  function nextPracticeQuestion() {
    state.practiceIndex = (state.practiceIndex + 1) % state.practicePool.length;
    renderPracticeQuestion();
  }

  function toggleVaultFlag() {
    const q = state.practicePool[state.practiceIndex];
    if (!q) return;

    if (state.user.vault[q.id]) {
      state.user.vault[q.id].flagged = !state.user.vault[q.id].flagged;
      if (!state.user.vault[q.id].flagged && state.user.vault[q.id].streak >= 2) {
        delete state.user.vault[q.id];
      }
    } else {
      addToVault(q.id, true);
    }

    saveUserData();
    renderPracticeQuestion();
  }

  function addToVault(id, isFlagged) {
    if (!state.user.vault[id]) {
      state.user.vault[id] = { streak: 0, flagged: isFlagged, wrongCount: isFlagged ? 0 : 1, addedAt: Date.now() };
    } else {
      const v = state.user.vault[id];
      if (isFlagged) v.flagged = true;
      else {
        v.wrongCount++;
        v.streak = 0; // Reset streak on wrong
      }
    }
  }

  // --- SPRINT LOGIC ---
  function startSprint(minutes, count) {
    const allQ = [...window.QUESTION_BANK, ...state.user.customQuestions];
    // Balanced selection
    const phy = allQ.filter(q => q.subject === 'Physics').sort(() => Math.random() - 0.5);
    const chem = allQ.filter(q => q.subject === 'Chemistry').sort(() => Math.random() - 0.5);
    const math = allQ.filter(q => q.subject === 'Mathematics').sort(() => Math.random() - 0.5);

    const perSub = Math.floor(count / 3);
    state.sprint.questions = [...phy.slice(0, perSub), ...chem.slice(0, perSub), ...math.slice(0, perSub)];
    state.sprint.questions.sort(() => Math.random() - 0.5);

    state.sprint.active = true;
    state.sprint.currentIndex = 0;
    state.sprint.answers = {};
    state.sprint.startTime = Date.now();
    state.sprint.endTime = Date.now() + (minutes * 60 * 1000);

    document.getElementById('sprint-setup').classList.add('hidden');
    document.getElementById('sprint-active').classList.remove('hidden');

    startTimer();
    renderSprintQuestion();
    renderSprintJumpGrid();
  }

  function startTimer() {
    if (state.sprint.timerId) clearInterval(state.sprint.timerId);

    const display = document.getElementById('sprint-timer');
    state.sprint.timerId = setInterval(() => {
      const remaining = state.sprint.endTime - Date.now();
      if (remaining <= 0) {
        clearInterval(state.sprint.timerId);
        endSprint();
        return;
      }

      const m = Math.floor(remaining / 60000);
      const s = Math.floor((remaining % 60000) / 1000);
      display.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;

      display.classList.toggle('warning', m < 5 && m >= 2);
      display.classList.toggle('error', m < 2);
    }, 1000);
  }

  function renderSprintQuestion() {
    const q = state.sprint.questions[state.sprint.currentIndex];
    const qText = document.getElementById('sprint-question-text');
    const optionsContainer = document.getElementById('sprint-options');

    qText.textContent = `Q${state.sprint.currentIndex + 1}: ${q.question}`;
    optionsContainer.innerHTML = '';

    const chosen = state.sprint.answers[state.sprint.currentIndex];

    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      if (chosen === idx) btn.classList.add('active', 'primary-btn'); // Just a hint it's selected
      btn.textContent = opt;
      btn.onclick = () => {
        state.sprint.answers[state.sprint.currentIndex] = idx;
        renderSprintQuestion();
        renderSprintJumpGrid();
      };
      optionsContainer.appendChild(btn);
    });
  }

  function renderSprintJumpGrid() {
    const grid = document.getElementById('sprint-jump-grid');
    grid.innerHTML = '';
    state.sprint.questions.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.className = 'jump-dot';
      if (state.sprint.answers[idx] !== undefined) dot.classList.add('solved');
      if (state.sprint.currentIndex === idx) dot.classList.add('current');
      dot.textContent = idx + 1;
      dot.onclick = () => {
        state.sprint.currentIndex = idx;
        renderSprintQuestion();
        renderSprintJumpGrid();
      };
      grid.appendChild(dot);
    });
  }

  function jumpSprint(delta) {
    const newIdx = state.sprint.currentIndex + delta;
    if (newIdx >= 0 && newIdx < state.sprint.questions.length) {
      state.sprint.currentIndex = newIdx;
      renderSprintQuestion();
      renderSprintJumpGrid();
    }
  }

  function endSprint() {
    if (state.sprint.timerId) clearInterval(state.sprint.timerId);
    state.sprint.active = false;

    let score = 0;
    state.sprint.questions.forEach((q, idx) => {
      const chosen = state.sprint.answers[idx];
      const isCorrect = chosen === q.answerIndex;
      if (isCorrect) score++;
      else addToVault(q.id, false);

      // Update global attempts
      if (!state.user.attempts[q.id]) {
        state.user.attempts[q.id] = { solved: 0, correct: 0, lastCorrect: false, lastAttemptAt: 0 };
      }
      const att = state.user.attempts[q.id];
      att.solved++;
      if (isCorrect) att.correct++;
      att.lastAttemptAt = Date.now();
    });

    state.user.sprintHistory.push({
      score,
      total: state.sprint.questions.length,
      timestamp: Date.now()
    });

    document.getElementById('sprint-active').classList.add('hidden');
    document.getElementById('sprint-results').classList.remove('hidden');
    document.getElementById('sprint-score-val').textContent = `${score}/${state.sprint.questions.length}`;

    saveUserData();
    updateStats();
  }

  // --- VAULT LOGIC ---
  function renderVault() {
    const container = document.getElementById('vault-content');
    const emptyMsg = document.getElementById('vault-empty');
    container.innerHTML = '';

    const vaultIds = Object.keys(state.user.vault);
    if (vaultIds.length === 0) {
      emptyMsg.classList.remove('hidden');
      return;
    }
    emptyMsg.classList.add('hidden');

    const allQuestions = [...window.QUESTION_BANK, ...state.user.customQuestions];

    vaultIds.forEach(id => {
      const q = allQuestions.find(it => it.id === id);
      if (!q) return;
      const v = state.user.vault[id];

      const card = document.createElement('div');
      card.className = 'card';

      const meta = document.createElement('div');
      meta.className = 'question-meta';
      const streakSpan = document.createElement('span');
      streakSpan.textContent = `${q.subject} • ${q.chapter}`;
      const streakPill = document.createElement('span');
      streakPill.className = 'streak-pill';
      streakPill.textContent = `${v.streak}/2 Streak`;
      if (v.flagged) streakPill.textContent += ' • Flagged';
      meta.appendChild(streakSpan);
      meta.appendChild(streakPill);

      const text = document.createElement('div');
      text.className = 'question-text';
      text.textContent = q.question;

      const btn = document.createElement('button');
      btn.className = 'primary-btn';
      btn.style.width = '100%';
      btn.textContent = 'Practice This';
      btn.onclick = () => {
        state.practicePool = [q];
        state.practiceIndex = 0;
        switchView('practice');
      };

      card.appendChild(meta);
      card.appendChild(text);
      card.appendChild(btn);
      container.appendChild(card);
    });
  }

  // --- FORMULA LOGIC ---
  function renderFormulas() {
    const query = document.getElementById('formula-search').value.toLowerCase();
    const activeSub = document.querySelector('#formula-filters .active').dataset.subject;
    const container = document.getElementById('formula-list');
    container.innerHTML = '';

    const filtered = window.FORMULA_SHEET.filter(f => {
      const matchesSub = activeSub === 'All' || f.subject === activeSub;
      const matchesSearch = f.title.toLowerCase().includes(query) ||
                            f.chapter.toLowerCase().includes(query) ||
                            f.formula.toLowerCase().includes(query);
      return matchesSub && matchesSearch;
    });

    filtered.forEach(f => {
      const card = document.createElement('div');
      card.className = 'card formula-card';

      const h3 = document.createElement('h3');
      h3.textContent = f.title;

      const meta = document.createElement('div');
      meta.className = 'question-meta';
      meta.textContent = `${f.subject} • ${f.chapter}`;

      const formula = document.createElement('div');
      formula.className = 'formula-text tabular-nums';

      if (f.type === 'truth-table') {
        const table = document.createElement('table');
        const lines = f.formula.split('\n');
        lines.forEach((line, i) => {
          const tr = document.createElement('tr');
          const cells = line.split('|');
          cells.forEach(cell => {
            const el = i === 0 ? document.createElement('th') : document.createElement('td');
            el.textContent = cell.trim();
            tr.appendChild(el);
          });
          table.appendChild(tr);
        });
        formula.appendChild(table);
      } else {
        formula.textContent = f.formula;
      }

      const note = document.createElement('div');
      note.className = 'formula-note';
      note.textContent = f.note;

      card.appendChild(h3);
      card.appendChild(meta);
      card.appendChild(formula);
      card.appendChild(note);
      container.appendChild(card);
    });
  }

  // --- STATS & UTILS ---
  function updateStats() {
    let streak = 0;
    let solved = 0;
    let correct = 0;

    Object.values(state.user.attempts).forEach(a => {
      solved += a.solved;
      correct += a.correct;
    });

    // Simple session streak calculation (for demo purposes, could be more robust)
    // Here we'll just show overall accuracy and total solved
    document.getElementById('stat-solved').textContent = solved;
    const acc = solved > 0 ? Math.round((correct / solved) * 100) : 0;
    document.getElementById('stat-accuracy').textContent = `${acc}%`;

    // Streak logic: check if last 5 attempts were correct
    let s = 0;
    const sortedAtts = Object.values(state.user.attempts).sort((a,b) => b.lastAttemptAt - a.lastAttemptAt);
    for (let a of sortedAtts) {
      if (a.lastCorrect) s++;
      else break;
    }
    document.getElementById('stat-streak').textContent = s;
  }

  function updateStudyStreak() {
    const today = new Date().toISOString().split('T')[0];
    if (!state.user.studyDays.includes(today)) {
      state.user.studyDays.push(today);
      saveUserData();
    }
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2000);
  }

  // --- MODAL & BACKUP HANDLERS ---
  function saveCustomQuestion() {
    const qText = document.getElementById('add-question').value.trim();
    const opts = [
      document.getElementById('add-opt-0').value.trim(),
      document.getElementById('add-opt-1').value.trim(),
      document.getElementById('add-opt-2').value.trim(),
      document.getElementById('add-opt-3').value.trim()
    ];

    if (!qText || opts.some(o => !o)) {
      showToast('Please fill all fields');
      return;
    }

    const newQ = {
      id: `custom-${Date.now()}`,
      subject: document.getElementById('add-subject').value,
      chapter: document.getElementById('add-chapter').value.trim() || 'General',
      topic: 'User Added',
      difficulty: 'Custom',
      marks: 1,
      question: qText,
      options: opts,
      answerIndex: 0,
      explanation: 'Correct answer provided by user.'
    };

    state.user.customQuestions.push(newQ);
    saveUserData();
    showToast('Question Saved!');
    document.getElementById('modal-add').classList.add('hidden');
    refreshPracticePool();
  }

  function openBackupModal() {
    document.getElementById('modal-backup').classList.remove('hidden');
    document.getElementById('import-json').value = '';
  }

  function exportData() {
    const data = JSON.stringify(state.user, null, 2);
    // Create blob and download
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pcm_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Data Exported');
  }

  function copyJsonToClipboard() {
    const data = JSON.stringify(state.user, null, 2);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(data).then(() => {
        showToast('JSON copied to clipboard');
      }).catch(() => {
        fallbackCopy(data);
      });
    } else {
      fallbackCopy(data);
    }
  }

  function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast('JSON copied to clipboard');
    } catch (e) {
      showToast('Copy failed — use Export instead');
    }
    document.body.removeChild(textarea);
  }

  function importData() {
    const raw = document.getElementById('import-json').value.trim();
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      // Basic validation
      if (parsed && typeof parsed === 'object' && parsed.version) {
        // Prevent prototype pollution
        if ('__proto__' in parsed || 'constructor' in parsed || 'prototype' in parsed) throw new Error('Invalid key');

        state.user = parsed;
        saveUserData();
        showToast('Import Successful!');
        location.reload();
      } else {
        throw new Error('Invalid format');
      }
    } catch (e) {
      showToast('Invalid JSON Backup');
    }
  }

  function resetProgress() {
    if (confirm('Are you sure? This will delete ALL progress, streaks, and custom questions.')) {
      localStorage.removeItem(STORAGE_KEY);
      location.reload();
    }
  }

  function handleGlobalKeys(e) {
    // Ignore if typing in input/textarea
    const tag = e.target.tagName.toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (document.querySelector('.modal-overlay:not(.hidden)')) return;

    if (state.currentView === 'practice' && !state.practiceAnswered) {
      if (e.key >= '1' && e.key <= '4') selectPracticeOption(parseInt(e.key) - 1);
      if (e.key.toLowerCase() >= 'a' && e.key.toLowerCase() <= 'd') {
        const idx = e.key.toLowerCase().charCodeAt(0) - 97;
        selectPracticeOption(idx);
      }
    }

    if (e.key === 'Enter') {
      if (state.currentView === 'practice') {
        if (state.practiceAnswered) nextPracticeQuestion();
      } else if (state.sprint.active) {
        jumpSprint(1);
      }
    }

    if (e.key.toLowerCase() === 'f' && state.currentView === 'practice') {
      toggleVaultFlag();
    }
  }

  // --- BOOT ---
  init();

})();
