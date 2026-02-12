# if_not_new - Perspective流 Feed 应用

基于 React + TypeScript + Tailwind CSS 的 Feed 流应用。

## 项目目录结构

```
if_not_new/
├── public/                    # 静态资源
│   └── vite.svg             # 网站图标
├── src/
│   ├── components/           # React 组件
│   │   ├── Card.tsx         # 卡片组件
│   │   ├── FeedList.tsx     # Feed流列表组件
│   │   ├── Navbar.tsx       # 导航栏组件
│   │   └── UserProfile.tsx   # 用户菜单组件
│   ├── data/                # 数据文件
│   │   └── mockData.ts      # Mock 数据
│   ├── styles/              # 样式文件
│   │   ├── components/      # 组件 CSS Modules
│   │   │   ├── Card.module.css
│   │   │   ├── FeedList.module.css
│   │   │   ├── Navbar.module.css
│   │   │   └── UserProfile.module.css
│   │   └── App.module.css   # App 组件样式
│   ├── types/               # TypeScript 类型定义
│   │   └── index.ts         # 数据模型类型
│   ├── App.tsx              # 主应用组件
│   ├── index.css            # 全局样式
│   └── main.tsx             # 应用入口
├── index.html               # HTML 模板
├── package.json             # 项目配置
├── tsconfig.json           # TypeScript 配置
├── vite.config.ts          # Vite 配置
├── tailwind.config.js      # Tailwind CSS 配置
└── postcss.config.js       # PostCSS 配置
```

## 组件说明

### 1. App 组件 (`src/App.tsx`)
- 应用根组件
- 整合 Navbar 和 FeedList
- 显示当前日期标签

### 2. Navbar 组件 (`src/components/Navbar.tsx`)
- 顶部导航栏
- 包含 Logo 和 UserProfile

### 3. UserProfile 组件 (`src/components/UserProfile.tsx`)
- 用户头像（40px 圆形）
- 点击展开下拉菜单
- 下拉菜单包含：
  - 大头像（80px）
  - 用户姓名和简介
  - 菜单项：个人资料、阅读历史、退出登录

### 4. FeedList 组件 (`src/components/FeedList.tsx`)
- Feed 流容器
- 渲染多个 Card 组件
- 支持空状态显示

### 5. Card 组件 (`src/components/Card.tsx`)
- 标题：固定前缀 "if not" + 动态标题
- 核心观点区：2-3个观点，带模型来源标签
- 底部操作区：点赞、点踩、展开详情
- 点击"详情"展开显示详细观点、完整 prompt、发布者信息

## 组件通信方式

```
App (状态持有者)
 ├── Navbar
 │    └── UserProfile (接收 user props)
 └── FeedList (接收 cards props)
      └── Card (接收单个 card data props)
```

- **自上而下的数据流**：父组件通过 props 向子组件传递数据
- **事件冒泡**：子组件通过回调函数向父组件传递事件（如投票）
- **本地状态**：各组件使用 useState 管理自己的交互状态

## 功能特性

1. **Feed 流布局**
   - 中间区域固定宽度（448px），水平居中
   - 卡片之间保持 24px 间距

2. **卡片交互**
   - 展开/收起详情（带动画）
   - 点赞/点踩（互斥逻辑）
   - 数字仅非零时显示

3. **用户菜单**
   - 点击头像展开下拉菜单
   - 点击外部自动关闭
   - 带动画效果

4. **动画效果**
   - 下拉菜单：scale + opacity
   - 展开详情：slideDown
   - 按钮点击：scale 0.95
   - 图标悬停：scale 1.1

## 运行项目

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 技术栈

- **React 19** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Tailwind CSS** - 原子化 CSS
- **CSS Modules** - 组件样式隔离
- **Lucide React** - 图标库

## 设计决策

1. **CSS Modules**：选择 CSS Modules 而非 Styled Components，因为：
   - 更接近传统 CSS，学习成本低
   - 与 Tailwind CSS 配合良好
   - 构建后生成独立 class，无运行时开销

2. **函数组件 + Hooks**：使用 React 现代开发范式
   - useState：管理本地状态
   - useEffect：处理副作用（外部点击监听）
   - useRef：DOM 引用

3. **TypeScript**：提供完整类型定义
   - `src/types/index.ts`：集中管理数据模型
   - 所有组件都有明确的 Props 类型
