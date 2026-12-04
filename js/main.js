// main.js – the only file that connects api.js and ui.js.
// It owns the data (state) and decides when to redraw.

import { fetchTasks } from "./api.js";
import {
  showLoading,
  showError,
  renderTasks,
  renderCount,
  setActiveFilter,
  showFormMessage,
  resetForm,
  bindForm,
  bindList,
  bindFilters,
  bindRetry,
} from "./ui.js";

let tasks = [];
let currentFilter = "all";
let nextId = 1000; // ids for tasks created by the user

function visibleTasks() {
  if (currentFilter === "active") return tasks.filter((t) => !t.completed);
  if (currentFilter === "done") return tasks.filter((t) => t.completed);
  return tasks;
}

// Change the data first, then call render() again.
function render() {
  const done = tasks.filter((t) => t.completed).length;
  renderTasks(visibleTasks(), tasks.length, currentFilter);
  renderCount(done, tasks.length);
  setActiveFilter(currentFilter);
}

async function loadTasks() {
  showLoading();
  try {
    tasks = await fetchTasks();
    render();
  } catch (error) {
    console.error(error); // technical detail stays in the Console
    tasks = [];
    renderCount(0, 0);
    showError();
  }
}

function addTask(rawTitle) {
  const title = rawTitle.trim();
  if (title === "") {
    showFormMessage("Please type a task before adding it.");
    return;
  }
  tasks.unshift({ id: nextId++, title: title, completed: false });
  resetForm();
  render();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) task.completed = !task.completed;
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  render();
}

function changeFilter(filter) {
  currentFilter = filter;
  render();
}

bindForm(addTask);
bindList(toggleTask, deleteTask);
bindFilters(changeFilter);
bindRetry(loadTasks);

loadTasks();
