// Este controlador puede usarse para filtrar tareas por categoría (equivalente a "productos")
const taskService = require('../services/taskService');

const productsController = {
  byCategory(req, res) {
    const category = req.params.category;
    const tasks = taskService.getAll().filter(t =>
      t.category.toLowerCase() === category.toLowerCase()
    );
    const stats = taskService.getStats();
    res.render('index', { tasks, stats, filter: 'all', search: '', categoryFilter: category });
  }
};

module.exports = productsController;
