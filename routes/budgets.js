const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  const db = req.app.locals.db;
  const { q, budget_type } = req.query;
  let sql = 'SELECT * FROM budgets WHERE 1=1';
  const params = [];
  if (q) {
    sql += ' AND (activity_name LIKE ? OR department LIKE ? OR budget_description LIKE ?)';
    params.push(`%${q}%`, `%${q}%`, `%${q}%`);
  }
  if (budget_type) { sql += ' AND budget_type = ?'; params.push(budget_type); }
  sql += ' ORDER BY updated_at DESC';
  const budgets = db.prepare(sql).all(...params);
  res.render('budgets/list', { budgets, q, budget_type });
});

router.get('/create', (req, res) => {
  res.render('budgets/form', { item: null, action: '/budgets/create' });
});

router.post('/create', (req, res) => {
  const db = req.app.locals.db;
  const { budget_id, activity_name, department, budget_type, activity_categories, start_date, budget_description, risk_score } = req.body;
  db.prepare(`INSERT INTO budgets (budget_id, activity_name, department, budget_type, activity_categories, start_date, budget_description, risk_score) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(budget_id || '', activity_name, department || '', budget_type || '', activity_categories || '', start_date || '', budget_description || '', risk_score || '');
  res.redirect('/budgets');
});

router.get('/edit/:id', (req, res) => {
  const db = req.app.locals.db;
  const item = db.prepare('SELECT * FROM budgets WHERE id = ?').get(req.params.id);
  if (!item) return res.redirect('/budgets');
  res.render('budgets/form', { item, action: `/budgets/edit/${item.id}` });
});

router.post('/edit/:id', (req, res) => {
  const db = req.app.locals.db;
  const { budget_id, activity_name, department, budget_type, activity_categories, start_date, budget_description, risk_score } = req.body;
  db.prepare(`UPDATE budgets SET budget_id=?, activity_name=?, department=?, budget_type=?, activity_categories=?, start_date=?, budget_description=?, risk_score=?, updated_at=CURRENT_TIMESTAMP WHERE id=?`)
    .run(budget_id || '', activity_name, department || '', budget_type || '', activity_categories || '', start_date || '', budget_description || '', risk_score || '', req.params.id);
  res.redirect('/budgets');
});

router.post('/delete/:id', (req, res) => {
  const db = req.app.locals.db;
  db.prepare('DELETE FROM budgets WHERE id = ?').run(req.params.id);
  res.redirect('/budgets');
});

module.exports = router;
