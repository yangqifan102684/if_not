/**
 * 卡片数据存储管理
 * 使用 localStorage 持久化存储话题数据
 */

import type { CardData } from '@/types';

const STORAGE_KEY = 'ifnot_cards_data';

/**
 * 从 localStorage 获取所有卡片数据
 */
export const getAllCards = (): CardData[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error reading from localStorage:', error);
  }
  // 如果没有数据，返回空数组
  return [];
};

/**
 * 保存所有卡片数据到 localStorage
 */
export const saveAllCards = (cards: CardData[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

/**
 * 根据 ID 获取单个卡片
 */
export const getCardById = (id: string): CardData | null => {
  const cards = getAllCards();
  return cards.find((card) => card.id === id) || null;
};

/**
 * 创建新卡片
 */
export const createCard = (cardData: Omit<CardData, 'id'>): CardData => {
  const cards = getAllCards();
  const newCard: CardData = {
    ...cardData,
    id: Date.now().toString(),
  };
  cards.push(newCard);
  saveAllCards(cards);
  return newCard;
};

/**
 * 更新现有卡片
 */
export const updateCard = (id: string, cardData: Partial<CardData>): CardData | null => {
  const cards = getAllCards();
  const index = cards.findIndex((card) => card.id === id);
  if (index === -1) {
    return null;
  }
  cards[index] = { ...cards[index], ...cardData };
  saveAllCards(cards);
  return cards[index];
};

/**
 * 删除卡片
 */
export const deleteCard = (id: string): boolean => {
  const cards = getAllCards();
  const filteredCards = cards.filter((card) => card.id !== id);
  if (filteredCards.length === cards.length) {
    return false; // 没有找到要删除的卡片
  }
  saveAllCards(filteredCards);
  return true;
};

/**
 * 初始化数据（如果 localStorage 为空，则导入 mockData）
 */
export const initializeData = (mockData: CardData[]): void => {
  const existingData = getAllCards();
  if (existingData.length === 0) {
    saveAllCards(mockData);
  }
};
