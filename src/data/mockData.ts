/**
 * Mock 数据文件
 * 提供模拟的卡片数据和用户数据
 */

import type { CardData, User } from '@/types';

/**
 * 模拟用户数据
 */
export const mockUser: User = {
  name: '陈墨 (Alex Chen)',
  avatar: 'https://modao.cc/agent-py/media/generated_images/2026-02-12/c837216e31ad44af8c704aeb76797bec.jpg',
  avatarLarge: 'https://modao.cc/agent-py/media/generated_images/2026-02-12/746f29965e40475697c0921a19df14b6.jpg',
  bio: '产品设计师 / 科技观察者',
};

/**
 * 模拟卡片数据
 */
export const mockCards: CardData[] = [
  {
    id: '1',
    title: 'AI会取代人类工作吗？',
    perspectives: [
      {
        content: 'AI 将从单纯的工具向"合作伙伴"演变，人类将专注于更高阶的创意与决策。',
        model: 'ChatGPT',
        likes: 45,
        dislikes: 2,
      },
      {
        content: '情感连接与跨学科的复杂问题解决能力是 AI 目前无法完全涵盖的护城河。',
        model: 'Claude',
        likes: 38,
        dislikes: 5,
      },
    ],
    details: '人工智能正在重塑工作格局。虽然AI在自动化任务方面表现出色，但人类的创造力、同理心和复杂决策能力仍然是不可替代的。未来的工作模式将是人机协作，而非简单的替代关系。',
    prompt: '分析人工智能对就业市场的影响，包括哪些工作最容易被自动化，以及人类需要发展哪些新技能来适应这一变化。',
    likes: 128,
    dislikes: 4,
    publisher: {
      name: '科技观察家',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tech',
      publishTime: '2小时前',
    },
  },
  {
    id: '2',
    title: '远程办公是未来的唯一解吗？',
    perspectives: [
      {
        content: '混合办公模式 (Hybrid) 更有可能平衡企业协作需求与员工的生活质量。',
        model: '豆包',
        likes: 32,
        dislikes: 8,
      },
      {
        content: '面对面的偶然交流（水冷机效应）仍是创新的核心催化剂。',
        model: 'ChatGPT',
        likes: 28,
        dislikes: 12,
      },
      {
        content: '基础设施不足的地区可能依然面临数字鸿沟的挑战。',
        model: '文心一言',
        likes: 19,
        dislikes: 3,
      },
    ],
    details: '远程办公的普及改变了我们对工作的理解，但完全远程可能并非最佳方案。研究表明，混合模式能够兼顾灵活性和协作需求，特别是对于需要高度创意和团队配合的工作。',
    prompt: '探讨远程办公、混合办公和传统办公室办公的优缺点，以及不同模式对企业文化和员工满意度的影响。',
    likes: 85,
    dislikes: 12,
    publisher: {
      name: '职场研究社',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=work',
      publishTime: '5小时前',
    },
  },
  {
    id: '3',
    title: '自动驾驶将在2030年全面覆盖？',
    perspectives: [
      {
        content: '法规滞后和道德伦理（电车难题）是目前最大的社会性瓶颈。',
        model: 'Claude',
        likes: 22,
        dislikes: 7,
      },
      {
        content: '全场景 L5 自动驾驶对计算边缘侧的功耗要求依然极高。',
        model: '通义千问',
        likes: 15,
        dislikes: 11,
      },
    ],
    details: '自动驾驶技术正在快速发展，但要实现真正的全面覆盖仍面临多重挑战。技术层面的突破需要与法律法规、基础设施建设、社会接受度等多个方面同步推进。',
    prompt: '评估自动驾驶技术的发展现状，分析实现L5级别自动驾驶面临的技术、法律和社会挑战。',
    likes: 0,
    dislikes: 0,
    publisher: {
      name: '汽车前沿',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=auto',
      publishTime: '1天前',
    },
  },
  {
    id: '4',
    title: '元宇宙会是互联网的下一个形态吗？',
    perspectives: [
      {
        content: '当前VR设备的佩戴舒适度和价格仍是大众普及的主要障碍。',
        model: '豆包',
        likes: 67,
        dislikes: 23,
      },
      {
        content: '元宇宙更多是概念炒作，真正有价值的是AR技术在具体场景的应用。',
        model: 'ChatGPT',
        likes: 89,
        dislikes: 34,
      },
    ],
    details: '元宇宙愿景宏大，但现实落地需要技术突破和用户习惯的改变。短期内，垂直领域的AR应用比泛化的元宇宙概念更具实际价值。',
    prompt: '分析元宇宙的发展现状，探讨其在娱乐、教育、工作等领域的应用前景和面临的挑战。',
    likes: 234,
    dislikes: 45,
    publisher: {
      name: '数字生活',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=digital',
      publishTime: '2天前',
    },
  },
  {
    id: '5',
    title: '人类是否应该积极探索太空移民？',
    perspectives: [
      {
        content: '地球资源的有限性使得人类成为多行星物种是长远生存的必要条件。',
        model: 'Claude',
        likes: 234,
        dislikes: 45,
      },
      {
        content: '当前投入巨资探索太空，不如优先解决地球上的环境问题和社会不公。',
        model: '文心一言',
        likes: 178,
        dislikes: 123,
      },
      {
        content: '太空探索技术的外溢效应会反过来促进地球科技的发展。',
        model: '通义千问',
        likes: 312,
        dislikes: 67,
      },
    ],
    details: '太空移民是人类面临的重大议题。支持者认为这是人类文明延续的保险，反对者则认为资源应优先用于解决地球问题。实际上，两者并非完全对立，太空技术的发展也能造福地球。',
    prompt: '探讨人类探索太空移民的必要性、可行性，以及与解决地球问题之间的资源分配权衡。',
    likes: 567,
    dislikes: 89,
    publisher: {
      name: '星空探索',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=space',
      publishTime: '3天前',
    },
  },
];
