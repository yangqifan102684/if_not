/**
 * AdminLayout 组件
 * 管理页面独立布局，包含侧边栏导航和内容区域
 */
import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusSquare,
  LogOut,
  Menu,
  X,
  Home
} from 'lucide-react';
import styles from '@/styles/components/admin/AdminLayout.module.css';

/**
 * 侧边栏菜单项
 */
interface MenuItem {
  path: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const menuItems: MenuItem[] = [
  { path: '/manage', label: '话题列表', icon: LayoutDashboard },
  { path: '/manage/new', label: '新建话题', icon: PlusSquare },
];

/**
 * 管理页面布局组件
 */
export const AdminLayout: React.FC = () => {
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className={styles.container}>
      {/* 侧边栏 */}
      <aside
        className={`${styles.sidebar} ${
          sidebarCollapsed ? styles.collapsed : ''
        }`}
      >
        {/* 侧边栏头部 */}
        <div className={styles.sidebarHeader}>
          {!sidebarCollapsed && (
            <h2 className={styles.sidebarTitle}>管理后台</h2>
          )}
          <button
            className={styles.toggleButton}
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            aria-label={sidebarCollapsed ? '展开侧边栏' : '收起侧边栏'}
          >
            {sidebarCollapsed ? <Menu size={20} /> : <X size={20} />}
          </button>
        </div>

        {/* 导航菜单 */}
        <nav className={styles.nav}>
          <ul className={styles.navList}>
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <li key={item.path} className={styles.navItem}>
                  <Link
                    to={item.path}
                    className={`${styles.navLink} ${
                      isActive ? styles.active : ''
                    }`}
                  >
                    <Icon size={20} className={styles.navIcon} />
                    {!sidebarCollapsed && (
                      <span className={styles.navLabel}>{item.label}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* 底部操作 */}
        <div className={styles.sidebarFooter}>
          <Link to="/" className={styles.backLink}>
            <Home size={20} className={styles.navIcon} />
            {!sidebarCollapsed && (
              <span className={styles.navLabel}>返回首页</span>
            )}
          </Link>
        </div>
      </aside>

      {/* 主内容区 */}
      <div className={styles.mainContent}>
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
