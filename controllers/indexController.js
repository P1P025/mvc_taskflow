const taskService = require('../services/taskService');

const indexController = {
  index(req, res) {
    const tasks = taskService.getAll();
    const stats = taskService.getStats();
    const filter = req.query.filter || 'all';
    const search = req.query.search || '';

    let filtered = tasks;
    if (filter !== 'all') filtered = filtered.filter(t => t.status === filter);
    if (search) filtered = filtered.filter(t =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase())
    );

    res.render('index', { tasks: filtered, stats, filter, search });
  }
};

module.exports = indexController;
