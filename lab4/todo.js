'use strict';

const byId = id => document.getElementById(id);
const storageKey = 'web-labs.todo4';
const themeKey = 'web-labs.todo4-theme';
const initialTasks = [
  { id: 'notes', title: 'Разобрать конспект по веб-разработке', done: false },
  { id: 'layout', title: 'Проверить макет на телефоне', done: false },
  { id: 'setup', title: 'Подготовить рабочую папку', done: true }
];

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The tracker can still be used during this page session.
  }
}

let tasks = readStorage(storageKey, initialTasks);
if (!Array.isArray(tasks)) tasks = initialTasks;
let editingId = null;
const search = byId('search');
const dialog = byId('editor');
const title = byId('title');
const themeButton = byId('theme');

function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.classList.toggle('dark', dark);
  themeButton.setAttribute('aria-pressed', String(dark));
  saveStorage(themeKey, dark);
}

function openEditor(task) {
  editingId = task?.id ?? null;
  title.value = task?.title ?? '';
  title.setCustomValidity('');
  byId('editor-heading').textContent = task ? 'Изменить задачу' : 'Новая задача';
  dialog.showModal();
  title.select();
}

function updateTasks(next, focusId) {
  tasks = next;
  saveStorage(storageKey, next);
  render(focusId);
}

function makeRow(task) {
  const row = byId('task-template').content.firstElementChild.cloneNode(true);
  row.dataset.done = String(task.done);
  const checkbox = row.querySelector('input');
  checkbox.checked = task.done;
  row.querySelector('span').textContent = task.title;
  checkbox.addEventListener('change', () => {
    updateTasks(tasks.map(item => item.id === task.id ? { ...item, done: checkbox.checked } : item), task.id);
  });
  row.querySelector('[data-edit]').addEventListener('click', () => openEditor(task));
  row.querySelector('[data-delete]').addEventListener('click', () => {
    updateTasks(tasks.filter(item => item.id !== task.id));
    byId('add').focus();
  });
  return { row, checkbox };
}

function render(focusId) {
  const query = search.value.trim().toLocaleLowerCase('ru');
  const pending = byId('open-tasks');
  const completed = byId('done-tasks');
  pending.replaceChildren();
  completed.replaceChildren();
  let nextFocus;
  for (const task of tasks) {
    if (!task.title.toLocaleLowerCase('ru').includes(query)) continue;
    const { row, checkbox } = makeRow(task);
    (task.done ? completed : pending).append(row);
    if (task.id === focusId) nextFocus = checkbox;
  }
  byId('open-empty').hidden = pending.childElementCount > 0;
  byId('done-empty').hidden = completed.childElementCount > 0;
  byId('open-empty').textContent = query ? 'Совпадений нет.' : 'Задач в работе нет.';
  byId('done-empty').textContent = query ? 'Совпадений нет.' : 'Выполненных задач пока нет.';
  byId('summary').textContent = 'В работе: ' + tasks.filter(task => !task.done).length
    + ' · Выполнено: ' + tasks.filter(task => task.done).length;
  nextFocus?.focus();
}

byId('add').addEventListener('click', () => openEditor());
byId('cancel').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
search.addEventListener('input', () => render());
title.addEventListener('input', () => title.setCustomValidity(''));
themeButton.addEventListener('click', () => setTheme(document.documentElement.dataset.theme !== 'dark'));

byId('task-form').addEventListener('submit', event => {
  event.preventDefault();
  const value = title.value.trim();
  if (!value) {
    title.setCustomValidity('Введите название задачи.');
    title.reportValidity();
    return;
  }
  const next = editingId === null
    ? [...tasks, { id: crypto.randomUUID(), title: value, done: false }]
    : tasks.map(task => task.id === editingId ? { ...task, title: value } : task);
  if (!value.toLocaleLowerCase('ru').includes(search.value.trim().toLocaleLowerCase('ru'))) search.value = '';
  dialog.close();
  updateTasks(next);
  byId('add').focus();
});

setTheme(readStorage(themeKey, matchMedia('(prefers-color-scheme: dark)').matches));
render();
