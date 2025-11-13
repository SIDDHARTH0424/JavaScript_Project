// Practical 8: Import helper modules for storage and timers
import { savePlan, listPlans, clearPlans } from "./modules/storage.js";
import { startFocusTimer } from "./modules/timer.js";

document.addEventListener("DOMContentLoaded", function () {
  const pageName = document.body.getAttribute("data-page");

  greetVisitor();
  setupThemeToggle();
  updateVisitCounter();
  handleReloadRedirect(pageName);

  if (pageName === "home") {
    showHighlights();
    startAffirmations();
  }

  if (pageName === "programs") {
    addExtraProgramRow();
    setupBundleCalculator();
    loadCohortData();
  }

  if (pageName === "planner") {
    handlePlannerForm();
    renderSavedPlans();
    attachFocusTimer();
    attachReflectionAnalyzer();
    setupGradeEvaluator();
  }

  if (pageName === "resources") {
    setupColorGame();
    setupLogicLab();
    setupMemoryPlayground();
  }
});

// Practical 1 & 2: Greeting with template strings and defaults
function greetVisitor(name = "Trailblazer") {
  const message = document.getElementById("welcome-message");
  if (!message) {
    return;
  }

  const student = { first: "Thrive", last: "Friend" };
  const { first, last } = student;

  const parts = [
    `Hello ${name}!`,
    `Today is ${new Date().toLocaleDateString()}.`,
    `${first} ${last} wishes you calm energy.`,
  ];
  message.textContent = parts.join(" ");
}

// Practical 9: Theme toggle stored in localStorage
function setupThemeToggle() {
  const toggleButton = document.getElementById("theme-toggle");
  if (!toggleButton) {
    return;
  }

  const storedTheme = localStorage.getItem("thriveTheme") || "light";
  applyTheme(storedTheme);
  toggleButton.textContent = storedTheme === "dark" ? "Switch to Light" : "Switch Theme";

  toggleButton.addEventListener("click", function () {
    const current = document.body.classList.contains("dark-mode") ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("thriveTheme", next);
    toggleButton.textContent = next === "dark" ? "Switch to Light" : "Switch Theme";
  });
}

function applyTheme(mode) {
  if (mode === "dark") {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }
}

// Practical 9: Session visit counter
function updateVisitCounter() {
  const visitBox = document.getElementById("visit-count");
  if (!visitBox) {
    return;
  }

  const key = "thriveHomeVisits";
  const visits = Number(sessionStorage.getItem(key) || "0") + 1;
  sessionStorage.setItem(key, String(visits));
  visitBox.textContent = `You have visited this hub ${visits} time(s) in this tab.`;
}

// Practical 9 & 11: Handle reload redirects
function handleReloadRedirect(pageName) {
  const navEntry = performance.getEntriesByType("navigation")[0];
  if (!navEntry) {
    return;
  }

  if (pageName === "resources") {
    if (navEntry.type === "reload") {
      window.location.replace("community.html");
    } else {
      const message = document.getElementById("resource-message");
      if (message) {
        message.textContent =
          "First visit detected. Reload this page to jump automatically to our community inspiration feed.";
      }
    }
  }

  if (pageName === "community" && navEntry.type === "reload") {
    window.location.replace("https://www.mindful.org/meditation/mindfulness-getting-started/");
  }
}

// Home page helpers --------------------------------------------------------
function showHighlights() {
  const areaBox = document.getElementById("highlight-grid");
  if (!areaBox) {
    return;
  }

  const focusAreas = [
    {
      title: "Mindfulness Micro-breaks",
      detail: "Reset in under five minutes with guided breathing and quick journaling prompts.",
    },
    {
      title: "Movement Snacks",
      detail: "Stay energised with desk-friendly yoga flows and chair mobility exercises.",
    },
    {
      title: "Nutrition Nudges",
      detail: "Pair smart hydration reminders with nutrient-dense mini recipes.",
    },
  ];

  areaBox.innerHTML = "";
  focusAreas.forEach(function ({ title, detail }) {
    const article = document.createElement("article");
    article.className = "card";
    article.innerHTML = `<h3>${title}</h3><p>${detail}</p>`;
    areaBox.appendChild(article);
  });
}

