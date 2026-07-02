/* ===================== DATA ===================== */
const QUESTIONS = [
  {
    q: "Which learning technique uses labelled data to train a model?",
    opts: [
      "Clustering",
      "Regression",
      "Association",
      "Dimensionality Reduction",
    ],
    ans: 1,
    topic: "Supervised Learning",
    exp: "Regression is a supervised learning technique that learns from labelled input-output pairs to predict continuous values.",
  },
  {
    q: "Which of these is a type of Unsupervised Learning?",
    opts: ["Classification", "Regression", "Clustering", "Decision Trees"],
    ans: 2,
    topic: "Unsupervised Learning",
    exp: "Clustering groups unlabeled data based on similarity, making it a core unsupervised learning technique.",
  },
  {
    q: "In Supervised Learning, the model learns from:",
    opts: [
      "Input data only",
      "Input-output pairs",
      "Random noise",
      "Reward signals",
    ],
    ans: 1,
    topic: "Supervised Learning",
    exp: "Supervised learning relies on labelled input-output pairs so the model can learn the mapping between them.",
  },
  {
    q: "Which algorithm is commonly used for classification (a supervised task)?",
    opts: ["K-Means", "Logistic Regression", "PCA", "Apriori"],
    ans: 1,
    topic: "Supervised Learning",
    exp: "Logistic Regression is a supervised algorithm used for binary and multi-class classification problems.",
  },
  {
    q: "What is the main goal of Unsupervised Learning?",
    opts: [
      "Predict labels",
      "Minimize error using labels",
      "Find hidden patterns in unlabeled data",
      "Maximize reward",
    ],
    ans: 2,
    topic: "Unsupervised Learning",
    exp: "Unsupervised learning aims to discover hidden structures or patterns in data without using labels.",
  },
  {
    q: "K-Means is an example of which technique?",
    opts: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Reinforcement Learning",
      "Semi-supervised Learning",
    ],
    ans: 1,
    topic: "Unsupervised Learning",
    exp: "K-Means is a clustering algorithm, which falls under unsupervised learning since it works on unlabeled data.",
  },
  {
    q: "Which of the following is a Supervised Learning task?",
    opts: [
      "Customer segmentation",
      "Anomaly detection",
      "Spam email classification",
      "Market basket analysis",
    ],
    ans: 2,
    topic: "Supervised Learning",
    exp: "Spam classification uses labelled emails (spam/not spam) to train the model, making it a supervised task.",
  },
  {
    q: "Dimensionality reduction techniques like PCA belong to:",
    opts: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Both equally",
      "Neither",
    ],
    ans: 1,
    topic: "Unsupervised Learning",
    exp: "PCA reduces the number of features in data without using labels, classifying it as unsupervised learning.",
  },
  {
    q: "Which of these best describes labelled data?",
    opts: [
      "Data with no structure",
      "Data paired with the correct output",
      "Random unstructured text",
      "Data grouped by similarity",
    ],
    ans: 1,
    topic: "Supervised Learning",
    exp: "Labelled data includes both the input and the correct/expected output, used to train supervised models.",
  },
  {
    q: "Association rule mining (e.g. 'people who buy X also buy Y') is an example of:",
    opts: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Reinforcement Learning",
      "Deep Learning only",
    ],
    ans: 1,
    topic: "Unsupervised Learning",
    exp: "Association rule mining finds relationships between items in unlabeled transactional data, a key unsupervised technique.",
  },
  {
    q: "Which evaluation metric is typically used in Supervised Learning classification?",
    opts: ["Silhouette Score", "Accuracy", "Inertia", "Davies-Bouldin Index"],
    ans: 1,
    topic: "Supervised Learning",
    exp: "Accuracy compares predicted labels to true labels, which is only possible in supervised learning.",
  },
  {
    q: "Which of the following is NOT a Supervised Learning algorithm?",
    opts: [
      "Linear Regression",
      "Support Vector Machine",
      "K-Means Clustering",
      "Decision Tree",
    ],
    ans: 2,
    topic: "Supervised Learning",
    exp: "K-Means Clustering is an unsupervised algorithm; the others all require labelled data.",
  },
  {
    q: "Hierarchical clustering is used to:",
    opts: [
      "Predict future labels",
      "Classify labelled images",
      "Group data into a tree of nested clusters",
      "Calculate regression error",
    ],
    ans: 2,
    topic: "Unsupervised Learning",
    exp: "Hierarchical clustering builds a tree (dendrogram) of nested clusters based on data similarity, without labels.",
  },
  {
    q: "Which statement is TRUE about Unsupervised Learning?",
    opts: [
      "It always requires labelled data",
      "It is used to predict exact numeric outputs",
      "It can be used for anomaly detection",
      "It always needs a reward function",
    ],
    ans: 2,
    topic: "Unsupervised Learning",
    exp: "Unsupervised learning can detect anomalies by identifying data points that differ from common patterns, without labels.",
  },
  {
    q: "Predicting house prices based on past labelled sales data is an example of:",
    opts: [
      "Clustering",
      "Supervised Learning (Regression)",
      "Unsupervised Learning",
      "Association Rule Mining",
    ],
    ans: 1,
    topic: "Supervised Learning",
    exp: "Since past prices (labels) are used to train the model, predicting house prices is a supervised regression task.",
  },
];
const TOTAL_Q = QUESTIONS.length;
const TOTAL_STUDENTS = 52;

