/**
 * Card 组件
 * Feed 流卡片，支持展开/收起详情
 */
import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, ChevronDown } from 'lucide-react';
import type { CardData as CardDataType, VoteType } from '@/types';
import styles from '@/styles/components/Card.module.css';

/**
 * 图标组件 - 使用纯CSS绘制的勾选图标
 */
const CheckIcon: React.FC = () => (
  <svg className={styles.checkIcon} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
  </svg>
);

interface CardProps {
  /** 卡片数据 */
  data: CardDataType;
}

/**
 * 卡片组件
 */
export const Card: React.FC<CardProps> = ({ data }) => {
  // 展开状态
  const [isExpanded, setIsExpanded] = useState(false);
  // 投票状态
  const [voteState, setVoteState] = useState({
    isLiked: false,
    isDisliked: false,
    likeCount: data.likes,
    dislikeCount: data.dislikes,
  });

  /**
   * 切换展开/收起状态
   */
  const toggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  /**
   * 处理投票（点赞/点踩）
   */
  const handleVote = (type: VoteType) => {
    setVoteState((prev) => {
      const newState = { ...prev };

      if (type === 'like') {
        if (prev.isLiked) {
          // 取消点赞
          newState.likeCount--;
          newState.isLiked = false;
        } else {
          // 点赞
          newState.likeCount++;
          newState.isLiked = true;
          // 如果之前已点踩，取消点踩
          if (prev.isDisliked) {
            newState.dislikeCount--;
            newState.isDisliked = false;
          }
        }
      } else {
        // type === 'dislike'
        if (prev.isDisliked) {
          // 取消点踩
          newState.dislikeCount--;
          newState.isDisliked = false;
        } else {
          // 点踩
          newState.dislikeCount++;
          newState.isDisliked = true;
          // 如果之前已点赞，取消点赞
          if (prev.isLiked) {
            newState.likeCount--;
            newState.isLiked = false;
          }
        }
      }

      return newState;
    });
  };

  /**
   * 判断数字是否应显示（非零时显示）
   */
  const shouldShowCount = (count: number) => count > 0;

  return (
    <article className={styles.card}>
      <div className={styles.cardContent}>
        {/* 标题区域 */}
        <h2 className={styles.title}>
          <span className={styles.prefix}>if not</span> {data.title}
        </h2>

        {/* 核心观点列表 */}
        <ul className={styles.perspectiveList}>
          {data.perspectives.map((perspective, index) => (
            <li key={index} className={styles.perspectiveItem}>
              <span className={styles.iconWrapper}>
                <CheckIcon />
              </span>
              <div className={styles.perspectiveContent}>
                <p className={styles.perspectiveText}>{perspective.content}</p>
                <span className={styles.modelLabel}>{perspective.model}</span>
              </div>
            </li>
          ))}
        </ul>

        {/* 详情区域（展开后显示） */}
        {isExpanded && (
          <div className={styles.expandedContent}>
            {data.details && (
              <div className={styles.section}>
                <h3 className={styles.sectionTitle}>详细观点</h3>
                <p className={styles.sectionText}>{data.details}</p>
              </div>
            )}

            {data.prompt && (
              <div className={styles.section}>
                <h3 className={styles.sectionTitle}>完整 Prompt</h3>
                <p className={`${styles.sectionText} ${styles.promptText}`}>{data.prompt}</p>
              </div>
            )}

            {data.publisher && (
              <div className={styles.publisher}>
                <img
                  src={data.publisher.avatar}
                  alt={data.publisher.name}
                  className={styles.publisherAvatar}
                />
                <div className={styles.publisherInfo}>
                  <span className={styles.publisherName}>{data.publisher.name}</span>
                  <span className={styles.publisherTime}>{data.publisher.publishTime}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 操作栏 */}
        <div className={styles.actionBar}>
          {/* 点赞按钮 */}
          <button
            className={`${styles.actionButton} ${voteState.isLiked ? styles.liked : ''}`}
            onClick={() => handleVote('like')}
            aria-label="点赞"
          >
            <ThumbsUp
              size={22}
              className={styles.actionIcon}
              fill={voteState.isLiked ? 'currentColor' : 'none'}
            />
            <span>赞</span>
            {shouldShowCount(voteState.likeCount) && (
              <span className={styles.count}>{voteState.likeCount}</span>
            )}
          </button>

          {/* 点踩按钮 */}
          <button
            className={`${styles.actionButton} ${voteState.isDisliked ? styles.disliked : ''}`}
            onClick={() => handleVote('dislike')}
            aria-label="点踩"
          >
            <ThumbsDown
              size={22}
              className={styles.actionIcon}
              fill={voteState.isDisliked ? 'currentColor' : 'none'}
            />
            <span>踩</span>
            {shouldShowCount(voteState.dislikeCount) && (
              <span className={styles.count}>{voteState.dislikeCount}</span>
            )}
          </button>

          {/* 展开/收起按钮 */}
          {(data.details || data.prompt) && (
            <button
              className={styles.expandButton}
              onClick={toggleExpand}
              aria-label={isExpanded ? '收起详情' : '展开详情'}
              aria-expanded={isExpanded}
            >
              <span>{isExpanded ? '收起' : '详情'}</span>
              <ChevronDown
                size={18}
                className={`${styles.chevron} ${isExpanded ? styles.chevronRotated : ''}`}
              />
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default Card;