function startAffirmations() {
  const note = document.getElementById("daily-affirmation");
  if (!note) {
    return;
  }

  const lines = [
    "You deserve the same care you give to others.",
    "Small shifts today compound into remarkable growth tomorrow.",
    "Every mindful pause strengthens your resilience.",
  ];

  let position = 0;
  note.textContent = lines[position];

  setInterval(function () {
    position += 1;
    if (position >= lines.length) {
      position = 0;
    }
    note.textContent = lines[position];
  }, 6000);
}

// Programs page ------------------------------------------------------------
function addExtraProgramRow() {
  const tbody = document.querySelector(".data-table tbody");
  if (!tbody) {
    return;
  }

  const row = tbody.insertRow();
  row.innerHTML = `
    <td>Sunrise Reset</td>
    <td>Outdoor grounding session with breathwork</td>
    <td>6:45 AM</td>
    <td>Park Pavilion</td>
  `;
}

function setupBundleCalculator() {
  const form = document.getElementById("bundle-form");
  const output = document.getElementById("bundle-output");
  const weeksInput = document.getElementById("bundle-weeks");

  if (!form || !output || !weeksInput) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const selected = Array.from(form.querySelectorAll("input[name='session']:checked"));
    if (selected.length === 0) {
      output.textContent = "Please choose at least one experience to calculate the estimate.";
      return;
    }

    const weeks = Math.max(1, Math.min(12, parseInt(weeksInput.value, 10) || 1));
    let weeklyTotal = 0;
    selected.forEach(function (box) {
      weeklyTotal += Number(box.dataset.price);
    });

    const base = weeklyTotal * weeks;
    let discount = 0;
    if (weeks >= 4 && selected.length >= 3) {
      discount = base * 0.1;
    }

    const finalAmount = base - discount;
    const note = discount
      ? "Bundle savings applied: Rs " + discount.toFixed(2) + ". "
      : "";

    output.innerHTML =
      "Weekly investment: Rs " +
      weeklyTotal.toFixed(2) +
      " × " +
      weeks +
      " weeks = Rs " +
      base.toFixed(2) +
      ". " +
      note +
      "<strong>Estimated total: Rs " +
      finalAmount.toFixed(2) +
      ".</strong>";
  });
}

function loadCohortData() {
  const tableBody = document.querySelector("#cohort-table tbody");
  const message = document.getElementById("cohort-message");
  if (!tableBody) {
    return;
  }

  fetch("data/cohort.json")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      tableBody.innerHTML = "";
      data.forEach(function (item) {
        const row = document.createElement("tr");
        if (item.score > 90) {
          row.style.backgroundColor = "rgba(254, 240, 138, 0.4)";
        }
        row.innerHTML = `
          <td>${item.id}</td>
          <td>${item.name}</td>
          <td>${item.focus}</td>
          <td>${item.score}</td>
        `;
        tableBody.appendChild(row);
      });
      if (message) {
        message.textContent = "Snapshot loaded using the Fetch API.";
      }
    })
    .catch(function () {
      if (message) {
        message.textContent = "Could not load cohort data right now.";
      }
    });
}

// Planner page -------------------------------------------------------------
function handlePlannerForm() {
  const form = document.getElementById("plan-form");
  const summaryBox = document.getElementById("plan-summary");
  if (!form || !summaryBox) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!validatePlannerInputs(form, summaryBox)) {
      return;
    }

    const planData = {
      name: form.elements["participant-name"].value.trim(),
      focus: form.elements["wellness-focus"].value,
      intensity: form.elements["intensity"].value,
      notes: form.elements["notes"].value.trim(),
      timestamp: new Date().toLocaleString(),
    };

    savePlan(planData);

    summaryBox.innerHTML = `
      <h3>Latest Plan Snapshot</h3>
      <p><strong>Name:</strong> ${planData.name}</p>
      <p><strong>Focus:</strong> ${planData.focus}</p>
      <p><strong>Intensity:</strong> ${planData.intensity}</p>
      <p><strong>Notes:</strong> ${planData.notes || "No additional notes provided."}</p>
      <p><em>Saved on ${planData.timestamp}</em></p>
    `;

    form.reset();
    form.elements["participant-name"].focus();
    renderSavedPlans();
  });

  ["participant-name", "notes"].forEach(function (field) {
    const input = form.elements[field];
    if (input) {
      input.addEventListener("input", function () {
        validatePlannerInputs(form, summaryBox, true);
      });
    }
  });
}

