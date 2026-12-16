/**
 * 唯一作品数据源。新增作品 = 在对应分类数组末尾追加一个对象 + 放素材，
 * 不碰任何组件。详见根目录 CLAUDE.md 第二部分第 7、9 节。
 * 项目名称与文案以 resume_content/code_artifact.md 为准（2026-12-11 更新版，27 个项目）。
 */

export interface CarouselSlide {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  caption?: string;
  /** 仅在轮播中把这一张塞进可拖动的手机壳浏览（如 BJ81 积木礼盒微信长图），
   *  不影响同项目其它图继续走普通轮播。 */
  phone?: boolean;
}

interface ProjectBase {
  id: string;              // 纯英文 slug
  index: string;           // 两位数字字符串
  categoryName: string;
  mediaBadge: string;
  title: string;
  subtitle: string;
  year: string;
  client: string;
  role: string;
  cover: string;           // 最终 webp 路径（缺失时 Media.astro 自动降级）
  summary: string;
  highlights: string[];
  techStack?: string[];
}

/** 手机模拟里的单页：头图视频 + 对应长图（项目 12 三个页面各带视频头图） */
export interface MockupPage {
  headerVideo: string;
  headerStill?: string;
  longImage: string;
}

export interface MobileMockup {
  headerVideo: string;
  headerPoster?: string;
  /** 长图列表：1 张直接铺满，多张在手机壳内做轮播 */
  longImages: string[];
  /** 多页面模式：每页独立视频头图 + 长图，切换圆点时同步切换视频（项目 12） */
  pages?: MockupPage[];
  caption?: string;
}

/** 01 视觉设计：手机模拟模式，必须 mobileMockup，禁止 slides */
export interface VisualProject extends ProjectBase {
  category: '01';
  stage?: 'mobile';
  mobileMockup: MobileMockup;
  slides?: never;
}

/** 02/03/04：混合轮播模式，必须 slides，禁止 mobileMockup */
export interface CarouselProject extends ProjectBase {
  category: '02' | '03' | '04';
  stage?: 'carousel';
  slides: CarouselSlide[];
  mobileMockup?: never;
}

/** 分类属 02/03/04 但强制用手机模拟舞台（如项目 19 电竞节线上活动） */
export interface MobileStageProject extends ProjectBase {
  category: '02' | '03' | '04';
  stage: 'mobile';
  mobileMockup: MobileMockup;
  slides?: never;
}

/** 判别联合：类型不匹配将在编译期直接报错 */
export type ProjectItem = VisualProject | CarouselProject | MobileStageProject;

/** 是否用手机模拟舞台：分类 01 或显式 stage:'mobile' */
export function isMobileStage(p: ProjectItem): p is VisualProject | MobileStageProject {
  return p.stage === 'mobile' || p.category === '01';
}

export interface CategoryMeta {
  code: '01' | '02' | '03' | '04';
  name: string;
  description: string;
  mode: 'mobile' | 'carousel';
}

/** 四大板块元数据——MENU 目录遮罩、筛选胶囊、队列切换共用 */
export const categories: CategoryMeta[] = [
  {
    code: '01',
    name: '视觉设计',
    description: '参与 618、双 11 等大型促销及日常运营的整体视觉，覆盖主视觉设计、多端页面与产品 UI 优化，全流程独立完成。',
    mode: 'mobile',
  },
  {
    code: '02',
    name: '品牌设计',
    description: '具备从 0 到 1 搭建及升级品牌 VI 的实战经验，独立负责过大型电竞赛事视觉、云栖大会展台设计，并参与百度开发者大会高管演讲的 Keynote 呈现。',
    mode: 'carousel',
  },
  {
    code: '03',
    name: '平面设计',
    description: '熟悉各类印刷物料制作，主导过展会展位搭建、企业文化海报、文创周边及环保包装，从设计稿到现场落地全程跟进。',
    mode: 'carousel',
  },
  {
    code: '04',
    name: 'AI研究',
    description: '持续探索 AI 工具提效，自建本地 ComfyUI 工作流实现批量抠图，制作过多部 AI 短片，并借助大模型代码生成能力开发 Figma 自动化插件。',
    mode: 'carousel',
  },
];

