const quizData = {
  html: [
    {
      question: "What does HTML stand for?",
      options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"],
      correct: 0
    },
    {
      question: "Which HTML tag is used to define the largest heading?",
      options: ["heading", "h6", "h1", "head"],
      correct: 2
    },
    {
      question: "Which element is used to create an unordered list?",
      options: ["ol", "li", "list", "ul"],
      correct: 3
    },
    {
      question: "What is the correct HTML element for inserting a line break?",
      options: ["break", "lb", "br", "newline"],
      correct: 2
    },
    {
      question: "Which attribute specifies an alternate text for an image?",
      options: ["title", "alt", "src", "longdesc"],
      correct: 1
    },
    {
      question: "Which HTML element defines the title of a document?",
      options: ["meta", "header", "title", "head"],
      correct: 2
    },
    {
      question: "What is the correct HTML for creating a hyperlink?",
      options: ['a url="http://example.com"', 'a href="http://example.com"', 'link href="http://example.com"', 'hyperlink http://example.com/hyperlink'],
      correct: 1
    },
    {
      question: "Which input type is used for a password field?",
      options: ['input type="text"', 'input type="password"', 'input type="hidden"', 'input type="secret"'],
      correct: 1
    },
    {
      question: "Which tag is used to define an internal style sheet?",
      options: ["css", "script", "style", "link"],
      correct: 2
    },
    {
      question: "Which HTML attribute is used to define inline styles?",
      options: ["style", "class", "font", "styles"],
      correct: 0
    }
  ],
  css: [
    {
      question: "What does CSS stand for?",
      options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"],
      correct: 1
    },
    {
      question: "Which property is used to change the background color?",
      options: ["bgcolor", "color", "background-color", "bg-color"],
      correct: 2
    },
    {
      question: "Which property controls the text size?",
      options: ["text-size", "font-style", "font-size", "text-style"],
      correct: 2
    },
    {
      question: "How do you select an element with id 'demo'?",
      options: [".demo", "*demo", "#demo", "demo"],
      correct: 2
    },
    {
      question: "Which property is used to change the font of an element?",
      options: ["font-family", "font-style", "font-weight", "text-font"],
      correct: 0
    },
    {
      question: "How do you make text bold in CSS?",
      options: ["font-weight: bold", "text-style: bold", "font-style: bold", "text-weight: bold"],
      correct: 0
    },
    {
      question: "Which property creates space between the border and content?",
      options: ["margin", "spacing", "padding", "border-spacing"],
      correct: 2
    },
    {
      question: "What is the default value of the position property?",
      options: ["relative", "fixed", "absolute", "static"],
      correct: 3
    },
    {
      question: "Which CSS property creates rounded corners?",
      options: ["corner-radius", "border-radius", "border-corner", "round-border"],
      correct: 1
    },
    {
      question: "How do you select all <p> elements inside a <div>?",
      options: ["div p", "div > p", "div + p", "div ~ p"],
      correct: 0
    }
  ],
  javascript: [
    {
      question: "Which company originally developed JavaScript?",
      options: ["Microsoft", "Netscape", "Google", "Apple"],
      correct: 1
    },
    {
      question: "What is the correct syntax for referring to an external script?",
      options: ['script href="script.js"', 'script name="script.js"', 'script src="script.js"', 'script file="script.js"'],
      correct: 2
    },
    {
      question: "How do you create a function in JavaScript?",
      options: ["function myFunc()", "create myFunc()", "def myFunc()", "function = myFunc()"],
      correct: 0
    },
    {
      question: "Which operator is used to assign a value to a variable?",
      options: ["==", "===", "=", ":="],
      correct: 2
    },
    {
      question: "Which keyword is used to declare a block-scoped variable?",
      options: ["var", "let", "dim", "define"],
      correct: 1
    },
    {
      question: "Which method converts a JSON string to a JavaScript object?",
      options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.toObject()"],
      correct: 0
    },
    {
      question: "What is the output of typeof null?",
      options: ['"null"', '"undefined"', '"object"', '"number"'],
      correct: 2
    },
    {
      question: "Which array method adds an element to the end of an array?",
      options: ["push()", "append()", "add()", "insert()"],
      correct: 0
    },
    {
      question: "What does the === operator check?",
      options: ["Value only", "Type only", "Value and type", "Reference only"],
      correct: 2
    },
    {
      question: "Which method is used to add an event listener to an element?",
      options: ["element.onEvent()", "element.attachEvent()", "element.addEventListener()", "element.setEvent()"],
      correct: 2
    }
  ]
};

// Category display names
const categoryNames = {
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript"
};

