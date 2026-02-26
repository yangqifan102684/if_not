/**
 * TopicList 组件
 * 后台管理页面 - 话题列表
 * 展示所有话题，支持编辑、删除操作
 */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import type { CardData } from '@/types';
import { getAllCards, deleteCard } from '@/data/cardStore';
import styles from '@/styles/components/admin/TopicList.module.css';

/**
 * 话题列表组件
 */
export const TopicList: React.FC = () => {
  const [topics, setTopics] = useState<CardData[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 加载话题列表
  useEffect(() => {
    loadTopics();
  }, []);

  const loadTopics = () => {
    setLoading(true);
    const cards = getAllCards();
    setTopics(cards);
    setLoading(false);
  };

  // 删除话题
  const handleDelete = async (id: string, title: string) => {
    if (confirm(`确定要删除话题"${title}"吗？`)) {
      const success = deleteCard(id);
      if (success) {
        loadTopics();
      } else {
        alert('删除失败');
      }
    }
  };

  if (loading) {
    return <div className={styles.loading}>加载中...</div>;
  }

  return (
    <div className={styles.container}>
      {/* 头部 */}
      <div className={styles.header}>
        <h1 className={styles.title}>话题管理</h1>
        <button
          className={styles.addButton}
          onClick={() => navigate('/manage/new')}
        >
          <Plus size={20} />
          新建话题
        </button>
      </div>

      {/* 统计信息 */}
      <div className={styles.stats}>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>话题总数</span>
          <span className={styles.statValue}>{topics.length}</span>
        </div>
      </div>

      {/* 话题列表 */}
      {topics.length === 0 ? (
        <div className={styles.emptyState}>
          <p className={styles.emptyText}>暂无话题，点击"新建话题"创建第一个话题</p>
        </div>
      ) : (
        <div className={styles.topicList}>
          {topics.map((topic) => (
            <div key={topic.id} className={styles.topicCard}>
              <div className={styles.topicHeader}>
                <h3 className={styles.topicTitle}>
                  <span className={styles.prefix}>if not</span> {topic.title}
                </h3>
                <div className={styles.topicActions}>
                  <button
                    className={styles.actionButton}
                    onClick={() => navigate(`/manage/edit/${topic.id}`)}
                    title="编辑"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    className={`${styles.actionButton} ${styles.deleteButton}`}
                    onClick={() => handleDelete(topic.id, topic.title)}
                    title="删除"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              {/* 观点预览 */}
              <div className={styles.perspectives}>
                {topic.perspectives.map((perspective, index) => (
                  <div key={index} className={styles.perspectivePreview}>
                    <span className={styles.modelLabel}>{perspective.model}</span>
                    <p className={styles.perspectiveText}>
                      {perspective.content.slice(0, 100)}
                      {perspective.content.length > 100 ? '...' : ''}
                    </p>
                  </div>
                ))}
              </div>

              {/* 发布信息 */}
              <div className={styles.topicMeta}>
                {topic.publisher && (
                  <div className={styles.publisher}>
                    <img
                      src={topic.publisher.avatar}
                      alt={topic.publisher.name}
                      className={styles.publisherAvatar}
                    />
                    <span className={styles.publisherName}>{topic.publisher.name}</span>
                  </div>
                )}
                <div className={styles.statsInfo}>
                  <span className={styles.stat}>
                    <span className={styles.statIcon}>👍</span>
                    {topic.likes}
                  </span>
                  <span className={styles.stat}>
                    <span className={styles.statIcon}>👎</span>
                    {topic.dislikes}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TopicList;
