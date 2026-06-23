const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  const db = req.app.locals.db;
  const { q, status, activity_type } = req.query;
  let sql = 'SELECT * FROM activities WHERE 1=1';
  const params = [];
  if (q) {
    sql += ' AND (activity_name LIKE ? OR activity_description LIKE ? OR target_audience LIKE ?)';
    params.push(`%${q}%`, `%${q}%`, `%${q}%`);
  }
  if (status) { sql += ' AND status = ?'; params.push(status); }
  if (activity_type) { sql += ' AND activity_type = ?'; params.push(activity_type); }
  sql += ' ORDER BY updated_at DESC';
  const activities = db.prepare(sql).all(...params);
  res.render('activities/list', { activities, q, status, activity_type });
});

router.get('/create', (req, res) => {
  res.render('activities/form', { item: null, action: '/activities/create' });
});

router.post('/create', (req, res) => {
  const db = req.app.locals.db;
  const { activity_name, activity_description, target_audience, marketing_channels, activity_type, status, start_date, objectives, effect_score } = req.body;
  db.prepare(`INSERT INTO activities (activity_name, activity_description, target_audience, marketing_channels, activity_type, status, start_date, objectives, effect_score) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(activity_name, activity_description || '', target_audience || '', marketing_channels || '', activity_type || '', status || '待启动', start_date || '', objectives || '', effect_score || '');
  res.redirect('/activities');
});

router.get('/edit/:id', (req, res) => {
  const db = req.app.locals.db;
  const item = db.prepare('SELECT * FROM activities WHERE id = ?').get(req.params.id);
  if (!item) return res.redirect('/activities');
  res.render('activities/form', { item, action: `/activities/edit/${item.id}` });
});

router.post('/edit/:id', (req, res) => {
  const db = req.app.locals.db;
  const { activity_name, activity_description, target_audience, marketing_channels, activity_type, status, start_date, objectives, effect_score } = req.body;
  db.prepare(`UPDATE activities SET activity_name=?, activity_description=?, target_audience=?, marketing_channels=?, activity_type=?, status=?, start_date=?, objectives=?, effect_score=?, updated_at=CURRENT_TIMESTAMP WHERE id=?`)
    .run(activity_name, activity_description || '', target_audience || '', marketing_channels || '', activity_type || '', status || '待启动', start_date || '', objectives || '', effect_score || '', req.params.id);
  res.redirect('/activities');
});

router.post('/delete/:id', (req, res) => {
  const db = req.app.locals.db;
  db.prepare('DELETE FROM activities WHERE id = ?').run(req.params.id);
  res.redirect('/activities');
});

module.exports = router;
