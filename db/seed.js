function seedDatabase(db) {
  const count = db.prepare('SELECT COUNT(*) as cnt FROM users').get();
  if (count.cnt > 0) return;

  const insert = db.transaction(() => {
    // 用户
    db.prepare(`INSERT INTO users (username, avatar, email, phone, role, status) VALUES
      ('张三', '', 'zhangsan@example.com', '13800000001', '管理员', '正常'),
      ('李四', '', 'lisi@example.com', '13800000002', '运营经理', '正常'),
      ('王五', '', 'wangwu@example.com', '13800000003', '营销专员', '正常'),
      ('赵六', '', 'zhaoliu@example.com', '13800000004', '数据分析', '停用')
    `).run();

    // 活动策略
    db.prepare(`INSERT INTO activities (activity_name, activity_description, target_audience, marketing_channels, activity_type, status, start_date, objectives, effect_score) VALUES
      ('618大促活动', '针对618购物节的促销活动', '18-35岁年轻消费者', '微信,抖音,微博', '促销活动', '进行中', '2026-06-01', '提升品牌曝光量和销售额', '85'),
      ('新品发布推广', '新系列产品的市场推广活动', '25-40岁都市白领', '微信,小红书,微博', '品牌推广', '待启动', '2026-07-15', '提升新产品知名度', ''),
      ('用户增长计划', '通过裂变活动实现用户快速增长', '全年龄段潜在用户', '微信,QQ,短视频', '拉新活动', '进行中', '2026-06-10', '月新增用户5000+', '72'),
      ('年终回馈活动', '年终客户感恩回馈', '老客户', '邮件,短信,微信', '客户维护', '已结束', '2025-12-01', '提升客户满意度', '91')
    `).run();

    // 渠道配置
    db.prepare(`INSERT INTO channels (channel_name, channel_type, status, description, is_active, permissions, created_date, notes, performance_score) VALUES
      ('微信公众号', '社交媒体', 'active', '企业微信公众号运营', '是', '内容发布,用户管理', '2026-01-15', '月均阅读量10万+', '88'),
      ('抖音官方号', '短视频', 'active', '抖音短视频营销', '是', '视频发布,直播', '2026-01-15', '粉丝量持续增长', '92'),
      ('微博官方号', '社交媒体', 'active', '微博品牌宣传', '是', '内容发布,互动管理', '2026-01-20', '适合热点营销', '75'),
      ('邮件营销', '电子邮件', 'inactive', 'EDM邮件推送', '否', '邮件发送,列表管理', '2026-02-01', '转化率偏低', '60'),
      ('小红书', '社交媒体', 'active', '种草平台内容营销', '是', '笔记发布,评论管理', '2026-03-01', '适合产品种草', '85')
    `).run();

    // 内容库
    db.prepare(`INSERT INTO contents (content_title, content_description, content_type, content_status, content_tags, content_notes, engagement_score) VALUES
      ('618活动海报', '618购物节主视觉海报', '图片', '已发布', '促销,618,海报', '设计稿已确认', '90'),
      ('新品宣传片', '新品系列宣传短视频脚本', '视频', '审核中', '新品,宣传片,视频', '待市场部审核', ''),
      ('公众号推文-夏季穿搭', '夏季穿搭指南推文', '文章', '已发布', '穿搭,夏季,指南', '阅读量超预期', '82'),
      ('直播话术脚本', '618直播带货话术', '文档', '草稿', '直播,话术,带货', '需要补充产品细节', ''),
      ('用户故事征集', '用户故事征集活动文案', '文章', '已发布', '用户故事,征集,互动', '互动率较高', '78')
    `).run();

    // 执行计划
    db.prepare(`INSERT INTO execution_plans (plan_name, description, status, view_mode, associated_channels, start_date, notes, efficiency_score) VALUES
      ('6月营销执行计划', '6月份整体营销活动执行安排', '执行中', '列表', '微信,抖音,微博', '2026-06-01', '重点关注618大促', '80'),
      ('Q3营销规划', '第三季度营销战略规划', '待执行', '日历', '全渠道', '2026-07-01', '待各部门确认资源', ''),
      ('618直播计划', '618当天直播执行方案', '已完成', '列表', '抖音', '2026-06-18', '已按计划执行完毕', '95'),
      ('内容日历-6月', '6月内容发布排期表', '执行中', '日历', '微信,微博,小红书', '2026-06-01', '按周更新内容', '70')
    `).run();

    // 反馈收集
    db.prepare(`INSERT INTO feedbacks (feedback_id, customer_name, customer_email, feedback_type, feedback_channels, feedback_date, feedback_content, response_analysis, sentiment_score) VALUES
      ('FB001', '刘明', 'liuming@mail.com', '产品建议', '在线表单', '2026-06-15', '希望增加更多产品颜色选择', '已转交产品部门', '75'),
      ('FB002', '陈芳', 'chenfang@mail.com', '投诉', '客服电话', '2026-06-14', '物流配送速度太慢', '已跟进物流处理', '35'),
      ('FB003', '周杰', 'zhoujie@mail.com', '服务评价', '微信', '2026-06-13', '客服响应很快，体验不错', '已记录并反馈团队', '92'),
      ('FB004', '吴婷', 'wuting@mail.com', '产品建议', '微博', '2026-06-12', '建议增加会员专属优惠', '已纳入营销方案讨论', '80'),
      ('FB005', '孙磊', 'sunlei@mail.com', '投诉', '邮件', '2026-06-10', '收到的商品与描述不符', '已安排退换货', '25')
    `).run();

    // 预算控制
    db.prepare(`INSERT INTO budgets (budget_id, activity_name, department, budget_type, activity_categories, start_date, budget_description, risk_score) VALUES
      ('BG001', '618大促活动', '市场部', '活动预算', '促销活动', '2026-06-01', '618大促整体预算50万，含广告投放和物料制作', '65'),
      ('BG002', 'Q3品牌推广', '品牌部', '季度预算', '品牌推广', '2026-07-01', 'Q3品牌推广预算120万', '40'),
      ('BG003', '新媒体运营', '运营部', '月度预算', '日常运营', '2026-06-01', '每月新媒体运营预算8万', '30'),
      ('BG004', '年终回馈活动', '市场部', '年度预算', '客户维护', '2025-12-01', '年终客户回馈预算30万', '20')
    `).run();
  });

  insert();
  console.log('Database seeded successfully.');
}

module.exports = { seedDatabase };
