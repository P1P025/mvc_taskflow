const express = require('express');
const path    = require('path');
const methodOverride = require('method-override');

const indexController   = require('./controllers/indexController');
const createController  = require('./controllers/createController');
const detailsController = require('./controllers/detailsController');
const editController    = require('./controllers/editController');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── VIEW ENGINE (EJS) ──
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ── MIDDLEWARE ──
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

// ── ROUTES ──
app.get('/',                      indexController.index);
app.get('/tasks/new',             createController.showForm);
app.post('/tasks',                createController.create);
app.get('/tasks/:id',             detailsController.show);
app.delete('/tasks/:id',          detailsController.delete);
app.get('/tasks/:id/edit',        editController.showForm);
app.put('/tasks/:id',             editController.update);

// ── START ──
app.listen(PORT, () => {
  console.log(`✦ TaskFlow corriendo en http://localhost:${PORT}`);
});