function validatePlannerInputs(form, summaryBox, silent) {
  const name = form.elements["participant-name"].value.trim();
  const focus = form.elements["wellness-focus"].value;
  const intensity = form.elements["intensity"].value;
  const notes = form.elements["notes"].value.trim();

  const errors = [];

  if (!name || name.length < 3 || !/^[A-Za-z\s]+$/.test(name)) {
    errors.push("Name needs at least 3 alphabetic characters.");
  }

  if (!focus) {
    errors.push("Choose a primary focus.");
  }

  if (!intensity) {
    errors.push("Pick an intensity level.");
  }

  if (notes.length > 0 && notes.length < 5) {
    errors.push("Notes should be at least 5 characters or left empty.");
  }

  if (errors.length > 0) {
    if (!silent) {
      summaryBox.innerHTML = "<p>" + errors.join(" ") + "</p>";
    }
    return false;
  }

  if (!silent) {
    summaryBox.innerHTML = "Processing your plan...";
  }
  return true;
}

function renderSavedPlans() {
  const list = document.getElementById("saved-plans");
  const clearButton = document.getElementById("clear-plans");
  if (!list) {
    return;
  }

  const plans = listPlans();
  list.innerHTML = "";

  if (plans.length === 0) {
    list.innerHTML = "<li>No plans saved yet. Start by submitting the form above!</li>";
  } else {
    plans.slice(-5).reverse().forEach(function (plan) {
      const item = document.createElement("li");
      item.innerHTML = `
        <strong>${plan.name}</strong> focused on <em>${plan.focus}</em>
        <span style="color: var(--muted); display: block;">${plan.timestamp}</span>
      `;
      list.appendChild(item);
    });
  }

  if (clearButton && !clearButton.dataset.bound) {
    clearButton.dataset.bound = "yes";
    clearButton.addEventListener("click", function () {
      clearPlans();
      renderSavedPlans();
    });
  }
}

function attachFocusTimer() {
  const startButton = document.getElementById("start-focus");
  const timerLabel = document.getElementById("focus-countdown");
  if (!startButton || !timerLabel) {
    return;
  }

  let stopTimer = null;

  startButton.addEventListener("click", function () {
    if (stopTimer) {
      stopTimer();
    }

    stopTimer = startFocusTimer(
      1500,
      function (remainingSeconds) {
        const minutes = Math.floor(remainingSeconds / 60)
          .toString()
          .padStart(2, "0");
        const seconds = (remainingSeconds % 60).toString().padStart(2, "0");
        timerLabel.textContent = minutes + ":" + seconds;
      },
      function () {
        timerLabel.textContent = "Nice work! Pause, hydrate, and stretch.";
      }
    );
  });
}

function attachReflectionAnalyzer() {
  const analyzeButton = document.getElementById("analyze-reflection");
  const textarea = document.getElementById("reflection-text");
  const outputList = document.getElementById("reflection-output");

  if (!analyzeButton || !textarea || !outputList) {
    return;
  }

  analyzeButton.addEventListener("click", function () {
    const text = textarea.value.trim();
    const words = text ? text.split(/\s+/).filter(Boolean).length : 0;

    let vowels = 0;
    for (let i = 0; i < text.length; i++) {
      const char = text[i].toLowerCase();
      if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
        vowels += 1;
      }
    }

    const hashtags = text.match(/#[A-Za-z0-9_]+/g) || [];
    const emailMatch = text.match(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/);

    outputList.querySelector("span[data-metric='words']").textContent = words;
    outputList.querySelector("span[data-metric='vowels']").textContent = vowels;
    outputList.querySelector("span[data-metric='hashtags']").textContent =
      hashtags.length > 0 ? hashtags.join(", ") : "None yet";
    outputList.querySelector("span[data-metric='email']").textContent = emailMatch
      ? emailMatch[0].toLowerCase()
      : "Not detected";
  });
}

