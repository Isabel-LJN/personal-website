import type { Locale } from "@/i18n/config";
import type { KnowledgeCategorySlug } from "@/lib/knowledge";

export interface KnowledgeCallout {
  id: string;
  badge: string;
  title: string;
  body: string;
  accent: string;
}

export interface KnowledgeArticle {
  slug: string;
  title: string;
  excerpt: string;
  readMinutes: number;
  intro: string;
  sections: {
    heading: string;
    body: string;
  }[];
  callouts?: KnowledgeCallout[];
  takeaway: string;
}

export interface KnowledgeCategoryMeta {
  slug: KnowledgeCategorySlug;
  label: string;
  description: string;
  accent: string;
}

type KnowledgeContent = {
  categories: KnowledgeCategoryMeta[];
  articles: Record<KnowledgeCategorySlug, KnowledgeArticle[]>;
};

export type { KnowledgeContent };

const zh: KnowledgeContent = {
  categories: [
    {
      slug: "app",
      label: "App",
      description: "流程、原型、UI；网站与前端。",
      accent: "#3d6b5a",
    },
    {
      slug: "ai",
      label: "AI",
      description: "工具、Vibe Coding 与工作流。",
      accent: "#2e6bff",
    },
    {
      slug: "life",
      label: "Life",
      description: "生活、想法与个人感受。",
      accent: "#d55559",
    },
  ],
  articles: {
    app: [
      {
        slug: "app-making",
        title: "怎么做一款 App",
        excerpt: "先看整条流程：需求 → 原型 → UI → 开发上线。细节分篇展开。",
        readMinutes: 5,
        intro:
          "做 App 不是「想到功能就写代码」。建议先认清整条流程，再按步骤深入。流程里的两步——**原型设计**、**UI 设计**——后面各有专篇，带工具和网址。",
        sections: [
          {
            heading: "整条流程在做什么",
            body:
              "1. **需求**：谁在用、卡住什么、希望完成什么动作；本期做 / 不做写清楚。\n2. **原型设计**：用线框把主路径点通，先不管好不好看。详见 [[app/prototype-design|原型设计]]。\n3. **UI 设计**：定视觉、组件、图标，并参考别的 App。详见 [[app/ui-design|UI 设计]]。\n4. **开发 / 上线**：小步交付，真机验证，用反馈继续改。",
          },
          {
            heading: "为什么原型和 UI 要分开",
            body:
              "原型回答「流程通不通」；UI 回答「看起来对不对」。混在一起容易一上来抠像素，主路径还没跑通。先流程，后视觉，返工更少。",
          },
          {
            heading: "开发时记住什么",
            body:
              "按主路径拆里程碑：核心闭环能跑，再补次要功能。尽早真机测（手势、键盘、弱网）。发布前检查隐私说明、权限文案与基础稳定性。第一版是起点，不是终点。",
          },
        ],
        callouts: [
          {
            id: "need",
            badge: "01",
            title: "需求",
            body: "谁、场景、目标动作；本期做 / 不做写清楚。",
            accent: "#3d6b5a",
          },
          {
            id: "proto",
            badge: "02",
            title: "原型",
            body: "主路径可点通，再补空状态与异常。",
            accent: "#2e6bff",
          },
          {
            id: "design",
            badge: "03",
            title: "UI 设计",
            body: "视觉、组件、图标；可参考别的 App。",
            accent: "#4a6fa5",
          },
          {
            id: "ship",
            badge: "04",
            title: "开发 / 上线",
            body: "小步交付，真机验证，用反馈继续改。",
            accent: "#d55559",
          },
        ],
        takeaway:
          "先认流程，再下钻：原型一篇、UI 一篇——别把线框和视觉绑成一步。",
      },
      {
        slug: "prototype-design",
        title: "原型设计",
        excerpt: "流程第一步：把主路径画出来、点得通；附常用工具与网址。",
        readMinutes: 6,
        intro:
          "原型设计是做 App 流程里的**第一步深挖**。目标只有一个：让人能顺着主路径点一遍，确认逻辑成立。好看留给 [[app/ui-design|UI 设计]]。",
        sections: [
          {
            heading: "原型要解决什么",
            body:
              "串清主路径：打开 App → 找到内容 → 完成关键动作 → 得到反馈。再补异常：空状态、失败、权限被拒。低保真即可——灰框、占位文字都够用。能给真人点一遍，比自己脑内预演可靠。",
          },
          {
            heading: "怎么做",
            body:
              "1. 先写步骤清单（比直接画页面更不容易漏）。\n2. 每屏只放结构：标题区、列表、主按钮位置。\n3. 用热区连起来，形成可点击流程。\n4. 找一个人按任务走一遍，记下卡点再改。",
          },
          {
            heading: "常用工具与网址",
            body:
              "- Figma：https://www.figma.com\n- FigJam：https://www.figma.com/figjam/\n- Miro：https://miro.com\n- Whimsical：https://whimsical.com\n- Penpot：https://penpot.app",
          },
        ],
        takeaway:
          "原型只问「通不通」；工具任选一个用熟即可，Figma / FigJam 够覆盖大多数场景。",
      },
      {
        slug: "ui-design",
        title: "UI 设计",
        excerpt:
          "视觉、组件、App 图标；以及看别人 App、找 icon 的网址。",
        readMinutes: 7,
        intro:
          "UI 设计在原型之后：流程已通，再谈**看起来对不对、用起来顺不顺**。包括界面样式、组件、App 图标，以及去哪里看参考、找资源。",
        sections: [
          {
            heading: "UI 要定什么",
            body:
              "字号层级、间距节奏、主色与强调色；按钮、列表、输入框等基础组件先统一，再铺各页。同一屏强调色只服务一件最重要的事。交互上补齐：按压、加载、成功 / 失败；空、少、错、满等状态也要画到。",
          },
          {
            heading: "App 图标",
            body:
              "图标是桌面上的第一印象：形状简洁、缩到小尺寸仍可辨、避免细线糊成一团。做多尺寸导出（含商店所需规格）。可先用现成图标集起步，再按品牌微调。\n\n图标资源：\n- Lucide：https://lucide.dev/icons\n- Phosphor Icons：https://phosphoricons.com\n- Tabler Icons：https://tabler.io/icons\n- SF Symbols：https://developer.apple.com/sf-symbols/\n- Iconoir：https://iconoir.com\n- Heroicons：https://heroicons.com",
          },
          {
            heading: "看其他 App（参考网址）",
            body:
              "卡住版式或流程时，先看真实产品怎么做，再决定抄结构还是另找方案：\n- Mobbin：https://mobbin.com\n- Refero：https://refero.design\n- Pttrns：https://www.pttrns.com\n- Screenlane：https://screenlane.com\n- Dribbble：https://dribbble.com\n- Behance：https://www.behance.net",
          },
          {
            heading: "UI 设计常用工具",
            body:
              "- Figma：https://www.figma.com\n- Penpot：https://penpot.app\n- Google Fonts：https://fonts.google.com\n- unDraw：https://undraw.co\n- Storyset：https://storyset.com",
          },
        ],
        takeaway:
          "UI 管视觉与组件；图标和参考站用来加速，但最终要收敛到你自己的层级与品牌。",
      },
      {
        slug: "web-frontend",
        title: "Web：网站、网页设计与前端",
        excerpt:
          "个人站、落地页与前端开发——和 App 共用设计思维，交付形态不同。",
        readMinutes: 7,
        intro:
          "Web 覆盖**网站与网页设计、个人网站、前端开发**。设计原则与 App 相通（层级、节奏、反馈），但还要多考虑：响应式、可访问性、加载性能，以及「打开链接就能用」的分发方式。",
        sections: [
          {
            heading: "网站要先定类型",
            body:
              "个人站 / 作品集：讲清你是谁、做过什么、如何联系。产品落地页：一屏讲价值，一处主 CTA。内容站 / 文档站：导航清晰、阅读舒适。先选类型，再选信息架构，避免一页塞进所有角色的需求。",
          },
          {
            heading: "网页设计要点",
            body:
              "桌面与手机都要可读：字号、行宽、触控目标。首屏只做一件事（品牌 + 一句主张 + 一个行动）。图片与字体注意体积；优先系统可读的排版，再谈装饰。深色/浅色若都要支持，从一开始用 CSS 变量会省事。",
          },
          {
            heading: "个人网站怎么起步",
            body:
              "最小可行：首页（介绍）+ 作品或探索入口 + 联系方式。技术上可用 **Next.js / Astro** 等静态或半静态方案，部署到 Vercel / Cloudflare。域名与基础 SEO（标题、描述、可读 URL）早点设好。内容比框架重要——先有真实项目与文字，再优化动效。",
          },
          {
            heading: "前端开发节奏",
            body:
              "组件化：按钮、标题、列表等抽成可复用单元。语义化 HTML + 合理的 heading 层级，利于无障碍与 SEO。先保证核心路径可用，再加动效与细节。和设计对齐 token（色、字号、圆角），比逐像素对照更可持续。",
          },
        ],
        callouts: [
          {
            id: "site",
            badge: "01",
            title: "网站",
            body: "先定类型与信息架构，再铺页面与视觉。",
            accent: "#3d6b5a",
          },
          {
            id: "fe",
            badge: "02",
            title: "前端",
            body: "组件、性能、可访问性——打开就能用。",
            accent: "#2e6bff",
          },
        ],
        takeaway:
          "Web 是「链接即产品」：设计要想清楚打开后的第一眼，前端要保证在真实网络与设备上站得住。",
      },
    ],
    ai: [
      {
        slug: "ai-tools",
        title: "AI 工具",
        excerpt:
          "聊天、写作、设计、编程——按场景选工具，比追新模型名单更重要。",
        readMinutes: 6,
        intro:
          "AI 工具已经从「好玩」变成日常基础设施。与其收藏一百个站点，不如按**你真正重复做的事**分类：想清楚、写出来、做出来、检查一遍。",
        sections: [
          {
            heading: "对话与思考",
            body:
              "通用对话（ChatGPT、Claude、Gemini 等）适合：拆问题、列大纲、对比方案、解释概念。用法关键不在「问得炫」，而在**给上下文**：你的目标、约束、已有材料、期望输出格式。同一问题可以要求「先问我三个澄清问题再答」。",
          },
          {
            heading: "写作与内容",
            body:
              "用来起稿、改语气、压缩篇幅、生成多版标题。保留你的判断：事实核验、品牌语气、是否该发，仍由人决定。长文建议「人写骨架 → AI 扩写/润色 → 人定稿」，比整篇代写更稳。",
          },
          {
            heading: "设计与多媒体",
            body:
              "文生图、去背、粗略排版可加速情绪板与占位图；正式品牌物料仍要统一规范。UI 上可用 AI 辅助生成变体，但层级与可访问性需人工过目。",
          },
          {
            heading: "编程辅助",
            body:
              "补全、解释报错、写测试草稿、重构建议——把 AI 当结对程序员。仓库规则、类型检查与评审不能省。更完整的「用自然语言驱动改代码」见 [[ai/vibe-coding|Vibe Coding]]。",
          },
        ],
        takeaway:
          "工具按场景选；输入给足上下文，输出必须过你的判断——AI 加速，人不卸责。",
      },
      {
        slug: "vibe-coding",
        title: "Vibe Coding",
        excerpt:
          "用自然语言和 AI 一起写软件：快，但需要边界、验证与品味。",
        readMinutes: 7,
        intro:
          "**Vibe Coding** 大致指：你用自然语言描述意图，AI 生成或修改代码，你在编辑器里持续对话、试错、收紧方向。它很适合探索与小工具，但要把「感觉对了」和「真的对了」分开。",
        sections: [
          {
            heading: "它适合什么",
            body:
              "原型验证、个人工具、样板页面、把模糊想法变成可点的界面。当你方向还不定时，Vibe Coding 能快速给出可讨论的实体，比空白文件友好。",
          },
          {
            heading: "怎么问更有效",
            body:
              "说明**技术栈与约束**（框架、目录约定、不要引入的库）。一次只推进一个目标：「先做列表页空状态」，而不是「顺便把整个后台做完」。贴上相关文件或错误日志，比空泛说「修一下」有效。",
          },
          {
            heading: "必须自己守住的边界",
            body:
              "敏感信息别塞进提示词；关键逻辑要读懂再合并；提交前跑测试与类型检查。AI 会自信地写出过时 API 或虚假函数——**跑起来、搜文档、看 diff** 是基本功。",
          },
          {
            heading: "品味仍在你这边",
            body:
              "命名、信息架构、交互分寸、是否过度抽象——这些决定产品气质。Vibe Coding 加速实现，不替代你对「该做成什么样」的判断。更系统的日常串法见 [[ai/ai-workflow|AI 工作流]]。",
          },
        ],
        callouts: [
          {
            id: "fast",
            badge: "01",
            title: "起草",
            body: "用对话把模糊需求变成可运行的草稿。",
            accent: "#2e6bff",
          },
          {
            id: "true",
            badge: "02",
            title: "验证",
            body: "跑通、读 diff、守约束——感觉对 ≠ 正确。",
            accent: "#d55559",
          },
        ],
        takeaway:
          "Vibe Coding 是加速器：你负责方向与验收，AI 负责起草与迭代。",
      },
      {
        slug: "ai-workflow",
        title: "AI 工作流",
        excerpt:
          "把 AI 嵌进调研、起草、实现与质检——可重复的一套节奏。",
        readMinutes: 6,
        intro:
          "单次聊天很爽，**可重复的工作流**才省时间。目标是：同一类任务有固定步骤，AI 出现在该出现的环节，人卡在该做判断的节点。",
        sections: [
          {
            heading: "调研：先收窄，再展开",
            body:
              "先让 AI 列出问题框架与信息缺口，再决定搜什么、读什么。把来源与结论分开记，避免把模型的总结当成一手事实。",
          },
          {
            heading: "起草：骨架由人，血肉可协作",
            body:
              "PRD、设计说明、邮件、提交说明——人先写目标与要点，再让 AI 补全结构或改语气。版本之间保留你的「决定记录」，方便回溯为什么这样选。",
          },
          {
            heading: "实现：小任务循环",
            body:
              "拆成可验证的小步：生成 → 运行 → 看结果 → 再提示。搭配 [[ai/vibe-coding|Vibe Coding]] 时，仓库里放简短规则（目录、风格、禁止事项）能显著减少跑偏。",
          },
          {
            heading: "质检：专门开一轮「找茬」",
            body:
              "让 AI 扮演审查者：列风险、缺状态、含糊文案、安全与隐私点。人做最终取舍。重要对外内容再过人眼与事实核对——工作流的最后一公里别自动化掉。",
          },
        ],
        takeaway:
          "好工作流 = 固定节奏 + 明确人机分工；AI 负责加速，人负责目标与对错。",
      },
    ],
    life: [
      {
        slug: "living",
        title: "生活",
        excerpt: "节奏、习惯与日常里那些不起眼、却决定状态的小事。",
        readMinutes: 4,
        intro:
          "探索不只发生在编辑器里。睡眠、走路、吃饭、收拾桌面——这些「生活向」的细节，常常比又学一个框架更能决定第二天能不能好好做东西。",
        sections: [
          {
            heading: "节奏比强度重要",
            body:
              "连续硬扛不如可持续的默认日程：什么时候深度工作、什么时候必须停。把休息写成计划的一部分，而不是「做不完才配休息」。",
          },
          {
            heading: "环境是隐形的产品",
            body:
              "桌面、通知、订阅、打开即见的一堆标签页——都在抢注意力。偶尔做减法：少几个自动播放、少几个红点，会多出整块安静时间。",
          },
          {
            heading: "记录一点就好",
            body:
              "不必写长日记。一句话今日进展、一张路上的照片、一个想再去的店，就足以把日子从「糊成一片」里捞出来。",
          },
        ],
        takeaway:
          "生活是长期项目的基础设施；把节奏照顾好，创作才有地方站。",
      },
      {
        slug: "thinking",
        title: "想法",
        excerpt: "尚不成形的念头：疑问、假设、想试却还没试的事。",
        readMinutes: 4,
        intro:
          "想法往往先以碎片出现：一句假设、一个「如果」、一次对现状的别扭感。写下来不是为了显得深刻，而是为了**以后还能捡回来**。",
        sections: [
          {
            heading: "先捕获，再判断",
            body:
              "灵感来时先记，不急着评估「值不值得做」。很多后来有用的方向，第一天看起来都很幼稚。用一个固定入口（备忘录、速记 App）降低记录成本。",
          },
          {
            heading: "用问题养活想法",
            body:
              "把念头改写成问题：「怎样让第一次粘贴更快？」「个人站首屏只留一句主张会怎样？」问题比口号更容易导向下一步实验。",
          },
          {
            heading: "允许想法过期",
            body:
              "清单会堆积。定期回顾：仍兴奋的留下，过期的归档或删掉。清理不是背叛过去的自己，是给现在的注意力腾地方。",
          },
        ],
        takeaway:
          "想法需要容器与复盘；捕获要轻，筛选要勤。",
      },
      {
        slug: "feelings",
        title: "个人感受",
        excerpt: "做独立项目时那些说不出口、却真实影响输出的情绪。",
        readMinutes: 4,
        intro:
          "公开作品时，技术问题之外还有感受：兴奋、拖延、比较、怕被看见。把感受当信号而不是噪声，反而更容易继续走。",
        sections: [
          {
            heading: "比较是默认背景音",
            body:
              "刷到别人的发布很正常。可以看，但约定一条规则：看完后做一件自己的小事（改一行文案、修一个 bug），把注意力拉回可控范围。",
          },
          {
            heading: "卡住常常是情绪，不只是技术",
            body:
              "有时「不会做」其实是怕做错、怕选错方向。缩小范围、设 25 分钟计时、只交付一个丑但能跑的版本——行动会改变化学反应。",
          },
          {
            heading: "被看见需要练习",
            body:
              "发更新、写探索、让人试用，都会紧张。从小范围开始：一个朋友、一条简短说明。感受会在重复里变钝，作品会在反馈里变清楚。",
          },
        ],
        takeaway:
          "感受值得被承认；带着它们继续做下一件小事，就是独立创作者的日常肌肉。",
      },
    ],
  },
};

