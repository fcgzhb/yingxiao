const { initDatabase } = require('./db/init');
const { seedDatabase } = require('./db/seed');
const app = require('./app');

const PORT = process.env.PORT || 3301;

const db = initDatabase();
seedDatabase(db);

app.locals.db = db;

app.listen(PORT, () => {
  console.log(`多平台营销活动自动化执行系统 running at http://localhost:${PORT}`);
});
