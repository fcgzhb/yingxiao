const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  const db = req.app.locals.db;
  const { q, content_type, content_status } = req.query;
  let sql = 'SELECT * FROM contents WHERE 1=1';
  const params = [];
  if (q) {
    sql += ' AND (content_title LIKE ? OR content_description LIKE ? OR content_tags LIKE ?)';
    params.push(`%${q}%`, `%${q}%`, `%${q}%`);
  }
  if (content_type) { sql += ' AND content_type = ?'; params.push(content_type); }
  if (content_status) { sql += ' AND content_status = ?'; params.push(content_status); }
  sql += ' ORDER BY updated_at DESC';
  const contents = db.prepare(sql).all(...params);
  res.render('contents/list', { contents, q, content_type, content_status });
});

router.get('/create', (req, res) => {
  res.render('contents/form', { item: null, action: '/contents/create' });
});

router.post('/create', (req, res) => {
  const db = req.app.locals.db;
  const { content_title, content_description, content_type, content_status, content_tags, content_notes, engagement_score } = req.body;
  db.prepare(`INSERT INTO contents (content_title, content_description, content_type, content_status, content_tags, content_notes, engagement_score) VALUES (?, ?, ?, ?, ?, ?, ?)`)
    .run(content_title, content_description || '', content_type || '', content_status || '草稿', content_tags || '', content_notes || '', engagement_score || '');
  res.redirect('/contents');
});

router.get('/edit/:id', (req, res) => {
  const db = req.app.locals.db;
  const item = db.prepare('SELECT * FROM contents WHERE id = ?').get(req.params.id);
  if (!item) return res.redirect('/contents');
  res.render('contents/form', { item, action: `/contents/edit/${item.id}` });
});

router.post('/edit/:id', (req, res) => {
  const db = req.app.locals.db;
  const { content_title, content_description, content_type, content_status, content_tags, content_notes, engagement_score } = req.body;
  db.prepare(`UPDATE contents SET content_title=?, content_description=?, content_type=?, content_status=?, content_tags=?, content_notes=?, engagement_score=?, updated_at=CURRENT_TIMESTAMP WHERE id=?`)
    .run(content_title, content_description || '', content_type || '', content_status || '草稿', content_tags || '', content_notes || '', engagement_score || '', req.params.id);
  res.redirect('/contents');
});

router.post('/delete/:id', (req, res) => {
  const db = req.app.locals.db;
  db.prepare('DELETE FROM contents WHERE id = ?').run(req.params.id);
  res.redirect('/contents');
});

module.exports = router;