const en: KnowledgeContent = {
  categories: [
    {
      slug: "app",
      label: "App",
      description: "Flow, prototype, UI — plus web & frontend.",
      accent: "#3d6b5a",
    },
    {
      slug: "ai",
      label: "AI",
      description: "Tools, vibe coding, and workflows.",
      accent: "#2e6bff",
    },
    {
      slug: "life",
      label: "Life",
      description: "Living, thoughts, and how it feels.",
      accent: "#d55559",
    },
  ],
  articles: {
    app: [
      {
        slug: "app-making",
        title: "How to build an app",
        excerpt:
          "The full flow first: requirements → prototype → UI → ship. Details in follow-up pages.",
        readMinutes: 5,
        intro:
          "Building an app is not “think of features, then code.” Learn the whole flow first, then go deeper. Two steps — **prototype design** and **UI design** — each have their own page with tools and links.",
        sections: [
          {
            heading: "What the flow covers",
            body:
              "1. **Requirements**: who, what’s stuck, what action succeeds; write in/out of scope.\n2. **Prototype design**: wire the happy path before polish. See [[app/prototype-design|Prototype design]].\n3. **UI design**: visuals, components, icons, and references. See [[app/ui-design|UI design]].\n4. **Build / ship**: small releases, device checks, learn from feedback.",
          },
          {
            heading: "Why split prototype and UI",
            body:
              "Prototype asks “does the flow work?” UI asks “does it look right?” Mixing them leads to pixel-pushing before the path works. Flow first, visuals second.",
          },
          {
            heading: "What to remember when building",
            body:
              "Milestone the happy path first. Test on real devices early. Before release: privacy copy, permissions, basic stability. v1 is a start, not a finish line.",
          },
        ],
        callouts: [
          {
            id: "need",
            badge: "01",
            title: "Requirements",
            body: "Who, scene, target action; write in/out of scope.",
            accent: "#3d6b5a",
          },
          {
            id: "proto",
            badge: "02",
            title: "Prototype",
            body: "Happy path tappable; then empty & error states.",
            accent: "#2e6bff",
          },
          {
            id: "design",
            badge: "03",
            title: "UI design",
            body: "Visuals, components, icons; learn from other apps.",
            accent: "#4a6fa5",
          },
          {
            id: "ship",
            badge: "04",
            title: "Build / Ship",
            body: "Small releases, device checks, learn from use.",
            accent: "#d55559",
          },
        ],
        takeaway:
          "Map the flow first, then drill in: one page for prototype, one for UI — don’t fuse wireframes and visuals.",
      },
      {
        slug: "prototype-design",
        title: "Prototype design",
        excerpt:
          "Step one in detail: make the path tappable — plus tools and URLs.",
        readMinutes: 6,
        intro:
          "Prototype design is the **first deep dive** after knowing the overall flow. One goal: someone can tap through the happy path and the logic holds. Looks come later in [[app/ui-design|UI design]].",
        sections: [
          {
            heading: "What a prototype must solve",
            body:
              "Wire the happy path: open → find → act → feedback. Then empty, failure, and permission-denied states. Low-fi is enough — gray boxes and placeholders work. A real person tapping beats imagining it alone.",
          },
          {
            heading: "How to do it",
            body:
              "1. Write the step list before drawing screens.\n2. Each screen is structure only: title, list, primary action.\n3. Link hotspots into a clickable flow.\n4. Have someone run a task; fix the stuck points.",
          },
          {
            heading: "Tools & links",
            body:
              "- Figma：https://www.figma.com\n- FigJam：https://www.figma.com/figjam/\n- Miro：https://miro.com\n- Whimsical：https://whimsical.com\n- Penpot：https://penpot.app",
          },
        ],
        takeaway:
          "Prototypes only ask “does it flow?” Pick one tool and learn it — Figma / FigJam cover most cases.",
      },
      {
        slug: "ui-design",
        title: "UI design",
        excerpt:
          "Visuals, components, app icons — plus icon sites and app references.",
        readMinutes: 7,
        intro:
          "UI design comes after the prototype: the flow works, now ask **does it look right and feel clear?** Covers interface style, components, app icons, where to find references, and resources.",
        sections: [
          {
            heading: "What UI locks in",
            body:
              "Type scale, spacing rhythm, colors; unify buttons, lists, inputs before spreading across screens. One accent job per screen. Fill in press, loading, success/fail, plus empty/sparse/error/overflow states.",
          },
          {
            heading: "App icons",
            body:
              "The home-screen first impression: simple shape, readable when small, avoid hairlines that blur. Export the sizes stores need. Start from an icon set, then tune for brand.\n\nIcon resources:\n- Lucide：https://lucide.dev/icons\n- Phosphor Icons：https://phosphoricons.com\n- Tabler Icons：https://tabler.io/icons\n- SF Symbols：https://developer.apple.com/sf-symbols/\n- Iconoir：https://iconoir.com\n- Heroicons：https://heroicons.com",
          },
          {
            heading: "Study other apps",
            body:
              "When layout or flow is stuck, look at real products first:\n- Mobbin：https://mobbin.com\n- Refero：https://refero.design\n- Pttrns：https://www.pttrns.com\n- Screenlane：https://screenlane.com\n- Dribbble：https://dribbble.com\n- Behance：https://www.behance.net",
          },
          {
            heading: "UI design tools",
            body:
              "- Figma：https://www.figma.com\n- Penpot：https://penpot.app\n- Google Fonts：https://fonts.google.com\n- unDraw：https://undraw.co\n- Storyset：https://storyset.com",
          },
        ],
        takeaway:
          "UI owns visuals and components; icon and reference sites speed you up — then converge on your own hierarchy and brand.",
      },
      {
        slug: "web-frontend",
        title: "Web: sites, design & frontend",
        excerpt:
          "Personal sites, pages, and frontend — same design mind as apps, different delivery.",
        readMinutes: 7,
        intro:
          "Web covers **sites & page design, personal websites, frontend**. Hierarchy and feedback still apply; add responsive layout, accessibility, performance, and link-based distribution.",
        sections: [
          {
            heading: "Pick the site type",
            body:
              "Portfolio: who you are, what you shipped, how to reach you. Landing: one promise, one CTA. Docs/content: calm reading and clear nav. Type first, IA second.",
          },
          {
            heading: "Page design basics",
            body:
              "Readable on phone and desktop. First viewport: brand, one line, one action. Watch image/font weight. CSS variables help if you ever need themes.",
          },
          {
            heading: "Starting a personal site",
            body:
              "MVP: home + work/explore + contact. **Next.js / Astro** plus Vercel / Cloudflare is enough. Set title, description, clean URLs early. Content beats framework fashion.",
          },
          {
            heading: "Frontend cadence",
            body:
              "Componentize common UI. Semantic headings help a11y and SEO. Ship the core path before motion. Align design tokens so polish scales.",
          },
        ],
        callouts: [
          {
            id: "site",
            badge: "01",
            title: "Site",
            body: "Type and IA first, then pages and visuals.",
            accent: "#3d6b5a",
          },
          {
            id: "fe",
            badge: "02",
            title: "Frontend",
            body: "Components, perf, a11y — works when opened.",
            accent: "#2e6bff",
          },
        ],
        takeaway:
          "On the web, the link is the product: design the first glance, engineer for real networks and devices.",
      },
    ],
    ai: [
      {
        slug: "ai-tools",
        title: "AI tools",
        excerpt:
          "Chat, writing, design, coding — pick by job, not by model hype lists.",
        readMinutes: 6,
        intro:
          "AI tools moved from novelty to infrastructure. Sort by **what you repeat**: think, write, make, check.",
        sections: [
          {
            heading: "Think & chat",
            body:
              "General chat models help frame problems, outline options, explain concepts. Power is **context**: goal, constraints, materials, output shape. Ask it to clarify before answering.",
          },
          {
            heading: "Writing",
            body:
              "Draft, tone-shift, shorten, title variants. You still own facts and voice. Skeleton-by-human → expand/polish-by-AI → human final is safer than full ghostwriting.",
          },
          {
            heading: "Design & media",
            body:
              "Image gen and quick layout speed moodboards; brand systems still need rules. AI UI variants help explore — hierarchy and a11y need a human pass.",
          },
          {
            heading: "Coding help",
            body:
              "Completion, error explanation, test stubs, refactors — treat AI as a pair. Keep lint, types, review. For natural-language-driven building see [[ai/vibe-coding|Vibe Coding]].",
          },
        ],
        takeaway:
          "Choose tools by scene; feed context; keep judgment — AI accelerates, you remain accountable.",
      },
      {
        slug: "vibe-coding",
        title: "Vibe Coding",
        excerpt:
          "Building software by chatting with AI — fast, if you verify and keep taste.",
        readMinutes: 7,
        intro:
          "**Vibe Coding** means describing intent in natural language while AI writes and edits code in a tight loop. Great for exploration — separate “feels right” from “is right.”",
        sections: [
          {
            heading: "Where it shines",
            body:
              "Prototypes, personal tools, scaffolded UI, turning a fuzzy idea into something clickable when the direction is still soft.",
          },
          {
            heading: "Better prompts",
            body:
              "State stack and constraints. One goal per turn. Paste files and errors instead of “fix it somehow.”",
          },
          {
            heading: "Hard boundaries",
            body:
              "No secrets in prompts. Read critical logic before merge. Run tests and types. AI invents APIs confidently — **run it, check docs, read the diff**.",
          },
          {
            heading: "Taste stays yours",
            body:
              "Naming, IA, interaction restraint, abstraction level — that’s product character. See [[ai/ai-workflow|AI workflows]] for the wider loop.",
          },
        ],
        callouts: [
          {
            id: "fast",
            badge: "01",
            title: "Draft",
            body: "Chat a blurry need into a runnable draft.",
            accent: "#2e6bff",
          },
          {
            id: "true",
            badge: "02",
            title: "Verify",
            body: "Run, read diffs, keep constraints — vibes ≠ correctness.",
            accent: "#d55559",
          },
        ],
        takeaway:
          "Vibe Coding is an accelerator: you steer and accept; AI drafts and iterates.",
      },
      {
        slug: "ai-workflow",
        title: "AI workflows",
        excerpt:
          "Nest AI into research, drafting, building, and review — a repeatable rhythm.",
        readMinutes: 6,
        intro:
          "One-off chats feel good; **repeatable workflows** save time. Put AI where it speeds you up, and humans where judgment matters.",
        sections: [
          {
            heading: "Research",
            body:
              "Ask for a question frame and gaps first, then search. Keep sources separate from model summaries.",
          },
          {
            heading: "Drafting",
            body:
              "You write goals and bullets; AI expands or retunes tone. Keep a short decision log between versions.",
          },
          {
            heading: "Building",
            body:
              "Small verify loops: generate → run → observe → re-prompt. Repo rules help [[ai/vibe-coding|Vibe Coding]] stay on rails.",
          },
          {
            heading: "Review",
            body:
              "A dedicated “find holes” pass: risks, missing states, fuzzy copy, privacy. Humans decide. Don’t automate the last mile on anything public-facing.",
          },
        ],
        takeaway:
          "Good workflow = steady rhythm + clear human/AI split; speed without losing the goal.",
      },
    ],
    life: [
      {
        slug: "living",
        title: "Living",
        excerpt: "Pace, habits, and small daily details that decide how you show up.",
        readMinutes: 4,
        intro:
          "Exploration isn’t only in the editor. Sleep, walks, meals, a clearer desk — life logistics often decide whether tomorrow’s work is possible.",
        sections: [
          {
            heading: "Pace over intensity",
            body:
              "Sustainable defaults beat heroic sprints. Schedule deep work and real stops. Rest is part of the plan, not a prize for finishing.",
          },
          {
            heading: "Environment is a product",
            body:
              "Notifications, subscriptions, tab piles compete for attention. Occasional subtraction buys quiet blocks.",
          },
          {
            heading: "Light logging",
            body:
              "One line of progress, one photo, one place to revisit — enough to keep days from blurring together.",
          },
        ],
        takeaway:
          "Life is infrastructure for long projects; protect pace so making has somewhere to stand.",
      },
      {
        slug: "thinking",
        title: "Thoughts",
        excerpt: "Half-formed notions: questions, hypotheses, things not tried yet.",
        readMinutes: 4,
        intro:
          "Ideas arrive as scraps. Writing them down isn’t for profundity — it’s so you can **find them again**.",
        sections: [
          {
            heading: "Capture before judging",
            body:
              "Log first; evaluate later. Many useful directions looked silly on day one. One cheap inbox beats perfect notes.",
          },
          {
            heading: "Feed ideas with questions",
            body:
              "Turn slogans into experiments: “What if first paste were faster?” Questions point to next trials.",
          },
          {
            heading: "Let ideas expire",
            body:
              "Lists pile up. Review: keep what still sparks, archive the rest. Clearing space is care for present attention.",
          },
        ],
        takeaway:
          "Ideas need a light capture habit and regular sorting.",
      },
      {
        slug: "feelings",
        title: "Feelings",
        excerpt: "The quiet emotions that shape output when you build in public.",
        readMinutes: 4,
        intro:
          "Beside technical blockers sit feelings: buzz, delay, comparison, fear of being seen. Treat them as signals, not noise.",
        sections: [
          {
            heading: "Comparison is default audio",
            body:
              "Seeing others ship is normal. Optional rule: after scrolling, do one small thing of your own.",
          },
          {
            heading: "Stuck is often emotional",
            body:
              "“Can’t” can mean “afraid to choose wrong.” Shrink scope, set a short timer, ship an ugly runnable slice.",
          },
          {
            heading: "Being seen takes reps",
            body:
              "Updates and demos feel exposing. Start small. Feelings dull with practice; work sharpens with feedback.",
          },
        ],
        takeaway:
          "Name the feeling, then do the next small thing — that’s the indie muscle.",
      },
    ],
  },
};

export const fallbackKnowledgeByLocale: Record<Locale, KnowledgeContent> = {
  zh,
  en,
};
