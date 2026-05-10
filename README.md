# C++ 代码打字练习

一个专为程序员设计的代码打字练习工具，帮助提升 C++ 代码输入速度和准确度。通过反复练习经典代码片段，培养肌肉记忆，提高编程效率。
![image.png](image/image.png)

## 项目概述

打字练习（typing-practice）是一个基于 React 和 TypeScript 构建的 Web 应用，专注于通过打字练习提升程序员的代码输入能力。项目提供 15 个精心设计的 C++ 代码片段，涵盖从基础语法到高级算法的多个难度级别。

### 设计理念

- **渐进式学习**：通过简单、中等、困难三级难度，循序渐进提升技能
- **实时反馈**：WPM、准确度、错误数等指标实时显示，帮助练习者了解自己的水平
- **视觉引导**：虚拟键盘提示当前需要按下的键位，培养正确的指法
- **强制纠错**：可选开启的强制纠错模式，确保每次输入都准确无误

## 功能特性

### 核心功能

- **虚拟键盘提示**：屏幕上的虚拟键盘实时显示当前需要按下的键位，帮助初学者掌握正确的手指位置
- **实时统计面板**：顶部显示 WPM（每分钟字数）、准确度、错误数等关键指标
- **代码片段练习**：内置 15 个 C++ 代码片段，涵盖基础语法到算法实现
- **难度分级系统**：简单、中等、困难三级难度，循序渐进提升技能
- **强制纠错模式**：可选开启，输入错误时必须修正才能继续

### 交互体验

- **自动滚动跟随**：代码区域固定高度，当前输入位置自动滚动到可视区域
- **浮动虚拟键盘**：可收起/展开的虚拟键盘，支持拖拽移动，不遮挡正在输入的代码
- **平滑动画效果**：使用 Framer Motion 实现流畅的过渡动画
- **响应式布局**：适配桌面端，左侧题目选择，右侧练习区域
- **焦点管理**：智能的输入焦点管理，确保键盘事件始终被捕获
- **iframe 通信**：支持通过 postMessage 与外部页面交互，可嵌入其他系统

### 统计与分析

- **WPM 计算**：基于标准公式（正确字符数 / 5）/ 用时分钟 - 错误数
- **准确度统计**：实时计算输入准确度百分比
- **错误追踪**：记录每个键位的错误次数，帮助识别薄弱环节
- **完成报告**：练习完成后弹出详细统计面板

## 技术栈

| 类别 | 技术 | 版本 |
|------|------|------|
| 前端框架 | React | 18.2.0 |
| 开发语言 | TypeScript | 5.3.3+ |
| 路由管理 | React Router | 6.8.0 |
| 样式方案 | Tailwind CSS | 3.3.5 |
| 动画库 | Framer Motion | 11.16.1 |
| 图标库 | Lucide React | 0.294.0 |
| 图表库 | Recharts | 2.10.0 |
| 构建工具 | Webpack | 5.89.0 |
| 包管理器 | pnpm | - |
| 数据库SDK | Supabase JS | 2.98.0 |
| 日期工具 | date-fns | 2.30.0 |

### 开发工具链

- **Babel**：JSX 和 TypeScript 转译
- **PostCSS**：CSS 处理和自动前缀
- **Autoprefixer**：浏览器前缀自动添加
- **HTML Webpack Plugin**：HTML 模板生成
- **Style Loader**：CSS 样式注入
- **CSS Loader**：CSS 模块解析

## 开发环境要求

### 必需软件

- **Node.js**：16.0 或更高版本
- **pnpm**：推荐使用最新版本包管理器

## 安装与配置指南

### 1. 克隆项目

```bash
git clone https://github.com/mzc421/CodeTypingPractice.git
cd CodeTypingPractice
```

### 2. 安装依赖

项目使用 pnpm 作为包管理器，并已配置国内镜像源（npmmirror.com）。

```bash
pnpm install
```

