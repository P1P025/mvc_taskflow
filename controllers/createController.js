const taskService = require('../services/taskService');

const createController = {
  showForm(req, res) {
    res.render('create', { error: null });
  },

  create(req, res) {
    const { title, description, status, priority, category } = req.body;
    if (!title || !title.trim()) {
      return res.render('create', { error: 'El título es obligatorio.' });
    }
    taskService.create({ title: title.trim(), description, status, priority, category });
    res.redirect('/');
  }
};

module.exports = createController;
