// Todo app: add, complete, edit, delete, saved in localStorage.

const STORAGE_KEY = "todo-app.tasks.v1";

const form = document.getElementById("add-form");
const input = document.getElementById("new-task");
const list = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty");
const countLabel = document.getElementById("count");

let tasks = loadTasks();
let editingId = null;

// ---------- Storage ----------

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((t) => t && typeof t.id === "string" && typeof t.text === "string");
  } catch (error) {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    // Storage can be blocked (private mode). The app still works for this session.
  }
}

// ---------- Actions ----------

function addTask(text) {
  const clean = text.trim();
  if (!clean) return;
  tasks.push({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    text: clean,
    done: false,
  });
  saveTasks();
  render();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;
  task.done = !task.done;
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  if (editingId === id) editingId = null;
  saveTasks();
  render();
}

function startEditing(id) {
  editingId = id;
  render();
}

function finishEditing(id, newText) {
  const clean = newText.trim();
  const task = tasks.find((t) => t.id === id);
  if (task && clean) {
    task.text = clean;
    saveTasks();
  }
  editingId = null;
  render();
}

// ---------- Rendering ----------

function render() {
  list.textContent = "";

  tasks.forEach((task) => {
    list.appendChild(task.id === editingId ? buildEditRow(task) : buildRow(task));
  });

  const remaining = tasks.filter((t) => !t.done).length;
  if (tasks.length === 0) {
    countLabel.textContent = "";
  } else if (remaining === 0) {
    countLabel.textContent = "All done";
  } else {
    countLabel.textContent = remaining + (remaining === 1 ? " task left" : " tasks left");
  }

  emptyMessage.hidden = tasks.length > 0;

  const editField = list.querySelector(".edit-input");
  if (editField) {
    editField.focus();
    editField.select();
  }
}

function buildRow(task) {
  const li = document.createElement("li");
  li.className = "task" + (task.done ? " done" : "");

  const check = document.createElement("label");
  check.className = "check";
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.setAttribute("aria-label", "Mark complete: " + task.text);
  checkbox.addEventListener("change", () => toggleTask(task.id));
  const box = document.createElement("span");
  box.className = "box";
  check.append(checkbox, box);

  const text = document.createElement("span");
  text.className = "text";
  text.textContent = task.text;
  text.addEventListener("dblclick", () => startEditing(task.id));

  const actions = document.createElement("div");
  actions.className = "actions";

  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.className = "link-btn";
  editButton.textContent = "Edit";
  editButton.setAttribute("aria-label", "Edit task: " + task.text);
  editButton.addEventListener("click", () => startEditing(task.id));

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "link-btn delete";
  deleteButton.textContent = "Delete";
  deleteButton.setAttribute("aria-label", "Delete task: " + task.text);
  deleteButton.addEventListener("click", () => deleteTask(task.id));

  actions.append(editButton, deleteButton);
  li.append(check, text, actions);
  return li;
}

function buildEditRow(task) {
  const li = document.createElement("li");
  li.className = "task";

  const field = document.createElement("input");
  field.type = "text";
  field.className = "edit-input";
  field.value = task.text;
  field.maxLength = 200;
  field.setAttribute("aria-label", "Edit task text");

  let finished = false;
  const finish = (save) => {
    if (finished) return;
    finished = true;
    if (save) {
      finishEditing(task.id, field.value);
    } else {
      editingId = null;
      render();
    }
  };

  field.addEventListener("keydown", (event) => {
    if (event.key === "Enter") finish(true);
    if (event.key === "Escape") finish(false);
  });
  field.addEventListener("blur", () => finish(true));

  li.appendChild(field);
  return li;
}

// ---------- Events ----------

form.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(input.value);
  input.value = "";
  input.focus();
});

render();
