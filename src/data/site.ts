/** 全局基础信息、履历与标签——与 code_artifact.md 严格一致 */

export const site = {
  nameZh: '张驰',
  nameEn: 'ZHANG CHI',
  signature: 'Chizi',
  position: '品牌视觉 | 平面设计 | 视觉设计',
  phone: '18612752562',
  email: '438318407@qq.com',
  // 肖像：模板（code_artifact.md）指定 /media/portrait-about.webp，
  // 该素材是带透明底与卡通描边的真人照片（4501×3240），按模板路径引用。
  portrait: '/media/portrait-about.webp',
  footer: ['Work Compilation', '2026', 'Brand Visual \\ Graphic Design \\ Visual Design', 'Design by zhangchi'],
};

/** 个人简介正文（与 code_artifact.md 三段式一致，逐段渲染） */
export const intro = [
  '黑龙江科技大学视觉传达专业毕业，在互联网视觉和品牌设计这行干了十多年。京东金融、百度、什么值得买，一路设计与漂泊。',
  '618、双11这种大促的主视觉，别人压力山大，我扛得住——不是我胆子大，是方案够硬。赛事和品牌的整套VI，从零搭到线下落地，我也亲自盯过现场，毕竟设计不落地，等于白忙活。',
  '我这人有个"毛病"，见不得重复劳动。平时就琢磨怎么用工具提效：ComfyUI跑工作流、AI工具做视频都是日常，还用Code大模型自己写Figma插件。把重复的事交给代码，把时间留给创意，效率这事儿，真不是靠熬出来的。',
];

export const skills = [
  'Photoshop', 'Illustrator', 'Figma', 'Midjourney', 'Comfyui',
  'Claude Code', 'Html', 'Css', '即梦', '剪映',
];

export const hobbies = ['美食', '钢笔手绘', '阅读', '营养学', '烘焙'];

export interface Experience {
  period: string;
  company: string;
  location: string;
  title: string;
  /** 每条要点：label 为小标题（模板里「· xxx：」），text 为正文 */
  highlights: { label: string; text: string }[];
}

export const experiences: Experience[] = [
  {
    period: '2020.3 - 2026.10',
    company: '什么值得买',
    location: '北京',
    title: '资深视觉设计师',
    highlights: [
      { label: '大促与运营视觉', text: '参与历年 618、双 11 等 S 级大促及日常运营的全链路视觉设计。' },
      { label: '品牌VI与全场景延展', text: '担任"值得买精英挑战赛"主视觉设计师，从 0 到 1 搭建完整 VI 体系，并统筹线上线下传播物料的最终落地。' },
      { label: 'AI工作流与插件研发', text: '部署 ComfyUI 本地工作流提升视觉产出效率；结合大模型代码生成能力，独立研发 Figma 自动化插件，简化团队协作流程。' },
      { label: 'AI视频与跨界创作', text: '运用剪辑与 AI 视频生成技术，主导完成"品牌宣传 AI 视频""入职周年庆"等视频需求，推动创意高效落地。' },
    ],
  },
  {
    period: '2019.3 - 2020.2',
    company: '百度',
    location: '北京',
    title: '高级视觉设计师',
    highlights: [
      { label: '商业产品视觉把控', text: '主导"度城好物"等核心运营活动的视觉定调，持续推进百度商业产品体系的视觉迭代。' },
      { label: '垂类UI设计', text: '负责医美类行业模板的 UI 设计与视觉优化，提升 C 端体验与商业转化效果。' },
      { label: '高管演讲视觉呈现', text: '参与 2019 百度开发者大会，负责 CEO 李彦宏及副总裁李震宇核心演讲 Keynote 的视觉设计。' },
    ],
  },
  {
    period: '2015.11 - 2019.1',
    company: '京东金融',
    location: '北京',
    title: '高级创意设计师',
    highlights: [
      { label: '大促主视觉操盘', text: '负责 618、双 11、双 12、年货节等 S 级大促核心主视觉（KV）的推演与规范制定。' },
      { label: '产品UI与活动页面', text: '负责日常营销活动页面设计，以及京东金融相关产品线的 UI 设计与体验优化。' },
      { label: '项目统筹与外包品控', text: '对内协助设计师推进需求落地，对外沟通供应商并严格把控外包视觉质量，确保符合平台标准。' },
    ],
  },
  {
    period: '2014.8 - 2015.11',
    company: '时代光华',
    location: '北京',
    title: '视觉/UI设计师',
    highlights: [
      { label: '企业VI与线下物料', text: '完善企业 VI 视觉系统，负责合作杂志海报、CFFE 展位整体视觉、宣传物料及线下布展设计。' },
      { label: 'UI定制与代码落地', text: '承担"微助"App 个性化 UI 定制设计；负责大客户 PC 端登录页视觉设计，并独立完成 HTML 前端代码搭建。' },
    ],
  },
];