const DEFAULT_PUNISHMENTS = [
  "Sing two lines of a song.",
  'Say "I will study harder!" three times.',
  "Tell a clean joke.",
  "Share an interesting fact about you.",
  "Explain the correct answer.",
  "Mimic a teacher for 10 seconds.",
  "Share one thing learned today.",
  "Hum a favorite song.",
  "Compliment a classmate.",
  "Name one AI application.",
  "Say about your superhero.",
];

/* ===================== STATE ===================== */
let state = {
  screen: "home", // home | quiz | teacherLogin | teacherDash
  theme: "dark",
  availableStudents: Array.from({ length: TOTAL_STUDENTS }, (_, i) => i + 1),
  selectedHistory: [], // {roll, qIndex}
  answers: {}, // qIndex -> {correct:bool, roll, chosen}
  currentQ: null,
  currentStudent: null,
  punishmentsEnabled: true,
  shownExplain: false,
  locked: false,
};

function score() {
  return Object.values(state.answers).filter((a) => a.correct).length;
}
function attempted() {
  return Object.keys(state.answers).length;
}
function remaining() {
  return TOTAL_Q - attempted();
}
function studentsSelectedCount() {
  return TOTAL_STUDENTS - state.availableStudents.length;
}

/* ===================== THEME ===================== */
function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  document.body.setAttribute("data-theme", state.theme);
  document.getElementById("themeBtn").innerHTML =
    state.theme === "dark" ? "🌙 Dark" : "☀️ Light";
  renderBgFx();
}
function renderBgFx() {
  const el = document.getElementById("bgfx");
  let dots = "";
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * 100,
      y = Math.random() * 100,
      r = Math.random() * 1.6 + 0.4;
    dots += `<circle cx="${x}%" cy="${y}%" r="${r}" fill="${state.theme === "dark" ? "#22d3ee" : "#6366f1"}" opacity="${(Math.random() * 0.5 + 0.2).toFixed(2)}"/>`;
  }
  el.innerHTML = `<svg>${dots}</svg>`;
}