function setupGradeEvaluator() {
  const grid = document.getElementById("grade-grid");
  const form = document.getElementById("grade-form");
  const resultsBox = document.getElementById("grade-results");
  const helperNote = document.getElementById("grade-note");

  if (!grid || !form || !resultsBox) {
    return;
  }

  const subjects = ["Focus", "Movement", "Mindset"];

  for (let index = 0; index < 3; index++) {
    const wrapper = document.createElement("div");
    wrapper.className = "student-card";
    wrapper.innerHTML = `
      <h3>Teammate ${index + 1}</h3>
      <label>Name</label>
      <input type="text" id="g_name_${index}" required placeholder="Full name" />
      <label>Roll</label>
      <input type="number" id="g_roll_${index}" required min="1" placeholder="ID" />
      ${subjects
        .map(function (sub, idx) {
          return `
            <label>${sub} score</label>
            <input type="number" id="g_score_${index}_${idx}" min="0" max="100" value="70" />
          `;
        })
        .join("")}
    `;
    grid.appendChild(wrapper);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    resultsBox.innerHTML = "";
    helperNote.textContent = "Evaluating...";

    const cards = [];

    for (let index = 0; index < 3; index++) {
      const name = document.getElementById(`g_name_${index}`).value.trim();
      const roll = document.getElementById(`g_roll_${index}`).value.trim();
      const scores = subjects.map(function (_, idx) {
        return Number(document.getElementById(`g_score_${index}_${idx}`).value);
      });

      const invalidScore = scores.some(function (value) {
        return Number.isNaN(value) || value < 0 || value > 100;
      });

      if (!name || !roll || invalidScore) {
        helperNote.textContent =
          "Please ensure all teammate fields are complete and scores stay between 0 and 100.";
        resultsBox.innerHTML = "";
        return;
      }

      const total = scores.reduce(function (sum, value) {
        return sum + value;
      }, 0);
      const average = Math.round(total / scores.length);
      const grade =
        average >= 90 ? "A" : average >= 75 ? "B" : average >= 50 ? "C" : "F";
      const remark =
        average >= 90
          ? "Excellent"
          : average >= 75
          ? "Consistent"
          : average >= 50
          ? "Keep practising"
          : "Needs support";

      cards.push({ name, roll, scores, average, grade, remark });
    }

    let topperIndex = 0;
    cards.forEach(function (card, idx) {
      if (card.average > cards[topperIndex].average) {
        topperIndex = idx;
      }
    });

    cards.forEach(function (card, idx) {
      const block = document.createElement("div");
      block.className = "result-card";
      if (idx === topperIndex) {
        block.classList.add("topper");
      }
      block.innerHTML = `
        <h3>${card.name} (Roll: ${card.roll})</h3>
        <p>Scores: ${card.scores.join(", ")}</p>
        <p><strong>Average:</strong> ${card.average}</p>
        <p><strong>Grade:</strong> ${card.grade}</p>
        <p><strong>Remark:</strong> ${card.remark}</p>
      `;
      resultsBox.appendChild(block);
    });

    helperNote.textContent = "Highlight shows the current topper.";
  });
}

// Resources page -----------------------------------------------------------
function setupColorGame() {
  const targetLabel = document.getElementById("color-target");
  const grid = document.getElementById("color-grid");
  const message = document.getElementById("color-message");
  const newButton = document.getElementById("color-new");

  if (!targetLabel || !grid || !message || !newButton) {
    return;
  }

  function randomHex() {
    const n = Math.floor(Math.random() * 16777215);
    return "#" + n.toString(16).padStart(6, "0").toUpperCase();
  }

  function renderRound() {
    grid.innerHTML = "";
    message.textContent = "";

    const colors = [];
    for (let i = 0; i < 5; i++) {
      colors.push(randomHex());
    }
    const target = colors[Math.floor(Math.random() * colors.length)];
    targetLabel.textContent = target;

    colors.forEach(function (color) {
      const box = document.createElement("div");
      box.className = "color-box";
      box.style.backgroundColor = color;
      box.addEventListener("click", function () {
        if (color === target) {
          box.classList.add("correct");
          message.textContent = "Correct! New shades are ready.";
        } else {
          box.classList.add("wrong");
          message.textContent = "Try again with another shade.";
        }
      });
      grid.appendChild(box);
    });
  }

  newButton.addEventListener("click", renderRound);
  renderRound();
}

