// models/Task.js

let tasks = []; // In-memory "database"

module.exports = {
  getAll: () => tasks,
  create: (data) => {
    const newTask = {
      id: tasks.length + 1,
      title: data.title || "Untitled Task",
      completed: false
    };
    tasks.push(newTask);
    return newTask;
  },
  update: (id, data) => {
    const index = tasks.findIndex((t) => t.id === parseInt(id));
    if (index !== -1) {
      tasks[index] = { ...tasks[index], ...data };
      return tasks[index];
    }
    return null;
  },
  delete: (id) => {
    const index = tasks.findIndex((t) => t.id === parseInt(id));
    if (index !== -1) {
      tasks.splice(index, 1);
      return true;
    }
    return false;
  }
};
