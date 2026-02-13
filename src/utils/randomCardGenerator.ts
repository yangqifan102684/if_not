/**
 * 随机卡片数据生成器
 * 用于无限滚动加载时生成模拟数据
 */

import type { CardData, Perspective, ModelType } from '@/types';

/**
 * 随机字母生成器 - 用于生成随机字符串
 */
function randomString(length: number): string {
  const chars = '的一是在不了有和人这中大为上个国我以要他时来用们生到作地于出就分对成会可主发年动同工也能下过子说产种面而方后多定行学法所民得经十三之进着等部度家电力里如水化高自二理起小物现实加量都两体制机当使点从业本去把性好应开它合还因由其些然前外天政四日那社义事平形相全表间样与关各重新线内数正心反你明看原又么利比或但质气第向道命此变条只没结解问意建月公无系军很情者最立代想已通并提直题党程展五果料象员革位入常文总次品式活设及管特件长求老头基资边流路级少图山统接知较将组见计别她手角期根论运农指几九区强放决西被干做必战先回则任取据处队南给色光门即保治北造百规热领七海口东导器压志世金增争济阶油思术极交受联什认六共权收证改清己美再采转更单风切打白教速花带安场身车例真务具万每目至达走积示议声报斗完类八离华名确才科张信马节话米整空元况今集温传土许步群广石记需段研界拉林律叫且究观越织装影算低持音众书布复容儿须际商非验连断深难近矿千周委素技备半办青省列习响约支般史感劳便团往酸历市克何除消构府称太准精值号率族维划选标写存候毛亲快效斯院查江型眼王按格养易置派层片始却专状育厂京识适属圆包火住调满县局照参红细引听该铁价严';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * 随机主题模板 - 大幅扩展
 */
const themes = [
  { title: 'AI会取代人类工作吗？', keyword: 'AI', context: '人工智能正在重塑工作格局' },
  { title: '远程办公是未来的唯一解吗？', keyword: '远程办公', context: '工作模式的根本性变革' },
  { title: '自动驾驶将在2030年全面覆盖？', keyword: '自动驾驶', context: '交通出行的智能化转型' },
  { title: '元宇宙会是互联网的下一个形态吗？', keyword: '元宇宙', context: '数字世界的沉浸式体验' },
  { title: '人类是否应该积极探索太空移民？', keyword: '太空移民', context: '人类文明延续的战略选择' },
  { title: '区块链技术将如何改变金融体系？', keyword: '区块链', context: '去中心化的信任机制' },
  { title: '量子计算何时能真正商用化？', keyword: '量子计算', context: '算力革命的临界点' },
  { title: '虚拟现实能否取代传统教育？', keyword: 'VR教育', context: '沉浸式学习的新范式' },
  { title: '可再生能源能否完全替代化石燃料？', keyword: '可再生能源', context: '绿色能源转型的关键' },
  { title: '基因编辑技术是否符合伦理道德？', keyword: '基因编辑', context: '生命科学的伦理边界' },
  { title: '5G技术是否被过度炒作？', keyword: '5G技术', context: '通信网络的迭代升级' },
  { title: '电子竞技是否应该成为奥运会项目？', keyword: '电竞', context: '竞技体育的数字化演变' },
  { title: '无人机配送会取代快递员吗？', keyword: '无人机', context: '物流配送的自动化革命' },
  { title: '智能手机是否正在毁掉社交能力？', keyword: '智能手机', context: '数字时代的人际关系' },
  { title: '在线教育能否完全替代线下课堂？', keyword: '在线教育', context: '教育模式的数字化重构' },
  { title: '全球化是否已经走向终结？', keyword: '全球化', context: '国际合作与区域平衡' },
  { title: '核聚变能源何时能实现商业化？', keyword: '核聚变', context: '清洁能源的终极梦想' },
  { title: '脑机接口会带来哪些伦理风险？', keyword: '脑机接口', context: '人类能力增强的双刃剑' },
  { title: '算法推荐是否正在操控我们的选择？', keyword: '算法推荐', context: '信息茧房与认知偏差' },
  { title: '合成生物学会带来安全威胁吗？', keyword: '合成生物学', context: '生命设计的安全边界' },
  { title: 'Web3.0能否真正实现数据所有权回归？', keyword: 'Web3', context: '互联网的去中心化愿景' },
  { title: '数字人民币是否会改变全球货币格局？', keyword: '数字货币', context: '货币体系的数字化变革' },
  { title: '碳达峰碳中和目标是否可行？', keyword: '双碳目标', context: '绿色发展的战略路径' },
  { title: '人形机器人会进入普通家庭吗？', keyword: '人形机器人', context: '服务机器人的普及时代' },
  { title: '3D打印能否彻底改变制造业？', keyword: '3D打印', context: '分布式制造的新模式' },
  { title: '城市垂直农业是未来的解决方案吗？', keyword: '垂直农业', context: '城市粮食生产的创新路径' },
  { title: '睡眠技术干预是否安全有效？', keyword: '睡眠技术', context: '睡眠优化的科技手段' },
  { title: '个性化医疗会普及到每个人吗？', keyword: '个性化医疗', context: '精准医疗的普惠之路' },
  { title: '深海采矿是否应该被允许？', keyword: '深海采矿', context: '海底资源开发的环境代价' },
  { title: '氮化镓芯片会取代硅芯片吗？', keyword: '氮化镓', context: '半导体材料的换代升级' },
  { title: '云存储数据是否真的安全？', keyword: '云存储', context: '数据安全的技术保障' },
];

/**
 * AI 模型列表
 */
const models: ModelType[] = ['豆包', 'ChatGPT', 'Claude', '文心一言', '通义千问', 'Gemini', 'DeepSeek'];

/**
 * 发布者列表 - 扩展
 */
const publishers = [
  { name: '科技观察家', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tech' },
  { name: '职场研究社', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=work' },
  { name: '汽车前沿', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=auto' },
  { name: '数字生活', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=digital' },
  { name: '星空探索', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=space' },
  { name: '未来趋势', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=trend' },
  { name: '创新实验室', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lab' },
  { name: '深度思考', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=think' },
  { name: '产业洞察', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=industry' },
  { name: '商业观察', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=business' },
  { name: '技术前沿', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=frontend' },
  { name: '社会学研究', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=social' },
];

/**
 * 随机观点模板 - 更丰富的表达
 */
const perspectiveTemplates = [
  '从{model}的角度来看，{keyword}的发展趋势{conclusion}，特别是在{aspect}方面{action}。',
  '根据{model}的分析，{keyword}面临的主要挑战是{keyword}的{aspect}问题，需要{solution}。',
  '{model}认为，{keyword}在未来五年内将{conclusion}，尤其是在{industry}领域{action}。',
  '结合{model}的数据，{keyword}的核心优势在于{aspect}，这将{impact}。',
  '{model}指出，{keyword}的广泛应用还需要解决{aspect}方面的难题，{reason}。',
  '从{industry}的角度，{model}强调{keyword}的{aspect}特性至关重要，{detail}。',
  '{model}预测，{keyword}将在{timeline}内实现突破，主要驱动力是{driver}。',
  '针对{keyword}，{model}提出{aspect}是关键瓶颈，需要{approach}来解决。',
  '{model}的研究显示，{keyword}在{scenario}场景下表现优异，但{constraint}仍然存在。',
  '从技术层面看，{model}认为{keyword}的{aspect}能力{evaluation}，未来发展{conclusion}。',
];

const conclusions = [
  '是不可逆转的历史潮流',
  '仍存在很大的不确定性',
  '将带来颠覆性的变革',
  '需要更长时间的验证',
  '可能会改变整个行业的格局',
  '正处于关键的发展拐点',
  '有望在短期内实现突破',
  '面临着多重挑战和机遇',
  '将成为下一个投资热点',
  '已经进入成熟应用阶段',
];

const aspects = [
  '技术成熟度',
  '用户接受度',
  '法律法规完善',
  '基础设施建设',
  '成本控制',
  '隐私保护',
  '伦理道德',
  '标准化',
  '安全性',
  '可扩展性',
  '互操作性',
  '生态系统建设',
];

const actions = [
  '展现出了巨大潜力',
  '还需要进一步完善',
  '已经取得显著进展',
  '仍然面临诸多挑战',
  '有望实现质的飞跃',
  '处于快速发展阶段',
];

const solutions = [
  '通过技术创新来解决',
  '需要政策支持和监管引导',
  '依赖产业链协同推进',
  '应该加强国际合作',
  '需要重新设计商业模式',
  '要重视用户教育和反馈',
];

const industries = [
  '金融', '医疗', '教育', '制造', '零售',
  '交通', '能源', '通信', '娱乐', '农业',
  '房地产', '物流', '公共服务', '航空航天', '生物医药',
];

const impacts = [
  '彻底改变传统模式',
  '带来全新的体验',
  '提升整体效率',
  '降低运营成本',
  '创造更多价值',
  '推动产业升级',
];

const reasons = [
  '这涉及到复杂的社会适应过程',
  '技术本身还存在局限性',
  '需要平衡多方利益',
  '基础设施建设需要时间',
  '用户习惯的改变是一个渐进过程',
];

const timelines = ['2-3年', '5年内', '未来十年', '近期', '中长期', '3-5年'];

const drivers = ['政策支持', '技术突破', '市场需求', '资本推动', '社会趋势'];

const scenarios = [
  '实际应用', '实验环境', '大规模部署', '特定场景', '混合使用',
];

const constraints = [
  '成本因素', '技术瓶颈', '监管障碍', '用户习惯', '生态完整性',
];

const evaluations = [
  '表现优异', '仍有提升空间', '达到行业领先水平', '处于发展阶段',
];

const approaches = [
  '系统性改进', '创新性突破', '渐进式优化', '跨学科协作',
];

const details = [
  '这一点在近期实践中得到了验证',
  '但长期效果还需要观察',
  '需要更多数据支撑',
  '已经引起业界广泛关注',
];

/**
 * 生成随机整数
 */
function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * 从数组中随机选择一个元素
 */
function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * 生成随机中文句子
 */
function generateRandomSentence(minWords: number, maxWords: number): string {
  const wordCount = randomInt(minWords, maxWords);
  const words: string[] = [];
  for (let i = 0; i < wordCount; i++) {
    const wordLen = randomInt(2, 4);
    words.push(randomString(wordLen));
  }
  return words.join('');
}

/**
 * 生成随机观点内容
 */
function generatePerspectiveContent(theme: typeof themes[0], model: string): string {
  const template = randomChoice(perspectiveTemplates);
  const conclusion = randomChoice(conclusions);
  const aspect = randomChoice(aspects);
  const action = randomChoice(actions);
  const solution = randomChoice(solutions);
  const industry = randomChoice(industries);
  const impact = randomChoice(impacts);
  const reason = randomChoice(reasons);
  const timeline = randomChoice(timelines);
  const driver = randomChoice(drivers);
  const scenario = randomChoice(scenarios);
  const constraint = randomChoice(constraints);
  const evaluation = randomChoice(evaluations);
  const approach = randomChoice(approaches);
  const detail = randomChoice(details);

  return template
    .replace(/{model}/g, model)
    .replace(/{keyword}/g, theme.keyword)
    .replace(/{conclusion}/g, conclusion)
    .replace(/{aspect}/g, aspect)
    .replace(/{action}/g, action)
    .replace(/{solution}/g, solution)
    .replace(/{industry}/g, industry)
    .replace(/{impact}/g, impact)
    .replace(/{reason}/g, reason)
    .replace(/{timeline}/g, timeline)
    .replace(/{driver}/g, driver)
    .replace(/{scenario}/g, scenario)
    .replace(/{constraint}/g, constraint)
    .replace(/{evaluation}/g, evaluation)
    .replace(/{approach}/g, approach)
    .replace(/{detail}/g, detail)
    .replace(/{model}\s*的/g, '')
    .replace(/\s{2,}/g, ' ') // 去除多余空格
    .trim();
}

/**
 * 生成随机观点列表
 */
function generatePerspective(count: number, theme: typeof themes[0]): Perspective[] {
  // 随机打乱并选择模型
  const selectedModels = [...models].sort(() => Math.random() - 0.5).slice(0, count);

  return selectedModels.map((model) => {
    const content = generatePerspectiveContent(theme, model);

    return {
      content,
      model,
      likes: randomInt(0, 150),
      dislikes: randomInt(0, 40),
    };
  });
}

/**
 * 生成随机详细描述
 */
function generateDetails(theme: typeof themes[0]): string {
  const sentences = randomInt(3, 5);
  const parts: string[] = [];

  parts.push(`关于${theme.keyword}的深入分析显示，${theme.context}正在快速发展。`);

  for (let i = 0; i < sentences; i++) {
    parts.push(generateRandomSentence(8, 16));
  }

  parts.push(`专家们普遍认为，未来的发展将取决于多个关键因素的综合作用，包括技术进步、市场需求、政策支持等。`);

  return parts.join('');
}

/**
 * 生成随机提示词
 */
function generatePrompt(theme: typeof themes[0]): string {
  return `请分析${theme.keyword}的现状、发展趋势和潜在影响，包括有利因素和挑战。特别关注其在${randomChoice(industries)}领域的应用前景，以及需要解决的关键问题。`;
}

/**
 * 生成随机时间
 */
function generateRandomTime(): string {
  const minutes = randomInt(1, 59);
  const hours = randomInt(1, 23);
  const days = randomInt(1, 29);

  if (days > 7) {
    return `${Math.floor(days / 30)}个月前`;
  } else if (days > 0) {
    return `${days}天前`;
  } else if (hours > 0) {
    return `${hours}小时前`;
  } else {
    return `${minutes}分钟前`;
  }
}

/**
 * 生成指定数量的随机卡片
 */
export function generateRandomCards(count: number): CardData[] {
  const cards: CardData[] = [];

  for (let i = 0; i < count; i++) {
    const theme = randomChoice(themes);
    const publisher = randomChoice(publishers);
    const perspectiveCount = randomInt(2, 4);

    const card: CardData = {
      id: `random-${Date.now()}-${i}`,
      title: theme.title,
      perspectives: generatePerspective(perspectiveCount, theme),
      details: generateDetails(theme),
      prompt: generatePrompt(theme),
      likes: randomInt(0, 800),
      dislikes: randomInt(0, 150),
      publisher: {
        name: publisher.name,
        avatar: publisher.avatar,
        publishTime: generateRandomTime(),
      },
    };

    cards.push(card);
  }

  return cards;
}

/**
 * 重置随机种子（可选）
 */
export function resetRandomSeed(): void {
  // 如果需要可预测的随机数，可以使用种子随机数生成器
  // 这里使用默认的 Math.random()
}