function setupLogicLab() {
  const runButton = document.getElementById("logic-run");
  const resultBox = document.getElementById("logic-results");
  if (!runButton || !resultBox) {
    return;
  }

  const locker = createLocker("9999");

  runButton.addEventListener("click", function () {
    const breakfast = Number(document.getElementById("logic-breakfast").value);
    const lunch = Number(document.getElementById("logic-lunch").value);
    const steps = document.getElementById("logic-steps").value;
    const note = document.getElementById("logic-note").value;
    const pin = document.getElementById("logic-pin").value;

    const higherCalories = Math.max(breakfast || 0, lunch || 0);
    const factorial = calculateFactorial(Number(steps));
    const reversedSteps = reverseNumber(steps);
    const isPal = isPalindrome(note);
    const saved = pin ? locker(pin, note) : "Enter PIN to store note.";

    resultBox.innerHTML = `
      <p>Higher calorie meal: ${higherCalories}</p>
      <p>Factorial challenge result: ${factorial}</p>
      <p>Reversed steps: ${reversedSteps}</p>
      <p>Is note a palindrome? ${isPal}</p>
      <p>Locker status: ${saved}</p>
    `;
  });
}

function calculateFactorial(n) {
  if (Number.isNaN(n) || n < 0) {
    return "Invalid steps";
  }
  let fact = 1;
  for (let i = 1; i <= n; i++) {
    fact *= i;
  }
  return fact;
}

function reverseNumber(value) {
  const num = Number(value);
  if (Number.isNaN(num)) {
    return "Invalid input";
  }
  const sign = num < 0 ? -1 : 1;
  const reversed = parseInt(Math.abs(num).toString().split("").reverse().join(""), 10);
  return sign * reversed;
}

function isPalindrome(text) {
  if (!text) {
    return "No note";
  }
  const clean = text.toLowerCase().replace(/[^a-z0-9]/g, "");
  const reversed = clean.split("").reverse().join("");
  return clean === reversed ? "Yes" : "No";
}

function createLocker(secretPin) {
  let storedNote = "";
  return function (enteredPin, note) {
    if (enteredPin !== secretPin) {
      return "Access Denied";
    }
    if (note) {
      storedNote = note;
      return "Note saved!";
    }
    return storedNote || "No note stored yet";
  };
}

function setupMemoryPlayground() {
  const input = document.getElementById("memory-name");
  const saveLocal = document.getElementById("memory-save-local");
  const saveSession = document.getElementById("memory-save-session");
  const loadBtn = document.getElementById("memory-load");
  const clearBtn = document.getElementById("memory-clear");
  const output = document.getElementById("memory-output");
  const counter = document.getElementById("memory-refresh");

  if (!input || !saveLocal || !saveSession || !loadBtn || !clearBtn || !output || !counter) {
    return;
  }

  saveLocal.addEventListener("click", function () {
    localStorage.setItem("memoryNote", input.value.trim());
    output.textContent = "Saved to localStorage.";
  });

  saveSession.addEventListener("click", function () {
    sessionStorage.setItem("memoryNoteSession", input.value.trim());
    output.textContent = "Saved to sessionStorage.";
  });

  loadBtn.addEventListener("click", function () {
    const localValue = localStorage.getItem("memoryNote");
    const sessionValue = sessionStorage.getItem("memoryNoteSession");
    output.textContent =
      "Local: " + JSON.stringify(localValue) + " | Session: " + JSON.stringify(sessionValue);
  });

  clearBtn.addEventListener("click", function () {
    localStorage.removeItem("memoryNote");
    sessionStorage.removeItem("memoryNoteSession");
    output.textContent = "Cleared both storages.";
  });

  const counts = Number(sessionStorage.getItem("resourcesReload") || "0") + 1;
  sessionStorage.setItem("resourcesReload", String(counts));
  counter.textContent = counts;
}
// Practical 8: Import small helper modules for storage and timers
import { savePlan, listPlans, clearPlans } from "./modules/storage.js";
import { startFocusTimer } from "./modules/timer.js";

