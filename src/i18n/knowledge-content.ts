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

const zh: KnowledgeContent = {
  categories: [
    {
      slug: "product",
      label: "产品",
      description: "从概念到落地，把产品语言讲清楚。",
      accent: "#7b5cff",
    },
    {
      slug: "growth",
      label: "增长",
      description: "指标、漏斗与北极星，增长不是玄学。",
      accent: "#2e6bff",
    },
    {
      slug: "seo",
      label: "SEO",
      description: "搜索意图、内容与可见性。",
      accent: "#d55559",
    },
  ],
  articles: {
    product: [
      {
        slug: "abc-sides",
        title: "产品 ABC 端是什么",
        excerpt:
          "三个字母划分的不只是界面，而是角色、目标与产品边界。",
        readMinutes: 4,
        intro:
          "做产品时，「A 端」「B 端」「C 端」是最常被提到的划分方式之一。它们描述的不是技术栈，而是**谁在用、解决什么问题、产品边界在哪里**。",
        sections: [
          {
            heading: "为什么需要这套语言",
            body:
              "同一个产品往往服务多种角色：消费者下单、商家接单、平台运营审核。若不对角色命名，需求文档里会出现大量「那个后台」「给用户看的页面」，沟通成本会迅速上升。A/B/C 端提供了一套轻量、可复用的坐标系。",
          },
          {
            heading: "怎么判断属于哪一端",
            body:
              "看**主要使用者**与**核心价值**：面向普通消费者体验的是 C 端；面向商户、供应商、企业客户的是 B 端；面向内部运营、审核、配置与数据管理的是 A 端。边界可以模糊，但命名应服务于协作，而不是制造对立。",
          },
          {
            heading: "常见误区",
            body:
              "把「B 端 = 复杂、C 端 = 简单」当作铁律并不准确。C 端也可以极深（如专业创作工具）；B 端也可以极简（如扫码核销）。更关键的是理解**决策链**：谁付费、谁使用、谁维护。",
          },
        ],
        callouts: [
          {
            id: "a-side",
            badge: "A 端",
            title: "Admin · 管理 / 运营端",
            body:
              "面向平台内部或合作方运营人员。典型能力：审核、配置、数据看板、权限与风控。强调效率、可追溯与批量操作。",
            accent: "#5c4d8a",
          },
          {
            id: "b-side",
            badge: "B 端",
            title: "Business · 商家 / 企业端",
            body:
              "面向商户、机构或企业客户。典型能力：商品管理、订单处理、营销工具、结算对账。强调业务闭环与 ROI。",
            accent: "#2e6bff",
          },
          {
            id: "c-side",
            badge: "C 端",
            title: "Consumer · 用户 / 消费者端",
            body:
              "面向终端用户。典型能力：浏览、搜索、下单、社交与内容消费。强调体验、转化与留存。",
            accent: "#d55559",
          },
        ],
        takeaway:
          "下次写 PRD 时，先问一句：这篇需求主要服务哪一端？再谈页面与流程，讨论会清晰很多。",
      },
      {
        slug: "pm-toolkit",
        title: "产品经理常用工作工具",
        excerpt:
          "从需求文档到原型、排期与数据——日常协作里真正离不开的那些。",
        readMinutes: 5,
        intro:
          "产品经理的产出物很多是「对齐工具」：让团队对**要做什么、为什么做、怎么验收**有共同语言。下面按工作流梳理常用工具，不必全用，但要知道每类解决什么问题。",
        sections: [
          {
            heading: "需求与文档",
            body:
              "**Notion / 飞书文档 / Confluence** 用来写 PRD、会议纪要、版本记录。关键是结构稳定：背景、目标、范围、验收标准、排期——同事打开就知道去哪找信息。",
          },
          {
            heading: "原型与视觉协作",
            body:
              "**Figma / 即时设计** 做线框与高保真原型，方便和设计、开发对齐交互与状态。**Miro / FigJam** 适合工作坊：用户旅程、脑暴、优先级矩阵。",
          },
          {
            heading: "排期与研发协同",
            body:
              "**Jira / Linear / 飞书项目 / Tapd** 管理迭代与任务状态。产品要会写清楚 Story 的 acceptance criteria，而不是只丢一句「做个功能」。",
          },
          {
            heading: "数据与验证",
            body:
              "**Mixpanel / 神策 / GA** 看行为漏斗与留存；**Hotjar 类热力图** 辅助理解卡点。上线前后用数据验证假设，比争论「我觉得」更有效。",
          },
        ],
        callouts: [
          {
            id: "think",
            badge: "想清楚",
            title: "文档 & 白板",
            body: "PRD、流程图、优先级——对齐「做什么」",
            accent: "#7b5cff",
          },
          {
            id: "show",
            badge: "画出来",
            title: "Figma 等",
            body: "原型与交互状态——对齐「长什么样」",
            accent: "#2e6bff",
          },
          {
            id: "ship",
            badge: "推落地",
            title: "Jira / 项目工具",
            body: "迭代、任务、验收——对齐「何时完成」",
            accent: "#d55559",
          },
        ],
        takeaway:
          "工具只是载体，核心是：**每个阶段都有可分享的 artifact**，减少口头传递造成的信息损耗。",
      },
      {
        slug: "user-journey",
        title: "用户旅程图怎么画？",
        excerpt:
          "把「用户从哪来、卡在哪、为什么离开」画成一张可讨论的地形图。",
        readMinutes: 5,
        intro:
          "用户旅程图（User Journey Map）不是花哨的 PPT 装饰，而是把**触点、情绪与痛点**对齐的团队共识工具。",
        sections: [
          {
            heading: "先选一条真实路径",
            body:
              "从「新用户首次完成核心行为」这类高价值路径入手，比试图覆盖所有场景更有效。例如：注册 → 浏览 → 加购 → 支付 → 复购。",
          },
          {
            heading: "每一格写什么",
            body:
              "阶段（Stage）、用户行为（Actions）、触点（Touchpoints）、想法与情绪（Thoughts & Feelings）、机会点（Opportunities）。不必每格都填满，但**情绪曲线**最值得团队一起争论。",
          },
          {
            heading: "画完怎么用",
            body:
              "旅程图应指向可执行的 backlog：某个阶段情绪骤降，对应的是加载慢、文案误导还是支付失败？好旅程图会自然引出优先级，而不是挂在墙上吃灰。",
          },
        ],
        takeaway:
          "旅程图的价值在于让产品、设计、运营用同一张地图说话——用户不是抽象数字，而是一条条会卡住的路径。",
      },
    ],
    growth: [
      {
        slug: "north-star-metric",
        title: "北极星指标是什么？",
        excerpt:
          "全公司对齐的「唯一重要数字」，指引方向而不是替代思考。",
        readMinutes: 4,
        intro:
          "北极星指标（North Star Metric）回答一个问题：**如果我们只能优化一个数字，哪个最能代表用户从产品中获得的 value？**",
        sections: [
          {
            heading: "好的北极星长什么样",
            body:
              "可衡量、与核心价值强相关、能反映用户是否「真正用起来」。例如：Spotify 的「消费时长」、Airbnb 的「预订间夜数」。避免 vanity metric（虚荣指标）如单纯 DAU，除非 DAU 本身等于价值。",
          },
          {
            heading: "和 OKR 的关系",
            body:
              "北极星是方向罗盘，OKR 是阶段性战役。一个季度可以围绕北极星拆解多个 Key Result，但不应每季度换一个北极星，否则团队会失去长期记忆。",
          },
        ],
        takeaway:
          "定北极星不是数学问题，是战略问题：我们究竟希望用户在我们这里**成功**到什么状态？",
      },
    ],
    seo: [
      {
        slug: "search-intent",
        title: "搜索意图的四种类型",
        excerpt:
          "搞懂用户为什么搜，比堆关键词更能带来有效流量。",
        readMinutes: 4,
        intro:
          "同样的关键词，背后可能是完全不同的意图。内容匹配意图，排名与转化才会同时改善。",
        sections: [
          {
            heading: "Informational · 信息型",
            body:
              "用户想了解某个概念或方法，如「什么是 Core Web Vitals」。适合教程、百科、深度指南。",
          },
          {
            heading: "Navigational · 导航型",
            body:
              "用户想找特定品牌或站点，如「Isabel 博客」。确保品牌词 SERP 由官方页面占据。",
          },
          {
            heading: "Commercial · 商业调研型",
            body:
              "用户在比较方案，如「Notion vs Obsidian」。适合对比文、评测与清单类内容。",
          },
          {
            heading: "Transactional · 交易型",
            body:
              "用户准备行动，如「SEO 顾问 价格」。落地页与 CTA 应直接、清晰。",
          },
        ],
        takeaway:
          "写内容前先标注意图类型：同一主题，信息型与交易型文章的标题、结构、CTA 应完全不同。",
      },
    ],
  },
};

