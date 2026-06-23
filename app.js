const express = require('express');
const session = require('express-session');
const path = require('path');

const indexRoutes = require('./routes/index');
const usersRoutes = require('./routes/users');
const activitiesRoutes = require('./routes/activities');
const channelsRoutes = require('./routes/channels');
const contentsRoutes = require('./routes/contents');
const plansRoutes = require('./routes/plans');
const feedbacksRoutes = require('./routes/feedbacks');
const budgetsRoutes = require('./routes/budgets');

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(session({
  secret: 'marketing-automation-secret',
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 86400000 }
}));

// Layout middleware
app.use((req, res, next) => {
  const originalRender = res.render.bind(res);
  res.render = (view, options, callback) => {
    const opts = Object.assign({}, options);
    if (opts.layout === false) {
      return originalRender(view, opts, callback);
    }
    originalRender(view, opts, (err, html) => {
      if (err) return callback ? callback(err) : next(err);
      opts.body = html;
      originalRender('layout', opts, callback);
    });
  };
  next();
});

// Routes
app.use('/', indexRoutes);
app.use('/users', usersRoutes);
app.use('/activities', activitiesRoutes);
app.use('/channels', channelsRoutes);
app.use('/contents', contentsRoutes);
app.use('/plans', plansRoutes);
app.use('/feedbacks', feedbacksRoutes);
app.use('/budgets', budgetsRoutes);

// 404
app.use((req, res) => {
  res.status(404).render('error', { message: '页面不存在', layout: false });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('error', { message: '服务器内部错误', layout: false });
});

module.exports = app;
