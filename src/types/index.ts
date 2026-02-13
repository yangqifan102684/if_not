/**
 * 类型定义文件
 * 定义项目中使用的数据结构类型
 */

/**
 * 观点来源模型
 */
export type ModelType = '豆包' | 'ChatGPT' | 'Claude' | '文心一言' | '通义千问';

/**
 * 观点数据结构
 */
export interface Perspective {
  /** 观点内容 */
  content: string;
  /** 来源模型 */
  model: ModelType;
  /** 点赞数 */
  likes?: number;
  /** 点踩数 */
  dislikes?: number;
}

/**
 * 卡片数据结构
 */
export interface CardData {
  /** 唯一标识 */
  id: string;
  /** 标题（不包含"if not"前缀） */
  title: string;
  /** 核心观点列表（2-3个） */
  perspectives: Perspective[];
  /** 详细观点内容（展开后显示） */
  details?: string;
  /** 完整的 prompt */
  prompt?: string;
  /** 点赞数 */
  likes: number;
  /** 点踩数 */
  dislikes: number;
  /** 发布者信息 */
  publisher?: Publisher;
}

/**
 * 发布者信息
 */
export interface Publisher {
  /** 发布者姓名 */
  name: string;
  /** 头像URL */
  avatar: string;
  /** 简介 */
  bio?: string;
  /** 发布时间 */
  publishTime: string;
}

/**
 * 用户信息
 */
export interface User {
  /** 用户姓名 */
  name: string;
  /** 头像URL（小尺寸） */
  avatar: string;
  /** 大头像URL（展开菜单用） */
  avatarLarge?: string;
  /** 简介/职位 */
  bio?: string;
}

/**
 * 投票类型
 */
export type VoteType = 'like' | 'dislike';

/**
 * 卡片状态
 */
export interface CardState {
  /** 是否已点赞 */
  isLiked: boolean;
  /** 是否已点踩 */
  isDisliked: boolean;
  /** 当前点赞数 */
  likeCount: number;
  /** 当前点踩数 */
  dislikeCount: number;
}
