const taskService = require('../services/taskService');

const detailsController = {
  show(req, res) {
    const task = taskService.getById(req.params.id);
    if (!task) return res.redirect('/');
    res.render('details', { task });
  },

  delete(req, res) {
    taskService.delete(req.params.id);
    res.redirect('/');
  }
};

module.exports = detailsController;
