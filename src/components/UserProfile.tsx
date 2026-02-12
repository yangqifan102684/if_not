/**
 * UserProfile 组件
 * 显示用户头像和下拉菜单
 */
import React, { useState, useRef, useEffect } from 'react';
import { History, LogOut, User } from 'lucide-react';
import type { User as UserType } from '@/types';
import styles from '@/styles/components/UserProfile.module.css';

interface UserProfileProps {
  /** 用户数据 */
  user: UserType;
}

/**
 * 用户头像和下拉菜单组件
 */
export const UserProfile: React.FC<UserProfileProps> = ({ user }) => {
  // 下拉菜单显示状态
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  // 组件引用，用于点击外部关闭
  const dropdownRef = useRef<HTMLDivElement>(null);

  /**
   * 点击外部关闭下拉菜单
   */
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  /**
   * 切换下拉菜单显示状态
   */
  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  /**
   * 处理菜单项点击
   */
  const handleMenuAction = (action: string) => {
    console.log(`Menu action: ${action}`);
    setIsDropdownOpen(false);
    // 这里可以添加实际的业务逻辑
  };

  return (
    <div className={styles.userProfile} ref={dropdownRef}>
      {/* 用户头像按钮 */}
      <button
        className={styles.avatarButton}
        onClick={toggleDropdown}
        aria-label="用户菜单"
        aria-expanded={isDropdownOpen}
      >
        <img
          src={user.avatar}
          alt={user.name}
          className={styles.avatar}
        />
      </button>

      {/* 下拉菜单 */}
      {isDropdownOpen && (
        <div className={`${styles.dropdown} ${styles.dropdownAnimate}`}>
          {/* 用户信息区域 */}
          <div className={styles.userInfo}>
            <img
              src={user.avatarLarge || user.avatar}
              alt={user.name}
              className={styles.avatarLarge}
            />
            <h3 className={styles.userName}>{user.name}</h3>
            {user.bio && <p className={styles.userBio}>{user.bio}</p>}
          </div>

          {/* 菜单项列表 */}
          <div className={styles.menuList}>
            <button
              className={styles.menuItem}
              onClick={() => handleMenuAction('profile')}
            >
              <User size={18} />
              <span>个人资料设置</span>
            </button>
            <button
              className={styles.menuItem}
              onClick={() => handleMenuAction('history')}
            >
              <History size={18} />
              <span>阅读历史</span>
            </button>
            <div className={styles.divider} />
            <button
              className={`${styles.menuItem} ${styles.menuItemDanger}`}
              onClick={() => handleMenuAction('logout')}
            >
              <LogOut size={18} />
              <span>退出登录</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
