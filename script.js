const STORAGE_KEY = 'my_task_manager_tasks_v1';
const taskInput = document.getElementById('taskInput');
const addStay = document.getElementById('addStay');
const addGo = document.getElementById('addGo');
const clearBtn = document.getElementById('clear');

function loadTasks() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function addTask(redirect = false) {
  const text = taskInput.value.trim();
  if (!text) {
    alert('Please enter a task first!');
    return;
  }

  const tasks = loadTasks();
  tasks.push({ id: uid(), text, completed: false });
  saveTasks(tasks);

  taskInput.value = '';

  if (redirect) {
    window.location.href = 'saved.html';
  } else {
    alert('Task added successfully!');
  }
}

addStay.addEventListener('click', () => addTask(false));
addGo.addEventListener('click', () => addTask(true));
clearBtn.addEventListener('click', () => (taskInput.value = ''));

document.getElementById('about').addEventListener('click', (e) => {
  e.preventDefault();
  alert('My Task Manager — a pastel to-do app made with HTML, CSS & JavaScript.');
});