/* ===================== ICONS ===================== */
const ICONS = {
  brain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9.5 2a3.5 3.5 0 0 0-3.5 3.5v1A3.5 3.5 0 0 0 4 9.5v1A3.5 3.5 0 0 0 2.5 14v.5A3.5 3.5 0 0 0 6 18h.5M9.5 2a3.5 3.5 0 0 1 3.5 3.5v13A3.5 3.5 0 0 1 9.5 22M14.5 2a3.5 3.5 0 0 1 3.5 3.5v1A3.5 3.5 0 0 1 20 9.5v1a3.5 3.5 0 0 1 1.5 3v.5A3.5 3.5 0 0 1 18 18h-.5M14.5 2a3.5 3.5 0 0 0-3.5 3.5v13a3.5 3.5 0 0 0 3.5 3.5"/></svg>`,
  tags: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20.59 13.41 11 3.83a2 2 0 0 0-1.41-.58H4a1 1 0 0 0-1 1v5.59a2 2 0 0 0 .58 1.41l9.58 9.58a2 2 0 0 0 2.83 0l6.59-6.59a2 2 0 0 0 0-2.83Z"/><circle cx="7" cy="7" r="1"/></svg>`,
  cluster: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><circle cx="12" cy="12" r="2.5"/><path d="M8.2 7.5 10.3 10.3M15.8 7.5 13.7 10.3M8.2 16.5 10.3 13.7M15.8 16.5 13.7 13.7"/></svg>`,
  spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>`,
  target: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>`,
};

/* ===================== RENDER ROOT ===================== */
function render() {
  const root = document.getElementById("screens");
  if (state.screen === "home") root.innerHTML = renderHome();
  else if (state.screen === "quiz") root.innerHTML = renderQuiz();
  else if (state.screen === "result") root.innerHTML = renderResult();
  else if (state.screen === "teacherLogin")
    root.innerHTML = renderTeacherLogin();
  else if (state.screen === "teacherDash") root.innerHTML = renderTeacherDash();
  renderBgFx();
}

/* ===================== HOME ===================== */
function renderHome() {
  return `
  <div class="glass hero">
    <h1>Learning Techniques in AI Quiz</h1>
    <p>Explore the two foundational pillars of machine learning — <b>Supervised Learning</b>, where models learn from labelled examples, and <b>Unsupervised Learning</b>, where models uncover hidden patterns on their own. Answer 15 questions, get randomly called on like in a real classroom, and see how your understanding stacks up.</p>
    <div class="badges">
      <div class="badge glass">${ICONS.tags}<span>Supervised Learning</span></div>
      <div class="badge glass">${ICONS.cluster}<span>Unsupervised Learning</span></div>
      <div class="badge glass">${ICONS.spark}<span>15 Questions</span></div>
    </div>
    <button class="neon-btn" onclick="startQuiz()">🚀 Start Quiz</button>
  </div>

  <div class="topics-grid">
    <div class="glass topic-card">
      <div class="topic-icon" style="color:var(--cyan)">${ICONS.tags}</div>
      <h3>Supervised Learning</h3>
      <p>Models are trained on labelled datasets — every input comes with a known correct output. The algorithm learns to map inputs to outputs, used in tasks like classification and regression.</p>
    </div>
    <div class="glass topic-card">
      <div class="topic-icon" style="color:var(--purple)">${ICONS.cluster}</div>
      <h3>Unsupervised Learning</h3>
      <p>Models work with unlabeled data and try to discover hidden structures, groupings, or relationships on their own — powering clustering, dimensionality reduction, and anomaly detection.</p>
    </div>
  </div>

  <div class="glass tracker-card">
    <div class="tracker-stat"><div class="num">${TOTAL_Q}</div><div class="lbl">Questions</div></div>
    <div class="tracker-stat"><div class="num">${TOTAL_STUDENTS}</div><div class="lbl">Roll Numbers</div></div>
    <div class="progress-outer"><div class="progress-inner" style="width:${(attempted() / TOTAL_Q) * 100}%"></div></div>
    <div class="tracker-stat"><div class="num">${attempted()}/${TOTAL_Q}</div><div class="lbl">Progress</div></div>
  </div>

  <footer class="note">Built for classroom use • Teacher controls available via the Teacher button above</footer>
  `;
}

function startQuiz() {
  state.screen = "quiz";
  render();
}

/* ===================== QUIZ GRID ===================== */
function renderQuiz() {
  let grid = "";
  for (let i = 0; i < TOTAL_Q; i++) {
    const ans = state.answers[i];
    const done = !!ans;
    const cls = done ? (ans.correct ? "done" : "done wrongdone") : "";
    grid += `<div class="glass qnum ${cls}" onclick="${done ? "" : `questionClicked(${i})`}">
      ${done ? `<span class="tick">${ans.correct ? "✅" : "❌"}</span>` : `<div>Q${i + 1}</div>`}
      <span class="tag">${done ? (ans.correct ? "Correct" : "Wrong") : "Tap to call"}</span>
    </div>`;
  }
  return `
  <div class="section-title">
    <h2>📋 Quiz Questions</h2>
    <button class="icon-btn" onclick="goHome()">⬅ Home</button>
  </div>

  <div class="glass progress-card">
    <div class="pstats">
      <div class="pstat"><div class="v" style="color:var(--green)">${score()}</div><div class="l">Score</div></div>
      <div class="pstat"><div class="v">${attempted()}</div><div class="l">Attempted</div></div>
      <div class="pstat"><div class="v">${remaining()}</div><div class="l">Remaining</div></div>
      <div class="pstat"><div class="v" style="color:var(--purple)">${studentsSelectedCount()}/${TOTAL_STUDENTS}</div><div class="l">Students Selected</div></div>
      <div class="pstat"><div class="v" style="color:var(--cyan)">${state.availableStudents.length}</div><div class="l">Remaining Students</div></div>
    </div>
  </div>
  <div class="progress-outer" style="height:12px;margin-bottom:24px;">
    <div class="progress-inner" style="width:${(attempted() / TOTAL_Q) * 100}%"></div>
  </div>
  <p style="text-align:center;color:var(--text-dim);font-size:13px;margin-top:-14px;margin-bottom:22px;">${attempted()}/${TOTAL_Q} Questions Completed</p>

  <div class="qgrid">${grid}</div>
  `;
}

function goHome() {
  state.screen = "home";
  render();
}

/* ===================== QUESTION FLOW ===================== */
function questionClicked(qIndex) {
  if (state.answers[qIndex]) return;

  // Step 1: select student
  if (state.availableStudents.length === 0) {
    state.availableStudents = Array.from(
      { length: TOTAL_STUDENTS },
      (_, i) => i + 1,
    );
  }
  const idx = Math.floor(Math.random() * state.availableStudents.length);
  const roll = state.availableStudents[idx];
  state.availableStudents.splice(idx, 1);
  state.currentStudent = roll;
  state.currentQ = qIndex;
  state.locked = false;
  state.shownExplain = false;

  showRoulette(roll, qIndex);
}

function showRoulette(roll, qIndex) {
  const modal = document.getElementById("modalRoot");
  modal.innerHTML = `
  <div class="modal-backdrop">
    <div class="glass modal roulette-wrap" id="rouletteModal">
      <h3>🎓 Selecting Student</h3>
      <div class="roulette-display" id="rouletteNum">--</div>
      <div class="spinner-track"><div class="spinner-bar"></div></div>
      <div class="roulette-sub" id="rouletteSub">Spinning roulette...</div>
      <div class="roulette-sub" style="margin-top:10px;">Students Selected: ${studentsSelectedCount()}/${TOTAL_STUDENTS} &nbsp;•&nbsp; Remaining: ${state.availableStudents.length}</div>
    </div>
  </div>`;

  const numEl = document.getElementById("rouletteNum");
  let count = 0;
  const totalTicks = 18; // ~3 seconds at ~165ms
  const interval = setInterval(() => {
    count++;
    const randomShow = Math.floor(Math.random() * TOTAL_STUDENTS) + 1;
    numEl.textContent = count >= totalTicks ? roll : randomShow;
    if (count >= totalTicks) {
      clearInterval(interval);
      document.getElementById("rouletteSub").innerHTML =
        `<span class="result-pop">🎯 Roll Number ${roll}, please answer this question!</span>`;
      setTimeout(() => {
        showQuestion(roll, qIndex);
      }, 1100);
    }
  }, 165);
}

function showQuestion(roll, qIndex) {
  const modal = document.getElementById("modalRoot");
  const Q = QUESTIONS[qIndex];
  const letters = ["A", "B", "C", "D"];
  modal.innerHTML = `
  <div class="modal-backdrop">
    <div class="glass modal" id="questionModal" style="max-width:600px;">
      <div class="q-meta">
        <span class="student-chip">🎯 Roll No. ${roll}</span>
        <span>Question ${qIndex + 1} of ${TOTAL_Q} • <span style="color:var(--cyan)">${Q.topic}</span></span>
      </div>
      <div class="q-text">Q${qIndex + 1}. ${Q.q}</div>
      <div class="options" id="optionsWrap">
        ${Q.opts.map((o, i) => `<div class="opt" data-i="${i}" onclick="submitAnswer(${qIndex},${i})"><span class="lbl-letter">${letters[i]}.</span>${o}</div>`).join("")}
      </div>
      <div id="explainWrap"></div>
      <div class="q-actions" id="qActionsWrap"></div>
    </div>
  </div>`;
}

function submitAnswer(qIndex, chosenIdx) {
  if (state.locked) return;
  state.locked = true;
  const Q = QUESTIONS[qIndex];
  const correct = chosenIdx === Q.ans;
  const roll = state.currentStudent;

  state.answers[qIndex] = { correct, roll, chosen: chosenIdx };

  // visually lock options
  const optsEls = document.querySelectorAll("#optionsWrap .opt");
  optsEls.forEach((el) => {
    el.classList.add("locked");
    const i = parseInt(el.dataset.i);
    if (i === Q.ans) el.classList.add("correct");
    if (i === chosenIdx && chosenIdx !== Q.ans) el.classList.add("wrong");
  });

  document.getElementById("explainWrap").innerHTML = `
    <div class="explain"><b>${correct ? "✅ Correct!" : "📘 Explanation:"}</b> ${Q.exp}</div>
  `;

  if (correct) {
    playSuccessSound();
    document.getElementById("qActionsWrap").innerHTML = `
      <button class="neon-btn small" onclick="closeQuestionModal()">Continue ➜</button>
    `;
  } else {
    document.getElementById("qActionsWrap").innerHTML = `
      <button class="neon-btn small ghost" onclick="${state.punishmentsEnabled ? "showPunishment()" : "closeQuestionModal()"}">${state.punishmentsEnabled ? "See Challenge ➜" : "Continue ➜"}</button>
    `;
  }
}

function playSuccessSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(523.25, ctx.currentTime);
    o.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1);
    o.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2);
    g.gain.setValueAtTime(0.15, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.5);
  } catch (e) {}
}

function showPunishment() {
  const Q = QUESTIONS[state.currentQ];
  const list = getActivePunishments();
  const p = list[Math.floor(Math.random() * list.length)];
  const modal = document.getElementById("modalRoot");
  modal.innerHTML = `
  <div class="modal-backdrop">
    <div class="glass modal punish-modal">
      <div class="x-icon">❌</div>
      <h2>Wrong Answer!</h2>
      <div class="correct-line">Correct Answer: <b style="color:var(--green)">${Q.opts[Q.ans]}</b></div>
      <div class="punish-box">
        <div class="ptitle">🎭 Classroom Challenge</div>
        <div class="ptext">🎤 ${p}</div>
      </div>
      <button class="neon-btn" onclick="closeQuestionModal()">Challenge Completed ✅</button>
    </div>
  </div>`;
}

function getActivePunishments() {
  return DEFAULT_PUNISHMENTS;
}

function closeQuestionModal() {
  document.getElementById("modalRoot").innerHTML = "";
  state.currentQ = null;
  state.currentStudent = null;
  if (attempted() === TOTAL_Q) {
    state.screen = "result";
  }
  render();
}

/* ===================== RESULT SCREEN ===================== */
function renderResult() {
  const correct = score();
  const wrong = attempted() - correct;
  const pct = Math.round((correct / TOTAL_Q) * 100);
  const pass = pct >= 40;

  if (pct >= 80 && !state._confettiShown) {
    state._confettiShown = true;
    setTimeout(fireConfetti, 200);
  }

  return `
  <div class="glass result-hero">
    <h1 style="font-size:30px;background:linear-gradient(90deg,var(--cyan),var(--purple));-webkit-background-clip:text;background-clip:text;color:transparent;">Quiz Completed!</h1>
    <div class="status ${pass ? "pass" : "fail"}">${pass ? "🎉 PASS" : "⚠️ FAIL"}</div>

    <div class="result-grid">
      <div class="glass result-tile"><div class="v">${correct}/${TOTAL_Q}</div><div class="l">Total Marks</div></div>
      <div class="glass result-tile"><div class="v">${pct}%</div><div class="l">Percentage</div></div>
      <div class="glass result-tile" style="color:var(--green)"><div class="v" style="color:var(--green)">${correct}</div><div class="l">Correct Answers</div></div>
      <div class="glass result-tile"><div class="v" style="color:var(--red)">${wrong}</div><div class="l">Wrong Answers</div></div>
    </div>

    <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-top:20px;">
      <button class="neon-btn" onclick="restartQuiz()">🔄 Restart Quiz</button>
      <button class="neon-btn ghost" onclick="downloadResult()">⬇ Download Result</button>
      <button class="neon-btn purple" onclick="goHome()">🏠 Home</button>
    </div>
  </div>
  `;
}

function restartQuiz() {
  state.answers = {};
  state.availableStudents = Array.from(
    { length: TOTAL_STUDENTS },
    (_, i) => i + 1,
  );
  state._confettiShown = false;
  state.screen = "quiz";
  render();
}

function downloadResult() {
  const correct = score();
  const wrong = attempted() - correct;
  const pct = Math.round((correct / TOTAL_Q) * 100);
  const pass = pct >= 40;
  let lines = ["Learning Techniques in AI Quiz - Result", ""];
  lines.push(`Total Marks: ${correct}/${TOTAL_Q}`);
  lines.push(`Percentage: ${pct}%`);
  lines.push(`Correct Answers: ${correct}`);
  lines.push(`Wrong Answers: ${wrong}`);
  lines.push(`Status: ${pass ? "Pass" : "Fail"}`);
  lines.push("");
  lines.push("Question-wise breakdown:");
  for (let i = 0; i < TOTAL_Q; i++) {
    const a = state.answers[i];
    if (a) {
      lines.push(
        `Q${i + 1} (Roll No. ${a.roll}): ${a.correct ? "Correct" : "Wrong"}`,
      );
    }
  }
  const blob = new Blob([lines.join("\n")], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "quiz_result.txt";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function fireConfetti() {
  const colors = ["#22d3ee", "#8b5cf6", "#3b82f6", "#f8fafc"];
  for (let i = 0; i < 70; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    piece.style.animation = `confettiFall ${2 + Math.random() * 2}s linear forwards`;
    piece.style.opacity = "0.9";
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 4200);
  }
}
const styleSheet = document.createElement("style");
styleSheet.textContent = `@keyframes confettiFall{to{transform:translateY(105vh) rotate(720deg);opacity:0.3;}}`;
document.head.appendChild(styleSheet);

/* ===================== TEACHER LOGIN ===================== */
function openTeacherLogin() {
  state.screen = "teacherLogin";
  render();
}
function renderTeacherLogin() {
  return `
  <div class="glass" style="max-width:420px;margin:60px auto;padding:34px;text-align:center;">
    <div style="font-size:32px;margin-bottom:8px;">🛠️</div>
    <h2 style="margin:0 0 6px;">Teacher Dashboard</h2>
    <p style="color:var(--text-dim);font-size:13.5px;margin-bottom:22px;">Enter password to continue</p>
    <input type="password" id="teacherPass" class="text-input" placeholder="Password" style="margin-bottom:14px;" onkeydown="if(event.key==='Enter')checkTeacherPass()">
    <div id="loginError" style="color:var(--red);font-size:12.5px;margin-bottom:10px;height:14px;"></div>
    <button class="neon-btn" style="width:100%;" onclick="checkTeacherPass()">Login</button>
    <button class="link-btn" style="margin-top:14px;" onclick="goHome()">⬅ Back to Home</button>
  </div>
  `;
}
function checkTeacherPass() {
  const val = document.getElementById("teacherPass").value;
  if (val === "teacher123") {
    state.screen = "teacherDash";
    render();
  } else {
    document.getElementById("loginError").textContent =
      "Incorrect password. Try again.";
  }
}

/* ===================== TEACHER DASHBOARD ===================== */
let dashSort = { key: null, dir: 1 };
let dashSearch = "";

function renderTeacherDash() {
  const correct = score();
  const wrong = attempted() - correct;
  const pct = TOTAL_Q ? Math.round((correct / TOTAL_Q) * 100) : 0;
  const classAvgPct = pct; // single-session demo; in multi-session this would average across students

  let rows = Object.keys(state.answers).map((qi) => {
    const a = state.answers[qi];
    return {
      q: parseInt(qi) + 1,
      roll: a.roll,
      result: a.correct ? "Correct" : "Wrong",
    };
  });

  if (dashSearch) {
    rows = rows.filter((r) => String(r.roll).includes(dashSearch));
  }
  if (dashSort.key) {
    rows.sort((a, b) => {
      let va = a[dashSort.key],
        vb = b[dashSort.key];
      if (typeof va === "string") va = va.toLowerCase();
      if (typeof vb === "string") vb = vb.toLowerCase();
      return va > vb ? dashSort.dir : va < vb ? -dashSort.dir : 0;
    });
  }

  const rowsHtml = rows.length
    ? rows
        .map(
          (r) => `
    <tr>
      <td>Q${r.q}</td>
      <td>${r.roll}</td>
      <td style="color:${r.result === "Correct" ? "var(--green)" : "var(--red)"}">${r.result}</td>
    </tr>
  `,
        )
        .join("")
    : `<tr><td colspan="3" style="color:var(--text-dim);text-align:center;padding:18px;">No results yet</td></tr>`;

  const punishmentToggles = DEFAULT_PUNISHMENTS.map(
    (p, i) => `
    <div class="toggle-pill">
      <span>${p}</span>
      <label class="switch">
        <input type="checkbox" class="lock-input" ${state.punishmentsEnabled ? "checked" : ""} onchange="togglePunishmentsGlobal(this.checked)">
        <span class="slider-switch"></span>
      </label>
    </div>
  `,
  ).join("");

  return `
  <div class="section-title">
    <h2>🛠️ Teacher Dashboard</h2>
    <div style="display:flex;gap:10px;">
      <button class="icon-btn" onclick="exportCSV()">⬇ Export CSV</button>
      <button class="icon-btn" onclick="goHome()">⬅ Home</button>
    </div>
  </div>

  <div class="glass dash-section">
    <h3>📊 Class Overview</h3>
    <div class="result-grid" style="margin:0;">
      <div class="glass result-tile"><div class="v">${studentsSelectedCount()}/${TOTAL_STUDENTS}</div><div class="l">Students Selected</div></div>
      <div class="glass result-tile"><div class="v">${attempted()}/${TOTAL_Q}</div><div class="l">Questions Attempted</div></div>
      <div class="glass result-tile" style="color:var(--green)"><div class="v" style="color:var(--green)">${correct}</div><div class="l">Correct</div></div>
      <div class="glass result-tile"><div class="v">${classAvgPct}%</div><div class="l">Class Average</div></div>
    </div>
  </div>

  <div class="glass dash-section">
    <h3>🔍 Selected Roll Numbers & Results</h3>
    <div class="row-flex">
      <div style="flex:1;min-width:180px;"><input class="search-input" placeholder="Search roll number..." oninput="dashSearch=this.value; renderDashTableOnly()" id="searchBox"></div>
      <span class="tag-pill">${state.availableStudents.length} students remaining in pool</span>
    </div>
    <div id="dashTableWrap">
      <table class="dash-table">
        <thead><tr>
          <th onclick="sortDash('q')">Question ⇅</th>
          <th onclick="sortDash('roll')">Roll No. ⇅</th>
          <th onclick="sortDash('result')">Result ⇅</th>
        </tr></thead>
        <tbody id="dashTbody">${rowsHtml}</tbody>
      </table>
    </div>
  </div>

  <div class="glass dash-section">
    <h3>🎭 Punishment Settings</h3>
    <div class="toggle-pill" style="background:rgba(34,211,238,.08);border-color:rgba(34,211,238,.3);">
      <span><b>Enable Punishments (Global)</b></span>
      <label class="switch">
        <input type="checkbox" class="lock-input" ${state.punishmentsEnabled ? "checked" : ""} onchange="togglePunishmentsGlobal(this.checked)">
        <span class="slider-switch"></span>
      </label>
    </div>
    <p style="color:var(--text-dim);font-size:12.5px;margin:14px 0 8px;">Punishment pool (random selection each time a student answers incorrectly):</p>
    <div style="opacity:${state.punishmentsEnabled ? 1 : 0.5}; pointer-events:${state.punishmentsEnabled ? "auto" : "none"};">
      ${DEFAULT_PUNISHMENTS.map((p) => `<div class="toggle-pill" style="cursor:default;"><span>${p}</span><span class="tag-pill">active</span></div>`).join("")}
    </div>
  </div>
  `;
}

function renderDashTableOnly() {
  // re-render full dash to keep sort/search state simple & consistent
  render();
  setTimeout(() => {
    const sb = document.getElementById("searchBox");
    if (sb) {
      sb.value = dashSearch;
      sb.focus();
    }
  }, 0);
}

function sortDash(key) {
  if (dashSort.key === key) dashSort.dir *= -1;
  else {
    dashSort.key = key;
    dashSort.dir = 1;
  }
  render();
}

function togglePunishmentsGlobal(val) {
  state.punishmentsEnabled = val;
  render();
}

function exportCSV() {
  let csv = "Question,RollNumber,Result\n";
  Object.keys(state.answers).forEach((qi) => {
    const a = state.answers[qi];
    csv += `Q${parseInt(qi) + 1},${a.roll},${a.correct ? "Correct" : "Wrong"}\n`;
  });
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "quiz_results.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ===================== INIT ===================== */
render();
