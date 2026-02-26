/**
 * App 主应用组件
 * 应用的根组件，整合所有子组件，配置路由
 */
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { FeedList } from './components/FeedList';
import { AdminLayout } from './components/admin/AdminLayout';
import { TopicList } from './components/admin/TopicList';
import { TopicForm } from './components/admin/TopicForm';
import { mockUser, mockCards } from './data/mockData';
import { generateRandomCards } from './utils/randomCardGenerator';
import { initializeData } from './data/cardStore';
import styles from '@/styles/App.module.css';

// 初始化数据（仅在首次加载时）
initializeData(mockCards);

/**
 * 获取当前日期的格式化字符串
 * 格式: "YYYY年MM月DD日"
 */
const getCurrentDate = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}年${month}月${day}日`;
};

/**
 * 首页组件
 */
const HomePage: React.FC = () => {
  // 用户状态
  const [user] = useState(mockUser);
  // 卡片数据状态 - 生成15个随机卡片作为初始数据
  const [cards] = useState(() => generateRandomCards(15));
  // 当前日期
  const [currentDate, setCurrentDate] = useState(getCurrentDate());

  // 可选: 每分钟更新日期（如果需要跨天更新）
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDate(getCurrentDate());
    }, 60000); // 每分钟更新一次

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.app}>
      {/* 导航栏 */}
      <Navbar user={user} />

      {/* 主内容区 */}
      <main className={styles.main}>
        {/* 日期标签 */}
        <div className={styles.dateLabel}>
          <span className={styles.dateText}>Today: {currentDate}</span>
        </div>

        {/* Feed 流列表 */}
        <FeedList cards={cards} />
      </main>
    </div>
  );
};

/**
 * 应用根组件
 */
function App() {
  return (
    <Router>
      <Routes>
        {/* 首页 - Feed 流 */}
        <Route path="/" element={<HomePage />} />

        {/* 独立管理后台路由 - 使用 AdminLayout */}
        <Route path="/manage" element={<AdminLayout />}>
          <Route index element={<TopicList />} />
          <Route path="new" element={<TopicForm />} />
          <Route path="edit/:id" element={<TopicForm />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
