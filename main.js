const sidebar = document.getElementById("task-list");
const detailsPanel = document.getElementById("details-panel");

// Кеш уже завантажених файлів рішень, щоб не робити повторний fetch на кожен клік
const codeCache = new Map();

// Форматує дату "РРРР-ММ-ДД" у "ДД.ММ, День тижня".
// Дату розбираємо вручну (а не через new Date(dateStr) напряму), бо рядок
// без часу парситься в UTC, а день тижня читається в локальному поясі —
// на межі доби це могло "зсунути" день тижня в інших часових поясах.
function formatDate(dateStr) {
  if (!dateStr) return "";

  const [year, month, day] = dateStr.split("-").map(Number);
  const date = new Date(year, month - 1, day); // локальна північ, без зсуву

  const dayStr = String(date.getDate()).padStart(2, "0");
  const monthStr = String(date.getMonth() + 1).padStart(2, "0");

  const weekdays = [
    "Неділя",
    "Понеділок",
    "Вівторок",
    "Середа",
    "Четвер",
    "П'ятниця",
    "Субота",
  ];

  return `${dayStr}.${monthStr}, ${weekdays[date.getDay()]}`;
}

// Мінімальне екранування для полів, які завжди мають бути звичайним текстом
// (id, title). НЕ застосовуємо до description — там навмисно лежить готовий
// HTML (br, strong, code, ul/li) для форматування умови завдання.
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

function renderSidebar() {
  if (!sidebar) return;

  const activeTasks = tasksData.filter((task) => task.group === "active");
  const mailTasks = tasksData.filter((task) => task.group === "by-mail");

  const groupedActive = {};
  activeTasks.forEach((task) => {
    const dateKey = task.date || "Без дати";
    if (!groupedActive[dateKey]) groupedActive[dateKey] = [];
    groupedActive[dateKey].push(task);
  });

  let sidebarHTML = "";

  const sortedDates = Object.keys(groupedActive).sort();
  sortedDates.forEach((dateStr) => {
    const formattedDate = formatDate(dateStr);
    sidebarHTML += `
      <details class="sidebar-group">
        <summary class="group-header">
          <span>📅 ${formattedDate}</span>
          <span class="group-arrow">▼</span>
        </summary>
        <div class="group-content">
          ${groupedActive[dateStr]
            .map(
              (task) => `
            <button class="btn-task" data-task-id="${task.id}">
              <span class="task-num">${escapeHtml(task.id)}</span>
              <span>${escapeHtml(task.title)}</span>
            </button>
          `,
            )
            .join("")}
        </div>
      </details>
    `;
  });

  if (mailTasks.length > 0) {
    sidebarHTML += `
      <details class="sidebar-group by-mail-group" open>
        <summary class="group-header">
          <span>📬 Від ментора (By Mail)</span>
          <span class="group-arrow">▼</span>
        </summary>
        <div class="group-content">
          ${mailTasks
            .map(
              (task) => `
            <button class="btn-task btn-task-mail" data-task-id="${task.id}">
              <span class="task-num">✉</span>
              <span>${escapeHtml(task.title)}</span>
            </button>
          `,
            )
            .join("")}
        </div>
      </details>
    `;
  }

  sidebar.innerHTML = sidebarHTML;
}

// Один обробник кліків на весь сайдбар замість onclick на кожній кнопці.
// Працює однаково для нових кнопок після кожного renderSidebar() —
// не треба перевішувати слухачі вручну.
sidebar?.addEventListener("click", (event) => {
  const btn = event.target.closest(".btn-task");
  if (btn) selectTask(btn.dataset.taskId);
});

// Один обробник на details-панель: ловить клік по кнопці "Запустити",
// незалежно від того, скільки разів оновлювався innerHTML панелі.
detailsPanel?.addEventListener("click", (event) => {
  const runBtn = event.target.closest(".btn-run");
  if (runBtn) runCode(runBtn.dataset.file);
});

async function selectTask(id) {
  document
    .querySelectorAll(".btn-task")
    .forEach((btn) => btn.classList.remove("active"));

  const activeBtn = sidebar?.querySelector(`.btn-task[data-task-id="${id}"]`);
  if (activeBtn) {
    activeBtn.classList.add("active");
    activeBtn.closest("details")?.setAttribute("open", "");
  }

  const task = tasksData.find((t) => t.id === id);
  if (!task || !detailsPanel) return;

  const hasFile = task.fileName !== null;

  detailsPanel.innerHTML = `
    <div class="task-content">
      <h2>Завдання ${escapeHtml(task.id)}: ${escapeHtml(task.title)}</h2>
      <p class="task-description">${task.description}</p>

      ${
        hasFile
          ? `
        <div class="solution-container">
          <strong>Код рішення (${escapeHtml(task.fileName)}):</strong>
          <pre class="task-code-box solution-code" id="solution-code">Завантаження коду...</pre>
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

// Завантажує (або бере з кешу) текст файлу рішення і показує його в блоці коду
async function loadSolutionCode(fileName) {
  const solutionBlock = document.getElementById("solution-code");
  if (!solutionBlock) return;

  if (codeCache.has(fileName)) {
    solutionBlock.textContent = codeCache.get(fileName);
    return;
  }

  try {
    const response = await fetch(`./tasks/${fileName}`);
    if (!response.ok) throw new Error("Файл не знайдено");

    const codeText = await response.text();
    codeCache.set(fileName, codeText);
    solutionBlock.textContent = codeText;
  } catch (error) {
    solutionBlock.textContent = `⚠️ Файл "./tasks/${fileName}" ще не створено, або виникла помилка завантаження.`;
    solutionBlock.classList.add("error-text");
  }
}

// Запускає код завдання в консолі.
// Раніше код підвантажувався як окремий <script src="...">, і повторний запуск
// того самого файлу викидав SyntaxError "already declared", якщо у файлі був
// top-level let/const (браузер не забуває оголошені глобальні змінні навіть
// після видалення тега). Функція-обгортка (new Function) щоразу створює нову
// область видимості, тому файл можна запускати повторно без помилок.
async function runCode(fileName) {
  console.clear();
  console.log(
    `%c🚀 Запуск файлу: ${fileName}`,
    "color: #22221F; font-weight: bold; font-size: 14px; padding: 5px; background: #DCE5DC; border-radius: 4px;",
  );

  try {
    let code = codeCache.get(fileName);
    if (!code) {
      const response = await fetch(`./tasks/${fileName}`);
      if (!response.ok) throw new Error("Файл не знайдено");
      code = await response.text();
      codeCache.set(fileName, code);
    }

    const run = new Function(code);
    run();
  } catch (error) {
    console.error(`⚠️ Не вдалося запустити "${fileName}":`, error);
  }
}

renderSidebar();