/**
 * FeedList 组件
 * Feed 流列表容器，展示多个卡片
 */
import React from 'react';
import type { CardData } from '@/types';
import { Card } from './Card';
import styles from '@/styles/components/FeedList.module.css';

interface FeedListProps {
  /** 卡片数据列表 */
  cards: CardData[];
}

/**
 * Feed 流列表组件
 */
export const FeedList: React.FC<FeedListProps> = ({ cards }) => {
  // 如果没有数据，显示空状态
  if (cards.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p className={styles.emptyText}>暂无内容</p>
      </div>
    );
  }

  return (
    <div className={styles.feedList}>
      {cards.map((card) => (
        <Card key={card.id} data={card} />
      ))}
    </div>
  );
};

export default FeedList;