/* ------------------------------------------------------------------ */
/* 01 视觉设计（Mobile Mockup 模式）                                    */
/* ------------------------------------------------------------------ */
export const visualProjects: VisualProject[] = [
  {
    id: 'vis-baidu-ducheng',
    index: '01',
    category: '01',
    categoryName: '视觉设计',
    mediaBadge: '长图',
    title: '百度 · 度城好物 活动长图',
    subtitle: '百度时期设计的系列食品主题营销长图',
    year: '2019',
    client: '百度',
    role: '高级视觉设计师',
    cover: '/media/01-visual/01-cover.webp',
    summary: '在百度时期做的食品类活动长图。是比较常规的活动运营头图——按不同活动主题挑对应的主色调做整体设计，头部再把楼层里的主要商品露出来。不算多花哨，但该有的信息都在。',
    highlights: [
      '用色贴着主题走，把食品的「食用性」给突出出来。',
    ],
    mobileMockup: {
      headerVideo: '',
      longImages: [
        '/media/01-visual/01-long-page01.webp',
        '/media/01-visual/01-long-page02.webp',
        '/media/01-visual/01-long-page03.webp',
      ],
      caption: '提示：按住手机屏幕上下拖动浏览专题长图',
    },
  },
  {
    id: 'vis-jd-1111',
    index: '02',
    category: '01',
    categoryName: '视觉设计',
    mediaBadge: '长图',
    title: '京东金融 · 全民有钱节',
    subtitle: '京东金融时期设计的理财大促主题长图',
    year: '2017',
    client: '京东金融',
    role: '高级视觉设计师',
    cover: '/media/01-visual/02-cover.webp',
    summary: '京东金融「全民有钱节」期间的「男神/女神的金库」。同一个主题，做了男女两个版本，一套视觉拆成两套人设。',
    highlights: [
      '紧扣主题先把日常随处可见的「钱」做解构，沿用钱币的线条底纹，再按颜色分成男蓝、女粉两套，把当时请的品牌代言人分别叠到背景上。原本单一的视觉，这么一拆就多了变化，做到「千人千面」。',
    ],
    mobileMockup: {
      headerVideo: '',
      longImages: ['/media/01-visual/02-long-page.webp'],
      caption: '提示：按住手机屏幕上下拖动浏览专题长图',
    },
  },
  {
    id: 'vis-zdm-2025-1111',
    index: '03',
    category: '01',
    categoryName: '视觉设计',
    mediaBadge: '视频',
    title: '双11 值得买kv',
    subtitle: '什么值得买时期设计的大促头图动态视觉',
    year: '2025',
    client: '什么值得买',
    role: '资深视觉设计师 · 大促主视觉主导',
    cover: '/media/01-visual/03-cover.webp',
    summary: '双11活动视觉比稿，设计也从以往的静态设计图，改成了会动的视频头图。同样的画面动起来，大促看着就活了，也更好玩。',
    highlights: [
      '结合值得买 IP「张大妈」把大促气氛撑起来，再把购物袋拎出来当超级符号。前面的购物袋快切，也代表着选择值得买的人的多样性。同时把「值得买才是双11」这一主题里的「买」字固定成符号。',
    ],
    mobileMockup: {
      headerVideo: '/media/01-visual/03-header01.mp4',
      headerPoster: '/media/01-visual/03-header-poster.webp',
      longImages: [],
      caption: '提示：按住手机屏幕上下拖动浏览专题长图',
    },
  },
  {
    id: 'vis-100-homes',
    index: '04',
    category: '01',
    categoryName: '视觉设计',
    mediaBadge: '视频+长图',
    title: '什么值得买 · 看见100位值友的家',
    subtitle: '什么值得买时期设计的家居 IP 系列长图',
    year: '2025',
    client: '什么值得买',
    role: '资深视觉设计师',
    cover: '/media/01-visual/04-cover.webp',
    summary: '「看见100位值友的家」这个 IP 系列，围绕站内的居家类 KOL 展开，每月一次，每期一名主推 KOL。',
    highlights: [
      '围绕 IP 名字「看见100位值友的家」做了这个系列的开头，用从门外打开门、看向家内的感觉。这样做的好处有两点：一是紧扣主题「看见值友的家」，二是头图可以为合作的商家提供一个曝光位，方便后期售卖。',
    ],
    mobileMockup: {
      headerVideo: '/media/01-visual/04-header.mp4',
      headerPoster: '/media/01-visual/04-header-poster.webp',
      longImages: ['/media/01-visual/04-long-page.webp'],
      caption: '提示：按住手机屏幕上下拖动浏览专题长图',
    },
  },
  {
    id: 'vis-hot-carnival',
    index: '05',
    category: '01',
    categoryName: '视觉设计',
    mediaBadge: '视频+长图',
    title: '什么值得买 · Hot一夏 夏日狂欢季',
    subtitle: '什么值得买时期设计的夏季大促互动长图',
    year: '2025',
    client: '什么值得买',
    role: '资深视觉设计师',
    cover: '/media/01-visual/05-cover.webp',
    summary: '围绕兴趣做的一个夏日活动。楼层内根据不同兴趣和答题内容，给到对应的卡片，是一个玩法比较丰富的活动。',
    highlights: [
      '将兴趣融入达人，让代表人物带大家玩，分成五个话题、五个不同的人物代表，并用泡泡玛特的潮玩风格做出代表人物的卡通形象。结合时间轴，在不同时间点放出相应话题。',
    ],
    mobileMockup: {
      headerVideo: '/media/01-visual/05-header.mp4',
      headerPoster: '/media/01-visual/05-header-poster.webp',
      longImages: ['/media/01-visual/05-long-page.webp'],
      caption: '提示：按住手机屏幕上下拖动浏览专题长图',
    },
  },
  {
    id: 'vis-game-carnival',
    index: '06',
    category: '01',
    categoryName: '视觉设计',
    mediaBadge: '视频+长图',
    title: '什么值得买 · 装机就位 畅玩一夏',
    subtitle: '什么值得买时期设计的游戏硬件大促主题长图',
    year: '2025',
    client: '什么值得买',
    role: '资深视觉设计师',
    cover: '/media/01-visual/06-cover.webp',
    summary: '围绕游戏话题、促进用户发文的一个活动。',
    highlights: [
      '使用游戏相关元素进行设计，灵感源自蜘蛛侠踩着绿魔滑板的样子，将手柄拟人化后踩着显卡风扇飞在天上、楼层中间，玩的人和看的人都不落俗套。',
    ],
    mobileMockup: {
      headerVideo: '/media/01-visual/06-header.mp4',
      headerPoster: '/media/01-visual/06-header-poster.webp',
      longImages: ['/media/01-visual/06-long-page.webp'],
      caption: '提示：按住手机屏幕上下拖动浏览专题长图',
    },
  },
  {
    id: 'vis-food-guide',
    index: '07',
    category: '01',
    categoryName: '视觉设计',
    mediaBadge: '视频+长图',
    title: '什么值得买 · 我的美食向导',
    subtitle: '什么值得买时期设计的美食活动',
    year: '2025',
    client: '什么值得买',
    role: '资深视觉设计师',
    cover: '/media/01-visual/07-cover.webp',
    summary: '活动期间正值春节长假，活动以地方美食作为引子，展现过年期间年夜饭桌上的美食，提升长假期间用户的活跃度。',
    highlights: [
      '设计从美食出发，视角选择从食物正上方俯拍整道菜肴，突出美食的「色」。同时头部使用动态效果，不仅让活动不再单调，还能突出美食的多样性。',
    ],
    mobileMockup: {
      headerVideo: '/media/01-visual/07-header.mp4',
      headerPoster: '/media/01-visual/07-header-poster.webp',
      longImages: ['/media/01-visual/07-long-page.webp'],
      caption: '提示：按住手机屏幕上下拖动浏览专题长图',
    },
  },
  {
    id: 'vis-early-summer',
    index: '08',
    category: '01',
    categoryName: '视觉设计',
    mediaBadge: '视频+长图',
    title: '什么值得买 · 初夏微风季 旅行活动专题',
    subtitle: '什么值得买时期设计的旅行专题',
    year: '2025',
    client: '什么值得买',
    role: '资深视觉设计师',
    cover: '/media/01-visual/08-cover.webp',
    summary: '通过旅行这个兴趣点，做了这个征稿 IP「100个值旅目的地」，是想长期运营下去的一个 IP。',
    highlights: [
      '考虑到是旅行项目，首选真实场景进行设计，这样做的好处是增加用户的代入感。',
      '头图主推几个旅行目的地，增加目的地的曝光，同时也增加了一个服务品牌的曝光位。',
    ],
    mobileMockup: {
      headerVideo: '/media/01-visual/08-header.mp4',
      headerPoster: '/media/01-visual/08-header-poster.webp',
      longImages: ['/media/01-visual/08-long-page.webp'],
      caption: '提示：按住手机屏幕上下拖动浏览专题长图',
    },
  },
  {
    id: 'vis-fans-assembly',
    index: '09',
    category: '01',
    categoryName: '视觉设计',
    mediaBadge: '视频+长图',
    title: '什么值得买 · 球迷集结号 世界杯活动专题',
    subtitle: '什么值得买时期设计的世界杯专题活动',
    year: '2026',
    client: '什么值得买',
    role: '资深视觉设计师',
    cover: '/media/01-visual/09-cover.webp',
    summary: '世界杯期间没有 IP 授权，为了追上这个热点，做了这个足球专题，也是为了促进用户发文的一个活动。',
    highlights: [
      '由于没有「FIFA 2026」的授权，不能使用任何跟世界杯相关的字眼和视觉，唯一能用的只有足球，于是想到干脆把它包装成 90 年代像素足球游戏「热血足球」，像素风配世界杯元素，游戏化手法贯穿全篇。',
      '头图做了两段视频，通过点击触发下一段，播放一次后循环。代码方面是用 Gemini 实现的。',
    ],
    mobileMockup: {
      headerVideo: '/media/01-visual/09-header.mp4',
      headerPoster: '/media/01-visual/09-header-poster.webp',
      longImages: ['/media/01-visual/09-long-page.webp'],
      caption: '提示：按住手机屏幕上下拖动浏览专题长图',
    },
  },
  {
    id: 'vis-awe-2026',
    index: '10',
    category: '01',
    categoryName: '视觉设计',
    mediaBadge: '视频+长图',
    title: 'AWE2026 · 智居觉醒',
    subtitle: '中国家电及消费电子博览会 AWE2026 专题活动',
    year: '2026',
    client: '什么值得买 × AWE 中国家电及消费电子博览会',
    role: '资深视觉设计师',
    cover: '/media/01-visual/10-cover.webp',
    summary: 'AWE2026 这个我们也没有拿到任何授权，这次主要是和智能挂钩。借这个热门话题促进用户发文。',
    highlights: [
      '这次和智能化挂钩，所以使用了蓝紫科技感加机器人作为视觉锚点，把「智居觉醒」的主题立住；并且做了一个「点击开启进化」，把阅读变成参与动作，做了一个人与专题的小互动。',
    ],
    mobileMockup: {
      headerVideo: '/media/01-visual/10-header.mp4',
      longImages: ['/media/01-visual/10-long-page.webp'],
      caption: '提示：按住手机屏幕上下拖动浏览专题长图',
    },
  },
  {
    id: 'vis-newfun-festival',
    index: '11',
    category: '01',
    categoryName: '视觉设计',
    mediaBadge: '视频+长图',
    title: '新趣新品节 · 春日开新宝藏',
    subtitle: '什么值得买新品节活动专题',
    year: '2026',
    client: '什么值得买',
    role: '资深视觉设计师',
    cover: '/media/01-visual/11-cover.webp',
    summary: '借着「开春」这一契机，做了一个换新的专题，其中有品牌合作，多售卖给了品牌。把新品也包装成了寻宝玩法。',
    highlights: [
      '头部为了突出「找」宝藏，使用了放大镜在春日花丛中寻找「新品宝藏」。花这个符号通篇使用，作为超级符号，也用来承接不同品牌的内容。',
      '楼层也结合藏宝地图进行设计，并没有使用门票样式，而是设计成了每个阶段开放的分会场。',
    ],
    mobileMockup: {
      headerVideo: '/media/01-visual/11-header.mp4',
      longImages: ['/media/01-visual/11-long-page.webp'],
      caption: '提示：按住手机屏幕上下拖动浏览专题长图',
    },
  },
  {
    id: 'vis-home-possibilities',
    index: '12',
    category: '01',
    categoryName: '视觉设计',
    mediaBadge: '视频+长图',
    title: '家的一万种可能 · 系列活动',
    subtitle: '家居 IP 系列专题（三期：我家超有氧 / 我家超有料 / 我家越住越舒服）',
    year: '2025',
    client: '什么值得买',
    role: '资深视觉设计师',
    cover: '/media/01-visual/12-cover.webp',
    summary: '围绕家居 IP「家的一万种可能」，每期会有一个家居领域的 KOL 为用户推荐好的商品。',
    highlights: [
      '每期固定板块「万种好物、万种设计、万种空间、万种福利」，从设计上把楼层标题「万种」二字统一设计，并沿用到每一期。',
      '每期都有售卖，头图的动态呈现形式已经在前几期得到了印证，头图视频中加入合作商品已经成为惯例。',
    ],
    mobileMockup: {
      headerVideo: '/media/01-visual/12-header01.mp4',
      longImages: [
        '/media/01-visual/12-long-page01.webp',
        '/media/01-visual/12-long-page02.webp',
        '/media/01-visual/12-long-page03.webp',
      ],
      pages: [
        { headerVideo: '/media/01-visual/12-header01.mp4', longImage: '/media/01-visual/12-long-page01.webp' },
        { headerVideo: '/media/01-visual/12-header02.mp4', longImage: '/media/01-visual/12-long-page02.webp' },
        { headerVideo: '/media/01-visual/12-header03.mp4', longImage: '/media/01-visual/12-long-page03.webp' },
      ],
      caption: '提示：按住手机屏幕上下拖动浏览专题长图',
    },
  },
  {
    id: 'vis-horse-bloom',
    index: '13',
    category: '01',
    categoryName: '视觉设计',
    mediaBadge: '视频+长图',
    title: '马上生花',
    subtitle: '什么值得买「实测家漫谈」新春活动',
    year: '2026',
    client: '什么值得买 × 天猫',
    role: '资深视觉设计师',
    cover: '/media/01-visual/13-cover.webp',
    summary: '马年春节活动，结合主题「马上生花」，寓意未来一年有一个好的开始。',
    highlights: [
      '设计上用花作为主要呈现点，在页面内嵌入用 AI 做的小视频，视频主要描述了过年前的一些习俗。',
    ],
    mobileMockup: {
      headerVideo: '/media/01-visual/13-header.mp4',
      longImages: ['/media/01-visual/13-long-page.webp'],
      caption: '提示：按住手机屏幕上下拖动浏览专题长图',
    },
  },
  {
    id: 'vis-digital-newday',
    index: '14',
    category: '01',
    categoryName: '视觉设计',
    mediaBadge: '视频+长图',
    title: '数码发新日',
    subtitle: '2026 新机·新潮·新体验 数码新品专题',
    year: '2026',
    client: '什么值得买',
    role: '资深视觉设计师',
    cover: '/media/01-visual/14-cover.webp',
    summary: '围绕数码做的一个专题，主要是 8—9 月各大厂商集中发新品的时间点，借这波热点。',
    highlights: [
      '头图的新品轮播能随时换图，后期维护省事，不用反复改设计。楼层排布也做得灵活，迎合年轻化的市场。',
    ],
    mobileMockup: {
      headerVideo: '/media/01-visual/14-header.mp4',
      longImages: ['/media/01-visual/14-long-page.webp'],
      caption: '提示：按住手机屏幕上下拖动浏览专题长图',
    },
  },
  {
    id: 'vis-brand-pages',
    index: '15',
    category: '01',
    categoryName: '视觉设计',
    mediaBadge: '长图',
    title: '品牌品专页合集（4 个）',
    subtitle: '敷尔佳 / 凯迪仕 / COACH / 现代 品牌专区长图',
    year: '2026',
    client: '什么值得买',
    role: '资深视觉设计师',
    cover: '/media/01-visual/15-cover.webp',
    summary: '售卖给各个品牌方，专门为品牌方做的页面。需要结合值得买的 UI 设计语言，做出品牌方的感觉。',
    highlights: [
      '由于是长期高频类设计，所以将各个楼层模块化，方便其他品牌方的快速迭代。',
    ],
    mobileMockup: {
      headerVideo: '',
      longImages: [
        '/media/01-visual/15-long-page01.webp',
        '/media/01-visual/15-long-page02.webp',
        '/media/01-visual/15-long-page03.webp',
        '/media/01-visual/15-long-page04.webp',
      ],
      caption: '提示：按住手机屏幕上下拖动浏览专题长图',
    },
  },
  {
    id: 'vis-submission-pages',
    index: '16',
    category: '01',
    categoryName: '视觉设计',
    mediaBadge: '长图',
    title: '征稿页与榜单长图合集（5 个）',
    subtitle: '观赛征稿 / 流汗打卡 / 北京81共创 / 商业内容榜单 等',
    year: '2026',
    client: '什么值得买',
    role: '资深视觉设计师',
    cover: '/media/01-visual/16-cover.webp',
    summary: '一些征稿长图，主要是用来促进用户发文的征稿活动，一般与活动绑定，以及 UI 运营栏目。',
    highlights: [
      '将征稿活动模块化，方便反复调用；主要为文字排版，讲清楚规则更重要。',
      'UI 栏目页，将卡片模块化，并制作成 Figma 卡片模板，使用 AI 功能，让运营同学通过上传 Excel 文档批量更换卡片内容，提高人效。',
    ],
    mobileMockup: {
      headerVideo: '',
      longImages: [
        '/media/01-visual/16-long-page01.webp',
        '/media/01-visual/16-long-page02.webp',
        '/media/01-visual/16-long-page03.webp',
        '/media/01-visual/16-long-page04.webp',
        '/media/01-visual/16-long-page05.webp',
      ],
      caption: '提示：按住手机屏幕上下拖动浏览专题长图',
    },
  },
];