document.addEventListener("DOMContentLoaded", function () {
  const pageName = document.body.getAttribute("data-page");

  if (pageName === "home") {
    showHighlights();
    startAffirmations();
  }

  if (pageName === "programs") {
    addExtraProgramRow();
    setupBundleCalculator();
  }

  if (pageName === "planner") {
    handlePlannerForm();
    loadSavedPlans();
    attachFocusTimer();
    attachReflectionAnalyzer();
  }
});

function showHighlights() {
  // Practical 9: Simple DOM update with template strings
  const areaBox = document.getElementById("highlight-grid");
  if (!areaBox) {
    return;
  }

  let cardsHTML = "";
  cardsHTML += `
    <article class="card">
      <h3>Mindfulness Micro-breaks</h3>
      <p>Reset in under five minutes with guided breathing and quick journaling prompts.</p>
    </article>`;
  cardsHTML += `
    <article class="card">
      <h3>Movement Snacks</h3>
      <p>Stay energised with desk-friendly yoga flows and chair mobility exercises.</p>
    </article>`;
  cardsHTML += `
    <article class="card">
      <h3>Nutrition Nudges</h3>
      <p>Pair smart hydration reminders with nutrient-dense mini recipes.</p>
    </article>`;

  areaBox.innerHTML = cardsHTML;
}

function startAffirmations() {
  // Practical 10: Use setInterval for timed text changes
  const note = document.getElementById("daily-affirmation");
  if (!note) {
    return;
  }

  const lines = [
    "You deserve the same care you give to others.",
    "Small shifts today compound into remarkable growth tomorrow.",
    "Every mindful pause strengthens your resilience.",
  ];

  let position = 0;
  note.textContent = lines[position];

  setInterval(function () {
    position += 1;
    if (position >= lines.length) {
      position = 0;
    }
    note.textContent = lines[position];
  }, 6000);
}

function addExtraProgramRow() {
  const tbody = document.querySelector(".data-table tbody");
  if (!tbody) {
    return;
  }

  const row = tbody.insertRow();
  row.innerHTML = `
    <td>Sunrise Reset</td>
    <td>Outdoor grounding session with breathwork</td>
    <td>6:45 AM</td>
    <td>Park Pavilion</td>
  `;
}

function handlePlannerForm() {
  const form = document.getElementById("plan-form");
  const summaryBox = document.getElementById("plan-summary");

  if (!form || !summaryBox) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const planData = {
      name: form.elements["participant-name"].value,
      focus: form.elements["wellness-focus"].value,
      intensity: form.elements["intensity"].value,
      notes: form.elements["notes"].value,
      timestamp: new Date().toLocaleString(),
    };

    savePlan(planData);

    summaryBox.innerHTML = `
      <h3>Latest Plan Snapshot</h3>
      <p><strong>Name:</strong> ${planData.name}</p>
      <p><strong>Focus:</strong> ${planData.focus}</p>
      <p><strong>Intensity:</strong> ${planData.intensity}</p>
      <p><strong>Notes:</strong> ${planData.notes || "No additional notes provided."}</p>
      <p><em>Saved on ${planData.timestamp}</em></p>
    `;

    form.reset();
    form.elements["participant-name"].focus();
    loadSavedPlans();
  });
}

