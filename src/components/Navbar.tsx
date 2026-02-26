/**
 * Navbar 组件
 * 顶部导航栏，包含Logo、管理入口和用户菜单
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Settings } from 'lucide-react';
import type { User as UserType } from '@/types';
import { UserProfile } from './UserProfile';
import styles from '@/styles/components/Navbar.module.css';

interface NavbarProps {
  /** 用户数据 */
  user: UserType;
}

/**
 * 导航栏组件
 */
export const Navbar: React.FC<NavbarProps> = ({ user }) => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        {/* Logo 区域 */}
        <div className={styles.logo}>
          <Activity className={styles.logoIcon} size={28} strokeWidth={2} />
          <span className={styles.logoText}>Perspective流</span>
        </div>

        {/* 右侧操作区 */}
        <div className={styles.actions}>
          {/* 管理入口 */}
          <Link to="/manage" className={styles.adminLink}>
            <Settings size={18} />
            <span>管理</span>
          </Link>

          {/* 用户菜单 */}
          <UserProfile user={user} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