// ---- Toast Notification System ----
function showToast(message, type = "info") {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  const icons = { success: "fa-check-circle", error: "fa-exclamation-circle", info: "fa-info-circle" };
  toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i> ${message}`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("out");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ---- Authentication System (LocalStorage) ----
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem("quizMaster_users")) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem("quizMaster_users", JSON.stringify(users));
}

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem("quizMaster_currentUser"));
  } catch {
    return null;
  }
}

function setCurrentUser(user) {
  localStorage.setItem("quizMaster_currentUser", JSON.stringify(user));
}

function clearCurrentUser() {
  localStorage.removeItem("quizMaster_currentUser");
}

function signupUser(name, email, password) {
  if (!name.trim() || !email.trim() || !password.trim()) {
    return { success: false, message: "All fields are required." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, message: "Please enter a valid email address." };
  }
  if (password.length < 6) {
    return { success: false, message: "Password must be at least 6 characters." };
  }
  const users = getUsers();
  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, message: "An account with this email already exists." };
  }
  const user = { name: name.trim(), email: email.toLowerCase().trim(), password };
  users.push(user);
  saveUsers(users);
  setCurrentUser({ name: user.name, email: user.email });
  return { success: true, message: "Account created successfully!" };
}

function loginUser(email, password) {
  if (!email.trim() || !password.trim()) {
    return { success: false, message: "Please enter email and password." };
  }
  const users = getUsers();
  const user = users.find(u => u.email === email.toLowerCase().trim() && u.password === password);
  if (!user) {
    return { success: false, message: "Invalid email or password." };
  }
  setCurrentUser({ name: user.name, email: user.email });
  return { success: true, message: `Welcome back, ${user.name}!` };
}

function logoutUser() {
  clearCurrentUser();
  showToast("Logged out successfully.", "info");
  setTimeout(() => { window.location.href = "index.html"; }, 500);
}

// Update nav UI based on auth state
function updateNavAuth() {
  const user = getCurrentUser();
  const authArea = document.getElementById("nav-auth-area");
  if (!authArea) return;

  if (user) {
    const initials = user.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
    authArea.innerHTML = `
      <div class="nav-user">
        <div class="avatar">${initials}</div>
        <span>${user.name}</span>
      </div>
      <button class="btn-ghost" onclick="logoutUser()" style="font-size:0.82rem; color:var(--muted);">Logout</button>
    `;
  } else {
    authArea.innerHTML = `
      <a href="login.html" class="btn-ghost" style="font-size:0.88rem;">Login</a>
      <a href="signup.html" class="nav-btn">Sign Up</a>
    `;
  }
}

// Mobile hamburger toggle
function initHamburger() {
  const btn = document.querySelector(".hamburger");
  const links = document.querySelector(".nav-links");
  if (btn && links) {
    btn.addEventListener("click", () => {
      links.classList.toggle("open");
    });
    // Close on link click
    links.querySelectorAll("a, button").forEach(el => {
      el.addEventListener("click", () => links.classList.remove("open"));
    });
  }
}

// ---- Particle System (Landing Page) ----
function initParticles() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let width, height, particles = [], mouse = { x: -1000, y: -1000 };
  const PARTICLE_COUNT = 55;
  const CONNECT_DIST = 140;

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      r: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.2
    };
  }

  function init() {
    resize();
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(createParticle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      // Mouse repulsion
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        const force = (150 - dist) / 150 * 0.02;
        p.vx += dx / dist * force;
        p.vy += dy / dist * force;
      }

      p.x += p.vx;
      p.y += p.vy;

      // Dampen
      p.vx *= 0.999;
      p.vy *= 0.999;

      // Wrap around
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0.5, p.r), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245, 158, 11, ${p.opacity})`;
      ctx.fill();
    });

    // Connect nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECT_DIST) {
          const alpha = (1 - dist / CONNECT_DIST) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(245, 158, 11, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  canvas.parentElement.addEventListener("mousemove", e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  canvas.parentElement.addEventListener("mouseleave", () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  window.addEventListener("resize", () => { resize(); });
  init();
  animate();
}

// ---- Quiz Engine ----
const QUIZ_TIME = 600; // 10 minutes in seconds
let quizTimer = null;
let timeRemaining = QUIZ_TIME;

function startQuiz(category) {
  const questions = quizData[category];
  if (!questions) {
    showToast("Invalid category.", "error");
    return;
  }

  localStorage.setItem("quizCategory", category);
  localStorage.setItem("quizState", JSON.stringify({
    currentQuestion: 0,
    answers: new Array(questions.length).fill(null),
    timeRemaining: QUIZ_TIME
  }));

  window.location.href = "quiz.html";
}

function getQuizState() {
  try {
    return JSON.parse(localStorage.getItem("quizState"));
  } catch {
    return null;
  }
}

function saveQuizState(state) {
  localStorage.setItem("quizState", JSON.stringify(state));
}

function loadQuestion() {
  const state = getQuizState();
  const category = localStorage.getItem("quizCategory");
  if (!state || !category) {
    window.location.href = "categories.html";
    return;
  }

  const questions = quizData[category];
  const q = questions[state.currentQuestion];

  // Update progress
  const progressFill = document.getElementById("quiz-progress-fill");
  const progressText = document.getElementById("quiz-progress-text");
  const total = questions.length;
  const current = state.currentQuestion + 1;

  if (progressFill) progressFill.style.width = `${(current / total) * 100}%`;
  if (progressText) progressText.textContent = `Question ${current} of ${total}`;

  // Update question content
  const qNum = document.getElementById("question-number");
  const qText = document.getElementById("question-text");
  const optList = document.getElementById("options-list");
  const nextBtn = document.getElementById("next-btn");

  if (qNum) qNum.textContent = `Question ${current}`;
  if (qText) qText.textContent = q.question;

  // Build options
  const letters = ["A", "B", "C", "D"];
  if (optList) {
    optList.innerHTML = "";
    q.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.setAttribute("aria-label", `Option ${letters[i]}: ${opt}`);
      btn.innerHTML = `<span class="option-letter">${letters[i]}</span><span>${opt}</span>`;
      btn.addEventListener("click", () => selectAnswer(i));
      optList.appendChild(btn);
    });
  }

  // Update next button
  if (nextBtn) {
    const isLast = state.currentQuestion === total - 1;
    nextBtn.textContent = isLast ? "Submit Quiz" : "Next Question";
    nextBtn.disabled = true;
  }

  // Trigger animation
  const card = document.querySelector(".question-card");
  if (card) {
    card.style.animation = "none";
    card.offsetHeight; // reflow
    card.style.animation = "fadeSlideIn 0.4s ease-out";
  }
}

