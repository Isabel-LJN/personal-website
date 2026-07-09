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
      slug: "product",
      label: "产品",
      description: "从概念到落地，把产品语言讲清楚。",
      accent: "#7b5cff",
    },
    {
      slug: "seo",
      label: "SEO",
      description: "搜索意图、内容与可见性。",
      accent: "#d55559",
    },
    {
      slug: "ai",
      label: "AI",
      description: "大模型、Agent 与落地方式。",
      accent: "#2e6bff",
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
        slug: "saas",
        title: "SaaS 是什么",
        excerpt:
          "Software as a Service——软件即服务，订阅制、云端交付的产品形态。",
        readMinutes: 5,
        intro:
          "做产品或看商业报道时，**SaaS** 出现频率极高。它描述的不只是「软件放云上」，而是一整套**怎么卖、怎么交付、怎么续费**的商业与产品逻辑。",
        sections: [
          {
            heading: "英文全称 · Software as a Service",
            body:
              "**SaaS** 是 **Software as a Service** 的缩写，中文常译作**软件即服务**。意思是：用户不再一次性买断安装包，而是通过**订阅**使用厂商在云端维护的软件——打开浏览器或客户端即可用，升级、备份、扩容主要由服务商负责。",
          },
          {
            heading: "和传统软件有什么不同",
            body:
              "传统软件像「买一张光盘装在自己电脑上」：一次性付费、自己维护服务器与版本。SaaS 像「按月租一套已经装好的系统」：**低门槛试用、持续更新、按席位/用量计费**。对产品经理而言，这意味着从「卖 license」转向「卖持续价值与留存」。",
          },
          {
            heading: "产品经理要关心的 SaaS 指标",
            body:
              "常见关注 **MRR/ARR**（经常性收入）、**Churn**（流失率）、**NRR**（净收入留存）、**LTV/CAC**。功能迭代不仅要问「好不好用」，还要问「是否提高续费与扩展席位」。免费试用、Freemium、按年付折扣都是 SaaS 里常见的增长杠杆。",
          },
          {
            heading: "你每天都在用的 SaaS",
            body:
              "Notion、Figma、飞书、Slack、Zoom、各类 CRM/ERP 云端版——本质都是 SaaS。B 端 SaaS 强调工作流与协作；C 端订阅（如 Spotify、Netflix）有时也被称为「订阅服务」，和 B2B SaaS 在计费逻辑上相通，但 buyer 与决策链不同。",
          },
        ],
        callouts: [
          {
            id: "software",
            badge: "Software",
            title: "软件本体",
            body: "功能、体验、可靠性——用户为什么愿意付订阅费",
            accent: "#7b5cff",
          },
          {
            id: "as-a-service",
            badge: "as a Service",
            title: "服务化交付",
            body: "云端部署、持续更新、客服与 SLA——卖的是长期服务",
            accent: "#2e6bff",
          },
          {
            id: "subscription",
            badge: "订阅",
            title: "Subscription",
            body: "月付/年付、席位、用量——商业模式决定产品节奏",
            accent: "#d55559",
          },
        ],
        takeaway:
          "记住全称 **Software as a Service**：SaaS 不只是技术架构，更是「持续交付价值、让用户愿意一直付费」的产品与商业模型。",
      },
      {
        slug: "prd",
        title: "PRD 是什么，怎么写",
        excerpt:
          "Product Requirements Document——产品需求文档，对齐「做什么、为什么、怎么验收」的协作底稿。",
        readMinutes: 6,
        intro:
          "研发开工前，产品最常交出的文档就是 **PRD**。它不是越长越好，而是让设计、开发、测试、运营在**同一份文本里**找到答案：要解决什么问题、边界在哪、怎样算做完。",
        sections: [
          {
            heading: "英文全称 · Product Requirements Document",
            body:
              "**PRD** 是 **Product Requirements Document** 的缩写，中文叫**产品需求文档**。它描述的是**产品层面**的需求：用户场景、功能范围、业务规则与验收标准——而不是技术实现细节（那些通常在技术方案 / API 文档里）。好的 PRD 是「可执行的共识」，不是想法随笔。",
          },
          {
            heading: "PRD 解决什么问题",
            body:
              "减少口头传递造成的理解偏差；给排期与拆任务提供依据；让测试有明确的 acceptance criteria；也为后续迭代留下**版本记录**。PRD 读者通常是设计、前端/后端、QA、运营——写之前先想：他们各自需要从文档里拿走什么信息？",
          },
          {
            heading: "推荐结构（由浅入深）",
            body:
              "1. **背景与目标**：为什么做、成功指标是什么；2. **用户与场景**：谁在用、在什么情况下用；3. **范围**：本期做 / 不做（Out of scope 同样重要）；4. **功能说明**：流程、状态、异常与边界；5. **验收标准**：可测试、可判断完成；6. **排期与依赖**：里程碑、上下游、风险。小需求可合并章节，但**目标、范围、验收**不建议省略。",
          },
          {
            heading: "怎么写才好用",
            body:
              "用**用户故事**或场景开头（「作为…我希望…以便…」），再补规则与原型链接。**一条需求对应一条验收**，避免「体验更好」「尽量流畅」这类无法验证的描述。配流程图或 Figma 链接，比大段 prose 更有效。版本号、变更记录、评审结论写清楚——PRD 是活文档，会随讨论更新。",
          },
          {
            heading: "常见误区",
            body:
              "把 PRD 写成技术方案（接口字段、表结构应另文档）；堆满形容词却没有验收标准；范围蔓延——每个「顺便做一下」都应回到目标是否仍成立。另一个极端是过于简略，开发只能猜，返工反而更多。",
          },
        ],
        callouts: [
          {
            id: "product",
            badge: "Product",
            title: "产品视角",
            body: "场景、价值、规则——写「要什么」而不是「怎么实现」",
            accent: "#7b5cff",
          },
          {
            id: "requirements",
            badge: "Requirements",
            title: "需求条目",
            body: "功能点 + 异常 + 验收——每条都可测试、可排期",
            accent: "#2e6bff",
          },
          {
            id: "document",
            badge: "Document",
            title: "文档协作",
            body: "版本、评审、变更记录——团队对齐的单一事实来源",
            accent: "#d55559",
          },
        ],
        takeaway:
          "PRD = **Product Requirements Document**：用背景、范围、验收把「做什么」写清楚，比篇幅更重要的是**让读的人能开工、能测试、能复盘**。",
      },
    ],
    seo: [
      {
        slug: "what-is-seo",
        title: "SEO 是什么",
        excerpt: "Search Engine Optimization——让内容在搜索引擎里被找到、被点击。",
        readMinutes: 3,
        intro:
          "**SEO** 是 **Search Engine Optimization**（搜索引擎优化）的缩写：通过优化网站与内容，提升在 Google、百度等搜索结果中的**可见度与点击**。",
        sections: [
          {
            heading: "英文全称 · Search Engine Optimization",
            body:
              "直译即**搜索引擎优化**。目标不是「骗过算法」，而是让页面**结构清晰、内容匹配搜索意图**，使搜索引擎能正确理解并推荐给你的目标用户。",
          },
          {
            heading: "SEO 在做什么",
            body:
              "三件事：**能被爬取**（技术可访问）、**能被理解**（标题、结构、语义）、**值得排名**（内容质量、体验、权威信号）。技术 SEO、内容 SEO、站外信号都服务于这三点。",
          },
        ],
        takeaway:
          "SEO = 让对的人，在搜索时找到你——靠结构、内容与体验，而不是堆砌关键词。",
      },
      {
        slug: "why-seo",
        title: "为什么需要 SEO",
        excerpt: "主动搜索的流量，成本低、意图强、复利长。",
        readMinutes: 3,
        intro:
          "付费广告停投即停流；SEO 做的是**可持续的有机曝光**。用户带着问题来搜，比被动刷到广告更接近真实需求。",
        sections: [
          {
            heading: "搜索仍是主动需求入口",
            body:
              "买工具、学概念、找方案——很多人第一步是搜索。排在前面意味着**零点击成本**的曝光；不在结果里，等于对这批用户不可见。",
          },
          {
            heading: "复利与信任",
            body:
              "一篇优质内容可以持续带来流量；排名随时间积累**域名与主题权威**。相比单次投放，SEO 是慢热但可沉淀的资产。",
          },
          {
            heading: "不做会怎样",
            body:
              "竞品占位、品牌词被第三方截流、产品功能无人发现。SEO 不是唯一渠道，但忽略搜索等于主动放弃最精准的免费流量池之一。",
          },
        ],
        takeaway: "需要 SEO，因为用户在搜——你不出现，需求就流向别人。",
      },
      {
        slug: "seo-workflow",
        title: "SEO 的工作流程",
        excerpt: "调研 → 优化 → 监测，循环迭代。",
        readMinutes: 3,
        intro:
          "SEO 不是一次性改 meta，而是一套**持续循环**：先搞清楚搜什么、再改站点、最后用数据验证。",
        sections: [
          {
            heading: "1. 调研",
            body:
              "定目标关键词与**搜索意图**（信息型 / 交易型等）；看竞品 SERP、现有排名与流量缺口；列优先级——先打能赢、值得赢的词。",
          },
          {
            heading: "2. 优化",
            body:
              "**技术**：可爬取、速度、结构化数据、移动端；**内容**：标题、正文、内链匹配意图；**站外**：合理的外链与品牌提及。按页面或主题簇推进，而非零散改 tag。",
          },
          {
            heading: "3. 监测",
            body:
              "跟踪排名、点击、展示（Search Console 等）；看落地页停留与转化；根据数据调整选题与页面。SEO 效果有延迟，至少按**月**复盘，而非按天焦虑。",
          },
        ],
        takeaway: "调研定方向，优化落地，监测闭环——SEO 是循环，不是一锤子买卖。",
      },
    ],
    ai: [
      {
        slug: "llm-and-agent",
        title: "LLM 和 AI Agent 的关系",
        excerpt: "大模型负责理解与生成，Agent 负责规划、调用工具、完成任务。",
        readMinutes: 4,
        intro:
          "**LLM**（Large Language Model，大语言模型）和 **AI Agent** 常被一起提，但角色不同：前者是「大脑」，后者是「能行动的系统」。",
        sections: [
          {
            heading: "LLM 是什么",
            body:
              "**LLM** 即 **Large Language Model**：在海量文本上训练出的模型，擅长理解自然语言、生成文本、推理与总结。单独使用时，它只能**输出文字**——不能直接查数据库、发邮件或改文件。",
          },
          {
            heading: "AI Agent 是什么",
            body:
              "**Agent** 在 LLM 之上加了**目标、规划与工具**：把任务拆步、决定调用哪个 API/脚本、根据结果继续下一步，直到完成目标。ChatGPT 的插件、Cursor 的编码 Agent 都属于这一层。",
          },
          {
            heading: "二者关系",
            body:
              "LLM 提供**语言理解与决策**；Agent 提供**循环执行与外部世界交互**。没有 LLM，Agent 难以理解复杂指令；没有 Agent，LLM 只是聊天框，难以独立完成多步任务。",
          },
        ],
        takeaway:
          "LLM 会思考与表达，Agent 会动手与迭代——产品落地通常是「LLM + 工具 + 流程」。",
      },
      {
        slug: "rag",
        title: "RAG 是什么",
        excerpt: "Retrieval-Augmented Generation——先检索，再生成，补上 LLM 的知识缺口。",
        readMinutes: 3,
        intro:
          "LLM 的训练数据有截止时间，也不包含你的私有文档。**RAG** 用检索把相关内容塞进上下文，再让模型回答。",
        sections: [
          {
            heading: "英文全称 · Retrieval-Augmented Generation",
            body:
              "**RAG** 即**检索增强生成**：先从知识库（向量库、文档集）**检索**与问题相关的片段，再把这些片段作为上下文，让 LLM **生成**答案。",
          },
          {
            heading: "解决什么问题",
            body:
              "减少**幻觉**（胡编事实）；接入**最新或内部资料**（产品文档、笔记、工单）；答案可**溯源**到具体段落，便于核对。",
          },
          {
            heading: "基本流程",
            body:
              "文档切块 → 向量化入库 → 用户提问 → 检索 Top-K 相关块 → 拼进 Prompt → LLM 生成回答。Agent 场景里，RAG 常作为「查资料」这一步被反复调用。",
          },
        ],
        takeaway:
          "RAG = 先查再答；让 LLM 在你的数据上说话，而不是只靠训练记忆。",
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
      slug: "seo",
      label: "SEO",
      description: "Search intent, content, and visibility.",
      accent: "#d55559",
    },
    {
      slug: "ai",
      label: "AI",
      description: "LLMs, agents, and how they ship in products.",
      accent: "#2e6bff",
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
        slug: "saas",
        title: "What Is SaaS?",
        excerpt:
          "Software as a Service — subscription software delivered in the cloud.",
        readMinutes: 5,
        intro:
          "**SaaS** shows up everywhere in product and business news. It describes not only “software in the cloud,” but a full model for **how you sell, deliver, and renew**.",
        sections: [
          {
            heading: "Full name · Software as a Service",
            body:
              "**SaaS** stands for **Software as a Service**. Users don’t buy a one-time install disk — they **subscribe** to software the vendor hosts and maintains in the cloud. Open a browser or app and use it; upgrades, backups, and scaling are largely the provider’s job.",
          },
          {
            heading: "How it differs from traditional software",
            body:
              "Traditional software is “buy a license, install on your machine, maintain it yourself.” SaaS is “rent a ready system monthly”: **low-friction trials, continuous updates, per-seat or usage billing**. For PMs, the shift is from selling licenses to selling **ongoing value and retention**.",
          },
          {
            heading: "Metrics PMs should know",
            body:
              "Watch **MRR/ARR**, **churn**, **NRR**, **LTV/CAC**. Every feature ask should link to usage, expansion, or renewal — not only usability. Free trials, freemium, and annual discounts are common SaaS growth levers.",
          },
          {
            heading: "SaaS you already use",
            body:
              "Notion, Figma, Slack, Zoom, cloud CRM/ERP — all SaaS. B2B SaaS optimizes workflows and collaboration; consumer subscriptions (Spotify, Netflix) share billing logic but differ in buyer and decision chain.",
          },
        ],
        callouts: [
          {
            id: "software",
            badge: "Software",
            title: "The product",
            body: "Features, UX, reliability — why users keep paying",
            accent: "#7b5cff",
          },
          {
            id: "as-a-service",
            badge: "as a Service",
            title: "Service delivery",
            body: "Cloud ops, updates, support & SLA — you sell ongoing service",
            accent: "#2e6bff",
          },
          {
            id: "subscription",
            badge: "Subscribe",
            title: "Subscription",
            body: "Monthly/annual, seats, usage — billing shapes the roadmap",
            accent: "#d55559",
          },
        ],
        takeaway:
          "Remember the full phrase **Software as a Service**: SaaS is a product and business model built on delivering value users will pay for again and again.",
      },
      {
        slug: "prd",
        title: "What Is a PRD — and How to Write One",
        excerpt:
          "Product Requirements Document — the shared spec for what to build, why, and how to accept it.",
        readMinutes: 6,
        intro:
          "Before engineering starts, PMs most often ship a **PRD**. It’s not about length — it’s about giving design, dev, QA, and ops **one place** to learn the problem, scope, and definition of done.",
        sections: [
          {
            heading: "Full name · Product Requirements Document",
            body:
              "**PRD** stands for **Product Requirements Document**. It captures **product-level** needs: user scenarios, feature scope, business rules, and acceptance criteria — not low-level implementation (that belongs in tech specs / API docs). A good PRD is executable consensus, not a brainstorm note.",
          },
          {
            heading: "What a PRD is for",
            body:
              "Reduce misalignment from hallway chats; give scheduling and task breakdown a source of truth; give QA clear acceptance criteria; leave a **version trail** for later iterations. Typical readers: design, frontend/backend, QA, ops — ask what each role needs from the doc before you write.",
          },
          {
            heading: "Recommended structure",
            body:
              "1. **Context & goals** — why now, success metrics; 2. **Users & scenarios**; 3. **Scope** — in / out (out-of-scope matters); 4. **Functional spec** — flows, states, edge cases; 5. **Acceptance criteria** — testable, unambiguous; 6. **Timeline & dependencies**. Small requests can merge sections, but **goals, scope, and acceptance** should rarely be skipped.",
          },
          {
            heading: "How to write one that ships",
            body:
              "Lead with **user stories** or scenarios (“As a… I want… so that…”), then rules and prototype links. **One acceptance line per requirement** — avoid “better UX” or “make it smooth” without tests. Flow diagrams or Figma links beat walls of prose. Track version, changelog, and review outcomes — PRDs are living documents.",
          },
          {
            heading: "Common mistakes",
            body:
              "Turning the PRD into a tech spec (schemas/APIs belong elsewhere); adjectives without acceptance; scope creep — every “while we’re at it” should tie back to goals. The other extreme is too thin, forcing dev to guess and rework.",
          },
        ],
        callouts: [
          {
            id: "product",
            badge: "Product",
            title: "Product lens",
            body: "Scenarios, value, rules — what, not how to implement",
            accent: "#7b5cff",
          },
          {
            id: "requirements",
            badge: "Requirements",
            title: "Requirement items",
            body: "Features + edge cases + acceptance — testable and schedulable",
            accent: "#2e6bff",
          },
          {
            id: "document",
            badge: "Document",
            title: "Team alignment",
            body: "Versions, reviews, changelog — single source of truth",
            accent: "#d55559",
          },
        ],
        takeaway:
          "PRD = **Product Requirements Document**: clarify what to build with context, scope, and acceptance — so the team can build, test, and retrospect without guessing.",
      },
    ],
    seo: [
      {
        slug: "what-is-seo",
        title: "What Is SEO?",
        excerpt: "Search Engine Optimization — being found and clicked in search results.",
        readMinutes: 3,
        intro:
          "**SEO** stands for **Search Engine Optimization**: improving your site and content so it ranks and gets clicks in Google, Bing, and other search engines.",
        sections: [
          {
            heading: "Full name · Search Engine Optimization",
            body:
              "The goal is not to trick algorithms — it’s to make pages **clear, crawlable, and aligned with search intent** so engines can recommend them to the right users.",
          },
          {
            heading: "What SEO actually does",
            body:
              "Three layers: **can be crawled** (technical access), **can be understood** (titles, structure, semantics), **deserves to rank** (quality, UX, authority). Technical SEO, content SEO, and off-site signals all serve these.",
          },
        ],
        takeaway:
          "SEO = the right people finding you in search — through structure, content, and experience, not keyword stuffing.",
      },
      {
        slug: "why-seo",
        title: "Why SEO Matters",
        excerpt: "Organic search: high intent, low marginal cost, compounding returns.",
        readMinutes: 3,
        intro:
          "Paid ads stop when spend stops. SEO builds **durable organic visibility**. Users arrive with a question — closer to real need than passive impressions.",
        sections: [
          {
            heading: "Search is still an intent channel",
            body:
              "People search to buy, learn, and compare. Ranking means **zero marginal click cost**; missing results means invisibility to that demand.",
          },
          {
            heading: "Compounding and trust",
            body:
              "Strong pages keep earning traffic; rankings accumulate **topical authority** over time. SEO is slow heat, but it’s an asset — not a one-off campaign.",
          },
          {
            heading: "If you skip it",
            body:
              "Competitors capture demand, brand queries get intercepted, product value stays undiscovered. SEO isn’t the only channel — but ignoring search gives away precise free traffic.",
          },
        ],
        takeaway: "You need SEO because users are searching — if you’re not there, they go elsewhere.",
      },
      {
        slug: "seo-workflow",
        title: "SEO Workflow",
        excerpt: "Research → optimize → measure, on a loop.",
        readMinutes: 3,
        intro:
          "SEO isn’t a one-time meta tweak. It’s a **cycle**: know what people search, fix the site, validate with data.",
        sections: [
          {
            heading: "1. Research",
            body:
              "Pick target keywords and **search intent**; study SERPs and gaps; prioritize terms you can win and that matter.",
          },
          {
            heading: "2. Optimize",
            body:
              "**Technical**: crawlability, speed, structured data, mobile; **Content**: titles, copy, internal links matched to intent; **Off-site**: earned links and mentions. Work in topic clusters, not random tag edits.",
          },
          {
            heading: "3. Measure",
            body:
              "Track rankings, clicks, impressions (Search Console, etc.); watch on-page engagement and conversion; iterate. SEO lags — review on a **monthly** cadence, not daily panic.",
          },
        ],
        takeaway: "Research sets direction, optimization ships it, measurement closes the loop.",
      },
    ],
    ai: [
      {
        slug: "llm-and-agent",
        title: "LLMs vs AI Agents",
        excerpt: "Models understand and generate; agents plan, use tools, and finish tasks.",
        readMinutes: 4,
        intro:
          "**LLM** (Large Language Model) and **AI Agent** are often paired — but they play different roles: brain vs system that acts.",
        sections: [
          {
            heading: "What is an LLM",
            body:
              "A **Large Language Model** trained on massive text: strong at language, reasoning, and summarization. Alone, it only **outputs text** — it can’t query your DB, send email, or edit files by itself.",
          },
          {
            heading: "What is an Agent",
            body:
              "An **Agent** wraps the LLM with **goals, planning, and tools**: break tasks into steps, pick APIs/scripts, react to results, loop until done. Plugin-enabled chatbots and coding agents live here.",
          },
          {
            heading: "How they relate",
            body:
              "The LLM provides **language and decisions**; the Agent provides **execution and the outside world**. Without an LLM, agents struggle with messy instructions; without an Agent, an LLM stays a chat box — hard to finish multi-step work.",
          },
        ],
        takeaway:
          "LLMs think and speak; agents act and iterate — shipping usually means LLM + tools + workflow.",
      },
      {
        slug: "rag",
        title: "What Is RAG?",
        excerpt: "Retrieval-Augmented Generation — retrieve first, then generate.",
        readMinutes: 3,
        intro:
          "LLM training has cutoffs and no access to your private docs. **RAG** retrieves relevant chunks into context before the model answers.",
        sections: [
          {
            heading: "Full name · Retrieval-Augmented Generation",
            body:
              "**Retrieve** relevant passages from a knowledge base (vector store, docs), then **generate** an answer with those passages in the prompt.",
          },
          {
            heading: "Problems it solves",
            body:
              "Fewer **hallucinations**; access to **fresh or internal** data; answers **traceable** to source chunks for verification.",
          },
          {
            heading: "Basic pipeline",
            body:
              "Chunk documents → embed & index → user asks → retrieve top-K chunks → append to prompt → LLM responds. In agent setups, RAG is often the “look it up” step on repeat.",
          },
        ],
        takeaway:
          "RAG = look up, then answer — so the model speaks from your data, not memory alone.",
      },
    ],
  },
};

export const fallbackKnowledgeByLocale: Record<Locale, KnowledgeContent> = {
  zh,
  en,
};