依赖安装说明：
- 依赖包存储在 `.pnpm-store` 目录
- 缓存存储在 `.pnpm-cache` 目录
- 使用国内镜像源加速下载

### 3. 启动开发服务器

```bash
pnpm run dev
```

开发服务器启动后，访问 `http://localhost:3266` 即可使用。

### 4. 构建生产版本

```bash
pnpm run build
```

构建产物将输出到 `dist/` 目录，包含优化后的 JavaScript 和 CSS 文件。

### 5. 类型检查

```bash
pnpm run typecheck
```

运行 TypeScript 类型检查，确保代码无类型错误。

### 6. 部署

```bash
pnpm run deploy
```

此命令会先构建生产版本，然后执行 `deploy-hoj.js` 脚本进行部署。

## 使用方法

### 基本操作流程

1. **选择题目**：从左侧列表选择要练习的代码片段
2. **难度筛选**：使用顶部的难度按钮（全部/简单/中等/困难）过滤题目
3. **开始输入**：点击代码区域开始输入，虚拟键盘会提示当前需要按下的键
4. **实时查看统计**：顶部实时显示 WPM、准确度、错误数
5. **完成练习**：输入完成后自动弹出统计面板，查看详细结果
6. **重置/切换**：使用重置按钮重新开始，或选择新题目继续练习

### 虚拟键盘使用

- 虚拟键盘默认显示在页面底部
- 目标键以蓝色高亮显示
- 可点击键盘右上角的关闭按钮收起键盘
- 收起后点击右下角的键盘图标按钮重新展开
- 支持拖拽移动键盘位置

### 强制纠错模式

- 默认开启
- 开启时：输入错误字符无法继续，必须修正后才能输入下一个字符
- 关闭时：允许输入错误字符，但会计入错误统计
- 可通过右上角的"强制纠错"复选框切换

### 嵌入使用（iframe）

项目支持通过 iframe 嵌入到其他系统，并提供 postMessage 通信接口：

#### 接收的消息

```javascript
// 选择代码片段
iframe.contentWindow.postMessage({
  type: 'snippet-select',
  snippetId: 0  // 片段 ID (0-14)
}, '*');

// 重置打字练习
iframe.contentWindow.postMessage({
  type: 'reset-typing'
}, '*');

// 聚焦输入框
iframe.contentWindow.postMessage({
  type: 'focus-input'
}, '*');
```

#### 发送的消息

练习状态变化时会向父窗口发送状态消息：

```javascript
{
  type: 'typing-state',
  snippetId: 0,          // 当前片段 ID
  currentIndex: 45,      // 当前输入位置
  userInputLength: 45,   // 已输入长度
  codeLength: 100,       // 代码总长度
  isActive: true,        // 是否正在练习
  isFinished: false,     // 是否完成
  timeElapsed: 30,       // 已用时间（秒）
  stats: {
    wpm: 25,             // WPM
    accuracy: 95,        // 准确度
    errors: 2            // 错误数
  }
}
```

## 项目结构说明

```
CodeTypingPractice/
├── src/                             # 源代码目录
│   ├── components/                  # React 组件
│   │   ├── DraggableVirtualKeyboard.tsx  # 可拖拽虚拟键盘容器
│   │   ├── VirtualKeyboard.tsx      # 虚拟键盘组件
│   │   ├── StatsPanel.tsx           # 统计结果面板
│   │   ├── TypingArea.tsx           # 打字区域组件
│   │   └── FingerGuide.tsx          # 手指引导组件
│   ├── data/                        # 数据文件
│   │   └── codeSnippets.ts          # C++ 代码片段数据
│   ├── hooks/                       # 自定义 React Hooks
│   │   ├── useTyping.ts             # 核心打字逻辑 Hook
│   │   ├── useTheme.ts              # 主题管理 Hook
│   │   └── useKeyboardMapping.ts    # 键盘映射 Hook
│   ├── types/                       # TypeScript 类型定义
│   │   └── keyboard.ts              # 键盘相关类型
│   ├── styles/                      # 样式文件
│   │   └── index.css                # 全局样式和 Tailwind 配置
│   ├── App.tsx                      # 主应用组件
│   └── index.tsx                    # 应用入口文件
├── dist/                            # 构建输出目录
├── index.html                       # HTML 模板
├── .pnpm-store/                     # pnpm 包存储
├── .pnpm-cache/                     # pnpm 缓存
├── .npmrc                           # pnpm 配置文件
├── package.json                     # 项目依赖和脚本
├── tsconfig.json                    # TypeScript 配置
├── webpack.config.js                # Webpack 构建配置
├── tailwind.config.js               # Tailwind CSS 配置
├── postcss.config.js                # PostCSS 配置
└── deploy-hoj.js                    # 部署脚本
```

