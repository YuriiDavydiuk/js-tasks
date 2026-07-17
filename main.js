const sidebar = document.getElementById("task-list");
const detailsPanel = document.getElementById("details-panel");

// Допоміжна функція форматування комп'ютерної дати (РРРР-ММ-ДД) в формат "ДД.ММ, День тижня"
function formatDate(dateStr) {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");

  const weekdays = [
    "Неділя",
    "Понеділок",
    "Вівторок",
    "Середа",
    "Четвер",
    "П'ятниця",
    "Субота",
  ];
  const weekday = weekdays[date.getDay()];

  return `${day}.${month}, ${weekday}`;
}

function renderSidebar() {
  if (!sidebar) return;

  // 1. Розділяємо завдання на активні та ті, що прийшли на пошту
  const activeTasks = tasksData.filter((task) => task.group === "active");
  const mailTasks = tasksData.filter((task) => task.group === "by-mail");

  // 2. Групуємо активні завдання по датах
  const groupedActive = {};
  activeTasks.forEach((task) => {
    const dateKey = task.date || "Без дати";
    if (!groupedActive[dateKey]) {
      groupedActive[dateKey] = [];
    }
    groupedActive[dateKey].push(task);
  });

  let sidebarHTML = "";

  // 3. Рендеримо активні групи (сортуємо дати хронологічно)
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
            <button class="btn-task" id="btn-${task.id}" onclick="selectTask('${task.id}')">
              <span class="task-num">${task.id}</span>
              <span>${task.title}</span>
            </button>
          `,
            )
            .join("")}
        </div>
      </details>
    `;
  });

  // 4. Рендеримо блок "Від ментора" в самому низу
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
            <button class="btn-task btn-task-mail" id="btn-${task.id}" onclick="selectTask('${task.id}')">
              <span class="task-num">✉</span>
              <span>${task.title}</span>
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

window.selectTask = async function (id) {
  document
    .querySelectorAll(".btn-task")
    .forEach((btn) => btn.classList.remove("active"));

  const activeBtn = document.getElementById(`btn-${id}`);
  if (activeBtn) {
    activeBtn.classList.add("active");
    // Якщо батьківський details чомусь закритий — відкриваємо його
    const parentDetails = activeBtn.closest("details");
    if (parentDetails) {
      parentDetails.open = true;
    }
  }

  const task = tasksData.find((t) => t.id === id);

  if (task && detailsPanel) {
    const hasFile = task.fileName !== null;

    // Створюємо базову розмітку сторінки завдання
    detailsPanel.innerHTML = `
      <div class="task-content">
        <h2>Завдання ${task.id}: ${task.title}</h2>
        <p class="task-description">${task.description}</p>
        
        ${
          hasFile
            ? `
          <div class="solution-container">
            <strong>Код рішення (${task.fileName}):</strong>
            <pre class="task-code-box solution-code" id="solution-code">Завантаження коду...</pre>
          </div>

          <button class="btn-run" onclick="runCode('${task.fileName}')">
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

    // Завантажуємо файл розв'язку тільки якщо він існує
    if (hasFile) {
      try {
        const response = await fetch(`./tasks/${task.fileName}`);

        if (!response.ok) {
          throw new Error("Файл не знайдено");
        }

        const codeText = await response.text();
        const solutionBlock = document.getElementById("solution-code");

        if (solutionBlock) {
          solutionBlock.textContent = codeText;
        }
      } catch (error) {
        const solutionBlock = document.getElementById("solution-code");
        if (solutionBlock) {
          solutionBlock.textContent = `⚠️ Файл "./tasks/${task.fileName}" ще не створено, або виникла помилка завантаження.`;
          solutionBlock.style.color = "#b91c1c";
        }
      }
    }
  }
};

window.runCode = function (fileName) {
  console.clear();
  console.log(
    `%c🚀 Запуск файлу: ${fileName}`,
    "color: #1c1917; font-weight: bold; font-size: 14px; padding: 5px; background: #e7e5e4; border-radius: 4px;",
  );

  const oldScript = document.getElementById("active-task");
  if (oldScript) {
    oldScript.remove();
  }

  const script = document.createElement("script");
  script.src = `./tasks/${fileName}`;
  script.id = "active-task";

  document.body.appendChild(script);
};

renderSidebar();