function selectAnswer(index) {
  const state = getQuizState();
  const category = localStorage.getItem("quizCategory");
  if (!state || !category) return;

  // If already answered, ignore
  if (state.answers[state.currentQuestion] !== null) return;

  const questions = quizData[category];
  const q = questions[state.currentQuestion];
  const correct = q.correct;

  // Save answer
  state.answers[state.currentQuestion] = index;
  saveQuizState(state);

  // Visual feedback
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === correct) {
      btn.classList.add("correct");
    } else if (i === index && i !== correct) {
      btn.classList.add("wrong");
    }
  });

  // Enable next button
  const nextBtn = document.getElementById("next-btn");
  if (nextBtn) nextBtn.disabled = false;
}

function nextQuestion() {
  const state = getQuizState();
  const category = localStorage.getItem("quizCategory");
  if (!state || !category) return;

  const total = quizData[category].length;

  if (state.currentQuestion < total - 1) {
    state.currentQuestion++;
    saveQuizState(state);
    loadQuestion();
  } else {
    submitQuiz();
  }
}

function submitQuiz() {
  stopTimer();
  const state = getQuizState();
  const category = localStorage.getItem("quizCategory");
  if (!state || !category) return;

  const questions = quizData[category];
  const total = questions.length;
  const attempted = state.answers.filter(a => a !== null).length;
  let correct = 0;

  questions.forEach((q, i) => {
    if (state.answers[i] === q.correct) correct++;
  });

  const wrong = attempted - correct;
  const score = correct;
  const percentage = Math.round((correct / total) * 100);
  const grade = getGrade(percentage);

  const results = {
    category,
    categoryName: categoryNames[category],
    total,
    attempted,
    correct,
    wrong,
    score,
    percentage,
    grade
  };

  localStorage.setItem("quizResults", JSON.stringify(results));
  localStorage.removeItem("quizState");
  window.location.href = "result.html";
}

function getGrade(percentage) {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B";
  if (percentage >= 60) return "C";
  if (percentage >= 50) return "D";
  return "F";
}

// ---- Timer ----
function startTimer() {
  const state = getQuizState();
  if (!state) return;
  timeRemaining = state.timeRemaining || QUIZ_TIME;
  updateTimerDisplay();

  quizTimer = setInterval(() => {
    timeRemaining--;
    // Persist time
    const s = getQuizState();
    if (s) {
      s.timeRemaining = timeRemaining;
      saveQuizState(s);
    }
    updateTimerDisplay();

    if (timeRemaining <= 0) {
      stopTimer();
      showToast("Time is up! Auto-submitting your quiz.", "error");
      setTimeout(() => submitQuiz(), 1000);
    }
  }, 1000);
}