## 核心组件与 API 说明

### App 组件

主应用组件，负责整体布局和功能协调。

**状态管理**

| 状态 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| currentSnippetId | number | 0 | 当前选中的代码片段 ID |
| showStats | boolean | false | 是否显示统计面板 |
| forceCorrect | boolean | true | 是否开启强制纠错 |
| showHelp | boolean | false | 是否显示帮助弹窗 |
| selectedDifficulty | string | 'all' | 选中的难度级别 |
| showKeyboard | boolean | true | 是否显示虚拟键盘 |
| statsDismissed | boolean | false | 统计面板是否已关闭 |

**主要方法**

| 方法 | 参数 | 返回值 | 说明 |
|------|------|--------|------|
| handleKeyDown | KeyboardEvent | void | 处理键盘输入事件 |
| handleReset | - | void | 重置当前练习 |
| handleNext | - | void | 切换到下一个代码片段 |
| handleSnippetSelect | id: number | void | 选择指定代码片段 |

### useTyping Hook

核心打字逻辑封装，提供完整的打字练习状态管理。

**参数**

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| targetText | string | 必填 | 目标文本 |
| forceCorrect | boolean | true | 是否强制纠错 |

**返回值**

```typescript
interface UseTypingReturn {
  text: string;              // 目标文本
  userInput: string;         // 用户已输入文本
  currentIndex: number;      // 当前输入位置索引
  isActive: boolean;         // 是否正在练习
  isFinished: boolean;       // 是否完成练习
  timeElapsed: number;       // 已用时间（秒）
  stats: {
    wpm: number;             // 每分钟字数
    accuracy: number;        // 准确度百分比
    errors: number;          // 错误总数
    errorKeys: Record<string, number>; // 各键位错误次数
  };
  startTyping: () => void;   // 开始练习
  handleInput: (char: string) => void;  // 处理字符输入
  handleBackspace: () => void;          // 处理退格
  reset: () => void;         // 重置练习
}
```

**WPM 计算公式**

```
WPM = (正确字符数 / 5) / 用时（分钟） - 错误数
```

其中：
- 正确字符数 = 已输入长度
- 每个"单词"按 5 个字符计算
- 每分钟一个未纠正的错误会使 WPM 降低 1

### VirtualKeyboard 组件

虚拟键盘组件，显示标准 QWERTY 键盘布局。

**Props**

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| targetKey | string | - | 当前需要按下的目标键 |

**特性**

- 目标键高亮显示（蓝色）
- 按键按下视觉反馈
- 支持特殊键位（Enter、Backspace、Shift 等）
- 标准 QWERTY 布局
- 显示功能键区（F1-F12）和修饰键状态指示器
- 显示键盘映射延迟时间

### StatsPanel 组件

练习完成后的统计结果面板。

**Props**

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| isOpen | boolean | 必填 | 是否显示面板 |
| onClose | () => void | 必填 | 关闭回调 |
| wpm | number | 必填 | 每分钟字数 |
| accuracy | number | 必填 | 准确度百分比 |
| timeElapsed | number | 必填 | 用时（秒） |
| errorKeys | Record<string, number> | 必填 | 错误键位统计 |
| totalChars | number | 必填 | 总字符数 |
| correctChars | number | 必填 | 正确字符数 |

