/**
 * FeedList 组件
 * Feed 流列表容器，展示多个卡片
 * 奇数行3列，偶数行4列的瀑布流布局
 * 支持无限滚动加载
 */
import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { CardData } from '@/types';
import { Card } from './Card';
import styles from '@/styles/components/FeedList.module.css';
import { generateRandomCards } from '@/utils/randomCardGenerator';

interface FeedListProps {
  /** 卡片数据列表 */
  cards: CardData[];
}

const LOAD_THRESHOLD = 300; // 距离底部300px时触发加载
const MAX_CARDS = 100; // 最大卡片数量，超过后显示"没有更多数据"
const LOAD_BATCH_SIZE = 7; // 每次加载7个卡片（2行：3+4）

/**
 * 将卡片分组为行
 * 奇数行（从1开始）3列，偶数行4列
 */
const groupCardsByRows = (cards: CardData[]): CardData[][] => {
  const rows: CardData[][] = [];
  let index = 0;

  while (index < cards.length) {
    // 奇数行（行号1,3,5...）3列
    const isOddRow = rows.length % 2 === 0;
    const columns = isOddRow ? 3 : 4;

    const rowCards = cards.slice(index, index + columns);
    rows.push(rowCards);
    index += columns;
  }

  return rows;
};

/**
 * Feed 流列表组件
 */
export const FeedList: React.FC<FeedListProps> = ({ cards: initialCards }) => {
  const [cards, setCards] = useState<CardData[]>(initialCards);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const loadTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const observerTargetRef = useRef<HTMLDivElement>(null);
  const isLoadingRef = useRef(false);

  /**
   * 加载更多卡片
   */
  const loadMore = useCallback(() => {
    // 使用 ref 防止重复加载
    if (isLoadingRef.current || !hasMore) return;

    isLoadingRef.current = true;
    setLoading(true);

    loadTimeoutRef.current = setTimeout(() => {
      try {
        const newCards = generateRandomCards(LOAD_BATCH_SIZE);

        setCards((prev) => {
          const updated = [...prev, ...newCards];
          const shouldHasMore = updated.length < MAX_CARDS;
          setHasMore(shouldHasMore);
          return updated;
        });
      } catch (error) {
        console.error('Error loading cards:', error);
      } finally {
        isLoadingRef.current = false;
        setLoading(false);
      }
    }, 500);
  }, [hasMore]);

  /**
   * 设置 Intersection Observer 监听滚动
   */
  useEffect(() => {
    const observerTarget = observerTargetRef.current;
    if (!observerTarget) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !isLoadingRef.current && hasMore) {
          loadMore();
        }
      },
      {
        rootMargin: `${LOAD_THRESHOLD}px`,
        threshold: 0.1,
      }
    );

    observer.observe(observerTarget);

    return () => {
      observer.disconnect();
      if (loadTimeoutRef.current) {
        clearTimeout(loadTimeoutRef.current);
      }
    };
  }, [loadMore, hasMore]);

  // 如果没有数据，显示空状态
  if (cards.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p className={styles.emptyText}>暂无内容</p>
      </div>
    );
  }

  // 将卡片分组为行
  const rows = groupCardsByRows(cards);

  return (
    <div className={styles.feedList}>
      {rows.map((rowCards, rowIndex) => {
        const isOddRow = rowIndex % 2 === 0; // 奇数行（第1,3,5...行）
        const rowClass = isOddRow ? styles.rowOdd : styles.rowEven;

        return (
          <div key={rowIndex} className={`${styles.row} ${rowClass}`}>
            {rowCards.map((card) => (
              <div key={card.id} className={styles.cardWrapper}>
                <Card data={card} />
              </div>
            ))}
          </div>
        );
      })}

      {/* 加载指示器或结束提示 */}
      <div ref={observerTargetRef} className={styles.loadingTrigger}>
        {loading && <div className={styles.loadingSpinner}>加载中...</div>}
        {!loading && !hasMore && (
          <div className={styles.endMessage}>没有更多的数据了</div>
        )}
      </div>
    </div>
  );
};

export default FeedList;