/* ------------------------------------------------------------------ */
/* 02 品牌设计（混合轮播模式）                                          */
/* ------------------------------------------------------------------ */
export const brandProjects: CarouselProject[] = [
  {
    id: 'brand-zef-vi',
    index: '17',
    category: '02',
    categoryName: '品牌设计',
    mediaBadge: 'VI + 视觉规范',
    title: '值得买科技电竞节（VI）',
    subtitle: '赛事品牌识别 × 视觉规范体系',
    year: '2025—2026',
    client: '什么值得买科技',
    role: '资深视觉设计师 · 赛事视觉主导',
    cover: '/media/02-brand/10-cover.webp',
    summary: '一个在北京举行的线下 CS2 电竞嘉年华，邀请 16 支战队进行比赛。需要一套完整、可落地的视觉指导，为以后线上线下活动提供明确的指引。',
    highlights: [
      '快速搭建 VI 的整体框架。由于时间紧张，和上级领导协调人手、分工合作，最终在 3 天内将整套 VI 体系搭建完成，并获得高层的认可。',
    ],
    slides: [
      { type: 'image', src: '/media/02-brand/10-slide-01.webp', caption: '01 / 电竞节主logo' },
      { type: 'image', src: '/media/02-brand/10-slide-02.webp', caption: '02 / 电竞节vi多页面展示' },
    ],
  },
  {
    id: 'brand-zef-offline',
    index: '18',
    category: '02',
    categoryName: '品牌设计',
    mediaBadge: '场馆 + 线下实拍',
    title: '值得买科技电竞节（线下活动）',
    subtitle: '场馆视觉 × 线下嘉年华落地',
    year: '2025—2026',
    client: '什么值得买科技',
    role: '资深视觉设计师 · 现场品控',
    cover: '/media/02-brand/11-cover.webp',
    summary: '我们作为主办方，联合「歆赛」完成此次活动的最终落地。主办方负责把控视觉规范，以及场地搭建和线下物料的视觉；「歆赛」负责落地，保证视觉的统一性。',
    highlights: [
      '跟进材质打样与现场搭建，确保设计的还原度',
    ],
    slides: [
      { type: 'image', src: '/media/02-brand/11-slide-01.webp', caption: '01 / 会场外视觉' },
      { type: 'image', src: '/media/02-brand/11-slide-02.webp', caption: '02 / 会场外挂旗' },
      { type: 'image', src: '/media/02-brand/11-slide-03.webp', caption: '03 / 赛事主舞台比赛进行中...' },
      { type: 'image', src: '/media/02-brand/11-slide-04.webp', caption: '04 / 赛事主舞台01' },
      { type: 'image', src: '/media/02-brand/11-slide-05.webp', caption: '05 / 赛事主舞台02' },
      { type: 'image', src: '/media/02-brand/11-slide-06.webp', caption: '06 / 赛事主舞台03' },
      { type: 'image', src: '/media/02-brand/11-slide-07.webp', caption: '07 / 赛事主舞台04' },
      { type: 'image', src: '/media/02-brand/11-slide-08.webp', caption: '08 / 赛事主舞台05' },
      { type: 'image', src: '/media/02-brand/11-slide-09.webp', caption: '09 / 赛事最终鸣谢' },
      { type: 'image', src: '/media/02-brand/11-slide-10.webp', caption: '10 / 嘉年华-值得买站位' },
      { type: 'image', src: '/media/02-brand/11-slide-11.webp', caption: '11 / 嘉年华活动现场01' },
      { type: 'image', src: '/media/02-brand/11-slide-12.webp', caption: '12 / 嘉年华活动现场02' },
      { type: 'image', src: '/media/02-brand/11-slide-13.webp', caption: '13 / 嘉年华大厅导视' },
      { type: 'image', src: '/media/02-brand/11-slide-14.webp', caption: '14 / 嘉年华停车场导视' },
      { type: 'image', src: '/media/02-brand/11-slide-15.webp', caption: '15 / 电竞节-战队介绍' },
      { type: 'image', src: '/media/02-brand/11-slide-16.webp', caption: '16 / 电竞节-赞助伙伴_2' },
      { type: 'image', src: '/media/02-brand/11-slide-17.webp', caption: '17 / 赞助伙伴-赤尾' },
      { type: 'image', src: '/media/02-brand/11-slide-18.webp', caption: '18 / 赞助伙伴-发发奇' },
      { type: 'image', src: '/media/02-brand/11-slide-19.webp', caption: '19 / 赞助伙伴-首农' },
      { type: 'image', src: '/media/02-brand/11-slide-20.webp', caption: '20 / 赞助伙伴-蚂蚁电竞' },
      { type: 'image', src: '/media/02-brand/11-slide-21.webp', caption: '21 / 赞助伙伴-西伯利亚' },
      { type: 'image', src: '/media/02-brand/11-slide-22.webp', caption: '22 / 赞助伙伴-拯救者' },
    ],
  },
  {
    id: 'brand-yunqi-2026',
    index: '20',
    category: '02',
    categoryName: '品牌设计',
    mediaBadge: '展台视觉',
    title: '2026 云栖大会',
    subtitle: '科技驱动消费进步 × 展位视觉',
    year: '2026',
    client: '值得买科技',
    role: '资深视觉设计师',
    cover: '/media/02-brand/13-cover.webp',
    summary: '2026 年 AI 融入工作后，工作与生活的联系越来越紧密。2026 年云栖大会，我司也受邀参加。',
    highlights: [
      '展位的空间及形式已经固定，我们只能在固定大小的位置做出相应内容，在有限空间内完成文字排版和设计。',
    ],
    slides: [
      { type: 'image', src: '/media/02-brand/13-slide-01.webp', caption: '01 / 云栖大会展墙视觉稿（650mm）' },
      { type: 'image', src: '/media/02-brand/13-slide-02.webp', caption: '02 / 展墙视觉稿（950mm）' },
      { type: 'image', src: '/media/02-brand/13-slide-03.webp', caption: '03 / 展台整体空间效果' },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* 02 品牌设计中的手机模拟特例（电竞节线上活动）                         */
/* 分类仍属 02，但按项目 01 方式用手机壳上下拖动浏览长图                 */
/* ------------------------------------------------------------------ */
export const mobileStageProjects: MobileStageProject[] = [
  {
    id: 'brand-zef-online',
    index: '19',
    category: '02',
    stage: 'mobile',
    categoryName: '品牌设计',
    mediaBadge: '视频+长图',
    title: '值得买科技电竞节（线上活动）',
    subtitle: '线上主会场 × 多端专题页面',
    year: '2025—2026',
    client: '什么值得买科技',
    role: '资深视觉设计师',
    cover: '/media/02-brand/12-cover.webp',
    summary: '根据 VI 的视觉规范，设计线上的全部宣传活动。',
    highlights: [
      '根据前期沟通，整体页面将会很长，再加上后期修改频繁，所以在设计时采用了纯色背景加模块化设计。这样把每个模块切开保存后，可以快速修改内容，又不破坏页面的整体性。后面的频繁修改也印证了这个做法的前瞻性，也方便其他同事配合完成。',
    ],
    mobileMockup: {
      headerVideo: '',
      longImages: [
        '/media/02-brand/12-slide-01.webp',
        '/media/02-brand/12-slide-02.webp',
        '/media/02-brand/12-slide-03.webp',
        '/media/02-brand/12-slide-04.webp',
        '/media/02-brand/12-slide-05.webp',
        '/media/02-brand/12-slide-08.webp',
        '/media/02-brand/12-slide-09.webp',
        '/media/02-brand/12-slide-10.webp',
      ],
      caption: '提示：按住手机屏幕上下拖动浏览专题长图',
    },
  },
];

/* ------------------------------------------------------------------ */
/* 03 平面设计（混合轮播模式）                                          */
/* ------------------------------------------------------------------ */
export const printProjects: CarouselProject[] = [
  {
    id: 'print-poker',
    index: '21',
    category: '03',
    categoryName: '平面设计',
    mediaBadge: '定制桌游 + 周边',
    title: '值得买 · 掼蛋扑克',
    subtitle: '定制扑克牌 × 发牌机与桌布周边',
    year: '2026',
    client: '什么值得买',
    role: '资深视觉设计师',
    cover: '/media/03-print/14-cover.webp',
    summary: '值得买针对特定客户定制的礼品玩具。',
    highlights: [
      '考虑到面向高端用户，设计上使用了黑金配色。黑色特种纸配上烫金工艺，显得高端，而且长时间使用也不会刺眼。专用的游戏桌布用了黑色暗金配色，符合整体设计语言，长时间使用眼睛也不会过度劳累。',
    ],
    slides: [
      { type: 'image', src: '/media/03-print/14-slide-01.webp', caption: '01 / 场景效果图' },
      { type: 'image', src: '/media/03-print/14-slide-02.webp', caption: '02 / 惯蛋专用桌布' },
      { type: 'image', src: '/media/03-print/14-slide-03.webp', caption: '03 / 惯蛋专用发牌机' },
      { type: 'image', src: '/media/03-print/14-slide-04.webp', caption: '04 / 惯蛋计分牌' },
      { type: 'image', src: '/media/03-print/14-slide-05.webp', caption: '05 / 惯蛋扑克盒' },
      { type: 'image', src: '/media/03-print/14-slide-06.webp', caption: '06 / 惯蛋扑克背面' },
    ],
  },
  {
    id: 'print-bj81',
    index: '22',
    category: '03',
    categoryName: '平面设计',
    mediaBadge: '臂章 + 刺绣物料',
    title: 'BJ81 · 臂章',
    subtitle: '军旅风格臂章 × 多工艺物料落地',
    year: '2025',
    client: '北京81',
    role: '资深视觉设计师',
    cover: '/media/03-print/15-cover.webp',
    summary: 'BJ81 以「BIP（Build in Public）共创造车模式」为造车理念，从研发到测试全过程公开，这个臂章是为了给每个阶段做的纪念品。也为 BJ81 做了这个像素积木礼盒，起因是当时拼豆风靡一时，借着热点做了这个像素画的积木礼盒。',
    highlights: [
      '接到需求后，首先了解这种魔术贴的工艺，发现有夜光滴胶工艺。再加上臂章是为户外越野设计的，与夜光的特质完美契合。考虑到实用性，强力推荐给需求方做了这样一款臂章。',
    ],
    slides: [
      { type: 'image', src: '/media/03-print/15-slide-01.webp', caption: '01 /BJ81 2.0 共创版刺绣臂章 效果图' },
      { type: 'image', src: '/media/03-print/15-slide-02.webp', caption: '02 / BJ81 于极寒见可靠 pvc臂章 效果图' },
      { type: 'image', src: '/media/03-print/15-slide-03.webp', caption: '03 / BJ81 于极寒见可靠 刺绣臂章 效果图' },
      { type: 'image', src: '/media/03-print/15-slide-04.webp', caption: '04 / BJ81 于极寒见可靠 pvc臂章-夜光 效果图' },
      { type: 'image', src: '/media/03-print/15-slide-05.webp', caption: '05 / BJ81 2.0 共创版刺绣臂章 上身效果图' },
      { type: 'image', src: '/media/03-print/15-slide-06.webp', caption: '06 / BJ81 于极寒见可靠 pvc臂章-夜光 上身效果图' },
      { type: 'image', src: '/media/03-print/15-slide-07.webp', caption: '07 / BJ81 积木礼盒微信长图', phone: true },
      { type: 'image', src: '/media/03-print/15-slide-08.webp', caption: '08 / BJ81 积木礼盒' },
    ],
  },
  {
    id: 'print-eco-package',
    index: '23',
    category: '03',
    categoryName: '平面设计',
    mediaBadge: '环保礼盒 + 周边',
    title: '值得买 · 环保包装',
    subtitle: '统一矢量线稿 × 多材质文创周边',
    year: '2026',
    client: '什么值得买',
    role: '资深视觉设计师 · 包装与打样跟进',
    cover: '/media/03-print/16-cover.webp',
    summary: '为响应世界环境日，公司做了一套以环保为主题的周边礼品，还有 Logo 和其他周边。',
    highlights: [
      '首先将值得买的 Logo 与「地球」相结合，做成主体插画。考虑到整套周边的不同材质和实用性，我将设计定位为矢量线条画，让「值地球」处在中间 C 位，四周围绕各种环保元素作为点缀。这种矢量线性插画，既能保持视觉的统一性，也能兼容各种材质的载体。',
      '封面上做了一只飞翔的小鸟，和包装上的绳子做了一个小小的联动，拎起来的时候就像小鸟在天空中飞翔一样。',
      '丰台区消费的 Logo，使用「丰台区、宛平城、世界花卉大观园、购物」四个元素相结合设计而成。',
    ],
    slides: [
      { type: 'image', src: '/media/03-print/16-slide-01.webp', caption: '01 / 环保礼盒' },
      { type: 'image', src: '/media/03-print/16-slide-02.webp', caption: '02 / 定制保温杯' },
      { type: 'image', src: '/media/03-print/16-slide-03.webp', caption: '03 / 商务双肩包' },
      { type: 'image', src: '/media/03-print/16-slide-04.webp', caption: '04 / 商务鼠标垫' },
      { type: 'image', src: '/media/03-print/16-slide-05.webp', caption: '05 / 礼品-会议宝包转' },
      { type: 'image', src: '/media/03-print/16-slide-06.webp', caption: '06 / 精彩消费在丰台' },
    ],
  },
  {
    id: 'print-values-poster',
    index: '24',
    category: '03',
    categoryName: '平面设计',
    mediaBadge: '海报 + 职场挂旗',
    title: '职场挂旗 / 价值观海报',
    subtitle: 'IP 角色场景化 × 企业价值观视觉',
    year: '2025',
    client: '什么值得买科技',
    role: '资深视觉设计师',
    cover: '/media/03-print/17-cover.webp',
    summary: '618 期间结合兴趣做的几版海报；根据企业价值观，结合「值得买 IP-张大妈」做出职场海报。',
    highlights: [
      '简单的文字排版结合 AI 生成的兴趣场景图，完成设计框架的搭建。',
      '用 AI 生成「张大妈」的不同动作，结合价值观做了此次设计，并加入蓝红配色作为底色，让画面年轻化又不失科技感。',
    ],
    slides: [
      { type: 'image', src: '/media/03-print/18-slide-01.webp', caption: '01 / 创新驱动主题海报' },
      { type: 'image', src: '/media/03-print/18-slide-02.webp', caption: '02 / 求实务实主题海报' },
      { type: 'image', src: '/media/03-print/18-slide-03.webp', caption: '03 / 极客精神主题海报' },
      { type: 'image', src: '/media/03-print/18-slide-04.webp', caption: '04 / 理想主义主题海报' },
      { type: 'image', src: '/media/03-print/18-slide-05.webp', caption: '05 / 企业文化主题海报' },
      { type: 'image', src: '/media/03-print/18-slide-06.webp', caption: '06 / 618期间职场挂旗——电脑爱好者' },
      { type: 'image', src: '/media/03-print/18-slide-07.webp', caption: '07 / 618期间职场挂旗——轻户外' },
      { type: 'image', src: '/media/03-print/18-slide-08.webp', caption: '08 / 618期间职场挂旗——时尚趋势' },
      { type: 'image', src: '/media/03-print/18-slide-09.webp', caption: '09 / 618期间职场挂旗——轻户外2' },
      { type: 'image', src: '/media/03-print/18-slide-10.webp', caption: '10 / 618期间职场挂旗——科学养宠' },
      { type: 'image', src: '/media/03-print/18-slide-11.webp', caption: '11 / 618期间职场挂旗——软装搭配' },
      { type: 'image', src: '/media/03-print/18-slide-15.webp', caption: '12 / 职场实拍图' },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* 04 AI研究（混合轮播模式）                                            */
/* ------------------------------------------------------------------ */
export const aiProjects: CarouselProject[] = [
  {
    id: 'ai-comfyui',
    index: '25',
    category: '04',
    categoryName: 'AI研究',
    mediaBadge: 'AI 工作流',
    title: 'Comfyui · 批量抠图工作流',
    subtitle: '本地节点流批量抠图 × 标准化输出',
    year: '2026',
    client: '个人研究与商业提效',
    role: '工作流搭建与工具开发',
    cover: '/media/04-ai/18-cover.webp',
    summary: '值得买 App 更新分类导航的小图标，以往需要耗费全组 20 人、每人分几个集体抠图完成。有了 AI 后就不一样了。',
    highlights: [
      '研究搭建了 ComfyUI 工作流，把繁琐的抠图、换背景，把抠好的图放进指定大小的安全区内，最后再压缩体积，只需要 10 分钟左右就可以完成，大大提升了机械性工作的效率。',
    ],
    slides: [
      { type: 'image', src: '/media/04-ai/19-slide-01.webp', caption: '01 / ComfyUI 节点工作流界面' },
      { type: 'image', src: '/media/04-ai/19-slide-02.webp', caption: '02 / AI 生成概念视觉' },
    ],
  },
  {
    id: 'ai-brand-film',
    index: '26',
    category: '04',
    categoryName: 'AI研究',
    mediaBadge: '品牌视频',
    title: '品牌宣传长视频',
    subtitle: '品牌影像 × 动态视觉叙事',
    year: '2026',
    client: '什么值得买科技',
    role: '导演 / 视觉设计',
    cover: '/media/04-ai/19-cover.webp',
    summary: '在发布会前放映的一段宣传片，老板们希望每次放映的都不一样，需要我们快速做出一个可以使用的宣传视频。',
    highlights: [
      '借助 AI 生视频的能力，加上剪辑和场景设计，完成了这次的视频创作任务。实际也是 3 人分工，最终通过剪辑、配音和字幕交付。',
    ],
    slides: [
      { type: 'video', src: '/media/04-ai/20-slide-01.mp4', poster: '/media/04-ai/20-slide-01-poster.webp', caption: '品牌宣传片' },
    ],
  },
  {
    id: 'ai-anniversary-film',
    index: '27',
    category: '04',
    categoryName: 'AI研究',
    mediaBadge: '短视频系列',
    title: '司龄短视频',
    subtitle: '周年纪念 × 3D 角色动态短片',
    year: '2025',
    client: '什么值得买科技',
    role: '导演 / 视觉设计',
    cover: '/media/04-ai/20-cover.webp',
    summary: '公司在成立 18 周年之际，为每位同事发布了相应的司龄视频。统一的开篇，加上 AI 生成的不同内容、相同结构的视频。',
    highlights: [
      '统一定出版式，后续分工给其他设计师用 AI 生成视频，保持视觉和结构上的统一。',
    ],
    slides: [
      { type: 'video', src: '/media/04-ai/21-slide-01.mp4', poster: '/media/04-ai/21-slide-01-poster.webp', caption: '01 / 1周年司龄短视频' },
      { type: 'video', src: '/media/04-ai/21-slide-02.mp4', poster: '/media/04-ai/21-slide-02-poster.webp', caption: '02 / 2周年司龄短视频' },
      { type: 'video', src: '/media/04-ai/21-slide-03.mp4', poster: '/media/04-ai/21-slide-03-poster.webp', caption: '03 / 3周年司龄短视频' },
      { type: 'video', src: '/media/04-ai/21-slide-04.mp4', poster: '/media/04-ai/21-slide-04-poster.webp', caption: '04 / 4周年司龄短视频' },
      { type: 'video', src: '/media/04-ai/21-slide-05.mp4', poster: '/media/04-ai/21-slide-05-poster.webp', caption: '05 / 5周年司龄短视频' },
      { type: 'video', src: '/media/04-ai/21-slide-06.mp4', poster: '/media/04-ai/21-slide-06-poster.webp', caption: '06 / 6周年司龄短视频' },
      { type: 'video', src: '/media/04-ai/21-slide-07.mp4', poster: '/media/04-ai/21-slide-07-poster.webp', caption: '07 / 7周年司龄短视频' },
      { type: 'video', src: '/media/04-ai/21-slide-08.mp4', poster: '/media/04-ai/21-slide-08-poster.webp', caption: '08 / 8周年司龄短视频' },
      { type: 'video', src: '/media/04-ai/21-slide-09.mp4', poster: '/media/04-ai/21-slide-09-poster.webp', caption: '09 / 9周年司龄短视频' },
      { type: 'video', src: '/media/04-ai/21-slide-10.mp4', poster: '/media/04-ai/21-slide-10-poster.webp', caption: '10 / 10周年司龄短视频' },
      { type: 'video', src: '/media/04-ai/21-slide-11.mp4', poster: '/media/04-ai/21-slide-11-poster.webp', caption: '11 / 11周年司龄短视频' },
      { type: 'video', src: '/media/04-ai/21-slide-12.mp4', poster: '/media/04-ai/21-slide-12-poster.webp', caption: '12 / 12周年司龄短视频' },
      { type: 'video', src: '/media/04-ai/21-slide-13.mp4', poster: '/media/04-ai/21-slide-13-poster.webp', caption: '13 / 13周年司龄短视频' },
      { type: 'video', src: '/media/04-ai/21-slide-14.mp4', poster: '/media/04-ai/21-slide-14-poster.webp', caption: '14 / 14周年司龄短视频' },
      { type: 'video', src: '/media/04-ai/21-slide-15.mp4', poster: '/media/04-ai/21-slide-15-poster.webp', caption: '15 / 15周年司龄短视频' },
      { type: 'video', src: '/media/04-ai/21-slide-16.mp4', poster: '/media/04-ai/21-slide-16-poster.webp', caption: '16 / 16周年司龄短视频' },
      { type: 'video', src: '/media/04-ai/21-slide-17.mp4', poster: '/media/04-ai/21-slide-17-poster.webp', caption: '17 / 17周年司龄短视频' },
      { type: 'video', src: '/media/04-ai/21-slide-18.mp4', poster: '/media/04-ai/21-slide-18-poster.webp', caption: '18 / 18周年司龄短视频' },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* 介质微标：由 code_artifact.md 的「介质微标」字段驱动展示             */
/* ------------------------------------------------------------------ */
export type MediaKind = 'long' | 'video' | 'both' | 'other';

/** 统一解析微标文字，避免各组件各自判断「视频 + 长图 / 视频+长图 / 长图+视频」。 */
export function mediaKindOf(badge: string): MediaKind {
  const key = badge.replace(/\s/g, '');
  if (key === '长图') return 'long';
  if (key === '视频') return 'video';
  if (key === '视频+长图' || key === '长图+视频') return 'both';
  return 'other';
}

/** 微标前缀图形：长图▤ / 视频▶ / 两者▶▤，其余为圆点。 */
export function mediaBadgeIcon(kind: MediaKind): string {
  if (kind === 'long') return '▤';
  if (kind === 'video') return '▶';
  if (kind === 'both') return '▶▤';
  return '·';
}

/** 全部作品（按 index 排序，供列表与队列使用） */
export const allProjects: ProjectItem[] = [
  ...visualProjects,
  ...brandProjects,
  ...mobileStageProjects,
  ...printProjects,
  ...aiProjects,
].sort((a, b) => Number(a.index) - Number(b.index));

/** 按分类取作品队列 */
export function getProjectsByCategory(code: CategoryMeta['code']): ProjectItem[] {
  return allProjects.filter((p) => p.category === code);
}
