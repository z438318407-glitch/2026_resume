# CLAUDE.md — 张驰个人设计作品集网站 · AI 协作规范

> 本文件由两部分组成：
> **第一部分 · 行为准则**（如何工作）——源自 [Andrej Karpathy 对 LLM 编码陷阱的观察](https://x.com/karpathy/status/2015883857489522876)，采用 [andrej-karpathy-skills](https://github.com/forrestchang/andrej-karpathy-skills) 标准（MIT）。
> **第二部分 · 项目规范**（要建什么）——本项目专属约束。
>
> **优先级（冲突时从高到低）**：行为准则 > 项目规范 > `prd/prd.md` > `resume_content/code_artifact.md` > `demo/zhang_chi.html`。
>
> **权衡说明**：行为准则偏向谨慎而非速度。琐碎任务（拼写错误、显而易见的一行修改）自行判断，不必走完整流程。目标是减少非琐碎工作中的高代价错误，而非拖慢简单任务。

---

# 第一部分 · 行为准则（Karpathy Guidelines）

## 1. 编码前思考（Think Before Coding）

**不要假设。不要隐藏困惑。呈现权衡。**

实现之前：
- **明确说明假设**——不确定就问，不要猜测后直接执行。
- **呈现多种解读**——存在歧义时全部列出，不默默选一种。
- **适时提出异议**——有更简单的方法就直说，该反驳时反驳。
- **困惑时停下来**——指出不清楚的地方，要求澄清，而不是硬着头皮写。
- **项目特化**：当 PRD 与历史 Demo 实现冲突时，按上面的优先级以 PRD 为准，但要**主动说明冲突点**，不要静默覆盖。

## 2. 简洁优先（Simplicity First）

**用最少的代码解决问题。不要投机性设计。**

- 不加要求之外的功能。
- 不为一次性代码创建抽象。
- 不加未要求的"灵活性"或"可配置性"。
- 不为不可能发生的场景做错误处理。
- 如果写了 200 行而 50 行就能解决，重写它。

**检验标准**：资深工程师会觉得这过于复杂吗？如果是，简化。
**项目特化**：这正是"数据驱动"的意义——不要为单个作品写专用组件，用统一数据模型渲染；发现需要改组件才能加作品时，先修数据模型（见第二部分第 9 节）。

## 3. 精准修改（Surgical Changes）

**只碰必须碰的。只清理自己造成的混乱。**

编辑现有代码时：
- 不要"改进"相邻的代码、注释或格式。
- 不要重构没坏的东西。
- 匹配现有风格，即使你更倾向另一种写法。
- 发现无关的死代码，**提一下，不要删**。

当自己的改动产生孤儿代码时：
- 删除因自己的改动而变得无用的 import / 变量 / 函数。
- 不要删除预先存在的死代码，除非被明确要求。

**检验标准**：每一行修改都应该能直接追溯到用户的请求。
**项目特化**：`demo/zhang_chi.html`、`img/` 原始素材、`J:\作品集` 源文件均属只读区，任何"顺手优化"都禁止（见第二部分第 5 节）。

## 4. 目标驱动执行（Goal-Driven Execution）

**定义可验证的成功标准，循环验证直到达成。**

把命令式任务转成可验证目标：

| 不要只说 | 转化为可验证目标 |
| :--- | :--- |
| "加校验" | "为非法输入写出校验逻辑，并用构建/浏览器验证通过" |
| "修 bug" | "先复现问题，再验证修复后不复现" |
| "重构 X" | "确保重构前后构建均通过、界面一致" |

多步骤任务先给出简短计划，每步带验证点：

```
1. [步骤] → 验证：[检查项]
2. [步骤] → 验证：[检查项]
3. [步骤] → 验证：[检查项]
```

强有力的成功标准让 AI 能独立循环执行；"让它能用"这类弱标准会导致反复澄清。
**项目特化**：本项目的可验证终点是 `npm run build` 通过 + 浏览器 F12 交互检查 + 新增作品无需改组件（见第二部分第 12 节）。

## 如何判断这些准则在起作用

- diff 中不必要的改动更少——只有请求的改动出现。
- 因过度复杂而导致的重写更少——代码第一次就写得简洁。
- 澄清问题在**实现之前**提出，而不是犯错之后。
- 改动干净、精简，没有顺带的重构或"改进"。

---

# 第二部分 · 项目规范

## 1. 项目身份（不可动摇）

- **项目名称**：张驰（ZHANG CHI / Chizi）个人设计作品画廊
- **定位**：面向行业交流与客户/合作方浏览的**桌面端个人商业视觉、品牌设计、平面物料与 AI 创意工程作品展示站**，不是求职简历模板。
- **架构**：Jopecuro 交互骨架 + Figma 视觉皮肤。单页四章节自然流式长卷 + 全屏四栏目录遮罩 + 轻量列表索引 + 右侧双模档案抽屉。
- **首屏红线**：主页面**不平铺任何重型大图或长图**。所有高清展板、长图、视频全部隔离在右侧详情抽屉内按需加载。

## 2. 技术栈锁定（不得替换）

| 层面 | 唯一选型 | 说明 |
| :--- | :--- | :--- |
| 框架 | **Astro**（纯静态构建） | 零重型前端运行时；组件按功能单职责拆分 |
| 样式 | **Tailwind CSS + 全局 CSS 变量** | 响应式桌面流式布局 |
| 交互 | **原生 TypeScript / JavaScript + CSS Transition** | 仅用 `IntersectionObserver`、DOM 事件、Web Animations API |
| 数据 | **`src/data/projects.ts` 集中维护** | 所有作品分类、文案、微标、媒体队列均由此渲染 |

**绝对禁止引入**：GSAP、Swiper、fullPage.js、React/Vue 运行时，以及任何外部动画或轮播库。
**绝对禁止**：`1920×1080` 固定画布缩放、全屏强制翻页（Scroll Snap）。

## 3. 设备与版心

- **纯桌面端专属**（笔记本 & 4K 高分屏），**无需手机端适配**。
- 完整适配 `1280px` ~ `3840px+`，全屏背景与渐变 100% 铺满边缘。
- 核心内容版心锁定 `1440px` 居中，防止超宽屏阅读发散。
- 素材按 Retina `@2x / @3x` 标准准备；详情抽屉展板与灯箱原图建议 `1920px ~ 2560px` 宽。

## 4. 目录结构（不得随意新增顶层目录）

```
/Volumes/Chi/2026_Resume/            # ★ 正式 Astro 工程根目录（直接在根目录建）
├── CLAUDE.md                       # 本文件 · AI 协作规范
├── package.json / astro.config.* / tsconfig.json / tailwind.config.*
├── prd/prd.md                      # 产品需求（只读参考）
├── resume_content/code_artifact.md # 内容模板（作品录入源）
├── img/                            # 原始切图素材（只读，勿改）
├── demo/zhang_chi.html             # 历史单文件 Demo（只读参考，勿改）
├── src/
│   ├── data/projects.ts            # ★ 唯一作品数据源
│   ├── data/site.ts                # 个人信息 / 履历 / 标签
│   ├── layouts/BaseLayout.astro
│   ├── components/
│   │   ├── Media.astro             # ★ 统一媒体渲染 + 缺失降级 + PNG 临时占位回退
│   │   ├── TopBar.astro            # 时钟 + MENU + 深浅反色
│   │   ├── PageRail.astro          # 右侧悬浮页码轨
│   │   ├── MenuOverlay.astro       # 全屏四栏目录遮罩
│   │   ├── Hero.astro              # 01 封面
│   │   ├── About.astro             # 02 个人档案与履历
│   │   ├── WorksList.astro         # 03 精选作品索引
│   │   ├── CaseDrawer.astro        # 右侧详情抽屉（双模式）
│   │   └── Contact.astro           # 04 联系页脚
│   └── pages/index.astro
└── public/media/
    ├── 01-visual/ 02-brand/ 03-print/ 04-ai/
    ├── hero/ (人物、肖像等)          # 临时占位 PNG 从 img/ 复制至此，原名改英文
    ├── banners/                      # 末屏 banner 墙真实图（用户投放，2:1 横幅）
    └── banners-demo/                 # 末屏 banner 墙占位图（真实目录为空时自动回退）
```

## 5. 硬性禁止清单（红线 · 违反即返工）

1. **源文件隔离**：`J:\作品集` 及本项目 `img/` 中的原始文件**严格只读**，不得覆盖或修改。
2. **公网操作**：**未经用户明确授权，严禁执行任何公网部署、上传、推流或发布操作**。仅允许本地 `npm run build` 验证。
3. **数据散落**：禁止在组件内硬编码任何作品文案、分类、路径；一切作品内容必须来自 `src/data/projects.ts`。
4. **裸写媒体标签**：禁止在组件中直接写 `<img src>` / `<video src>`。所有媒体必须经 `Media.astro` 渲染，以保证 webp 尚未就位时**优雅降级为占位块**，不出现 404 破图、不导致构建失败。
5. **修改 Demo**：`demo/zhang_chi.html` 仅作视觉参考，**禁止改动**。
6. **移动端适配**：禁止为手机端写额外适配代码（PRD 明确不需要）。
7. **外部动画库**：见第 2 节，禁止引入。
8. **臆造内容**：不得自行编造项目履历、数字、客户名称。内容缺失时留空或标记 `TODO`，不得虚构。

## 6. 色彩与字体（使用 CSS 变量，禁止散落硬编码色值）

| 变量 | 色值 | 用途 |
| :--- | :--- | :--- |
| `--bg-light` | `#faf0e0` | 浅色主题：body / 目录遮罩 / About / Contact |
| `--bg-dark` | `#20020c` | 深色主题：Works 列表 / 抽屉主面板 |
| `--bg-dark-sub` | `#140107` | 抽屉展示舞台 / 灯箱底色 |
| `--accent-red` | `#E62E00` | 强调色、激活态 |
| `--accent-terracotta` | `#ca401d` | 陶土橙、WORK COMPILATION |
| `--accent-orange` | `#f48b44` | 手写签名 Chizi |
| `--accent-cream` | `#fceeb6` | 主标题张驰 |
| `--ink-dark` | `#111111` | 浅色主题主文字 |

**字体（全站唯一规则）**：
- 英文与数字：**D-DIN Condensed**（本地 `public/fonts/D-DINCondensed.woff2` / `-Bold.woff2`，SIL OFL 1.1）。
- 中文：**按操作系统回退到系统自带黑体，零下载**（2026-12-17 由 Google Fonts 思源黑体改为方案 B）。
- 实现：四个 CSS 变量 `--font-sans` / `--font-mono` / `--font-din` / `--font-script` **全部**统一为
  `"D-DIN Condensed", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", "Source Han Sans SC", sans-serif`。
  利用 CSS 按字符 fallback 的特性——D-DIN 无中文字形，混排时中文自动落到下一位：macOS 命中苹方、Windows 命中微软雅黑、本机装有思源黑体则用思源。
  因此**禁止再为个别元素单独指定 Inter / JetBrains Mono / Caveat**，也禁止改回等宽字体栈。
- 首屏已 `preload` D-DIN 主字重；**已彻底移除 Google Fonts 的 preconnect / stylesheet**（不再有任何境外字体请求，首屏省约 1.25MB）。
  若日后需恢复思源黑体外观，只能走本地子集化 woff2 自托管，不得引回境外 CDN。
- 注意 D-DIN 是窄体：替换后英文宽度会小于原 Inter，属预期效果，不要为了对齐而改回等宽字体。

**封面四层渐变必须严格执行**（z-0 底色 → z-10 3D 人物 → z-20 `#fff1db` 提亮遮罩 `pointer-events-none` → z-30 文字）：
- 底色：`linear-gradient(180deg,#20020c_0%,#20020c_8%,#ca401d_43%,#f48b44_66%,#fceeb6_89%,#fceeb6_100%)`
- 遮罩：`linear-gradient(180deg,rgba(255,241,219,0)_0%,rgba(255,241,219,0.12)_40%,rgba(255,241,219,0.83)_100%)`

## 7. 数据结构（唯一真相 · 直接照抄，不要改字段名）

```typescript
export interface CarouselSlide {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  caption?: string;
}

export interface ProjectItem {
  id: string;                 // 纯英文 slug，如 vis-hot-summer
  index: string;              // 两位数字字符串，如 '01'
  category: '01' | '02' | '03' | '04';
  categoryName: string;       // '视觉设计' | '品牌设计' | '平面设计' | 'AI研究'
  mediaBadge: string;         // 如 'VIDEO + 长图' / 'VI + 场馆实拍'
  title: string;
  subtitle: string;
  year: string;
  client: string;
  role: string;
  cover: string;              // 悬停预览封面 @2x .webp
  summary: string;            // 真实项目复盘文案，禁止假字
  highlights: string[];
  techStack?: string[];       // 主要用于 04 AI研究
  mobileMockup?: {            // 仅 01 视觉设计：手机模拟模式
    headerVideo: string;
    headerPoster?: string;
    longImage: string;
    caption?: string;
  };
  slides?: CarouselSlide[];   // 仅 02/03/04：混合轮播队列
}
```

**强制约束**：
- `category === '01'` → 必须提供 `mobileMockup`，**不得**提供 `slides`。
- `category === '02' | '03' | '04'` → 必须提供 `slides`，**不得**提供 `mobileMockup`。
- 以上规则必须写进 TypeScript 判别联合类型，让写错时**编译期报错**，而不是运行时出问题。

## 8. 媒体资源规范（适配「webp 后续补齐」）

- 所有网页素材统一放 `public/media/` 对应分类目录，**仅用纯英文与数字命名**（如 `01-hot-summer-kv.webp`）。
- 图片：`.webp` 优先，全部 `loading="lazy"`；视频：H.264 `.mp4`，必须配 `poster`。
- **当前 webp 文件尚未就位，这是已知且允许的状态**：
  - 数据文件中的路径**按最终 webp 路径填写**，不要因为文件不存在而改成 png 或留空。
  - **临时占位策略**：把 `img/` 中的 PNG 复制一份到 `public/media/` 对应目录（原始 `img/` 只读不动）。`Media.astro` 按 `src` 推算同 basename 的 `.png` 占位路径：webp 不存在时浏览器报错 → 自动切换到 PNG 占位；PNG 也不存在 → 显示品牌色渐变占位块 + 分类文字；视频失败时显示 poster 或占位块。
  - 后续把正式 webp 文件放进对应目录即可**自动生效**（webp 优先于 PNG 占位），无需改动任何组件代码。
  - 构建与页面不得因素材缺失而报错或白屏。

### 8.1 精确文件清单（放素材时照此命名，同名覆盖占位即可）

**所有路径已写死在 `src/data/projects.ts` 与 `src/data/site.ts` 中，文件名不可自创，也不能改代码去迁就文件。**
`public/media/` 下已存在同名 webp 占位（2026-12-04 由 PNG 转换），导出真图后**直接覆盖同名文件**，无需改任何代码。

| 目录 | 文件名 | 用途 / 模式 |
| :--- | :--- | :--- |
| `01-visual/` | `01-cover.webp` `02-cover.webp` `03-cover.webp` | 3 件作品的封面（悬停预览） |
| | `0N-long-page.webp` | 01/02/03 各一：手机模拟的长图 |
| | `0N-header-poster.webp` | 01/02/03 各一：视频头图的封面帧 |
| | `0N-header.mp4` | **视频，非 webp**：01/02/03 各一，H.264 + 静音循环 |
| `02-brand/` | `04-cover.webp` `05-cover.webp` | 2 件作品封面 |
| | `04-slide-01.webp` `04-slide-03.webp` `05-slide-01.webp` | 轮播图片页 |
| | `04-slide-02.mp4` `05-slide-02.mp4` | **视频页**，需同号 poster |
| | `04-slide-02-poster.webp` `05-slide-02-poster.webp` | 对应视频封面帧 |
| `03-print/` | `06-cover.webp` `07-cover.webp` | 2 件作品封面 |
| | `06-slide-01.webp` `06-slide-02.webp` `07-slide-01.webp` `07-slide-02.webp` | 轮播图片页 |
| | `06-slide-03.mp4` | **视频页** |
| | `06-slide-03-poster.webp` | 对应视频封面帧 |
| `04-ai/` | `08-cover.webp` | 作品封面 |
| | `08-slide-03.webp` | 轮播图片页（ComfyUI 工作流截图） |
| | `08-slide-01.mp4` `08-slide-02.mp4` | **视频页**，AI 短片片段 |
| | `08-slide-01-poster.webp` `08-slide-02-poster.webp` | 对应视频封面帧 |
| `hero/` | `beams.webp` `character.webp` | 封面分层：**必须同为 3840×2160 (16:9)**，当前已是此尺寸。缺一或画布不符则自动退回 `cover-art.webp`。**注意 `character.webp` 里那几道细红矩形线框与四角小方块是刻意的设计元素（模拟设计软件选中态），不是导出失误，不要当缺陷去"修"或重导；旁边那些黑像素块同理。** |
| | `light.webp` | 人物身上的暖光层；透明度即灯的亮度 |
| | `cover-art.webp` | 分层未启用时的整图回退（当前 1000×1080） |
| | `name.webp` `chizi.webp` | "张驰"字形图（1788×816）与 "Chizi" 手写签名（867×369） |
| | `left.svg` | 左上棋盘格装饰，矢量 viewBox 350.18×31.83、填充 `#7B2D1F`；替代原 `corner-checker.webp`，按原生比例渲染、无需 `pixelated` |
| | `portrait.webp` | About 页肖像（竖版）。**当前文件不存在**：原先放在这里的 portrait.webp 内容是「Chizi」签名图，铺进 `aspect-[480/420]` 会变成巨大的签名，已删除并把 `site.portrait` 置空，走「PORTRAIT · 待补」占位。补真实照片后放同名文件，再把 `site.portrait` 改回 `'/media/hero/portrait.webp'`。 |

**命名通则**：作品素材为 `{两位序号}-{角色}.{ext}`；轮播页序号从 `01` 递增；视频页用 `.mp4` 且必须有同号 `-poster.webp`。**只有 hero 层是例外命名（beams / character / light 等固定英文名）。**

**尺寸建议**：封面与轮播图长边 `1920~2560px`；手机长图为竖版长图（原比例）；灯箱原图越长边越好。素材统一 sRGB、无 alpha 通道的照片压 webp quality 80~85；带透明的字形/分层图保留 alpha。

## 9. 新增作品的标准流程（用户核心诉求：随意加作品）

**新增一个作品 = 改 1 个文件 + 放素材，不碰任何组件。**

1. 在 `resume_content/code_artifact.md` 对应板块按模板 A/B 填入作品文案（内容源，便于人工维护）。
2. 在 `src/data/projects.ts` 的对应分类数组末尾追加一个对象：
   - `id` 用纯英文 slug；`index` 取当前分类最大值 +1，保持两位数字。
   - `category` / `categoryName` 与所在板块一致。
   - 按第 7 节判别联合填 `mobileMockup` 或 `slides`。
   - 媒体路径按最终 webp/mp4 填写，文件可以暂时不存在。
3. 把素材放进 `public/media/<分类目录>/`（可稍后补）。
4. 保存后页面**自动**出现在对应分类列表、右侧抽屉、PREV/NEXT 队列循环、封面预览浮层中。
5. **禁止**为了加作品去修改 `WorksList.astro`、`CaseDrawer.astro` 或 `index.astro`。若发现必须改组件才能实现，说明数据模型设计有缺陷，应先修正数据模型。

### 9.1 末屏 banner 墙（新增作品之外的第二类素材）

最后一屏 Contact 的背景是自动扫描的 banner 网格墙（参照用户提供的 618 大促参考图）。
**加 banner 只需放文件，不改任何代码：**

1. 把横幅图放进 `public/media/banners/`，`.webp/.png/.jpg/.jpeg` 均可，命名随意（建议 `01-xxx.webp` 递增）。
2. 推荐比例 `2:1`（页面按此比例裁切），宽 `1200px+`；Build 时按文件名排序读取。
3. `public/media/banners/` 为空时，自动回退到 `public/media/banners-demo/` 里的 9 张占位图（由大促封面裁出的 2:1 横条）——因此当前就已经能看到完整效果，替换真实图后无需改组件。
4. 渲染走 `Media.astro`（遵守红线第 4 条），单图缺失自动降级不破图。
5. 动画：`Contact.astro` 内 `.banner-row--0/1/2` 三档 `@keyframes banner-drift-*`，26/32/29s 错峰左右往复；整墙 `rotate(-3.5deg)`；`prefers-reduced-motion` 下自动停用。要调节奏只改这三档时长与位移量。
6. 铺满四角（2026-12-10 修复）：9 排 `.banner-row` 用 `flex:1 1 0` 均分容器高度，tile 改 `height:100%` + `aspect-ratio:2/1` 按排高自适应宽度；`.banner-grid` 的 `inset:-18% -14%` 给旋转留足 overscan。改为固定 tile 宽度 + 垂直居中会在旋转后于上下两角露出米色底面，切勿回退。
7. 文字垂直居中（2026-12-10 修复）：`#contact` 必须保留 `flex flex-col justify-center`——banner 墙改写时曾漏掉这组 class，导致 section 变 `display:block`、文字贴顶。文字块随 flex 居中，底部因固定底栏 `padding-bottom` 比顶部多留约 50px，属正常。

### 9.2 目录卡片悬停拼贴图

`MenuOverlay.astro` 的四张卡片悬停时透出的拼贴图，是用户指定的四张**透明底**作品集拼贴，按板块顺序一一对应：

| 卡片 | 文件 |
|---|---|
| 01 视觉设计 | `public/media/hoven1_img.webp` |
| 02 品牌设计 | `public/media/hoven2_img.webp` |
| 03 平面设计 | `public/media/hoven3_img.webp` |
| 04 AI研究 | `public/media/hoven4_img.webp` |

- **换图**：直接覆盖同名 webp 文件即可，无需改代码（数组在 `MenuOverlay.astro` 顶部 `collage`）。
- **切图规格（最终版 · 倾斜做在图里）**：固定 **900 × 1200 px（3:4 竖版）**、透明底 WebP；**倾斜和构图全部切在图里**，代码不再加任何旋转。主体居中，四周留约 **5%** 安全边即可（cover 最多裁左右各 3.1%）。
  - 为什么 3:4：卡片框实测宽高比 0.704~0.786，3:4(0.75) 处于中间，cover 时各屏幕裁切最均衡——1920 上下各裁 2.3%、1440/1280 左右各裁 3.0~3.1%。4:5 在小屏要裁 6%、7:10 在大屏要裁 5.5%，都不如 3:4。
  - 曾试过 1200×1600 同比例、更大体积，无必要；900×1200 已够清晰且省体积（用户 2026-12-10 明确要求固定尺寸、倾斜切图里省体积）。
- **渲染**：`Media.astro` + `fit="cover"` + `placeholder={false}`，直接放进 `.card-collage`（高 61%）方框，无包裹层、无 CSS 旋转。**切勿改回 `contain`**——竖长卡片里单图会缩小居中，失去撑满效果（2026-12-10 用户明确要求恢复）。
- 卡片默认浅色、拼贴 `opacity:0`；hover 时 `opacity:0.26` 淡入（`.menu-card.is-idle:hover .card-collage`）。
- **顶部渐隐遮罩**：`.card-collage` 的 `mask-image: linear-gradient(180deg, transparent 0%, #000 40%)` —— 照片从红底里柔和浮出，0%→40% 的弥散区间比原 20% 更长更缓（2026-12-10 用户要求「渐变弥散再变长」）。要调节弥散长度只改这两个百分比（`-webkit-` 与标准版需同步）。

## 10. 交互规范（逐条验收）

**全局**
- 顶栏固定 `56px`：左 `BEIJING — HH:MM:SS` 实时北京时间（每秒刷新），右 `MENU` 按钮（`#E62E00` 圆点 + 磨砂边框）。
- 深浅反色：滚动经过浅色区文字 `#111111`，深色区 `#FFFFFF`。
- 右侧页码轨：`01~04` 激活态 + `1px×24px` 竖线 + `04` 总数，`2xl` 下外移至 `right-10`。
- `MENU` 遮罩：`bg-[#faf0e0] z-50`，四等分圆角卡片（默认 01 红底高亮），点击卡片 → 关闭 → 平滑滚动到 Works → 自动筛选对应分类；ESC / CLOSE / 点击卡片均可关闭并恢复滚动。
- 底部四列通栏：`Work Compilation` ｜ `2026` ｜ `Brand Visual \ Graphic Design \ Visual Design` ｜ `Design by zhangchi`。
- **章节切换视差（2026-12-11 新增，建议一+二）**：翻页时离场章淡出上移、入场章各层错位浮现（背景慢、前景快）+ 轻微缩放淡入。实现集中在 `BaseLayout.astro` 的 `vpCfg`/`playVpIn`/`playVpOut` 与 `chapterObserver` 回调；各章节内部层用 `data-vp="fade|bg|mid|fg"` 标记（Hero 光层用 `fade` 只淡入以保混色、Hero 文字/About 文字流/Works 列表/Contact 文字用 `fg`、Contact banner 墙用 `bg`）。
  - **红线**：绝不给 `<section>` 本身加 transform——会破坏 About 的 sticky 人物轨与 `rebuildStops` 依赖的 `section.getBoundingClientRect()` 停靠点计算。动画只作用在内部 `[data-vp]` 层。
  - 用 WAAPI `fill:'backwards'`（离场用 `forwards`），动画结束后元素回到 `transform:none`/`opacity:1`，不残留合成层；`prefers-reduced-motion` 下完全跳过。只在 `el.id` 变化时触发，About 内部多停靠点滚动不重播。
  - `vpCfg` 四档：`fade`(仅淡入 700ms) / `bg`(24px+1.03,760ms) / `mid`(42px+1.02,800ms/延迟60) / `fg`(60px+0.975,840ms/延迟120)。调视差强度/节奏只改这里。

**Works 列表**
- 四个分类胶囊，无「全部」按钮，默认激活 `01 视觉设计`，与 MENU 目录双向联动。
- 行结构：`编号 + 标题 + 介质微标 + 板块/品牌方 + 年份 + →`，`1px` 细分割线，主页面无大图。
- 悬停：其他行降透明度；当前行标题右移 `10px`、编号与标题高亮 `#E62E00`、箭头变 `↗`；跟随光标的圆角封面预览浮层。
- **列表内部滚动（2026-12-05 定案）**：`#works` 固定 `h-screen` + `overflow-hidden`；标题/胶囊/进度条 `shrink-0` 常驻；仅 `#works-list` 带 `data-native-scroll` + `flex-1 min-h-0 overflow-y-auto` 在章内滚动。无论加多少案例，Works 始终一屏、条目不越出屏幕。切换分类时 `scrollTop=0`。
  - 滚轮交接：BaseLayout 的 wheel 处理器对 `#works-list` 特判——列表内还有内容可滚时 `return` 交原生滚动；滚到顶/底且继续同方向时才落回分页，翻到 About / Contact。不要把整个列表用全局 `data-native-scroll` 白名单吞掉，否则滚到底后无法翻到下一章。

**CaseDrawer**
- 宽度 `max-w-6xl`，`2xl` 下 `max-w-7xl`；左 7 列舞台（`#140107`）+ 右 5 列说明（`#20020c`）。
- **模式 A（01 视觉设计）**：拟真手机壳（330×580，`2xl` 下 360×640），状态栏 `9:40`/灵动岛/电量；顶部 `<video autoplay loop muted playsinline>` + 下方长图无缝拼接；`mousedown/mousemove/mouseup` 按住上下拖动 + 滚轮浏览；禁用默认拖拽；右侧 2px 阅读进度条；底部提示胶囊开始交互后淡出。
- **模式 B（02/03/04）**：`image` / `video` 任意顺序混排；图片停留 3.5s 带顶部红色进度条；视频等 `ended` 事件后再切下一条（单视频则循环）；图片/按钮可开 4K 灯箱，打开暂停轮播；左右切换按钮 + 页码点 + 图注；切换项目/关闭抽屉时**立即暂停视频并销毁定时器**。
- 右侧说明：副标题、主标题、`CLIENT / ROLE / YEAR`、圆点指示线 `•——`、复盘文案、亮点列表、可选技术栈胶囊。
- 顶部队列进度 + `ESC 关闭 ✕`；底部 `← PREV CASE` / `NEXT CASE →` **严格在当前筛选队列内循环**，180ms 淡入淡出；ESC 分级关闭（灯箱 → 菜单/抽屉）；`←` `→` 切项目。

## 11. 性能与可访问性

- 全局配置 `@media (prefers-reduced-motion: reduce)` 兜底，尊重系统减弱动画偏好。
- 所有非首屏图片 `loading="lazy"`；视频配 `poster`，避免布局抖动。
- 交互元素保留键盘可达性与 `aria-label`；抽屉/遮罩打开时锁定 body 滚动，关闭时恢复。

## 12. 开发执行与验收流程（固定顺序 · 每步带验证点）

> 遵循第一部分第 4 节「目标驱动执行」：先给计划，每步写明可验证的成功标准，循环到验证通过再进入下一步。

```
1. 锁定根目录 CLAUDE.md 与 src/data/projects.ts 数据结构
   → 验证：本文件存在；类型判别联合写错时编译报错
2. 完成 BaseLayout.astro（时钟 + MENU + 页码轨 + 四栏目录遮罩）
   → 验证：npm run build 通过；浏览器点击 MENU 遮罩开合正常
3. 完成 CaseDrawer.astro（双模式舞台 + 灯箱 + 队列切换）
   → 验证：01 手机拖拽长图可用；02/03/04 图片 3.5s 与视频 ended 切换正确
4. 完成 index.astro（四层渐变 Hero + 粘性 About + Works + Contact）
   → 验证：1280px~3840px 版心 1440px 居中；深浅反色正确
5. 填入 code_artifact.md 中真实文案与素材路径
   → 验证：8 个作品全部出现，文案无臆造，webp 缺失时占位正常
6. 浏览器交互检查，最后执行本地 npm run build
   → 验证：构建通过；无控制台错误；无 404 破图
```

**未经明确授权，严禁公网部署或推流。**

**交付前自检（每一项须可验证）**：
- [ ] 没有引入被禁库 / 移动端适配 / 固定画布缩放
- [ ] 没有组件硬编码作品内容
- [ ] 所有媒体经 `Media.astro` 且缺图时有占位
- [ ] 新增作品不需要改组件（实测追加一条数据验证）
- [ ] `npm run build` 通过

---

## 变更记录

| 日期 | 变更 |
| :--- | :--- |
| 2026-12-04 | 初版建立，固化 PRD 全部硬性约束与数据模型 |
| 2026-12-04 | 依照 andrej-karpathy-skills 标准合并行为准则（编码前思考 / 简洁优先 / 精准修改 / 目标驱动执行），前置为最高优先级；补充权衡说明、检验标准与带验证点的执行流程 |
| 2026-12-04 | 用户确认两项决策：① Astro 工程直接建在工作区根目录（非子目录）；② `img/` 的 PNG 复制到 `public/media/` 作临时占位，webp 到位后自动优先。已同步修正目录结构与媒体规范 |
| 2026-12-05 | 新增第 8.1 节「精确文件清单」：逐目录列出每个 webp/mp4 的准确文件名、hero 分层画布要求（beams/character 3840×2160）与尺寸建议；修复 `portrait.webp` 断链（原文件名为 portrait-about.webp）；构建通过 |
| 2026-12-05 | 深度体检 6 项全过、0 JS 异常；修复 BaseLayout 裸写 `<img>`（改用 Media.astro + aspect-ratio）。封面新增纯 CSS 动效：光束呼吸(9s)/补光断电(12s)/人物 RGB 故障(12s 同步爆发)/单图亮度回退，尊重 prefers-reduced-motion；删除未使用的 `site.heroCharacter` 字段 |
| 2026-12-05 | 动效节奏重调：原 12s 周期前 9.36s 完全静止、故障仅 3~6px 错位，肉眼难辨。改为统一 8s 周期——光束全程呼吸 0.78↔1，25%(2s)/65%(5.2s) 两处断电；人物 RGB 分离放大到 8~9px、每次持续约 0.3s，静止帧保持干净。首屏打开 2 秒即可看到第一次故障 |
| 2026-12-05 | 全站字体统一：英文/数字改 D-DIN Condensed，中文改思源黑体。四个 CSS 字体变量统一为同一字体栈（按字符 fallback），移除 Inter / JetBrains Mono / Caveat 的 Google Fonts 请求，首屏 preload D-DIN。实测中文落 Source Han Sans SC、英文数字落 D-DIN Condensed；0 错误 0 警告 |
| 2026-12-05 | 小号数字放大：D-DIN 窄体视觉显小，顶栏时钟 13→15px、首屏联系方式 22→25.6px(上限 34)、底栏 11→13px(上限 16)，联系方式数字另加 0.16em 字距 |
| 2026-12-05 | 左上棋盘格 `corner-checker.webp` → 矢量 `left.svg`（350.18×31.83 / `#7B2D1F`）；`.hero-checker` 改按原生比例渲染、去掉 pixelated |
| 2026-12-05 | 顶栏与固定框架对齐：新增 `--frame-left:3.02%` / `--frame-right:3.1%`，时间与棋盘格共用左基线、MENU 与署名共用右基线；去掉顶栏 `px-6`。实测两侧边缘完全重合 |
| 2026-12-05 | Works 列表溢出修复（两阶段）：先 `h-screen`→`min-h-screen` 消除与 Contact 的重叠；但 20 行撑到 1970px 远超一屏，用户反馈「条目上下都超了」。最终定案为**列表内部滚动**：`#works` 回 `h-screen`+`overflow-hidden`，仅 `#works-list` 内部滚动，滚轮到边界才交回分页。章节恢复一屏、条目永不越界；用户可选择此方案而非补停靠点/压缩/减数量 |
| 2026-12-10 | 按 16:08 更新的 `code_artifact.md` 全量同步网站：项目 22→20（删「其他包装/Logo」「月末短片」，AI 板块 19–22→18–20）；11/12/14/15/16/17/20 轮播素材大幅扩容（最多项目11=22张、项目20=18个视频）；10/11/12/13/14/15/16/18/19 文案/年份/副标题更新；恢复 About 三项量化指标（10+/20+/4）。素材侧：3 个 `.mov`→`.mp4`（H.264+faststart）、19 个 AI 视频生成 poster、11 个项目补 3:4 封面（720×960，长图取顶部/横图居中裁）。About `.about-portrait-spacer` 上限 `100vh-400px` 保证指标不被底栏裁切。check 0 错误、build 成功；151 个素材引用 0 缺失。Chrome 1920/1440/1280/1024 逐屏（首屏/About/Works/Contact/MENU/抽屉/悬停/筛选）验证通过 |
| 2026-12-10 | 按用户要求删除 About 左列三项量化指标（10+/20+/4）：移除 `About.astro` 的 metrics 渲染块与 import、spacer 的指标专用高度上限，清除 `site.ts` 中已无引用的 `metrics` 定义 |
| 2026-12-10 | 末屏 Contact 新增 banner 网格墙背景（参照用户 618 大促参考图）：构建时扫描 `public/media/banners/`，为空回退 `banners-demo/`（9 张由大促封面裁出的 2:1 横条）。9 排 × 双份图密铺、整墙 rotate(-3.5deg)、米色遮罩保证文字可读；三档 `@keyframes banner-drift-*` 26/32/29s 错峰左右往复，reduced-motion 停用。渲染走 `Media.astro`。新增第 9.1 节规范。check 0 错误 0 警告、build 通过；Chrome 1440×900 实测 108 tile、动画运行、文字清晰 |
| 2026-12-10 | 修复 banner 墙上下两角露米色底面：由「6 排固定宽 tile + 垂直居中」改为「9 排 `flex:1 1 0` 均分高度 + tile `height:100%`/`aspect-ratio:2/1` 自适应 + `inset:-18% -14%` 旋转 overscan」。Chrome 实测网格覆盖 -216~1117 / -235~1660，四角铺满、文字清晰 |
| 2026-12-10 | 修复末屏文字贴顶：banner 墙改写时 `<section id="contact">` 漏掉 `flex flex-col justify-center`，section 退化成 `display:block` 导致文字贴顶。补回后实测 display:flex / justify:center、文字块 top=254（900 视口）整体居中 |
| 2026-12-10 | 目录卡片悬停拼贴图改为用户指定的四张透明底作品拼贴（`hoven1~4_img.webp` 对应 01~04 板块），替换原「从 allProjects 动态取封面」。单图布局（原双列 grid 已删），透明底正确叠在红色 hover 底上。新增第 9.2 节；check 0/0/0、build 通过、Chrome 实测 4 图全加载正常 |
| 2026-12-10 | 应用户要求把目录悬停拼贴从 `fit="contain"`（缩小居中）改回 `fit="cover"`，四张图放大撑满卡片下半部方框，恢复上一版撑满观感。Chrome 1440×900 实测四图均撑满、无破图；文档标注切勿回退 contain |
| 2026-12-10 | 目录悬停拼贴改为「用户切正图、代码做倾斜」：新增 `.card-collage-inner`（`inset:-12%` overscan + 四张各 -8~-12deg 旋转与位移）。用户切图规格定为 1200×1600 3:4 竖版、内容铺满、四周留 11% 安全边。check 0 错、build 通过；Chrome 实测四角度生效、overflow:hidden 裁切正常、真实 hover opacity 0.26 |
| 2026-12-10 | **目录悬停拼贴定稿**：按用户要求撤销代码倾斜（`card-collage-inner` 包裹层与四条 rotate 规则全删），倾斜改由用户直接切在图里以省体积。切图定稿 **900×1200 3:4 透明底 WebP**、四周留 5% 安全边。用 900×1200 测试图在 1920/1440/1280 实测 cover 均撑满、主体四角完整、无露底；算出 3:4 裁切最均衡（1920 上下各 2.3%、1440/1280 左右各 3.0~3.1%），优于 4:5/7:10。check 0 错、build 通过 |
| 2026-12-10 | 目录悬停拼贴顶部渐隐遮罩由 `transparent 0%→#000 20%` 拉长为 `→40%`，弥散过渡更长更缓。Chrome 实测强制态（opacity 0.7）与真实 hover（opacity 0.26 + blur 6px）均生效、拼贴仍可辨；check 0 错、build 通过 |
| 2026-12-11 | 新增章节切换视差（用户选建议一+二）：`BaseLayout.astro` 用 WAAPI 在章节切换时让离场章淡出上移、入场章各层错位浮现+缩放淡入。只动内部 `[data-vp]` 层，不给 section 加 transform（保 About sticky 与停靠点）。四章标记 data-vp。check 0 错、build 通过；Chrome 1440×900 实测 mid 帧各层独立 transform/opacity、steady 帧回 transform:none、reduced-motion 跳过、6 个停靠点与滚轮翻页序列 0→900→1575 完全正常 |
| 2026-12-17 | **浏览速度方案一（渐进式加载）**：① 全局预取——`Media.astro` 新增 `prefetch` 属性，开启后非首屏图把 src 暂存 `data-prefetch-src`，`BaseLayout.astro` 用 `IntersectionObserver(rootMargin:400px)` 提前一屏换回 src，原生 loading=lazy 保留作兜底；仅 Contact banner（130 张）与 About 人物图开启，隐藏层（MenuOverlay）严禁开启（display:none 时 IO 不触发会永不加载）；补扫逻辑跳过无 src 的预取图避免误判降级。② 长图分段——新增 `scripts/split_long_images.py`，用逐行水平梯度找文字稀疏带作切点（切缝只落纯色/间隙，绝不横穿文字），把 32 张 h>2400 长图切成 151 段存 `public/media/__segments/`，生成 `src/data/longSegments.ts` 清单；`CaseDrawer.astro` 的 `renderLong`/`renderInlineLong` 改为按段渲染（每段 aspect-ratio 用原图像素撑高保证滚动条长度），首段立即加载、其余以手机滚动容器为 root 用 IO 每段懒加载，切项目/切图断开旧 observer，分段缺失回退整图。原图保留兜底。check 0/0/0、build 通过；Chrome 1920 实测 preloader 2.3s 内淡出、预取图首屏仅 1 张加载其余 pending、抽屉 6 段首屏 2 段加载滚动后增至 3 段、切下一张 4 段正常、切缝放大核对无切断文字、站点 0 错误（唯一 403 是 Astro dev-toolbar 脚本，生产无） |
| 2026-12-17 | **浏览速度方案二（首页加载页）**：新增 `src/components/Preloader.astro`，挂在 `BaseLayout` body 最前，米色底 + D-DIN「CHIZI」署名 + 进度条 + 百分比，只等 `img[fetchpriority=high]`（Hero priority 图）加载完成就淡出，1.8s 超时硬兜底（图片 load/error 都计数，绝不卡住用户）；`is:inline` 脚本兼容 DOM 解析前后两种时机，reduced-motion 下过渡压到 1ms |
