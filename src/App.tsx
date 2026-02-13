/**
 * App 主应用组件
 * 应用的根组件，整合所有子组件
 */
import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { FeedList } from './components/FeedList';
import { mockUser } from './data/mockData';
import { generateRandomCards } from './utils/randomCardGenerator';
import styles from '@/styles/App.module.css';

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
 * 应用根组件
 */
function App() {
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
}

export default App;
