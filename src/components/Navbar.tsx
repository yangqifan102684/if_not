/**
 * Navbar 组件
 * 顶部导航栏，包含Logo和用户菜单
 */
import React from 'react';
import { Activity } from 'lucide-react';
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

        {/* 用户菜单 */}
        <UserProfile user={user} />
      </div>
    </nav>
  );
};

export default Navbar;
