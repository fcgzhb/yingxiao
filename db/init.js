const Database = require('better-sqlite3');
const path = require('path');

function initDatabase() {
  const dbPath = path.join(__dirname, '..', 'data', 'marketing.db');
  const db = new Database(dbPath);

  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL,
      avatar TEXT DEFAULT '',
      email TEXT DEFAULT '',
      phone TEXT DEFAULT '',
      role TEXT DEFAULT '普通用户',
      status TEXT DEFAULT '正常',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS activities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      activity_name TEXT NOT NULL,
      activity_description TEXT DEFAULT '',
      target_audience TEXT DEFAULT '',
      marketing_channels TEXT DEFAULT '',
      activity_type TEXT DEFAULT '',
      status TEXT DEFAULT '待启动',
      start_date TEXT DEFAULT '',
      objectives TEXT DEFAULT '',
      effect_score TEXT DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS channels (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      channel_name TEXT NOT NULL,
      channel_type TEXT DEFAULT '',
      status TEXT DEFAULT 'active',
      description TEXT DEFAULT '',
      is_active TEXT DEFAULT '是',
      permissions TEXT DEFAULT '',
      created_date TEXT DEFAULT '',
      notes TEXT DEFAULT '',
      performance_score TEXT DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS contents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      content_title TEXT NOT NULL,
      content_description TEXT DEFAULT '',
      content_type TEXT DEFAULT '',
      content_status TEXT DEFAULT '草稿',
      content_tags TEXT DEFAULT '',
      content_notes TEXT DEFAULT '',
      engagement_score TEXT DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS execution_plans (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      plan_name TEXT NOT NULL,
      description TEXT DEFAULT '',
      status TEXT DEFAULT '待执行',
      view_mode TEXT DEFAULT '列表',
      associated_channels TEXT DEFAULT '',
      start_date TEXT DEFAULT '',
      notes TEXT DEFAULT '',
      efficiency_score TEXT DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS feedbacks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      feedback_id TEXT DEFAULT '',
      customer_name TEXT NOT NULL,
      customer_email TEXT DEFAULT '',
      feedback_type TEXT DEFAULT '',
      feedback_channels TEXT DEFAULT '',
      feedback_date TEXT DEFAULT '',
      feedback_content TEXT DEFAULT '',
      response_analysis TEXT DEFAULT '',
      sentiment_score TEXT DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS budgets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      budget_id TEXT DEFAULT '',
      activity_name TEXT NOT NULL,
      department TEXT DEFAULT '',
      budget_type TEXT DEFAULT '',
      activity_categories TEXT DEFAULT '',
      start_date TEXT DEFAULT '',
      budget_description TEXT DEFAULT '',
      risk_score TEXT DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  return db;
}

module.exports = { initDatabase };
