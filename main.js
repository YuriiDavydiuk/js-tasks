

const sidebar = document.getElementById("task-list");
const detailsPanel = document.getElementById("details-panel");

function renderSidebar() {
  if (!sidebar) return;

  sidebar.innerHTML = tasksData
    .map(
      (task) => `
    <button class="btn-task" id="btn-${task.id}" onclick="selectTask('${task.id}')">
      <span class="task-num">${task.id}</span>
      <span>${task.title}</span>
    </button>
  `,
    )
    .join("");
}

window.selectTask = async function (id) {
  document
    .querySelectorAll(".btn-task")
    .forEach((btn) => btn.classList.remove("active"));

  const activeBtn = document.getElementById(`btn-${id}`);
  if (activeBtn) {
    activeBtn.classList.add("active");
  }

  const task = tasksData.find((t) => t.id === id);

  if (task && detailsPanel) {
    detailsPanel.innerHTML = `
      <div class="task-content">
        <h2>Завдання ${task.id}: ${task.title}</h2>
        <p class="task-description">${task.description}</p>
        

        <div class="solution-container">
          <strong>Код рішення (${task.fileName}):</strong>
          <pre class="task-code-box solution-code" id="solution-code">Завантаження коду...</pre>
        </div>

        <button class="btn-run" onclick="runCode('${task.fileName}')">
          🚀 Запустити в консолі
        </button>
      </div>
    `;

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
