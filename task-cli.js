#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(process.cwd(), 'tasks.json');

// ---------- Helpers ----------
function loadTasks() {
  if (!fs.existsSync(DATA_FILE)) return [];
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
}

function saveTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
}

function now() {
  return new Date().toISOString();
}

// ---------- Comandos ----------
function addTask(description) {
  if (!description) {
    console.log('❌ Informe a descrição. Ex: add "Comprar leite"');
    return;
  }
  const tasks = loadTasks();
  const newTask = {
    id: tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
    description,
    status: 'todo',
    createdAt: now(),
    updatedAt: now(),
  };
  tasks.push(newTask);
  saveTasks(tasks);
  console.log(`✅ Tarefa adicionada (id: ${newTask.id})`);
}

function listTasks(filter) {
  let tasks = loadTasks();
  if (filter) tasks = tasks.filter(t => t.status === filter);

  if (tasks.length === 0) {
    console.log('Nenhuma tarefa encontrada.');
    return;
  }

  console.log('ID | Status        | Descrição');
  console.log('--------------------------------------------');
  tasks.forEach(t => {
    console.log(`${t.id}  | ${t.status.padEnd(13)} | ${t.description}`);
  });
}

function updateTask(id, description) {
  const tasks = loadTasks();
  const task = tasks.find(t => t.id === Number(id));
  if (!task) return console.log(`❌ Tarefa ${id} não encontrada.`);
  if (!description) return console.log('❌ Informe a nova descrição.');

  task.description = description;
  task.updatedAt = now();
  saveTasks(tasks);
  console.log(`✏️ Tarefa ${id} atualizada.`);
}

function deleteTask(id) {
  const tasks = loadTasks();
  const filtered = tasks.filter(t => t.id !== Number(id));
  if (filtered.length === tasks.length)
    return console.log(`❌ Tarefa ${id} não encontrada.`);

  saveTasks(filtered);
  console.log(`🗑️ Tarefa ${id} removida.`);
}

function markStatus(id, status) {
  const tasks = loadTasks();
  const task = tasks.find(t => t.id === Number(id));
  if (!task) return console.log(`❌ Tarefa ${id} não encontrada.`);

  task.status = status;
  task.updatedAt = now();
  saveTasks(tasks);
  console.log(`🔁 Tarefa ${id} marcada como "${status}".`);
}

// ---------- Roteamento ----------
const [, , command, ...args] = process.argv;

switch (command) {
  case 'add':
    addTask(args[0]);
    break;
  case 'list':
    listTasks(args[0]);
    break;
  case 'update':
    updateTask(args[0], args[1]);
    break;
  case 'delete':
    deleteTask(args[0]);
    break;
  case 'mark-in-progress':
    markStatus(args[0], 'in-progress');
    break;
  case 'mark-done':
    markStatus(args[0], 'done');
    break;
  default:
    console.log(`
Uso:
  node task-cli.js add "descrição"
  node task-cli.js list [todo|in-progress|done]
  node task-cli.js update <id> "nova descrição"
  node task-cli.js delete <id>
  node task-cli.js mark-in-progress <id>
  node task-cli.js mark-done <id>
    `);
}