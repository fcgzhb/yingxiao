const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  const db = req.app.locals.db;
  const { q, status } = req.query;
  let sql = 'SELECT * FROM execution_plans WHERE 1=1';
  const params = [];
  if (q) {
    sql += ' AND (plan_name LIKE ? OR description LIKE ?)';
    params.push(`%${q}%`, `%${q}%`);
  }
  if (status) { sql += ' AND status = ?'; params.push(status); }
  sql += ' ORDER BY updated_at DESC';
  const plans = db.prepare(sql).all(...params);
  res.render('plans/list', { plans, q, status });
});

router.get('/create', (req, res) => {
  res.render('plans/form', { item: null, action: '/plans/create' });
});

router.post('/create', (req, res) => {
  const db = req.app.locals.db;
  const { plan_name, description, status, view_mode, associated_channels, start_date, notes, efficiency_score } = req.body;
  db.prepare(`INSERT INTO execution_plans (plan_name, description, status, view_mode, associated_channels, start_date, notes, efficiency_score) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(plan_name, description || '', status || '待执行', view_mode || '列表', associated_channels || '', start_date || '', notes || '', efficiency_score || '');
  res.redirect('/plans');
});

router.get('/edit/:id', (req, res) => {
  const db = req.app.locals.db;
  const item = db.prepare('SELECT * FROM execution_plans WHERE id = ?').get(req.params.id);
  if (!item) return res.redirect('/plans');
  res.render('plans/form', { item, action: `/plans/edit/${item.id}` });
});

router.post('/edit/:id', (req, res) => {
  const db = req.app.locals.db;
  const { plan_name, description, status, view_mode, associated_channels, start_date, notes, efficiency_score } = req.body;
  db.prepare(`UPDATE execution_plans SET plan_name=?, description=?, status=?, view_mode=?, associated_channels=?, start_date=?, notes=?, efficiency_score=?, updated_at=CURRENT_TIMESTAMP WHERE id=?`)
    .run(plan_name, description || '', status || '待执行', view_mode || '列表', associated_channels || '', start_date || '', notes || '', efficiency_score || '', req.params.id);
  res.redirect('/plans');
});

router.post('/delete/:id', (req, res) => {
  const db = req.app.locals.db;
  db.prepare('DELETE FROM execution_plans WHERE id = ?').run(req.params.id);
  res.redirect('/plans');
});

module.exports = router;
