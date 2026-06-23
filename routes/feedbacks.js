const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  const db = req.app.locals.db;
  const { q, feedback_type } = req.query;
  let sql = 'SELECT * FROM feedbacks WHERE 1=1';
  const params = [];
  if (q) {
    sql += ' AND (customer_name LIKE ? OR feedback_content LIKE ? OR customer_email LIKE ?)';
    params.push(`%${q}%`, `%${q}%`, `%${q}%`);
  }
  if (feedback_type) { sql += ' AND feedback_type = ?'; params.push(feedback_type); }
  sql += ' ORDER BY updated_at DESC';
  const feedbacks = db.prepare(sql).all(...params);
  res.render('feedbacks/list', { feedbacks, q, feedback_type });
});

router.get('/create', (req, res) => {
  res.render('feedbacks/form', { item: null, action: '/feedbacks/create' });
});

router.post('/create', (req, res) => {
  const db = req.app.locals.db;
  const { feedback_id, customer_name, customer_email, feedback_type, feedback_channels, feedback_date, feedback_content, response_analysis, sentiment_score } = req.body;
  db.prepare(`INSERT INTO feedbacks (feedback_id, customer_name, customer_email, feedback_type, feedback_channels, feedback_date, feedback_content, response_analysis, sentiment_score) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(feedback_id || '', customer_name, customer_email || '', feedback_type || '', feedback_channels || '', feedback_date || '', feedback_content || '', response_analysis || '', sentiment_score || '');
  res.redirect('/feedbacks');
});

router.get('/edit/:id', (req, res) => {
  const db = req.app.locals.db;
  const item = db.prepare('SELECT * FROM feedbacks WHERE id = ?').get(req.params.id);
  if (!item) return res.redirect('/feedbacks');
  res.render('feedbacks/form', { item, action: `/feedbacks/edit/${item.id}` });
});

router.post('/edit/:id', (req, res) => {
  const db = req.app.locals.db;
  const { feedback_id, customer_name, customer_email, feedback_type, feedback_channels, feedback_date, feedback_content, response_analysis, sentiment_score } = req.body;
  db.prepare(`UPDATE feedbacks SET feedback_id=?, customer_name=?, customer_email=?, feedback_type=?, feedback_channels=?, feedback_date=?, feedback_content=?, response_analysis=?, sentiment_score=?, updated_at=CURRENT_TIMESTAMP WHERE id=?`)
    .run(feedback_id || '', customer_name, customer_email || '', feedback_type || '', feedback_channels || '', feedback_date || '', feedback_content || '', response_analysis || '', sentiment_score || '', req.params.id);
  res.redirect('/feedbacks');
});

router.post('/delete/:id', (req, res) => {
  const db = req.app.locals.db;
  db.prepare('DELETE FROM feedbacks WHERE id = ?').run(req.params.id);
  res.redirect('/feedbacks');
});

module.exports = router;
