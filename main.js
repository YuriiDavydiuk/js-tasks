// --- КОНФІГУРАЦІЯ ТА СТАН ---
const sidebar = document.getElementById("task-list");
const detailsPanel = document.getElementById("details-panel");

// Кеш для тексту завантажених файлів
const codeCache = new Map();

// --- ДОПОМІЖНІ ФУНКЦІЇ ---

function escapeHtml(str) {
  if (str == null) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

async function fetchTaskCode(fileName) {
  if (codeCache.has(fileName)) {
    return codeCache.get(fileName);
  }

  const response = await fetch(`./tasks/${fileName}`);
  if (!response.ok) {
    throw new Error(`Файл "${fileName}" не знайдено (Статус: ${response.status})`);
  }

  const codeText = await response.text();
  codeCache.set(fileName, codeText);
  return codeText;
}

// --- ОСНОВНА ЛОГІКА ІНТЕРФЕЙСУ ---

/**
 * Динамічно рендерить список завдань у сайдбарі,
 * групуючи їх за значенням ключа `group` з tasksData.
 */
function renderSidebar() {
  if (!sidebar) {
    console.warn("⚠️ Елемент з id='task-list' не знайдено в DOM.");
    return;
  }

  if (typeof tasksData === "undefined" || !Array.isArray(tasksData)) {
    console.warn("⚠️ Змінна tasksData не визначена або не є масивом.");
    return;
  }

  // 1. Групуємо завдання за значенням ключа task.group
  const groupedTasks = tasksData.reduce((acc, task) => {
    const groupName = task.group || "Без групи";
    if (!acc[groupName]) {
      acc[groupName] = [];
    }
    acc[groupName].push(task);
    return acc;
  }, {});

  let sidebarHTML = "";

  // 2. Генеруємо HTML для кожної знайденої групи
  Object.entries(groupedTasks).forEach(([groupName, tasks]) => {
    const isMailGroup = groupName === "by-mail";
    
    // Гарні заголовки та іконки за замовчуванням
    const icon = isMailGroup ? "📬" : "📁";
    const titleText = isMailGroup ? "Від ментора (By Mail)" : groupName;

    sidebarHTML += `
      <details class="sidebar-group ${isMailGroup ? "by-mail-group" : ""}">
        <summary class="group-header">
          <span>${icon} ${escapeHtml(titleText)}</span>
          <span class="group-arrow">▼</span>
        </summary>
        <div class="group-content">
          ${tasks
            .map(
              (task) => `
            <button class="btn-task ${isMailGroup ? "btn-task-mail" : ""}" data-task-id="${escapeHtml(task.id)}">
              <span class="task-num">${isMailGroup ? "✉" : escapeHtml(task.id)}</span>
              <span>${escapeHtml(task.title)}</span>
            </button>
          `
            )
            .join("")}
        </div>
      </details>
    `;
  });

  if (!sidebarHTML) {
    sidebar.innerHTML = `<p style="padding: 10px; color: #888;">Завдань не знайдено</p>`;
    return;
  }

  sidebar.innerHTML = sidebarHTML;
}

async function selectTask(id) {
  if (!detailsPanel || typeof tasksData === "undefined") return;

  const task = tasksData.find((t) => t.id === id);
  if (!task) return;

  document.querySelectorAll(".btn-task.active").forEach((btn) => {
    btn.classList.remove("active");
  });

  const activeBtn = sidebar?.querySelector(`.btn-task[data-task-id="${id}"]`);
  if (activeBtn) {
    activeBtn.classList.add("active");
    activeBtn.closest("details")?.setAttribute("open", "");
  }

  const hasFile = Boolean(task.fileName);

  detailsPanel.innerHTML = `
    <div class="task-content">
      <h2>Завдання ${escapeHtml(task.id)}: ${escapeHtml(task.title)}</h2>
      <p class="task-description">${task.description}</p>

      ${
        hasFile
          ? `
        <div class="solution-container">
          <strong>Код рішення (${escapeHtml(task.fileName)}):</strong>
          <pre class="task-code-box solution-code" id="solution-code">⏳ Завантаження коду...</pre>
        </div>

        <button class="btn-run" data-file="${escapeHtml(task.fileName)}">
          🚀 Запустити в консолі
        </button>
      `
          : `
        <div class="no-file-notice">
          <span class="notice-icon">✉</span>
          <p><strong>Це завдання з пошти від ментора.</strong></p>
          <p>Вирішення ще не створено у папці "tasks" або завдання чекає на виконання.</p>
        </div>
      `
      }
    </div>
  `;

  if (hasFile) {
    await loadSolutionCode(task.fileName);
  }
}

async function loadSolutionCode(fileName) {
  const solutionBlock = document.getElementById("solution-code");
  if (!solutionBlock) return;

  try {
    const codeText = await fetchTaskCode(fileName);
    solutionBlock.textContent = codeText;
    solutionBlock.classList.remove("error-text");
  } catch (error) {
    solutionBlock.textContent = `⚠️ Файл "./tasks/${fileName}" ще не створено, або виникла помилка завантаження.`;
    solutionBlock.classList.add("error-text");
  }
}

async function runCode(fileName) {
  console.clear();
  console.log(
    `%c🚀 Запуск файлу: ${fileName}`,
    "color: #22221F; font-weight: bold; font-size: 14px; padding: 5px; background: #DCE5DC; border-radius: 4px;"
  );

  try {
    const code = await fetchTaskCode(fileName);
    const debuggableCode = `${code}\n//# sourceURL=tasks/${fileName}`;
    const run = new Function(debuggableCode);
    run();
  } catch (error) {
    console.error(`⚠️ Помилка під час виконання "${fileName}":`, error);
  }
}

// --- ІНІЦІАЛІЗАЦІЯ ТА ПОДІЇ ---

sidebar?.addEventListener("click", (event) => {
  const btn = event.target.closest(".btn-task");
  if (btn?.dataset.taskId) {
    selectTask(btn.dataset.taskId);
  }
});

detailsPanel?.addEventListener("click", (event) => {
  const runBtn = event.target.closest(".btn-run");
  if (runBtn?.dataset.file) {
    runCode(runBtn.dataset.file);
  }
});

// Запускаємо рендер після повного завантаження DOM
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderSidebar);
} else {
  renderSidebar();
}







