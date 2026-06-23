const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  const db = req.app.locals.db;

  const userCount = db.prepare('SELECT COUNT(*) as cnt FROM users').get().cnt;
  const activityCount = db.prepare('SELECT COUNT(*) as cnt FROM activities').get().cnt;
  const channelCount = db.prepare('SELECT COUNT(*) as cnt FROM channels').get().cnt;
  const contentCount = db.prepare('SELECT COUNT(*) as cnt FROM contents').get().cnt;
  const planCount = db.prepare('SELECT COUNT(*) as cnt FROM execution_plans').get().cnt;
  const feedbackCount = db.prepare('SELECT COUNT(*) as cnt FROM feedbacks').get().cnt;
  const budgetCount = db.prepare('SELECT COUNT(*) as cnt FROM budgets').get().cnt;

  const recentActivities = db.prepare('SELECT * FROM activities ORDER BY id DESC LIMIT 5').all();
  const recentFeedbacks = db.prepare('SELECT * FROM feedbacks ORDER BY id DESC LIMIT 5').all();

  res.render('index', {
    userCount, activityCount, channelCount, contentCount,
    planCount, feedbackCount, budgetCount,
    recentActivities, recentFeedbacks
  });
});

module.exports = router;
