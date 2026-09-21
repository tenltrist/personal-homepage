// Public copy only. See CONTENT.md for evidence dates and editing boundaries.
// Photos stay null until the owner approves them; never substitute a generated identity.
export const profileMedia = { portrait: null }

export const links = {
  "email": "mailto:tenltrist@outlook.com",
  "github": "https://github.com/tenltrist",
  "tracker": "https://tenltrist.github.io/acro-ai-hot-tracker/web/",
  "resume": "./resume.pdf"
}

export const content = {
  "zh": {
    "pageTitle": "龙裕杰｜AI 产品与工作流实践者｜AI × Bio × Japan",
    "nav": [
      [
        "作品",
        "#cases"
      ],
      [
        "方法",
        "#method"
      ],
      [
        "经历",
        "#field"
      ],
      [
        "关于",
        "#about"
      ],
      [
        "联系",
        "#contact"
      ]
    ],
    "lang": "EN",
    "hero": {
      "label": "LONG YUJIE / AI × BIO × JAPAN",
      "title": "我是龙裕杰。\n把 AI 做进真实工作。",
      "role": "AI 产品与工作流实践者",
      "body": "在神户读经济学，也在 ACROBiosystems 日本市场团队实习。我从具体问题出发，把市场情报、医学翻译和团队协作，做成能运行、能检查、能继续改进的工具。",
      "primary": "看我的作品",
      "live": "体验 Hot Tracker",
      "resume": "下载简历",
      "meta": [
        "日本市场 · 业务现场",
        "经济学硕士 · 神户大学",
        "中文 / 日本語 · 双语协作"
      ],
      "status": "BASED IN KOBE, JAPAN",
      "featureLabel": "CURRENTLY BUILDING",
      "featureTitle": "从信息，到行动。",
      "featureBody": "AI Hot Tracker / 日本市场情报工作流",
      "featureLink": "进入案例",
      "featureNote": "来源治理 → 规则筛选 → 人工判断"
    },
    "proof": [
      {
        "index": "01",
        "tag": "SOURCE GOVERNANCE",
        "title": "AI Hot Tracker",
        "body": "不是再做一个新闻列表，而是把来源质量、信号筛选与下一步行动连起来。",
        "foot": "2,167 条快照信息 · 2026.09.04",
        "href": "#case-tracker"
      },
      {
        "index": "02",
        "tag": "RELIABLE DELIVERY",
        "title": "医学翻译系统",
        "body": "从一句“帮我翻译”，走到术语检索、语义复核和保存后的双语文档验收。",
        "foot": "英→日 / 英→中 · 持续迭代",
        "href": "#case-translator"
      },
      {
        "index": "03",
        "tag": "TEAM ENABLEMENT",
        "title": "团队 AI 使用路径",
        "body": "把自己的使用经验，整理成不同环境下同事能照着开始的路径。",
        "foot": "2 次内部分享 · 22 / 14 页材料",
        "href": "#case-enablement"
      }
    ],
    "method": {
      "kicker": "02 / HOW I WORK",
      "title": "先理解问题。\n再决定 AI 该做哪一步。",
      "intro": "经济学训练让我追问因果，业务现场让我看到约束。动手搭工具之前，我会先确认三件事：谁在使用，哪里最容易出错，怎样才算交付。",
      "imageLabel": "CONCEPT VISUAL / AI-GENERATED",
      "imageNote": "概念视觉，不是产品截图。来源、规则、模型和人工复核，是我设计工作流时拆开的四个部分。",
      "principles": [
        [
          "先找反复出现的摩擦",
          "从信息分散、术语反复确认、环境配置困难等具体问题入手，而不是先挑模型。"
        ],
        [
          "把判断写成可检查的规则",
          "保留来源与版本，用失败案例修正流程。规则检查和语义正确是两件事。"
        ],
        [
          "让人的经验留在系统里",
          "AI 负责加速，人负责取舍。把确认过的反馈留下，让下一次工作不必从头开始。"
        ]
      ]
    },
    "cases": {
      "kicker": "01 / SELECTED CASES",
      "title": "三个场景，\n三种产品判断。",
      "intro": "信息太多时，先治理来源。错误代价高时，先设计验收。工具用不起来时，先降低入口门槛。下面是我在真实工作中做出的选择。",
      "tracker": {
        "index": "CASE 01 / FLAGSHIP",
        "title": "AI Hot Tracker",
        "subtitle": "为日本市场工作搭建的公开信息情报系统。",
        "claim": "比“每天多读几条新闻”更重要的是：知道信息从哪里来，哪些值得看，接下来要做什么。",
        "tags": [
          "REAL BUSINESS",
          "DATA OPS",
          "JAPAN MARKET"
        ],
        "stages": [
          "公开来源池",
          "健康检查",
          "结构化采集",
          "规则去重分类",
          "时间线 / 矩阵",
          "人工复核",
          "日报 / 行动"
        ],
        "annotations": [
          [
            "01",
            "来源健康",
            "先知道哪里失效、哪里可信"
          ],
          [
            "02",
            "业务结构",
            "公司、客户与行业信号分层"
          ],
          [
            "03",
            "行动接口",
            "从“看见信息”走到“下一步做什么”"
          ]
        ],
        "sections": [
          [
            "业务问题",
            "官网、新闻、活动与社交账号各有口径。只把内容抓在一起，仍然会遇到重复、失效来源和“看完不知道做什么”的问题。"
          ],
          [
            "产品判断",
            "先做来源健康与信息分层，再做摘要。公开情报和私有业务状态分开，避免把内部判断带进公开页面。"
          ],
          [
            "实现取舍",
            "使用 AI 辅助开发，运行以规则为主。当前快照使用规则处理与人工导入摘要，不把它写成全自动 LLM 分析。"
          ],
          [
            "验证与下一步",
            "用来源健康、原文抽查和失败案例校准。接下来关注有效信号与实际使用反馈，而不是单纯增加抓取量。"
          ]
        ],
        "metrics": [
          [
            "32",
            "命中公司"
          ],
          [
            "145",
            "有产出的来源"
          ],
          [
            "2,167",
            "快照信息"
          ],
          [
            "42",
            "人工导入摘要"
          ]
        ],
        "metricNote": "2026.09.04 本地快照，90 天窗口。来源数指该批次产生信息的来源，不代表全部实时健康；界面图为 8 月存档，公开站另行更新。",
        "link": "打开真实产品",
        "context": [
          [
            "我的工作",
            "需求定义 / 来源治理 / AI 辅助开发"
          ],
          [
            "当前状态",
            "已发布 · 规则处理 + 人工摘要"
          ],
          [
            "交付物",
            "公开仪表盘 / 时间线 / 日报"
          ]
        ]
      },
      "translator": {
        "index": "CASE 02 / DOMAIN WORKFLOW",
        "title": "医学翻译系统",
        "subtitle": "让医学资料交付，不再只依赖“看起来翻得不错”。",
        "claim": "规则通过不等于语义正确。我把这条边界做进流程：新译文没有实际语义复核，就不能直接标为可交付。",
        "steps": [
          [
            "01",
            "绑定源文件",
            "用 SHA-256 防止旧译文匹配到新版本"
          ],
          [
            "02",
            "分级检索",
            "批准术语、官方资料与参考候选分开"
          ],
          [
            "03",
            "区分交付路径",
            "日文走领域质控；中文保留轻量完整性检查"
          ],
          [
            "04",
            "规则 + 语义复核",
            "检查数字、单位、编号；语义由实际复核记录兜底"
          ],
          [
            "05",
            "保存后验收",
            "核对双语 DOCX 的英文、图片、表格与最终版式"
          ],
          [
            "06",
            "批准后回流",
            "默认只读，明确批准的内容才写回记忆"
          ]
        ],
        "metrics": [
          [
            "30",
            "英日资料对"
          ],
          [
            "482",
            "ACRO 术语条目"
          ],
          [
            "3",
            "PASS / REVIEW / FAIL"
          ],
          [
            "READ ONLY",
            "默认记忆模式"
          ]
        ],
        "constraints": [
          "源文件变化即拒绝旧载荷",
          "缺少语义复核 → REVIEW",
          "复杂对象保留并标记确认",
          "最终版式检查绑定保存后文件"
        ],
        "proof": "同一工具不意味着同一套流程。日文交付需要领域术语与严格复核，中文稿优先保证完整性和可读性；按实际风险分配检查，才能既可靠又可用。",
        "context": [
          [
            "我的工作",
            "流程设计 / Prompt / QA 规则 / AI 辅助实现"
          ],
          [
            "当前状态",
            "本地工具 · 持续迭代"
          ],
          [
            "交付物",
            "英日专业稿 / 英中轻量稿"
          ]
        ]
      },
      "enablement": {
        "index": "CASE 03 / INTERNAL ENABLEMENT",
        "title": "团队 AI 使用路径",
        "subtitle": "工具会用之后，还有一道题：别人能不能开始用。",
        "claim": "同事遇到的第一道障碍未必是 Prompt，可能只是配置、权限，或不知道该拿什么任务开始。",
        "decks": [
          {
            "image": "./assets/codex-team-training-cover.png",
            "label": "22 PAGES",
            "title": "Codex 从入门到实战",
            "note": "基础操作、真实业务场景、协作方式与安全边界。"
          },
          {
            "image": "./assets/codex-cn-guide-cover.png",
            "label": "14 PAGES",
            "title": "国内配置方法论",
            "note": "DeepSeek、识图与新手照做路径，降低环境门槛。"
          },
          {
            "image": "./assets/codex-safety-slide.png",
            "label": "SAFETY",
            "title": "权限最小化",
            "note": "培训时使用的权限分级示例，说明不同自动化程度的风险；不作为当前版本的配置说明。"
          }
        ],
        "metrics": [
          [
            "2",
            "次内部分享"
          ],
          [
            "22",
            "页入门实战"
          ],
          [
            "14",
            "页配置指南"
          ],
          [
            "HUMAN",
            "最终责任"
          ]
        ],
        "proof": "完成两次分享与两份材料，是目前可以确认的产出。下一步需要通过同事能否独立完成任务、在哪一步卡住，判断使用路径是否真的有效。",
        "context": [
          [
            "我的工作",
            "材料编写 / 场景拆解 / 内部分享"
          ],
          [
            "当前状态",
            "已完成 2 次分享"
          ],
          [
            "交付物",
            "22 页实战材料 / 14 页配置指南"
          ]
        ]
      }
    },
    "lab": {
      "kicker": "03 / PERSONAL LAB",
      "title": "Personal Cognition OS",
      "state": "DAILY USE / 2026",
      "intro": "我把 Obsidian 里的 AI 角色、长期记忆和判断方法，逐步做成一套个人认知系统。它不是一个“万能助手”，而是多个有边界的角色围绕同一份证据协作。",
      "decisions": [
        [
          "角色编排",
          "把采访、决策、情绪与整理拆成不同角色，各自保留任务范围和记忆规则，减少一个助手包办一切时的混淆。"
        ],
        [
          "证据分层",
          "区分已确认事实、亲历经验、当前分析与稳定模式，避免模型把推测写成“关于我的真相”。"
        ],
        [
          "判断阶梯",
          "用五层判断与置信度匹配行动，不让 AI 替我拍板，也不让低置信判断伪装成结论。"
        ]
      ],
      "note": "长期用户是我自己。这不是外部用户增长的案例，而是我每天观察 Agent 记忆、角色边界与交互体验的实验场。"
    },
    "field": {
      "kicker": "04 / BEYOND THE SCREEN",
      "title": "工具之外，\n我也在现场。",
      "intro": "理解用户，并不只发生在屏幕前。展会上的一句追问、课堂上的一次答疑、日文资料里一个不能含糊的词，都在影响我怎样做产品。",
      "slots": [
        {
          "index": "01",
          "image": null,
          "alt": "",
          "label": "OSAKA / KOBE · 2025–2026",
          "title": "国际展会商务口译",
          "proof": "在大阪健康展、神户珠宝展参与中日英口译，协助参展商与日本买家沟通。先听懂对方真正想确认的内容，再传达意思。",
          "capability": "跨文化沟通 / 现场需求澄清"
        },
        {
          "index": "02",
          "image": null,
          "alt": "",
          "label": "KOBE UNIVERSITY · 2025–NOW",
          "title": "神户大学教学助理",
          "proof": "协助百人规模国际化课程，承担课前准备、FAQ 答疑与教务协调。把反复出现的问题整理成能被重复使用的答案。",
          "capability": "信息组织 / 服务流程 / 双语协作"
        },
        {
          "index": "03",
          "image": null,
          "alt": "",
          "label": "KOBE · 2025",
          "title": "内容质量与语言数据",
          "proof": "在神户新闻社见学中观察从选题、取材到校审的流程；同期参与 funcrowd 日语语音录入。两种经历让我更重视内容进入系统之前的质量。",
          "capability": "内容质控观察 / 日语语音数据实践"
        },
        {
          "index": "04",
          "image": null,
          "alt": "",
          "label": "JAPAN MARKET · 2025.03–09",
          "title": "亚马逊日本站推广",
          "proof": "参与日本站产品推广，从社群触达、推广执行到用户反馈收集。关注用户为什么愿意了解一个产品，再调整传达方式。",
          "capability": "社群触达 / 推广执行 / 用户反馈"
        }
      ]
    },
    "about": {
      "kicker": "05 / BACKGROUND",
      "title": "经济学的结构感，\n产品的动手能力。",
      "statement": "经济学帮我拆解问题，AI 让我更快验证想法，在日本的学习与工作则让我习惯跨语言沟通。我想把这三种经验放在一起：既能理解业务，也能把一个想法往前做一步。",
      "columns": [
        [
          "产品与工作流",
          [
            "问题定义与流程拆解",
            "Prompt / Agent 编排",
            "MCP / Skill 工具化",
            "来源治理与 QA 规则",
            "PRD / SOP / 内部培训"
          ]
        ],
        [
          "数据与研究",
          [
            "R / Stata 熟练",
            "计量经济学与微观数据分析",
            "Python / SQL 基础，可与 AI 协作验证",
            "公开信息结构化与规则分析",
            "Wind / Bloomberg 基础"
          ]
        ],
        [
          "日本与生物医药",
          [
            "中文母语 · 日语 N1",
            "在日四年，可学术与商务沟通",
            "生物医药日语内容与术语",
            "日本市场 / 展会 / 口译经验",
            "英语资料阅读"
          ]
        ]
      ],
      "timeline": [
        [
          "2026.06–NOW",
          "ACROBiosystems",
          "日本市场实习 · AI 工作流 / 内容 / 市场支持"
        ],
        [
          "2025–2027",
          "神户大学",
          "经济学硕士"
        ],
        [
          "2022–2025",
          "冈山商科大学",
          "经济学学士 · GPA 3.5 / 4.0"
        ],
        [
          "2019–2023",
          "江西师范大学",
          "日语文学学士"
        ]
      ],
      "research": {
        "label": "RESEARCH / EXPLORING",
        "title": "先验证数据，\n再收敛研究问题。",
        "body": "修士论文正在选题与可行性验证阶段，关注不确定性、环境与企业行为等经济问题。当前工作是读原文、核查复制数据、复算基准结果并检查识别边界；尚未定题，不把阶段性复算写成最终结论。",
        "methods": [
          "公开数据核验",
          "基准复算",
          "识别设计",
          "R / Stata"
        ]
      },
      "shelfTitle": "工作台上，还在继续。",
      "shelfIntro": "一些来自日常需要的工具与个人实验。各有用途，也处在不同的成熟阶段。",
      "shelf": [
        [
          "Job Hunt v2",
          "SEARCH SYSTEM",
          "40+ 公司入口、直接抓取、重试与双语文档。"
        ],
        [
          "DeepSeek Web Search MCP",
          "OPEN TOOL / v1.2",
          "为无法联网的模型补充可复用搜索能力。"
        ],
        [
          "JD Match Assistant",
          "WORKFLOW PROTOTYPE",
          "覆盖 80+ JD，并沉淀筛选标准与投递方案。"
        ],
        [
          "Fund Decision Coach",
          "FINTECH LAB",
          "已实现 CLI 持仓诊断、规则引擎与 AKShare 数据接入。"
        ],
        [
          "zh-workplace",
          "EVIDENCE-FIRST COACH",
          "用 20 个评估案例约束职场判断、隐私与证据边界。"
        ],
        [
          "Soli",
          "AIGC CREATIVE",
          "用角色与桌宠原型保留 AI 产品之外的创作感。"
        ]
      ],
      "human": "我通常先遇到一个真实问题，再去找方法、搭工具。做出来以后，回头看哪些判断是对的、哪些只是想当然。比起先把自己定义成某一种人，我更愿意让作品慢慢给出答案。"
    },
    "contact": {
      "kicker": "06 / LET’S TALK",
      "title": "聊一个真实的问题，\n从这里开始。",
      "body": "如果你的团队正在探索 AI 产品、工作流或日本市场，我们可以从一个具体场景聊起。我会带上做过的东西，也坦诚说清还需要验证的部分。",
      "email": "tenltrist@outlook.com",
      "emailLabel": "写邮件",
      "github": "GitHub",
      "tracker": "Live Product",
      "resume": "简历 PDF · 09.01",
      "location": "KOBE, JAPAN / 神户"
    },
    "footer": "保持好奇，也把事情做实。",
    "ui": {
      "skip": "跳到正文",
      "nav": "主要导航",
      "language": "Switch to English",
      "overview": "代表作品概览",
      "updated": "内容更新 · 2026.09.07",
      "resumeDate": "简历版本 · 2026.09.01",
      "screenshot": "真实界面存档 · 2026.08.25",
      "screenshotAlt": "AI Hot Tracker 的来源健康、信息筛选与市场信号面板",
      "gallery": "实际培训材料",
      "details": "展开实现与验证细节",
      "snapshot": "案例快照 · 2026.09.01",
      "portraitAlt": "龙裕杰的个人肖像"
    }
  },
  "en": {
    "pageTitle": "Yujie Long | AI Product & Workflow Practitioner | AI × Bio × Japan",
    "nav": [
      [
        "Work",
        "#cases"
      ],
      [
        "Approach",
        "#method"
      ],
      [
        "Experience",
        "#field"
      ],
      [
        "About",
        "#about"
      ],
      [
        "Contact",
        "#contact"
      ]
    ],
    "lang": "中",
    "hero": {
      "label": "LONG YUJIE / AI × BIO × JAPAN",
      "title": "I’m Yujie.\nI build AI into real work.",
      "role": "AI Product & Workflow Practitioner",
      "body": "An economics master’s student in Kobe and a Japan-market intern at ACROBiosystems. I turn specific problems in intelligence, medical translation, and team collaboration into tools that run, can be checked, and keep improving.",
      "primary": "Explore my work",
      "live": "Try Hot Tracker",
      "resume": "Download résumé",
      "meta": [
        "Japan market · Hands-on experience",
        "Economics master’s · Kobe University",
        "Chinese / Japanese · Bilingual work"
      ],
      "status": "BASED IN KOBE, JAPAN",
      "featureLabel": "CURRENTLY BUILDING",
      "featureTitle": "From information\nto a next step.",
      "featureBody": "AI Hot Tracker / Japan-market intelligence",
      "featureLink": "Read the case",
      "featureNote": "Source governance → Rules → Human judgment"
    },
    "proof": [
      {
        "index": "01",
        "tag": "SOURCE GOVERNANCE",
        "title": "AI Hot Tracker",
        "body": "Connecting source quality, signal selection, and the next action—not just another news feed.",
        "foot": "2,167 snapshot items · 2026.09.04",
        "href": "#case-tracker"
      },
      {
        "index": "02",
        "tag": "RELIABLE DELIVERY",
        "title": "Medical Translator",
        "body": "From “translate this” to trusted terms, semantic review, and a checked bilingual document.",
        "foot": "EN → JA / EN → ZH · In development",
        "href": "#case-translator"
      },
      {
        "index": "03",
        "tag": "TEAM ENABLEMENT",
        "title": "Team AI Adoption",
        "body": "Turning personal practice into a starting path for colleagues with different setups.",
        "foot": "2 internal sessions · 22 / 14-page materials",
        "href": "#case-enablement"
      }
    ],
    "method": {
      "kicker": "02 / HOW I WORK",
      "title": "Understand the problem.\nThen choose where AI fits.",
      "intro": "Economics makes me ask about causality; work makes constraints concrete. Before building, I clarify who uses the tool, where it can fail, and what counts as delivery.",
      "imageLabel": "CONCEPT VISUAL / AI-GENERATED",
      "imageNote": "A concept visual, not a product screenshot. Sources, rules, models, and human review are separate parts of my workflow design.",
      "principles": [
        [
          "Find recurring friction",
          "Start with fragmented information, repeated terminology checks, or setup problems—not a model choice."
        ],
        [
          "Make judgment inspectable",
          "Keep sources and versions; improve the flow with failure cases. Passing rules is not the same as being semantically correct."
        ],
        [
          "Keep human experience in the loop",
          "AI accelerates; people make tradeoffs. Retain approved feedback so the next task does not start from zero."
        ]
      ]
    },
    "cases": {
      "kicker": "01 / SELECTED CASES",
      "title": "Three contexts.\nThree product decisions.",
      "intro": "Too much information calls for source governance. Costly errors call for delivery checks. Adoption friction calls for a better starting point. These cases show the choices I made.",
      "tracker": {
        "index": "CASE 01 / FLAGSHIP",
        "title": "AI Hot Tracker",
        "subtitle": "A public-information intelligence system built for Japan-market work.",
        "claim": "The goal is not to read more news. It is to know where a signal came from, whether it matters, and what to do next.",
        "tags": [
          "REAL BUSINESS",
          "DATA OPS",
          "JAPAN MARKET"
        ],
        "stages": [
          "Public sources",
          "Health check",
          "Structured collection",
          "Rule-based dedupe",
          "Timeline / matrix",
          "Human review",
          "Brief / action"
        ],
        "annotations": [
          [
            "01",
            "Source health",
            "Know what failed and what can be trusted"
          ],
          [
            "02",
            "Business structure",
            "Separate company, customer, and industry signals"
          ],
          [
            "03",
            "Action interface",
            "Move from seeing information to a next step"
          ]
        ],
        "sections": [
          [
            "The problem",
            "Websites, news, events, and social feeds use different structures. Aggregation alone leaves duplicates, failed sources, and no clear next action."
          ],
          [
            "The decision",
            "Build source health and signal structure before summaries. Keep public intelligence separate from private business judgments."
          ],
          [
            "The tradeoff",
            "Developed with AI assistance, with rules as the runtime foundation. This snapshot combines rules and manually imported summaries, not autonomous LLM analysis."
          ],
          [
            "Validation & next step",
            "Check source health, original pages, and failure cases. Focus next on useful signals and real usage feedback, not collection volume alone."
          ]
        ],
        "metrics": [
          [
            "32",
            "matched companies"
          ],
          [
            "145",
            "sources with items"
          ],
          [
            "2,167",
            "snapshot items"
          ],
          [
            "42",
            "imported summaries"
          ]
        ],
        "metricNote": "Local snapshot: Sep 4, 2026; 90-day window. Source count means sources contributing items, not all currently healthy. The screenshot is an August archive; the public site updates separately.",
        "link": "Open live product",
        "context": [
          [
            "My work",
            "Problem framing / source governance / AI-assisted development"
          ],
          [
            "Status",
            "Published · Rules + manual summaries"
          ],
          [
            "Output",
            "Public dashboard / timelines / briefs"
          ]
        ]
      },
      "translator": {
        "index": "CASE 02 / DOMAIN WORKFLOW",
        "title": "Medical Translator",
        "subtitle": "Medical document delivery needs more than a translation that sounds plausible.",
        "claim": "Passing rules does not prove semantic accuracy. New translations without a recorded semantic review cannot be marked ready for delivery.",
        "steps": [
          [
            "01",
            "Bind the source",
            "SHA-256 prevents stale translations from matching new files"
          ],
          [
            "02",
            "Tier retrieval",
            "Keep approved terms, official material, and reference candidates separate"
          ],
          [
            "03",
            "Separate delivery paths",
            "Domain QA for Japanese; lighter completeness checks for Chinese"
          ],
          [
            "04",
            "Rules + semantic review",
            "Check numbers, units, and IDs; require a real semantic review record"
          ],
          [
            "05",
            "Verify the saved file",
            "Check English, images, tables, and the final bilingual DOCX layout"
          ],
          [
            "06",
            "Approve before learning",
            "Memory is read-only unless an update is explicitly approved"
          ]
        ],
        "metrics": [
          [
            "30",
            "EN/JP document pairs"
          ],
          [
            "482",
            "ACRO glossary rows"
          ],
          [
            "3",
            "PASS / REVIEW / FAIL"
          ],
          [
            "READ ONLY",
            "default memory mode"
          ]
        ],
        "constraints": [
          "Reject stale payloads",
          "Missing semantic review → REVIEW",
          "Preserve and flag complex objects",
          "Layout checks bind to the saved file"
        ],
        "proof": "One tool does not need one uniform workflow. Japanese delivery needs domain terminology and stricter review; Chinese drafts prioritize completeness and readability. Allocate checks according to the actual risk.",
        "context": [
          [
            "My work",
            "Workflow / prompts / QA rules / AI-assisted implementation"
          ],
          [
            "Status",
            "Local tool · Iterating"
          ],
          [
            "Output",
            "EN–JA specialist / EN–ZH lightweight documents"
          ]
        ]
      },
      "enablement": {
        "index": "CASE 03 / INTERNAL ENABLEMENT",
        "title": "Team AI Adoption",
        "subtitle": "After learning a tool myself, the next question is whether someone else can begin.",
        "claim": "The first barrier may not be prompting. It may be setup, permissions, or not knowing which task to try first.",
        "decks": [
          {
            "image": "./assets/codex-team-training-cover.png",
            "label": "22 PAGES",
            "title": "Codex: from entry to practice",
            "note": "Core operations, real work scenarios, collaboration, and safety boundaries."
          },
          {
            "image": "./assets/codex-cn-guide-cover.png",
            "label": "14 PAGES",
            "title": "Domestic setup methodology",
            "note": "DeepSeek, vision, and a copyable path for first-time users."
          },
          {
            "image": "./assets/codex-safety-slide.png",
            "label": "SAFETY",
            "title": "Least privilege by default",
            "note": "An archived permission-level example from training, not current-version configuration guidance."
          }
        ],
        "metrics": [
          [
            "2",
            "internal sessions"
          ],
          [
            "22",
            "intro / practice pages"
          ],
          [
            "14",
            "setup-guide pages"
          ],
          [
            "HUMAN",
            "final accountability"
          ]
        ],
        "proof": "Two sessions and two sets of materials are the confirmed outputs. The next test is whether colleagues can complete a task independently, and where they still get stuck.",
        "context": [
          [
            "My work",
            "Materials / task breakdown / internal sessions"
          ],
          [
            "Status",
            "2 sessions completed"
          ],
          [
            "Output",
            "22-page practice deck / 14-page setup guide"
          ]
        ]
      }
    },
    "lab": {
      "kicker": "03 / PERSONAL LAB",
      "title": "Personal Cognition OS",
      "state": "DAILY USE / 2026",
      "intro": "AI roles, long-term memory, and judgment methods inside Obsidian are becoming a personal cognition system. It is not one universal assistant; bounded roles collaborate around the same evidence.",
      "decisions": [
        [
          "Role orchestration",
          "Separate interviewing, decision support, emotions, and organization into roles with their own scope and memory rules."
        ],
        [
          "Evidence layers",
          "Confirmed fact, lived experience, current analysis, and stable pattern remain distinct so inference does not become identity."
        ],
        [
          "Judgment ladder",
          "A five-level ladder matches confidence to action; AI frames decisions without taking the final vote."
        ]
      ],
      "note": "I am the long-term user. This is not an external-growth case; it is a daily testbed for agent memory, role boundaries, and interaction design."
    },
    "field": {
      "kicker": "04 / BEYOND THE SCREEN",
      "title": "The work also happens\naway from the screen.",
      "intro": "A question at an exhibition, a recurring student problem, a Japanese term that cannot be vague—these experiences shape how I understand users and build products.",
      "slots": [
        {
          "index": "01",
          "image": null,
          "alt": "",
          "label": "OSAKA / KOBE · 2025–2026",
          "title": "Business interpreting",
          "proof": "Chinese–Japanese–English interpreting at health and jewelry exhibitions, helping exhibitors communicate with Japanese buyers. Understand what someone needs to confirm before translating their words.",
          "capability": "Cross-cultural communication / Needs clarification"
        },
        {
          "index": "02",
          "image": null,
          "alt": "",
          "label": "KOBE UNIVERSITY · 2025–NOW",
          "title": "Teaching assistant",
          "proof": "Supported an international course of around 100 students through class preparation, FAQs, and coordination. Turned recurring questions into reusable answers.",
          "capability": "Information design / Service workflow / Bilingual work"
        },
        {
          "index": "03",
          "image": null,
          "alt": "",
          "label": "KOBE · 2025",
          "title": "Content quality & language data",
          "proof": "Observed editorial work from story selection to proofreading at Kobe Shimbun, and contributed Japanese voice recordings through funcrowd. Both experiences highlighted quality before content enters a system.",
          "capability": "Editorial process observation / Japanese voice data"
        },
        {
          "index": "04",
          "image": null,
          "alt": "",
          "label": "JAPAN MARKET · 2025.03–09",
          "title": "Amazon Japan promotion",
          "proof": "Supported product promotion for Amazon Japan through community outreach, campaign execution, and user feedback collection. Focused on what makes people want to understand a product before adjusting the message.",
          "capability": "Community outreach / Promotion / User feedback"
        }
      ]
    },
    "about": {
      "kicker": "05 / BACKGROUND",
      "title": "An economist’s structure.\nA builder’s practice.",
      "statement": "Economics helps me frame problems. AI helps me test ideas. Studying and working in Japan makes cross-language communication part of daily life. I bring these together to understand the business and move an idea one step closer to working.",
      "columns": [
        [
          "Product & workflow",
          [
            "Problem framing and process design",
            "Prompt / agent orchestration",
            "MCP / skill-based tooling",
            "Source governance and QA rules",
            "PRD / SOP / internal enablement"
          ]
        ],
        [
          "Data & research",
          [
            "R / Stata proficiency",
            "Econometrics and micro-data analysis",
            "Basic Python / SQL with AI-assisted validation",
            "Public-information structuring and rule analysis",
            "Wind / Bloomberg basics"
          ]
        ],
        [
          "Japan & biopharma",
          [
            "Native Chinese · JLPT N1",
            "Four years in Japan; academic and business communication",
            "Biopharma Japanese content and terminology",
            "Japan-market, exhibition, and interpreting experience",
            "English source reading"
          ]
        ]
      ],
      "timeline": [
        [
          "2026.06–NOW",
          "ACROBiosystems",
          "Japan market intern · AI workflow / content / market support"
        ],
        [
          "2025–2027",
          "Kobe University",
          "M.A. Economics"
        ],
        [
          "2022–2025",
          "Okayama Shoka University",
          "B.A. Economics · GPA 3.5 / 4.0"
        ],
        [
          "2019–2023",
          "Jiangxi Normal University",
          "B.A. Japanese"
        ]
      ],
      "research": {
        "label": "RESEARCH / EXPLORING",
        "title": "Verify the data.\nThen narrow the question.",
        "body": "My master’s topic is still being screened for feasibility, with interests in uncertainty, the environment, and firm behavior. Current work includes reading original papers, auditing replication data, recomputing baselines, and checking identification limits—not claiming a finished thesis.",
        "methods": [
          "Public-data audit",
          "Baseline replication",
          "Identification design",
          "R / Stata"
        ]
      },
      "shelfTitle": "Still on the workbench.",
      "shelfIntro": "Tools and personal experiments born from everyday needs, each useful at a different stage of maturity.",
      "shelf": [
        [
          "Job Hunt v2",
          "SEARCH SYSTEM",
          "40+ company entry points, direct scraping, retries, and bilingual docs."
        ],
        [
          "DeepSeek Web Search MCP",
          "OPEN TOOL / v1.2",
          "Adds reusable search to models that cannot browse."
        ],
        [
          "JD Match Assistant",
          "WORKFLOW PROTOTYPE",
          "80+ JDs analyzed with reusable screening criteria and application plans."
        ],
        [
          "Fund Decision Coach",
          "FINTECH LAB",
          "CLI portfolio diagnosis, rule engine, and AKShare market access implemented."
        ],
        [
          "zh-workplace",
          "EVIDENCE-FIRST COACH",
          "Twenty evaluation cases constrain workplace judgment, privacy, and evidence."
        ],
        [
          "Soli",
          "AIGC CREATIVE",
          "A character / desktop-pet prototype that preserves creative range beyond workflow systems."
        ]
      ],
      "human": "I usually start with a real problem, then find a method and build a tool. Afterwards I revisit what was sound and what I had assumed. Rather than define myself too early, I would like the work to speak over time."
    },
    "contact": {
      "kicker": "06 / LET’S TALK",
      "title": "Let’s start with\na real problem.",
      "body": "If your team is exploring AI products, workflows, or the Japan market, let’s talk about a concrete context. I’ll bring the work I have done—and be clear about what still needs testing.",
      "email": "tenltrist@outlook.com",
      "emailLabel": "Email me",
      "github": "GitHub",
      "tracker": "Live Product",
      "resume": "Résumé · Sep 1",
      "location": "KOBE, JAPAN / 神户"
    },
    "footer": "Stay curious. Make it work.",
    "ui": {
      "skip": "Skip to content",
      "nav": "Main navigation",
      "language": "切换为中文",
      "overview": "Selected work overview",
      "updated": "UPDATED · 2026.09.07",
      "resumeDate": "RÉSUMÉ · 2026.09.01",
      "screenshot": "INTERFACE ARCHIVE · 2026.08.25",
      "screenshotAlt": "AI Hot Tracker dashboard showing source health, filters, and market signals",
      "gallery": "Actual training materials",
      "details": "Implementation & verification details",
      "snapshot": "CASE SNAPSHOT · 2026.09.01",
      "portraitAlt": "Portrait of Yujie Long"
    }
  }
}
