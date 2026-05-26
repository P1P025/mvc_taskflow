const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, '../models/data.json');

function readData() {
  const raw = fs.readFileSync(DATA_PATH, 'utf-8');
  return JSON.parse(raw);
}

function writeData(data) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
}

const taskService = {
  getAll() {
    return readData().tasks;
  },

  getById(id) {
    const { tasks } = readData();
    return tasks.find(t => t.id === parseInt(id)) || null;
  },

  create(taskData) {
    const data = readData();
    const newTask = {
      id: data.nextId++,
      title: taskData.title,
      description: taskData.description || '',
      status: taskData.status || 'pending',
      priority: taskData.priority || 'medium',
      category: taskData.category || 'General',
      createdAt: new Date().toISOString().split('T')[0]
    };
    data.tasks.push(newTask);
    writeData(data);
    return newTask;
  },

  update(id, taskData) {
    const data = readData();
    const index = data.tasks.findIndex(t => t.id === parseInt(id));
    if (index === -1) return null;
    data.tasks[index] = { ...data.tasks[index], ...taskData, id: parseInt(id) };
    writeData(data);
    return data.tasks[index];
  },

  delete(id) {
    const data = readData();
    const index = data.tasks.findIndex(t => t.id === parseInt(id));
    if (index === -1) return false;
    data.tasks.splice(index, 1);
    writeData(data);
    return true;
  },

  getStats() {
    const tasks = readData().tasks;
    return {
      total: tasks.length,
      pending: tasks.filter(t => t.status === 'pending').length,
      inProgress: tasks.filter(t => t.status === 'in-progress').length,
      done: tasks.filter(t => t.status === 'done').length
    };
  }
};

module.exports = taskService;
