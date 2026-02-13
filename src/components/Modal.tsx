/**
 * Modal 组件
 * 弹框组件，显示卡片详细信息，支持背景模糊效果
 */
import React, { useEffect, useState } from 'react';
import { X, ThumbsUp, ThumbsDown } from 'lucide-react';
import type { CardData as CardDataType, VoteType } from '@/types';
import styles from '@/styles/components/Modal.module.css';

interface ModalProps {
  /** 卡片数据 */
  data: CardDataType;
  /** 是否显示弹框 */
  isOpen: boolean;
  /** 关闭弹框回调 */
  onClose: () => void;
}

/**
 * 观点赞踩状态
 */
interface PerspectiveVoteState {
  isLiked: boolean;
  isDisliked: boolean;
  likeCount: number;
  dislikeCount: number;
}

/**
 * Modal 组件
 */
export const Modal: React.FC<ModalProps> = ({ data, isOpen, onClose }) => {
  // 整体投票状态
  const [voteState, setVoteState] = useState({
    isLiked: false,
    isDisliked: false,
    likeCount: data.likes,
    dislikeCount: data.dislikes,
  });

  // 每个观点的投票状态
  const [perspectiveVotes, setPerspectiveVotes] = useState<PerspectiveVoteState[]>(
    data.perspectives.map((p) => ({
      isLiked: false,
      isDisliked: false,
      likeCount: p.likes || 0,
      dislikeCount: p.dislikes || 0,
    }))
  );

  /**
   * 处理整体投票
   */
  const handleVote = (type: VoteType) => {
    setVoteState((prev) => {
      const newState = { ...prev };

      if (type === 'like') {
        if (prev.isLiked) {
          newState.likeCount--;
          newState.isLiked = false;
        } else {
          newState.likeCount++;
          newState.isLiked = true;
          if (prev.isDisliked) {
            newState.dislikeCount--;
            newState.isDisliked = false;
          }
        }
      } else {
        if (prev.isDisliked) {
          newState.dislikeCount--;
          newState.isDisliked = false;
        } else {
          newState.dislikeCount++;
          newState.isDisliked = true;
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
   * 处理观点的投票
   */
  const handlePerspectiveVote = (index: number, type: VoteType) => {
    setPerspectiveVotes((prev) => {
      const newVotes = [...prev];
      const current = newVotes[index];

      if (type === 'like') {
        if (current.isLiked) {
          current.likeCount--;
          current.isLiked = false;
        } else {
          current.likeCount++;
          current.isLiked = true;
          if (current.isDisliked) {
            current.dislikeCount--;
            current.isDisliked = false;
          }
        }
      } else {
        if (current.isDisliked) {
          current.dislikeCount--;
          current.isDisliked = false;
        } else {
          current.dislikeCount++;
          current.isDisliked = true;
          if (current.isLiked) {
            current.likeCount--;
            current.isLiked = false;
          }
        }
      }

      return newVotes;
    });
  };

  // ESC 键关闭弹框
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // 阻止背景滚动
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* 关闭按钮 */}
        <button className={styles.closeButton} onClick={onClose} aria-label="关闭">
          <X size={24} />
        </button>

        {/* 标题 */}
        <h2 className={styles.title}>
          <span className={styles.prefix}>if not</span> {data.title}
        </h2>

        {/* 核心观点列表 */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>核心观点</h3>
          <ul className={styles.perspectiveList}>
            {data.perspectives.map((perspective, index) => {
              const vote = perspectiveVotes[index];
              return (
                <li key={index} className={styles.perspectiveItem}>
                  <div className={styles.perspectiveHeader}>
                    <span className={styles.modelLabel}>{perspective.model}</span>
                    <div className={styles.perspectiveActions}>
                      <button
                        className={`${styles.voteButton} ${vote.isLiked ? styles.liked : ''}`}
                        onClick={() => handlePerspectiveVote(index, 'like')}
                        aria-label="点赞"
                      >
                        <ThumbsUp
                          size={16}
                          fill={vote.isLiked ? 'currentColor' : 'none'}
                        />
                        {vote.likeCount > 0 && (
                          <span className={styles.voteCount}>{vote.likeCount}</span>
                        )}
                      </button>
                      <button
                        className={`${styles.voteButton} ${vote.isDisliked ? styles.disliked : ''}`}
                        onClick={() => handlePerspectiveVote(index, 'dislike')}
                        aria-label="点踩"
                      >
                        <ThumbsDown
                          size={16}
                          fill={vote.isDisliked ? 'currentColor' : 'none'}
                        />
                        {vote.dislikeCount > 0 && (
                          <span className={styles.voteCount}>{vote.dislikeCount}</span>
                        )}
                      </button>
                    </div>
                  </div>
                  <p className={styles.perspectiveText}>{perspective.content}</p>
                </li>
              );
            })}
          </ul>
        </div>

        {/* 详细观点 */}
        {data.details && (
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>详细观点</h3>
            <p className={styles.sectionText}>{data.details}</p>
          </div>
        )}

        {/* 完整 Prompt */}
        {data.prompt && (
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>原始 Prompt</h3>
            <pre className={styles.promptText}>{data.prompt}</pre>
          </div>
        )}

        {/* 发布者信息 */}
        {data.publisher && (
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>发布者信息</h3>
            <div className={styles.publisher}>
              <img
                src={data.publisher.avatar}
                alt={data.publisher.name}
                className={styles.publisherAvatar}
              />
              <div className={styles.publisherInfo}>
                <div className={styles.publisherName}>{data.publisher.name}</div>
                <div className={styles.publisherTime}>{data.publisher.publishTime}</div>
                {data.publisher.bio && (
                  <div className={styles.publisherBio}>{data.publisher.bio}</div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 统计信息与投票 */}
        <div className={styles.voteSection}>
          <div className={styles.voteButtons}>
            <button
              className={`${styles.voteButtonLarge} ${voteState.isLiked ? styles.liked : ''}`}
              onClick={() => handleVote('like')}
              aria-label="点赞"
            >
              <ThumbsUp size={20} fill={voteState.isLiked ? 'currentColor' : 'none'} />
              <span>赞</span>
              {voteState.likeCount > 0 && (
                <span className={styles.voteCount}>{voteState.likeCount}</span>
              )}
            </button>
            <button
              className={`${styles.voteButtonLarge} ${voteState.isDisliked ? styles.disliked : ''}`}
              onClick={() => handleVote('dislike')}
              aria-label="点踩"
            >
              <ThumbsDown size={20} fill={voteState.isDisliked ? 'currentColor' : 'none'} />
              <span>踩</span>
              {voteState.dislikeCount > 0 && (
                <span className={styles.voteCount}>{voteState.dislikeCount}</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