const en: KnowledgeContent = {
  categories: [
    {
      slug: "product",
      label: "Product",
      description: "From concepts to shipping — product language, clarified.",
      accent: "#7b5cff",
    },
    {
      slug: "growth",
      label: "Growth",
      description: "Metrics, funnels, and north stars — growth without guesswork.",
      accent: "#2e6bff",
    },
    {
      slug: "seo",
      label: "SEO",
      description: "Search intent, content, and visibility.",
      accent: "#d55559",
    },
  ],
  articles: {
    product: [
      {
        slug: "abc-sides",
        title: "What Are Product A / B / C Sides?",
        excerpt:
          "Three letters that map roles, goals, and product boundaries — not just UI layers.",
        readMinutes: 4,
        intro:
          "In product work, **A-side**, **B-side**, and **C-side** are among the most common shorthand. They describe **who uses the product**, **what job gets done**, and **where the boundary sits** — not a tech stack choice.",
        sections: [
          {
            heading: "Why this vocabulary exists",
            body:
              "One product often serves multiple roles: consumers order, merchants fulfill, operators review. Without naming roles, specs fill up with vague phrases like “that admin thing” or “the user-facing page.” A/B/C gives teams a lightweight shared coordinate system.",
          },
          {
            heading: "How to classify a surface",
            body:
              "Look at the **primary user** and **core value**: consumer-facing experience is C-side; merchant, vendor, or enterprise customer tools are B-side; internal ops, review, config, and data management are A-side. Boundaries blur — naming should help collaboration, not create silos.",
          },
          {
            heading: "Common misconceptions",
            body:
              "“B = complex, C = simple” is not a rule. Consumer products can be deeply professional; business tools can be minimal (e.g. scan-to-verify). What matters is the **decision chain**: who pays, who uses, who maintains.",
          },
        ],
        callouts: [
          {
            id: "a-side",
            badge: "A-side",
            title: "Admin · Operations",
            body:
              "Built for internal or partner operators. Typical capabilities: review, configuration, dashboards, permissions, risk controls. Optimized for efficiency, auditability, and batch work.",
            accent: "#5c4d8a",
          },
          {
            id: "b-side",
            badge: "B-side",
            title: "Business · Merchant",
            body:
              "Built for merchants, institutions, or enterprise clients. Typical capabilities: catalog, orders, marketing tools, settlement. Optimized for business loops and ROI.",
            accent: "#2e6bff",
          },
          {
            id: "c-side",
            badge: "C-side",
            title: "Consumer · End user",
            body:
              "Built for end users. Typical capabilities: browse, search, purchase, social, content. Optimized for experience, conversion, and retention.",
            accent: "#d55559",
          },
        ],
        takeaway:
          "Next time you draft a PRD, ask first: which side does this mainly serve? Pages and flows get clearer immediately.",
      },
      {
        slug: "pm-toolkit",
        title: "Essential PM Tools",
        excerpt:
          "From specs to prototypes, sprints, and analytics — what product managers actually reach for daily.",
        readMinutes: 5,
        intro:
          "Most PM output is **alignment tooling**: shared language for **what to build, why, and how to accept it**. Here’s a workflow-oriented map — you don’t need every tool, but you should know what each category solves.",
        sections: [
          {
            heading: "Specs & documentation",
            body:
              "**Notion / Confluence / Lark Docs** for PRDs, meeting notes, and release logs. Stable structure matters: context, goals, scope, acceptance criteria, timeline — so teammates know where to look.",
          },
          {
            heading: "Prototypes & visual collaboration",
            body:
              "**Figma** (or similar) for wireframes and high-fidelity flows.**Miro / FigJam** for workshops: journeys, brainstorms, priority matrices.",
          },
          {
            heading: "Delivery & engineering sync",
            body:
              "**Jira / Linear / Tapd** for iterations and task state. PMs should write clear acceptance criteria — not just “build the feature.”",
          },
          {
            heading: "Data & validation",
            body:
              "**Mixpanel / Amplitude / GA** for funnels and retention; heatmaps for friction. Validate hypotheses with data before debating opinions.",
          },
        ],
        callouts: [
          {
            id: "think",
            badge: "Think",
            title: "Docs & boards",
            body: "PRDs, flows, priorities — align on what",
            accent: "#7b5cff",
          },
          {
            id: "show",
            badge: "Show",
            title: "Figma et al.",
            body: "Prototypes & states — align on how it looks",
            accent: "#2e6bff",
          },
          {
            id: "ship",
            badge: "Ship",
            title: "Jira / PM tools",
            body: "Sprints, tasks, QA — align on when it ships",
            accent: "#d55559",
          },
        ],
        takeaway:
          "Tools are carriers; the point is **shareable artifacts at every stage** so less gets lost in hallway conversations.",
      },
      {
        slug: "user-journey",
        title: "How to Map a User Journey",
        excerpt:
          "Turn “where users come from, where they stall, why they leave” into a map the team can argue over.",
        readMinutes: 5,
        intro:
          "A user journey map is not slide decoration — it aligns **touchpoints, emotions, and pain points** into one shared terrain.",
        sections: [
          {
            heading: "Pick one real path",
            body:
              "Start with a high-value path like “first-time user completes core action” rather than covering every scenario. Example: sign up → browse → cart → pay → return.",
          },
          {
            heading: "What each column holds",
            body:
              "Stage, user actions, touchpoints, thoughts & feelings, opportunities. Not every cell must be full — the **emotion curve** is what teams should debate.",
          },
          {
            heading: "What to do after mapping",
            body:
              "The map should feed backlog: a emotional drop often means slow loads, misleading copy, or payment failure. Good maps create priorities; they shouldn’t hang on a wall untouched.",
          },
        ],
        takeaway:
          "Journey maps let product, design, and growth speak from the same map — users are paths that stall, not abstract metrics.",
      },
    ],
    growth: [
      {
        slug: "north-star-metric",
        title: "What Is a North Star Metric?",
        excerpt:
          "The one number the whole company aligns on — a compass, not a substitute for thinking.",
        readMinutes: 4,
        intro:
          "A North Star Metric answers: **if we could only optimize one number, which best reflects value users get from the product?**",
        sections: [
          {
            heading: "What makes a good north star",
            body:
              "Measurable, tightly tied to core value, reflects real usage. Examples: Spotify listening time, Airbnb booked nights. Avoid vanity metrics like raw DAU unless DAU itself equals value.",
          },
          {
            heading: "How it relates to OKRs",
            body:
              "The north star is the compass; OKRs are quarterly campaigns. You can break the star into several Key Results per quarter, but changing the star every quarter erases institutional memory.",
          },
        ],
        takeaway:
          "Choosing a north star is strategy, not math: what does “success” look like for users on our product?",
      },
    ],
    seo: [
      {
        slug: "search-intent",
        title: "Four Types of Search Intent",
        excerpt:
          "Understanding why people search beats keyword stuffing for useful traffic.",
        readMinutes: 4,
        intro:
          "The same keyword can hide completely different intents. Match intent and both rankings and conversion improve.",
        sections: [
          {
            heading: "Informational",
            body:
              "User wants to learn — e.g. “what are Core Web Vitals”. Best fit: tutorials, glossaries, deep guides.",
          },
          {
            heading: "Navigational",
            body:
              "User wants a specific brand or site — e.g. “Isabel blog”. Own brand SERPs with official pages.",
          },
          {
            heading: "Commercial investigation",
            body:
              "User compares options — e.g. “Notion vs Obsidian”. Best fit: comparisons, reviews, checklists.",
          },
          {
            heading: "Transactional",
            body:
              "User is ready to act — e.g. “SEO consultant pricing”. Landing pages and CTAs should be direct.",
          },
        ],
        takeaway:
          "Label intent before writing: informational and transactional pieces need different titles, structure, and CTAs.",
      },
    ],
  },
};

export function getKnowledgeContent(locale: Locale): KnowledgeContent {
  return locale === "zh" ? zh : en;
}

export function getKnowledgeArticle(
  locale: Locale,
  category: KnowledgeCategorySlug,
  articleSlug: string
): KnowledgeArticle | null {
  const content = getKnowledgeContent(locale);
  return (
    content.articles[category].find((a) => a.slug === articleSlug) ?? null
  );
}

export function getAllKnowledgeArticles(locale: Locale): {
  category: KnowledgeCategoryMeta;
  article: KnowledgeArticle;
}[] {
  const content = getKnowledgeContent(locale);
  return content.categories.flatMap((category) =>
    content.articles[category.slug].map((article) => ({
      category,
      article,
    }))
  );
}