function stopTimer() {
  if (quizTimer) {
    clearInterval(quizTimer);
    quizTimer = null;
  }
}

function updateTimerDisplay() {
  const el = document.getElementById("quiz-timer");
  if (!el) return;
  const mins = Math.floor(Math.max(0, timeRemaining) / 60);
  const secs = Math.max(0, timeRemaining) % 60;
  el.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

  // Warning state
  const wrapper = el.closest(".quiz-timer");
  if (wrapper) {
    if (timeRemaining <= 60) {
      wrapper.classList.add("warning");
    } else {
      wrapper.classList.remove("warning");
    }
  }
}

// ---- Result Page ----
function loadResults() {
  try {
    const results = JSON.parse(localStorage.getItem("quizResults"));
    if (!results) {
      window.location.href = "categories.html";
      return;
    }
    return results;
  } catch {
    window.location.href = "categories.html";
    return null;
  }
}

function displayResults() {
  const r = loadResults();
  if (!r) return;

  // Category
  const catEl = document.getElementById("result-category");
  if (catEl) catEl.textContent = r.categoryName + " Quiz";

  // Percentage circle animation
  const pctEl = document.getElementById("result-percentage");
  const fgRing = document.getElementById("result-fg-ring");
  if (pctEl) pctEl.innerHTML = `${r.percentage}<span>%</span>`;
  if (fgRing) {
    const circumference = 2 * Math.PI * 80; // r=80
    const offset = circumference - (r.percentage / 100) * circumference;
    // Set grade class
    fgRing.classList.remove("grade-a", "grade-f");
    if (r.percentage >= 70) fgRing.classList.add("grade-a");
    else if (r.percentage < 50) fgRing.classList.add("grade-f");
    // Animate after small delay
    setTimeout(() => {
      fgRing.style.strokeDashoffset = offset;
    }, 200);
  }

  // Grade
  const gradeEl = document.getElementById("result-grade");
  if (gradeEl) {
    gradeEl.textContent = r.grade;
    gradeEl.className = "result-grade";
    if (r.grade === "A+" || r.grade === "A") gradeEl.classList.add("excellent");
    else if (r.grade === "B") gradeEl.classList.add("good");
    else if (r.grade === "C" || r.grade === "D") gradeEl.classList.add("average");
    else gradeEl.classList.add("poor");
  }

  // Stats
  const statMap = {
    "stat-total": r.total,
    "stat-attempted": r.attempted,
    "stat-correct": r.correct,
    "stat-wrong": r.wrong,
    "stat-score": r.score,
    "stat-percentage": r.percentage + "%"
  };
  Object.entries(statMap).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });

  // User name
  const user = getCurrentUser();
  const nameEl = document.getElementById("result-user-name");
  if (nameEl) {
    nameEl.textContent = user ? user.name : "Student";
  }

  // Confetti for good grades
  if (r.grade === "A+" || r.grade === "A") {
    setTimeout(() => launchConfetti(), 600);
  }

  // Clear results on leave so refresh doesn't show stale data
  window.addEventListener("beforeunload", () => {
    localStorage.removeItem("quizResults");
  });
}

// ---- Confetti ----
function launchConfetti() {
  const canvas = document.createElement("canvas");
  canvas.className = "confetti-canvas";
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#F59E0B", "#22C55E", "#EF4444", "#3B82F6", "#A855F7", "#EC4899", "#F97316"];
  const pieces = [];

  for (let i = 0; i < 150; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: Math.random() * 10 + 5,
      h: Math.random() * 6 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 4,
      vy: Math.random() * 3 + 2,
      rot: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 10,
      opacity: 1
    });
  }

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frame++;
    let alive = false;

    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04;
      p.rot += p.rotSpeed;
      if (frame > 120) p.opacity -= 0.01;
      p.opacity = Math.max(0, p.opacity);

      if (p.opacity > 0 && p.y < canvas.height + 50) {
        alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
    });

    if (alive) {
      requestAnimationFrame(animate);
    } else {
      canvas.remove();
    }
  }

  animate();

  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// ---- Form Validation Helpers ----
function showFieldError(input, errorEl, message) {
  input.classList.add("error");
  errorEl.textContent = message;
  errorEl.classList.add("visible");
}

function clearFieldError(input, errorEl) {
  input.classList.remove("error");
  errorEl.classList.remove("visible");
}

// ---- Init on DOM Ready ----
document.addEventListener("DOMContentLoaded", () => {
  updateNavAuth();
  initHamburger();

  // If landing page, init particles
  if (document.getElementById("hero-canvas")) {
    initParticles();
  }
});