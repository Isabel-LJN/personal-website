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
        title: "SEO 简单介绍",
        excerpt:
          "独立站获客、谷歌三大流量路径、SEO 定义与分类，以及站内优化的关键词根基。",
        readMinutes: 12,
        intro:
          "搭建并运营谷歌独立站（Independent Site）的目的，是**获取精准流量、吸引潜在客户进店，最终实现咨询、下单与成交**。网站要产生订单，最基础的前提是：客户能看见你、愿意点进来。海外客户找产品、找货源，主要就是在谷歌搜索关键词（例如 clothes wholesale）。想从海量结果里被找到，就要理解谷歌的流量获取体系。",
        sections: [
          {
            heading: "谷歌三大线上获客方式",
            body:
              "1. **SEO 搜索引擎优化（免费自然流量）**\n不直接给谷歌投广告费，通过优化网站内容、页面结构、外部信任链接，让网站在免费自然搜索位获得靠前排名；前期投入人力，后期零点击成本。\n2. **SEM 搜索引擎营销（付费流量）**\n即 Google Ads，花钱买关键词广告位，带「Ad」标识优先展示，按点击扣费；投放就有曝光，停投立刻没流量，见效快但需持续预算。\n3. **品牌价值流量**\n靠口碑、线下宣传、老客沉淀，用户直接搜品牌名找你；不受竞价与自然排名波动影响，信任度高、转化最稳。",
          },
          {
            heading: "什么是 SEO",
            body:
              "**SEO** = **Search Engine Optimization**（搜索引擎优化）。简单说：免费优化网站与内容，让百度、谷歌等搜索引擎自然排名靠前——用户搜关键词时优先看到你，不靠付费竞价。目的：**免费获取搜索引擎自然流量**（不用每次点击花钱），提升曝光、引流、获客，最终带动咨询与成交。",
          },
          {
            heading: "SEO 两大分类",
            body:
              "**站内 SEO（自己可控）**：标题与关键词、原创优质内容；页面结构、URL 命名、图片 alt、加载速度；**内链**（网站内部页面互相链接）。**站外 SEO（外部引流）**：**外链**（其他网站指向你的链接，提升权威度）；平台发文、社群引流、品牌曝光。站内打基础，站外建信任，两者配合。",
          },
          {
            heading: "理解谷歌排名机制",
            body:
              "海外客户在谷歌搜「lipstick」，海量网站会按固定顺序排列。谷歌排名不看人脉，只看网站**综合得分**——分数越高越靠前，低分则很难被点击。先弄懂 [[seo/google-ranking|谷歌排名搜索机制]]，再动手优化，避免盲目改页面。",
          },
          {
            heading: "关键词：站内 SEO 的根基",
            body:
              "谷歌排名的核心逻辑只有两点：**用户搜什么词**，以及**你的网站内容是否匹配这个需求**。站内 SEO 的根基就是搞定关键词——流量、询盘、成交都依托关键词产生。难点在于：你知道自己卖什么，但不确定用户到底搜什么、去哪里找真实搜索词？",
          },
          {
            heading: "如何获取关键词",
            body:
              "**第一，谷歌自带免费词库**\n在搜索框输入关键词到一半，下拉联想词就是真实高频搜索；搜完后页面底部 **Related searches** 板块同理。\n\n**第二，对标竞品**\n看排名靠前的同行网站标题、产品文案、博客，提取有效英文词汇。\n\n**第三，B2B 与问答社区**\n在 Alibaba 国际站、Quora 等看采购方提问，例如 “where to buy private label lipstick”，可做成博客长尾内容。\n\n**第四，关键词工具**\n用 Ubersuggest、Ahrefs 等查搜索量与竞争度；新站优先选**低竞争长尾词**，再逐步打大词。",
          },
        ],
        takeaway:
          "独立站要订单，先得被搜到、被点击——SEO 是零点击成本的长期获客方式；弄懂排名逻辑，从关键词调研做起。",
      },
      {
        slug: "google-ranking",
        title: "SEO 谷歌排名搜索机制",
        excerpt:
          "以「衣服批发」为例，拆解抓取、索引、匹配、打分与结果输出的完整流程。",
        readMinutes: 15,
        intro:
          "用户搜「衣服批发」，搜索结果会按固定顺序排列——这不是随机的，而是谷歌搜索机制在起作用。输入关键词后，谷歌不会随机展示页面，整套排序分为**抓取 → 索引 → 检索匹配 → 核心排名算法打分 → 结果输出**五大流程。",
        sections: [
          {
            heading: "前置流程：抓取与建立索引",
            body:
              "1. **爬虫抓取页面**\nGooglebot（谷歌爬虫）全网爬行网站，读取页面文字、图片 ALT、标题、分类、联系方式、批发价格、起订量等内容。针对「衣服批发」这类 B2B 词，爬虫会重点抓取供货、工厂、货源、一件代发等相关文本。若网站禁止爬虫、加载过慢、纯图片无文字，将无法进入索引池，用户搜不到。\n2. **存入索引数据库**\n爬虫抓取完成后，谷歌把页面拆分、标记关键词、存入巨型索引库，相当于谷歌的「线上图书目录」。只有进入索引的页面，才具备参与「衣服批发」排名的资格。",
          },
          {
            heading: "检索匹配：初步筛选和归类",
            body:
              "用户输入「衣服批发」，谷歌先做语义匹配，过滤完全不相关的页面。\n\n**精准文字匹配**\n优先识别页面里完整出现「衣服批发」、拆分词「衣服」「批发」，以及同义词：服装货源、女装工厂批发、男装批量拿货、服饰供货等。\n\n**语义理解（NLP）**\n区分搜索意图：用户搜「衣服批发」是 **B2B 采购需求**，不是买单件零售。谷歌会过滤淘宝零售单品页，优先推送工厂、批发市场、货源网站。\n\n**地域匹配**\n若用户 IP 在广州，会优先展示广州服装批发、十三行、沙河服饰货源；海外用户则推跨境服装供应链站点。\n\n筛选完成后，上万条候选页面进入打分环节。",
          },
          {
            heading: "核心：多维度权重打分",
            body:
              "候选页面按数百个排名因子综合计分，分数从高到低排列。核心权重分 4 大类：\n\n1. **页面内容相关性（基础分）**\n标题 Title、H1 是否包含「衣服批发」；正文是否讲清起批量、拿货价、工厂地址、款式、供货周期；是否有女装/童装/男装细分专区与原创货源介绍。页面全是零售穿搭、没有批发信息，会大幅降分。\n2. **网站权威度（最大权重）**\n越多高质量网站主动链接你的页面，可信度越高。服装行业媒体、批发市场官网、Alibaba 国际站等高质量外链，排名会碾压无外链小站；垃圾外链、灰产跳转则触发惩罚。域名运营多年的老站，比新站有基础权重优势。\n3. **用户体验信号（动态调整）**\n- **点击率 CTR**：标题吸引人（如「广州源头衣服批发，厂家直供」），点击多则提升排名\n- **停留时长与跳出率**：停留 3 分钟以上、低跳出率加分；1 秒关闭则降分\n- **交互行为**：查看报价、联系客服、下载批发清单等转化行为大幅提升排名\n4. **技术 SEO 基础（及格线）**\n移动端适配、加载速度、HTTPS、清晰结构、面包屑导航、图片 alt 标注「女装衣服批发」；大量广告弹窗影响浏览则扣分。",
          },
          {
            heading: "特殊算法修正机制",
            body:
              "1. **反作弊算法（Spam）**\n堆砌关键词「衣服批发衣服批发低价厂家」、购买垃圾外链、站群互刷，会被判定作弊，直接移除靠前排名。\n2. **E-E-A-T 信任度（B2B 尤其重要）**\nExperience、Expertise、Authoritativeness、Trustworthiness——页面标注工厂地址、实体档口、营业执照、真实供货实拍，信任分更高；空白页、无联系方式、虚假货源信息排名靠后。\n3. **本地搜索算法（Local Pack）**\n搜「广州衣服批发」时，首页先展示地图商家，实体批发市场、线下工厂门店优先，独立官网次之。",
          },
          {
            heading: "完整流程总结",
            body:
              "以「衣服批发」为例，完整链路如下：\n\n1. **谷歌爬虫抓取**全网服装站点，存入索引库\n2. **用户搜索**「衣服批发」，语义识别 B2B 采购意图，筛选相关页面\n3. **综合打分**：内容匹配度 + 外链权威 + 用户行为体验 + 技术达标\n4. **二次修正**：E-E-A-T、本地算法、反作弊算法调整排名\n5. **分数由高到低排序**，输出搜索结果——这就是我们看到的前后名次",
          },
        ],
        takeaway:
          "排名不是玄学：先进索引、再匹配意图、再多维打分、最后算法修正——内容、权威、体验、技术四条线同时达标，才能在「衣服批发」这类词上站稳。",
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
        title: "SEO — A Simple Introduction",
        excerpt:
          "Independent-site acquisition, Google’s three traffic paths, SEO basics, and the keyword foundation of on-site SEO.",
        readMinutes: 12,
        intro:
          "The point of building and running a Google-facing **independent site** is to **get qualified traffic, bring potential buyers in, and convert them into inquiries and orders**. Orders start with being seen and clicked. Overseas buyers look for products and suppliers mainly by searching keywords on Google (e.g. clothes wholesale). To stand out in crowded results, you need Google’s traffic system.",
        sections: [
          {
            heading: "Three ways to get traffic on Google",
            body:
              "**① SEO — organic search (free)** Optimize content, structure, and trust signals so pages rank in free results; labor upfront, zero per-click cost later. **② SEM — paid search** Google Ads buys keyword placements with an “Ad” label; pay per click, fast visibility, stops when spend stops. **③ Brand traffic** Users search your brand directly from reputation and retention — highest trust, most stable conversions.",
          },
          {
            heading: "What is SEO",
            body:
              "**SEO** = **Search Engine Optimization**. In short: improve your site and content so search engines rank you naturally when users search — without buying clicks. Goal: **free organic traffic**, more exposure, leads, and sales.",
          },
          {
            heading: "Two types of SEO",
            body:
              "**On-site SEO (you control)**: titles, keywords, quality content; structure, URLs, image alt text, speed; **internal links** between your pages. **Off-site SEO**: **backlinks** from other sites; publishing on platforms, communities, brand mentions. On-site builds the base; off-site builds authority.",
          },
          {
            heading: "How Google ranking works",
            body:
              "Search “lipstick” and sites appear in a fixed order. Google scores sites holistically — higher score, higher position. Learn [[seo/google-ranking|how Google search ranking works]] before optimizing blindly.",
          },
          {
            heading: "Keywords: the base of on-site SEO",
            body:
              "Ranking boils down to two things: **what users search** and **whether your content matches**. Keywords are the foundation — traffic, inquiries, and orders all start there. The hard part: you know your product, but not always the exact words buyers type.",
          },
          {
            heading: "How to find keywords",
            body:
              "**1. Google itself**: autocomplete suggestions; **Related searches** at the bottom of results. **2. Competitors**: titles, product copy, blogs from top-ranking sites. **3. B2B & Q&A**: Alibaba, Quora — buyer questions like “where to buy private label lipstick” make good long-tail content. **4. Tools**: Ubersuggest, Ahrefs for volume and difficulty; new sites should start with **low-competition long-tail** terms.",
          },
        ],
        takeaway:
          "Orders need visibility first — SEO is long-term, zero-click acquisition; start with how ranking works and keyword research.",
      },
      {
        slug: "google-ranking",
        title: "How Google Search Ranking Works",
        excerpt:
          "Using “clothes wholesale” as an example — crawl, index, match, score, output.",
        readMinutes: 15,
        intro:
          "Search “clothes wholesale” and results appear in a fixed order — not random. Google runs **crawl → index → retrieval & match → ranking score → SERP output** before showing pages.",
        sections: [
          {
            heading: "Prerequisite: crawl & index",
            body:
              "1. **Crawl**\nGooglebot reads text, alt tags, titles, MOQ, pricing, supply keywords. Block crawlers, slow loads, or image-only pages skip the index.\n2. **Index**\nPages are tokenized, keyword-tagged, and stored in Google’s index. Only indexed pages can rank for “clothes wholesale.”",
          },
          {
            heading: "Retrieval & intent matching",
            body:
              "Google filters irrelevant pages first.\n\n**Exact & synonym match**\n“clothes wholesale”, split terms, apparel sourcing, factory bulk orders, etc.\n\n**Semantic intent (NLP)**\n“clothes wholesale” signals **B2B sourcing**, not retail — retail product pages drop out.\n\n**Geo match**\nGuangzhou IP may surface local wholesale markets; overseas users see cross-border suppliers.\n\nThousands of candidates then move to scoring.",
          },
          {
            heading: "Core: multi-factor scoring",
            body:
              "Hundreds of signals roll into a score. Four pillars:\n\n1. **Content relevance**\nTitle/H1 match, wholesale details (MOQ, pricing, lead time), original category content — not retail-only pages.\n2. **Authority (largest weight)**\nQuality backlinks from industry media, marketplaces, B2B platforms; spam links penalize. Older domains carry baseline trust.\n3. **User experience signals**\n- **CTR**: compelling titles earn more clicks and rank boosts\n- **Dwell & bounce**: long visits help; instant exits hurt\n- **Interactions**: quotes, contact, downloads lift rankings\n4. **Technical baseline**\nMobile, speed, HTTPS, structure, alt text; intrusive ads hurt.",
          },
          {
            heading: "Special algorithm layers",
            body:
              "1. **Anti-spam**\nKeyword stuffing, link schemes, PBNs → penalties.\n2. **E-E-A-T**\nReal address, licenses, photos build trust for B2B wholesale.\n3. **Local Pack**\n“Guangzhou clothes wholesale” may surface map listings before organic sites.",
          },
          {
            heading: "End-to-end flow",
            body:
              "1. **Crawl & index** apparel sites\n2. **User searches** “clothes wholesale” → B2B intent filter\n3. **Score** content + authority + UX + tech\n4. **Adjust** with E-E-A-T, local, anti-spam\n5. **Sort by score** → the SERP you see",
          },
        ],
        takeaway:
          "Ranking is systematic: get indexed, match intent, score across content/authority/UX/tech, then algorithm corrections — all four lines must hold.",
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
