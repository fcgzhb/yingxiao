const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  const db = req.app.locals.db;
  const { q, channel_type, status } = req.query;
  let sql = 'SELECT * FROM channels WHERE 1=1';
  const params = [];
  if (q) {
    sql += ' AND (channel_name LIKE ? OR description LIKE ?)';
    params.push(`%${q}%`, `%${q}%`);
  }
  if (channel_type) { sql += ' AND channel_type = ?'; params.push(channel_type); }
  if (status) { sql += ' AND status = ?'; params.push(status); }
  sql += ' ORDER BY updated_at DESC';
  const channels = db.prepare(sql).all(...params);
  res.render('channels/list', { channels, q, channel_type, status });
});

router.get('/create', (req, res) => {
  res.render('channels/form', { item: null, action: '/channels/create' });
});

router.post('/create', (req, res) => {
  const db = req.app.locals.db;
  const { channel_name, channel_type, status, description, is_active, permissions, created_date, notes, performance_score } = req.body;
  db.prepare(`INSERT INTO channels (channel_name, channel_type, status, description, is_active, permissions, created_date, notes, performance_score) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(channel_name, channel_type || '', status || 'active', description || '', is_active || '是', permissions || '', created_date || '', notes || '', performance_score || '');
  res.redirect('/channels');
});

router.get('/edit/:id', (req, res) => {
  const db = req.app.locals.db;
  const item = db.prepare('SELECT * FROM channels WHERE id = ?').get(req.params.id);
  if (!item) return res.redirect('/channels');
  res.render('channels/form', { item, action: `/channels/edit/${item.id}` });
});

router.post('/edit/:id', (req, res) => {
  const db = req.app.locals.db;
  const { channel_name, channel_type, status, description, is_active, permissions, created_date, notes, performance_score } = req.body;
  db.prepare(`UPDATE channels SET channel_name=?, channel_type=?, status=?, description=?, is_active=?, permissions=?, created_date=?, notes=?, performance_score=?, updated_at=CURRENT_TIMESTAMP WHERE id=?`)
    .run(channel_name, channel_type || '', status || 'active', description || '', is_active || '是', permissions || '', created_date || '', notes || '', performance_score || '', req.params.id);
  res.redirect('/channels');
});

router.post('/delete/:id', (req, res) => {
  const db = req.app.locals.db;
  db.prepare('DELETE FROM channels WHERE id = ?').run(req.params.id);
  res.redirect('/channels');
});

module.exports = router;
