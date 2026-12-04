// ui.js – builds and updates the HTML. Nothing else.
// No fetch. It receives data and callbacks from main.js.

const listEl = document.getElementById("task-list");
const statusEl = document.getElementById("status");
const retryBtn = document.getElementById("retry-btn");
const countEl = document.getElementById("count");
const gaugeFill = document.getElementById("gauge-fill");
const formEl = document.getElementById("task-form");
const inputEl = document.getElementById("task-input");
const messageEl = document.getElementById("form-message");
const filterButtons = document.querySelectorAll(".filter");

/* ---------- page states ---------- */

function showStatus(text, type) {
  statusEl.textContent = text;
  statusEl.className = "status status-" + type;
  statusEl.hidden = false;
}

function clearStatus() {
  statusEl.hidden = true;
  statusEl.textContent = "";
  retryBtn.hidden = true;
}

export function showLoading() {
  listEl.replaceChildren();
  retryBtn.hidden = true;
  showStatus("Loading your tasks…", "loading");
}

export function showError() {
  listEl.replaceChildren();
  showStatus(
    "We could not load your tasks. Check your internet connection and try again.",
    "error"
  );
  retryBtn.hidden = false;
}

/* ---------- list ---------- */

function buildItem(task) {
  const li = document.createElement("li");
  li.className = "task" + (task.completed ? " is-done" : "");
  li.dataset.id = task.id;

  const label = document.createElement("label");
  label.className = "task-label";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.className = "task-check";

  const title = document.createElement("span");
  title.className = "task-title";
  title.textContent = task.title; // textContent keeps user text safe

  label.append(checkbox, title);

  const del = document.createElement("button");
  del.type = "button";
  del.className = "btn btn-delete";
  del.textContent = "Delete";
  del.setAttribute("aria-label", "Delete task: " + task.title);

  li.append(label, del);
  return li;
}

// Redraws the whole list from the data it is given.
export function renderTasks(tasks, totalCount, filter) {
  listEl.replaceChildren();

  if (totalCount === 0) {
    showStatus("No tasks yet. Add your first one above.", "empty");
    return;
  }
  if (tasks.length === 0) {
    const text =
      filter === "done"
        ? "Nothing is finished yet."
        : "Everything is done. Nice work.";
    showStatus(text, "empty");
    return;
  }

  clearStatus();
  tasks.forEach((task) => listEl.appendChild(buildItem(task)));
}

export function renderCount(done, total) {
  countEl.textContent = done + " of " + total + " completed";
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  gaugeFill.style.height = percent + "%";
}

export function setActiveFilter(filter) {
  filterButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.filter === filter);
  });
}

/* ---------- form ---------- */

export function showFormMessage(text) {
  messageEl.textContent = text;
  messageEl.hidden = false;
  inputEl.classList.add("is-invalid");
}

export function clearFormMessage() {
  messageEl.hidden = true;
  messageEl.textContent = "";
  inputEl.classList.remove("is-invalid");
}

export function resetForm() {
  inputEl.value = "";
  clearFormMessage();
  inputEl.focus();
}

/* ---------- event wiring (callbacks come from main.js) ---------- */

export function bindForm(onSubmit) {
  formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    onSubmit(inputEl.value);
  });
  inputEl.addEventListener("input", clearFormMessage);
}

export function bindList(onToggle, onDelete) {
  // One listener on the <ul> handles every task (event delegation).
  listEl.addEventListener("click", (event) => {
    const item = event.target.closest(".task");
    if (!item) return;
    const id = Number(item.dataset.id);

    if (event.target.closest(".btn-delete")) {
      onDelete(id);
    } else if (event.target.matches(".task-check")) {
      onToggle(id);
    }
  });
}

export function bindFilters(onFilter) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => onFilter(btn.dataset.filter));
  });
}

export function bindRetry(onRetry) {
  retryBtn.addEventListener("click", onRetry);
}