### DraggableVirtualKeyboard 组件

可拖拽的虚拟键盘容器组件。

**Props**

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| onClose | () => void | 必填 | 关闭回调 |
| children | ReactNode | 必填 | 键盘组件 |

**特性**

- 支持拖拽移动位置
- 可收起/展开
- 不遮挡代码输入区域

## 代码片段设计

项目内置 15 个 C++ 代码片段，按难度分级：

### 简单（Easy）- 5 个

| ID | 名称 | 说明 |
|----|------|------|
| 0 | Hello World | 最基础的 C++ 程序，包含头文件和 main 函数 |
| 1 | 变量声明 | int、double、char、string 类型声明和使用 |
| 2 | 条件判断 | if-else if-else 分支结构 |
| 3 | For 循环 | 基础 for 循环语法和遍历 |
| 4 | While 循环 | while 循环和计数器模式 |

### 中等（Medium）- 5 个

| ID | 名称 | 说明 |
|----|------|------|
| 5 | 数组操作 | 数组定义、大小计算和遍历 |
| 6 | 函数定义 | 自定义函数声明、参数和返回值 |
| 7 | 字符串处理 | string 类操作和字符遍历 |
| 8 | 结构体 | struct 定义和实例化 |
| 9 | 指针基础 | 指针声明、地址获取和解引用 |

### 困难（Hard）- 5 个

| ID | 名称 | 说明 |
|----|------|------|
| 10 | Bubble Sort | 冒泡排序算法实现 |
| 11 | Binary Search | 二分查找算法实现 |
| 12 | Quick Sort | 快速排序分区函数 |
| 13 | Linked List | 链表节点定义和头插法 |
| 14 | Stack Implementation | 栈的类实现（push/pop） |

## 配置说明

### pnpm 配置 (.npmrc)

```
store-dir=.pnpm-store
cache-dir=.pnpm-cache
registry=https://registry.npmmirror.com
```

- `store-dir`：包存储目录，使用本地存储加速安装
- `cache-dir`：缓存目录
- `registry`：使用 npmmirror 国内镜像源

### TypeScript 配置 (tsconfig.json)

| 配置项 | 值 | 说明 |
|--------|-----|------|
| target | ES2020 | 编译目标版本 |
| module | ESNext | 模块系统 |
| lib | ES2020, DOM, DOM.Iterable | 包含的类型库 |
| jsx | react-jsx | JSX 转换模式 |
| strict | true | 启用严格模式 |
| esModuleInterop | true | ES 模块互操作 |
| skipLibCheck | true | 跳过声明文件类型检查 |
| moduleResolution | node | 模块解析策略 |
| resolveJsonModule | true | 支持导入 JSON 模块 |
| isolatedModules | true | 每个文件独立编译 |
| noEmit | true | 不输出编译文件 |

### Webpack 配置 (webpack.config.js)

| 配置项 | 值 | 说明 |
|--------|-----|------|
| entry | ./src/index.tsx | 应用入口文件 |
| output.path | dist/ | 构建输出目录 |
| output.filename | bundle.js | 输出文件名 |
| devServer.port | 3266 | 开发服务器端口 |
| devServer.allowedHosts | all | 允许所有主机访问 |
| 模板文件 | index.html | HTML 模板路径 |

### 主题支持

项目支持 light/dark 双主题模式，通过 `index.html` 中的脚本实现主题切换：
- 在 iframe 环境下支持接收父窗口推送的主题消息
- 非 iframe 环境默认使用 light 主题
- 通过 `data-theme` 属性标记当前主题状态

### npm Scripts

| 命令 | 说明 |
|------|------|
| `pnpm run dev` | 启动开发服务器（Webpack Dev Server） |
| `pnpm run build` | 构建生产版本 |
| `pnpm run typecheck` | 运行 TypeScript 类型检查 |
| `pnpm run deploy` | 构建并部署（执行 deploy-hoj.js） |

---