function loadSavedPlans() {
  const list = document.getElementById("saved-plans");
  const clearButton = document.getElementById("clear-plans");
  if (!list) {
    return;
  }

  const plans = listPlans();
  list.innerHTML = "";

  if (plans.length === 0) {
    list.innerHTML = "<li>No plans saved yet. Start by submitting the form above!</li>";
  } else {
    const recentPlans = plans.slice(-5).reverse();
    for (const planItem of recentPlans) {
      const li = document.createElement("li");
      li.innerHTML = `
        <strong>${planItem.name}</strong> focused on <em>${planItem.focus}</em>
        <span style="color: var(--muted); display: block;">${planItem.timestamp}</span>
      `;
      list.appendChild(li);
    }
  }

  if (clearButton && !clearButton.dataset.bound) {
    clearButton.dataset.bound = "yes";
    clearButton.addEventListener("click", function () {
      clearPlans();
      loadSavedPlans();
    });
  }
}

function attachFocusTimer() {
  const startButton = document.getElementById("start-focus");
  const timerLabel = document.getElementById("focus-countdown");
  if (!startButton || !timerLabel) {
    return;
  }

  let stopTimer = null;

  startButton.addEventListener("click", function () {
    if (stopTimer) {
      stopTimer();
    }

    stopTimer = startFocusTimer(
      1500,
      function (remainingSeconds) {
        const minutes = Math.floor(remainingSeconds / 60);
        const seconds = remainingSeconds % 60;
        const minuteText = minutes.toString().padStart(2, "0");
        const secondText = seconds.toString().padStart(2, "0");
        timerLabel.textContent = minuteText + ":" + secondText;
      },
      function () {
        timerLabel.textContent = "Nice work! Pause, hydrate, and stretch.";
      }
    );
  });
}

function setupBundleCalculator() {
  const form = document.getElementById("bundle-form");
  const output = document.getElementById("bundle-output");
  const weeksInput = document.getElementById("bundle-weeks");

  if (!form || !output || !weeksInput) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const selectedSessions = Array.from(form.querySelectorAll("input[name='session']:checked"));
    if (selectedSessions.length === 0) {
      output.textContent = "Please choose at least one experience to calculate the estimate.";
      return;
    }

    const weeks = Math.max(1, Math.min(12, parseInt(weeksInput.value, 10) || 1));

    let weeklyTotal = 0;
    selectedSessions.forEach(function (sessionInput) {
      weeklyTotal += Number(sessionInput.dataset.price);
    });

    const rawTotal = weeklyTotal * weeks;
    let discount = 0;
    if (weeks >= 4 && selectedSessions.length >= 3) {
      discount = rawTotal * 0.1;
    }

    const finalAmount = rawTotal - discount;
    const discountNote = discount
      ? "Bundle savings applied: Rs " + discount.toFixed(2) + ". "
      : "";

    output.innerHTML =
      "Weekly investment: Rs " +
      weeklyTotal.toFixed(2) +
      " × " +
      weeks +
      " weeks = Rs " +
      rawTotal.toFixed(2) +
      ". " +
      discountNote +
      "<strong>Estimated total: Rs " +
      finalAmount.toFixed(2) +
      ".</strong>";
  });
}

function attachReflectionAnalyzer() {
  const analyzeButton = document.getElementById("analyze-reflection");
  const textarea = document.getElementById("reflection-text");
  const outputList = document.getElementById("reflection-output");

  if (!analyzeButton || !textarea || !outputList) {
    return;
  }

  analyzeButton.addEventListener("click", function () {
    const text = textarea.value.trim();

    const words = text ? text.split(/\s+/).filter(Boolean).length : 0;

    let vowels = 0;
    for (let i = 0; i < text.length; i++) {
      const char = text[i].toLowerCase();
      if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
        vowels += 1;
      }
    }

    const hashtags = text.match(/#[A-Za-z0-9_]+/g) || [];
    const emailMatch = text.match(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/);

    outputList.querySelector("span[data-metric='words']").textContent = words;
    outputList.querySelector("span[data-metric='vowels']").textContent = vowels;
    outputList.querySelector("span[data-metric='hashtags']").textContent =
      hashtags.length > 0 ? hashtags.join(", ") : "None yet";
    outputList.querySelector("span[data-metric='email']").textContent = emailMatch
      ? emailMatch[0].toLowerCase()
      : "Not detected";
  });
}

