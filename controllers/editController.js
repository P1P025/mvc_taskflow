const taskService = require('../services/taskService');

const editController = {
  showForm(req, res) {
    const task = taskService.getById(req.params.id);
    if (!task) return res.redirect('/');
    res.render('edit', { task, error: null });
  },

  update(req, res) {
    const { title, description, status, priority, category } = req.body;
    if (!title || !title.trim()) {
      const task = taskService.getById(req.params.id);
      return res.render('edit', { task, error: 'El título es obligatorio.' });
    }
    taskService.update(req.params.id, { title: title.trim(), description, status, priority, category });
    res.redirect(`/tasks/${req.params.id}`);
  }
};

module.exports = editController;
