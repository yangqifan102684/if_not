/**
 * TopicForm 组件
 * 后台管理页面 - 话题编辑表单
 * 支持创建新话题和编辑现有话题
 */
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import type { CardData, Perspective, Publisher } from '@/types';
import { getCardById, createCard, updateCard } from '@/data/cardStore';
import styles from '@/styles/components/admin/TopicForm.module.css';

// 默认观点
const defaultPerspective: Perspective = {
  content: '',
  model: 'ChatGPT',
  likes: 0,
  dislikes: 0,
};

// 默认发布者
const defaultPublisher: Publisher = {
  name: '',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=default',
  publishTime: '刚刚',
};

/**
 * 话题表单组件
 */
export const TopicForm: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  // 表单数据状态
  const [title, setTitle] = useState('');
  const [perspectives, setPerspectives] = useState<Perspective[]>([defaultPerspective]);
  const [details, setDetails] = useState('');
  const [prompt, setPrompt] = useState('');
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
  const [publisherName, setPublisherName] = useState('');
  const [publisherAvatar, setPublisherAvatar] = useState(defaultPublisher.avatar);
  const [publisherBio, setPublisherBio] = useState('');
  const [loading, setLoading] = useState(false);

  // 加载现有数据（编辑模式）
  useEffect(() => {
    if (id) {
      setLoading(true);
      const card = getCardById(id);
      if (card) {
        setTitle(card.title);
        setPerspectives(card.perspectives);
        setDetails(card.details || '');
        setPrompt(card.prompt || '');
        setLikes(card.likes);
        setDislikes(card.dislikes);
        if (card.publisher) {
          setPublisherName(card.publisher.name);
          setPublisherAvatar(card.publisher.avatar);
          setPublisherBio(card.publisher.bio || '');
        }
      } else {
        alert('话题不存在');
        navigate('/manage');
      }
      setLoading(false);
    }
  }, [id, navigate]);

  // 添加观点
  const addPerspective = () => {
    setPerspectives([...perspectives, { ...defaultPerspective }]);
  };

  // 删除观点
  const removePerspective = (index: number) => {
    if (perspectives.length <= 1) {
      alert('至少需要一个观点');
      return;
    }
    setPerspectives(perspectives.filter((_, i) => i !== index));
  };

  // 更新观点
  const updatePerspective = (index: number, field: keyof Perspective, value: string | number) => {
    const newPerspectives = [...perspectives];
    newPerspectives[index] = { ...newPerspectives[index], [field]: value };
    setPerspectives(newPerspectives);
  };

  // 表单提交
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 验证
    if (!title.trim()) {
      alert('请输入话题标题');
      return;
    }
    if (perspectives.some((p) => !p.content.trim())) {
      alert('请填写所有观点内容');
      return;
    }

    // 构建数据
    const cardData: Omit<CardData, 'id'> = {
      title: title.trim(),
      perspectives: perspectives.map((p) => ({
        ...p,
        content: p.content.trim(),
      })),
      details: details.trim() || undefined,
      prompt: prompt.trim() || undefined,
      likes,
      dislikes,
      publisher: publisherName.trim()
        ? {
            name: publisherName.trim(),
            avatar: publisherAvatar.trim(),
            bio: publisherBio.trim() || undefined,
            publishTime: isEditing && id ? getCardById(id)?.publisher?.publishTime || '刚刚' : '刚刚',
          }
        : undefined,
    };

    if (isEditing && id) {
      updateCard(id, cardData);
      alert('更新成功');
    } else {
      createCard(cardData);
      alert('创建成功');
    }

    navigate('/manage');
  };

  // 取消
  const handleCancel = () => {
    if (confirm('确定要取消吗？未保存的更改将丢失。')) {
      navigate('/admin');
    }
  };

  if (loading) {
    return <div className={styles.loading}>加载中...</div>;
  }

  return (
    <div className={styles.container}>
      {/* 头部 */}
      <div className={styles.header}>
        <button className={styles.backButton} onClick={() => navigate('/manage')}>
          <ArrowLeft size={20} />
          返回列表
        </button>
        <h1 className={styles.title}>{isEditing ? '编辑话题' : '新建话题'}</h1>
      </div>

      {/* 表单 */}
      <form className={styles.form} onSubmit={handleSubmit}>
        {/* 基本信息 */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>基本信息</h2>

          <div className={styles.field}>
            <label className={styles.label}>话题标题</label>
            <input
              type="text"
              className={styles.input}
              placeholder="例如：AI会取代人类工作吗？"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <p className={styles.hint}>标题会自动添加 "if not" 前缀</p>
          </div>

          <div className={styles.fieldRow}>
            <div className={styles.field}>
              <label className={styles.label}>点赞数</label>
              <input
                type="number"
                className={styles.input}
                min="0"
                value={likes}
                onChange={(e) => setLikes(Number(e.target.value))}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>点踩数</label>
              <input
                type="number"
                className={styles.input}
                min="0"
                value={dislikes}
                onChange={(e) => setDislikes(Number(e.target.value))}
              />
            </div>
          </div>
        </section>

        {/* 观点列表 */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>观点列表</h2>
            <button type="button" className={styles.addButton} onClick={addPerspective}>
              <Plus size={18} />
              添加观点
            </button>
          </div>

          {perspectives.map((perspective, index) => (
            <div key={index} className={styles.perspectiveCard}>
              <div className={styles.perspectiveHeader}>
                <h4 className={styles.perspectiveTitle}>观点 {index + 1}</h4>
                {perspectives.length > 1 && (
                  <button
                    type="button"
                    className={styles.removeButton}
                    onClick={() => removePerspective(index)}
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>

              <div className={styles.field}>
                <label className={styles.label}>来源模型</label>
                <select
                  className={styles.select}
                  value={perspective.model}
                  onChange={(e) => updatePerspective(index, 'model', e.target.value)}
                >
                  <option value="ChatGPT">ChatGPT</option>
                  <option value="Claude">Claude</option>
                  <option value="豆包">豆包</option>
                  <option value="文心一言">文心一言</option>
                  <option value="通义千问">通义千问</option>
                </select>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>观点内容</label>
                <textarea
                  className={styles.textarea}
                  rows={3}
                  placeholder="输入观点内容..."
                  value={perspective.content}
                  onChange={(e) => updatePerspective(index, 'content', e.target.value)}
                />
              </div>

              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label className={styles.label}>点赞数</label>
                  <input
                    type="number"
                    className={styles.input}
                    min="0"
                    value={perspective.likes || 0}
                    onChange={(e) => updatePerspective(index, 'likes', Number(e.target.value))}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>点踩数</label>
                  <input
                    type="number"
                    className={styles.input}
                    min="0"
                    value={perspective.dislikes || 0}
                    onChange={(e) => updatePerspective(index, 'dislikes', Number(e.target.value))}
                  />
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* 详细信息 */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>详细信息（可选）</h2>

          <div className={styles.field}>
            <label className={styles.label}>详细观点</label>
            <textarea
              className={styles.textarea}
              rows={4}
              placeholder="输入详细观点内容..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>完整 Prompt</label>
            <textarea
              className={styles.textarea}
              rows={3}
              placeholder="输入完整的 prompt..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>
        </section>

        {/* 发布者信息 */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>发布者信息（可选）</h2>

          <div className={styles.field}>
            <label className={styles.label}>发布者名称</label>
            <input
              type="text"
              className={styles.input}
              placeholder="例如：科技观察家"
              value={publisherName}
              onChange={(e) => setPublisherName(e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>头像 URL</label>
            <input
              type="text"
              className={styles.input}
              placeholder="https://..."
              value={publisherAvatar}
              onChange={(e) => setPublisherAvatar(e.target.value)}
            />
            {publisherAvatar && (
              <div className={styles.avatarPreview}>
                <img src={publisherAvatar} alt="预览" />
              </div>
            )}
          </div>

          <div className={styles.field}>
            <label className={styles.label}>简介</label>
            <textarea
              className={styles.textarea}
              rows={2}
              placeholder="发布者简介..."
              value={publisherBio}
              onChange={(e) => setPublisherBio(e.target.value)}
            />
          </div>
        </section>

        {/* 操作按钮 */}
        <div className={styles.actions}>
          <button type="submit" className={styles.submitButton}>
            {isEditing ? '保存更改' : '创建话题'}
          </button>
          <button type="button" className={styles.cancelButton} onClick={handleCancel}>
            取消
          </button>
        </div>
      </form>
    </div>
  );
};

export default TopicForm;
