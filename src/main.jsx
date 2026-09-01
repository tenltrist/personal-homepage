import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const links = {
  email: 'mailto:tenltrist@outlook.com',
  github: 'https://github.com/tenltrist',
  tracker: 'https://tenltrist.github.io/acro-ai-hot-tracker/web/',
  resume: './resume.pdf',
}

const content = {
  zh: {
    pageTitle: '龙裕杰｜AI 产品与工作流实践者｜AI × Bio × Japan',
    nav: [['方法', '#method'], ['案例', '#cases'], ['现场', '#field'], ['关于', '#about'], ['联系', '#contact']],
    lang: 'EN',
    hero: {
      label: 'AI PRODUCT & WORKFLOW / BIO × JAPAN',
      title: '在真实业务里，\n把模糊任务做成可验证的 AI 工作流。',
      role: '龙裕杰 — AI 产品与工作流实践者 / AI × Bio × Japan',
      body: '目前在 ACROBiosystems 日本市场团队实习。我做的不是脱离场景的 AI Demo，而是把市场情报、医学翻译与团队使用 AI 的真实问题，拆成有来源、有边界、有质量闸门、能继续迭代的系统。',
      primary: '查看真实业务案例',
      live: '打开实际产品',
      resume: '下载简历',
      meta: ['ACROBiosystems · 日本市场实习', '神户大学 · 经济学硕士', '中日双语 · AI × Bio × Japan'],
      photoCaption: 'PORTRAIT / RESERVED',
      photoNote: '个人形象照暂时留空；只使用你后续亲自确认的真实照片。',
      status: 'BASED IN KOBE, JAPAN',
    },
    proof: [
      { index: '01', tag: 'REAL BUSINESS SYSTEM', title: 'AI Hot Tracker', body: '把日本市场的分散公开信息，做成可追溯、可检查的情报工作流。', foot: '29 家公司 · 138 个来源 · 2,110 条信息*', href: '#case-tracker' },
      { index: '02', tag: 'DOMAIN AI WORKFLOW', title: '医学翻译系统', body: '把英日医学资料翻译变成有源文件绑定、术语可信度和交付闸门的流程。', foot: '30 对资料 · 482 条术语 · 三级 QA', href: '#case-translator' },
      { index: '03', tag: 'INTERNAL ENABLEMENT', title: '团队 AI 使用路径', body: '不只自己会用，也把配置、安全边界和真实任务做成同事能上手的材料。', foot: '2 次内部分享 · 22 / 14 页指南', href: '#case-enablement' },
    ],
    method: {
      kicker: '00 / WORKING PRINCIPLE',
      title: '不是把 AI 放进每个地方，\n而是找到最该被系统化的那一步。',
      intro: '我想证明的不是“接触过多少模型”，而是能否在真实业务里识别高价值环节，建立证据链和质量标准，再让 AI 加速而不替掉人的判断。',
      imageLabel: 'SOURCE / RULE / MODEL / HUMAN REVIEW',
      imageNote: '模型只是链路中的一个模块。来源、规则、复核与责任归属同样属于产品设计。',
      principles: [
        ['业务信号先于模型', '先确认真正的任务、用户和损失，再决定是否值得引入模型。'],
        ['证据与质量闸门', '保留来源、版本、规则、badcase 和 QA 状态，让结果能被检查。'],
        ['人的判断仍然负责', 'AI 可以加速采集、翻译和整理，但边界、验收与最终拍板不能外包。'],
      ],
    },
    cases: {
      kicker: '01 / SELECTED CASES',
      title: '真实业务比技术名词，\n更能说明 AI 能力。',
      intro: '以下三个案例都来自正在发生的工作：一个情报系统、一条医学翻译生产链，以及一次把个人能力传递给团队的产品化过程。',
      tracker: {
        index: 'CASE 01 / FLAGSHIP',
        title: 'AI Hot Tracker',
        subtitle: '为日本市场团队建立的公开信息情报工作流，而不是作品集 Demo。',
        claim: '表面问题是“每天信息太多”，真正要解决的是来源是否可信、口径能否统一、公开信息与私有业务状态如何隔离，以及最后怎样形成行动判断。',
        tags: ['REAL BUSINESS', 'DATA OPS', 'JAPAN MARKET'],
        stages: ['公开来源池', '健康检查', '结构化采集', '规则去重分类', '时间线 / 矩阵', '人工复核', '日报 / 行动'],
        annotations: [['01', '来源健康', '先知道哪里失效、哪里可信'], ['02', '业务结构', '公司、客户与行业信号分层'], ['03', '行动接口', '从“看见信息”走到“下一步做什么”']],
        sections: [
          ['业务问题', '日本市场公开信息分散在官网、新闻、活动与社交账号中；漏抓、重复和口径漂移会直接削弱情报价值。'],
          ['产品判断', '先把来源治理、字段结构、隐私边界和行动优先级产品化，再谈模型摘要；否则只是更快地产生噪声。'],
          ['实现边界', '系统由 AI 辅助开发；当前默认运行模式是 rules-only，不把规则输出冒充模型结论。高价值摘要只在可核验时人工导入。'],
          ['验证方式', '通过来源健康、原文抽查、badcase、公司时间线和每日输出持续校准。公开账号信息与私有业务状态严格分离。'],
        ],
        metrics: [['29', '家公司'], ['138', '公开来源'], ['2,110', '累计信息'], ['42', '日报文件']],
        metricNote: '* 2026-09-01 本地运行快照；公开页面会随发布节奏更新。',
        link: '打开真实产品',
      },
      translator: {
        index: 'CASE 02 / DOMAIN WORKFLOW',
        title: '医学翻译系统',
        subtitle: '把“翻得像不像”升级成可交付、可追溯、能拒绝错误的生产流程。',
        claim: '医学翻译的风险不只在首稿措辞。真正难的是源文件版本、术语可信度、数字与产品编号、Word 版式，以及什么时候必须停下来交给人确认。',
        steps: [
          ['01', '源文件绑定', 'SHA-256 防止旧译文错配新版本'],
          ['02', '可信检索', '批准术语、官方语料与参考候选分级'],
          ['03', '英→日编辑', '面向日本受众的专业表达，而非逐词替换'],
          ['04', '内容 QA', '术语、数字、单位、编号、URL 与遗漏检查'],
          ['05', '双语 DOCX', '保留英文、图片、表格与原有对象'],
          ['06', '人工回流', '只有明确批准后才能写入记忆'],
        ],
        metrics: [['30', '英日资料对'], ['482', 'ACRO 术语条目'], ['3', 'PASS / REVIEW / FAIL'], ['READ ONLY', '默认记忆模式']],
        constraints: ['源文件变化即拒绝旧载荷', '复杂对象保留并进入“要确认”', '最终 PASS 必须来自保存后检查', '不虚构第二模型评审'],
        proof: '这套系统证明我能把领域风险翻译成产品规则：不是追求“模型一次答对”，而是让错误更早暴露、让交付边界更清楚。',
      },
      enablement: {
        index: 'CASE 03 / INTERNAL ENABLEMENT',
        title: '团队 AI 使用路径',
        subtitle: '从“我会用 Codex”到“同事知道怎么安全地完成自己的任务”。',
        claim: 'AI 在团队里的采用，不只是培训问题，也是产品问题：入口要低、任务要具体、权限要清楚，用户还要知道什么时候不能相信自动化。',
        decks: [
          { image: './assets/codex-team-training-cover.png', label: '22 PAGES', title: 'Codex 从入门到实战', note: '基础操作、真实业务场景、协作方式与安全边界。' },
          { image: './assets/codex-cn-guide-cover.png', label: '14 PAGES', title: '国内配置方法论', note: 'DeepSeek、识图与新手照做路径，降低环境门槛。' },
          { image: './assets/codex-safety-slide.png', label: 'SAFETY', title: '权限最小化', note: '把 suggest / auto-edit / full-auto 的风险差异说清楚。' },
        ],
        metrics: [['2', '次内部分享'], ['22', '页入门实战'], ['14', '页配置指南'], ['HUMAN', '最终责任']],
        proof: '我没有把两次分享包装成“组织级落地”。它目前证明的是：能识别采用障碍、把个人经验结构化，并用安全边界帮助非技术同事开始。',
      },
    },
    lab: {
      kicker: '02 / PERSONAL LAB',
      title: 'Personal Cognition OS',
      state: 'DAILY USE / 2026',
      intro: '我把 Obsidian 里的 AI 角色、长期记忆和判断方法，逐步做成一套个人认知系统。它不是一个“万能助手”，而是多个有边界的角色围绕同一份证据协作。',
      decisions: [['角色编排', '现有 9 个角色 / 工作流目录与 10 份核心 Prompt；采访、决策、情绪与整理各自负责。'], ['证据分层', '区分已确认事实、亲历经验、当前分析与稳定模式，避免模型把推测写成“关于我的真相”。'], ['判断阶梯', '用五层判断与置信度匹配行动，不让 AI 替我拍板，也不让低置信判断伪装成结论。']],
      note: '它目前仍是个人实验室：唯一长期用户是我自己，因此不能拿来证明外部采用。但它提供了高密度、长期的 Agent 记忆与边界反馈。',
    },
    field: {
      kicker: '03 / EVIDENCE ARCHIVE',
      title: '先用工作证据说话，\n个人照片等你亲自确认。',
      intro: '个人形象照暂时留空。当前只展示真实产物，不用生成图替代经历；后续你提供现场照片后，再把“人”与“证据”准确地接起来。',
      slots: [
        { index: 'EVIDENCE 01', image: './assets/codex-team-training-cover.png', alt: 'Codex 部门培训材料封面', title: '把工具变成同事能进入的路径', label: 'REAL DECK / 2026-08-14', proof: '22 页内部材料，重点不是功能罗列，而是从基础操作走到部门场景，并明确权限与责任。' },
        { index: 'EVIDENCE 02', image: './assets/codex-cn-guide-cover.png', alt: 'Codex 国内使用指南封面', title: '把环境问题变成配置方法论', label: 'REAL GUIDE / 2026-08-18', proof: '针对国内同事重做入口：DeepSeek、识图和新手照做路径，而不是假设所有人拥有同样环境。' },
        { index: 'PORTRAIT SLOT', image: null, alt: '', title: '个人形象与真实现场', label: 'RESERVED / YOUR APPROVAL', proof: '这里留给你后续提供并确认的工作、校园或展会照片；不再由我代选，也不使用生成肖像。' },
      ],
    },
    about: {
      kicker: '04 / BACKGROUND',
      title: '我的稀缺性不是“会很多”，\n而是能在三个体系之间翻译。',
      statement: '我能把业务问题翻译成 AI 工作流，把模型能力翻译成质量规则，也能把中文团队的意图翻译进日本市场语境。经济学负责结构判断，真实业务负责约束，AI 负责把方法变成可运行的系统。',
      columns: [
        ['产品与工作流', ['问题定义与流程拆解', 'Prompt / Agent 编排', 'MCP / Skill 工具化', '来源治理与 QA 规则', 'PRD / SOP / 内部培训']],
        ['数据与研究', ['R / Stata 熟练', '计量经济学与微观数据分析', 'Python / SQL 基础，可与 AI 协作验证', '公开信息结构化与规则分析', 'Wind / Bloomberg 基础']],
        ['日本与生物医药', ['中文母语 · 日语 N1', '在日四年，可学术与商务沟通', '生物医药日语内容与术语', '日本市场 / 展会 / 口译经验', '英语资料阅读']],
      ],
      timeline: [['2026.06–NOW', 'ACROBiosystems', '日本市场实习 · AI 工作流 / 内容 / 市场支持'], ['2025–2027', '神户大学', '经济学硕士'], ['2022–2025', '冈山商科大学', '经济学学士 · GPA 3.5 / 4.0'], ['2019–2023', '江西师范大学', '日语文学学士']],
      research: {
        label: 'RESEARCH / PROVISIONAL',
        title: '生成式 AI 与评价分歧',
        body: '修士研究方向正在收敛到：生成式 AI 如何改变不同评价者之间的判断分歧与所有权感。当前坚持先复现公开实验数据，再决定最终识别策略；这不是已经完成的论文结论。',
        methods: ['公开实验数据复现', '评价者分歧', '所有权 / 归因', 'R / Stata'],
      },
      shelfTitle: 'Tool Shelf / 继续生长的系统',
      shelfIntro: '不是每个项目都够资格成为主案例。这里保留能证明某一种能力、但仍需要更多外部验证的工具。',
      shelf: [
        ['Job Hunt v2', 'SEARCH SYSTEM', '40+ 公司入口、直接抓取、重试与双语文档。'],
        ['DeepSeek Web Search MCP', 'OPEN TOOL / v1.2', '为无法联网的模型补充可复用搜索能力。'],
        ['JD Match Assistant', 'WORKFLOW PROTOTYPE', '覆盖 80+ JD，并沉淀筛选标准与投递方案。'],
        ['Fund Decision Coach', 'FINTECH LAB', '已实现 CLI 持仓诊断、规则引擎与 AKShare 数据接入。'],
        ['zh-workplace', 'EVIDENCE-FIRST COACH', '用 20 个评估案例约束职场判断、隐私与证据边界。'],
        ['Soli', 'AIGC CREATIVE', '用角色与桌宠原型保留 AI 产品之外的创作感。'],
      ],
      human: '我的工作方式不是“先学完再开始”。通常是先在真实问题里做出来，再给做过的事命名；好处是不会被技术词汇吓住，代价是必须不断校准边界，避免把相邻能力说得过大。',
    },
    contact: {
      kicker: '05 / CONTACT',
      title: '如果你在找一个\n能让 AI 对真实结果负责的人。',
      body: '我更愿意用来源、规则、质量闸门和实际产物讨论能力，而不是堆技术名词。可以从 Hot Tracker 开始，也可以直接把一个真实业务问题发给我。',
      email: 'tenltrist@outlook.com',
      emailLabel: '写邮件',
      github: 'GitHub',
      tracker: 'Live Product',
      resume: 'Resume PDF',
      location: 'KOBE, JAPAN / 神户',
    },
    footer: 'Evidence first. Human judgment stays in control.',
  },
  en: {
    pageTitle: 'Yujie Long | AI Product & Workflow Practitioner | AI × Bio × Japan',
    nav: [['Method', '#method'], ['Cases', '#cases'], ['Field', '#field'], ['About', '#about'], ['Contact', '#contact']],
    lang: '中',
    hero: {
      label: 'AI PRODUCT & WORKFLOW / BIO × JAPAN',
      title: 'I turn ambiguous work\ninto verifiable AI workflows.',
      role: 'Yujie Long — AI Product & Workflow Practitioner / AI × Bio × Japan',
      body: 'I currently work with the Japan market team at ACROBiosystems. Rather than building AI demos in isolation, I turn real problems in market intelligence, medical translation, and internal AI adoption into systems with sources, boundaries, quality gates, and room to iterate.',
      primary: 'View real business cases', live: 'Open live product', resume: 'Download résumé',
      meta: ['ACROBiosystems · Japan Market Intern', 'Kobe University · M.A. Economics', 'Chinese–Japanese bilingual · AI × Bio × Japan'],
      photoCaption: 'PORTRAIT / RESERVED',
      photoNote: 'Reserved for a real portrait you personally approve.',
      status: 'BASED IN KOBE, JAPAN',
    },
    proof: [
      { index: '01', tag: 'REAL BUSINESS SYSTEM', title: 'AI Hot Tracker', body: 'A traceable workflow for fragmented public intelligence across the Japan market.', foot: '29 companies · 138 sources · 2,110 items*', href: '#case-tracker' },
      { index: '02', tag: 'DOMAIN AI WORKFLOW', title: 'Medical Translator', body: 'A translation workflow with source binding, terminology trust, and delivery gates.', foot: '30 EN/JP pairs · 482 terms · 3 QA states', href: '#case-translator' },
      { index: '03', tag: 'INTERNAL ENABLEMENT', title: 'Team AI Adoption', body: 'Configuration, safety boundaries, and real tasks turned into an entry path for colleagues.', foot: '2 internal sessions · 22 / 14-page guides', href: '#case-enablement' },
    ],
    method: {
      kicker: '00 / WORKING PRINCIPLE',
      title: 'AI does not belong everywhere.\nThe job is to find the step worth systematizing.',
      intro: 'My goal is not to show how many models I have tried. It is to identify a valuable step in real work, build an evidence chain and quality standard, then let AI accelerate without replacing judgment.',
      imageLabel: 'SOURCE / RULE / MODEL / HUMAN REVIEW',
      imageNote: 'A model is only one module. Sources, rules, review, and responsibility are product decisions too.',
      principles: [['Business signal before models', 'Understand the task, user, and cost of failure before adding a model.'], ['Evidence and quality gates', 'Keep sources, versions, rules, badcases, and QA states so outputs remain inspectable.'], ['Human judgment remains accountable', 'AI may accelerate collection, translation, and organization; boundaries and final acceptance stay human.']],
    },
    cases: {
      kicker: '01 / SELECTED CASES',
      title: 'Real work says more\nthan a list of AI terms.',
      intro: 'These three cases come from work in progress: a market-intelligence system, a medical-translation production line, and an internal adoption path.',
      tracker: {
        index: 'CASE 01 / FLAGSHIP', title: 'AI Hot Tracker', subtitle: 'A public-intelligence workflow built for the Japan market team—not a portfolio demo.',
        claim: 'The surface problem is information volume. The real product questions are source trust, shared structure, separation of public signals from private business status, and how information turns into action.',
        tags: ['REAL BUSINESS', 'DATA OPS', 'JAPAN MARKET'],
        stages: ['Public sources', 'Health check', 'Structured collection', 'Rule-based dedupe', 'Timeline / matrix', 'Human review', 'Brief / action'],
        annotations: [['01', 'Source health', 'Know what failed and what can be trusted'], ['02', 'Business structure', 'Separate company, customer, and industry signals'], ['03', 'Action interface', 'Move from seeing information to a next step']],
        sections: [['Business problem', 'Japan-market intelligence is fragmented across websites, news, events, and social accounts; missing or duplicated data erodes value.'], ['Product judgment', 'Productize source governance, schema, privacy boundaries, and priority before asking a model to summarize.'], ['Implementation boundary', 'The system was built with AI assistance; its default runtime is rules-only and never presents rule output as model judgment. High-value summaries are imported only when verified.'], ['Evaluation', 'Source health, original-page checks, badcases, company timelines, and daily outputs drive iteration. Public account data remains separate from private sales status.']],
        metrics: [['29', 'companies'], ['138', 'public sources'], ['2,110', 'items'], ['42', 'daily report files']], metricNote: '* Local operating snapshot on 2026-09-01; the public dashboard updates on its own release cadence.', link: 'Open live product',
      },
      translator: {
        index: 'CASE 02 / DOMAIN WORKFLOW', title: 'Medical Translator', subtitle: 'Turning “does it sound right?” into a production flow that can trace, gate, and reject risk.',
        claim: 'The risk is not only first-draft wording. It also lives in source versions, terminology trust, numbers and product codes, Word layout, and knowing when automation must stop for human confirmation.',
        steps: [['01', 'Source binding', 'SHA-256 prevents an old payload from touching a new file'], ['02', 'Trusted retrieval', 'Approved terms, official material, and reference candidates are tiered'], ['03', 'EN → JA editing', 'Professional Japanese for the audience, not word substitution'], ['04', 'Content QA', 'Terms, numbers, units, product codes, URLs, and omissions'], ['05', 'Bilingual DOCX', 'Preserve English, images, tables, and existing objects'], ['06', 'Human feedback', 'Memory changes only after explicit approval']],
        metrics: [['30', 'EN/JP document pairs'], ['482', 'ACRO glossary rows'], ['3', 'PASS / REVIEW / FAIL'], ['READ ONLY', 'default memory mode']],
        constraints: ['Reject stale payloads after source changes', 'Preserve complex objects and flag for review', 'Final PASS requires post-save checks', 'Never invent a second-model review'],
        proof: 'This case shows how I translate domain risk into product rules: not betting on one perfect answer, but exposing errors earlier and making delivery boundaries explicit.',
      },
      enablement: {
        index: 'CASE 03 / INTERNAL ENABLEMENT', title: 'Team AI Adoption', subtitle: 'Moving from “I can use Codex” to “a colleague can safely finish a real task.”',
        claim: 'AI adoption inside a team is a product problem: the entry point must be accessible, tasks concrete, permissions legible, and users must know when not to trust automation.',
        decks: [
          { image: './assets/codex-team-training-cover.png', label: '22 PAGES', title: 'Codex: from entry to practice', note: 'Core operations, real work scenarios, collaboration, and safety boundaries.' },
          { image: './assets/codex-cn-guide-cover.png', label: '14 PAGES', title: 'Domestic setup methodology', note: 'DeepSeek, vision, and a copyable path for first-time users.' },
          { image: './assets/codex-safety-slide.png', label: 'SAFETY', title: 'Least privilege by default', note: 'Makes the risk difference between suggest, auto-edit, and full-auto visible.' },
        ],
        metrics: [['2', 'internal sessions'], ['22', 'intro / practice pages'], ['14', 'setup-guide pages'], ['HUMAN', 'final accountability']],
        proof: 'I do not present two sessions as organization-wide adoption. The evidence is narrower and more honest: I can identify adoption friction, structure personal experience, and help non-technical colleagues begin with safety boundaries.',
      },
    },
    lab: {
      kicker: '02 / PERSONAL LAB', title: 'Personal Cognition OS', state: 'DAILY USE / 2026',
      intro: 'AI roles, long-term memory, and judgment methods inside Obsidian are becoming a personal cognition system. It is not one universal assistant; bounded roles collaborate around the same evidence.',
      decisions: [['Role orchestration', 'Nine role/workflow directories and ten core prompts separate interviewing, decision support, emotion, and organization.'], ['Evidence layers', 'Confirmed fact, lived experience, current analysis, and stable pattern remain distinct so inference does not become identity.'], ['Judgment ladder', 'A five-level ladder matches confidence to action; AI frames decisions without taking the final vote.']],
      note: 'This remains a personal lab with one long-term user—me. It does not prove external adoption, but it generates dense, longitudinal feedback on agent memory and boundaries.',
    },
    field: {
      kicker: '03 / EVIDENCE ARCHIVE', title: 'Work evidence first.\nPortraits wait for your approval.',
      intro: 'Personal imagery is intentionally left open. For now, the site shows real artifacts rather than generated substitutes; approved field photos can be connected later.',
      slots: [
        { index: 'EVIDENCE 01', image: './assets/codex-team-training-cover.png', alt: 'Cover of the internal Codex training deck', title: 'Turn a tool into an entry path', label: 'REAL DECK / 2026-08-14', proof: 'A 22-page internal deck that moves from basic operations to department scenarios while keeping permissions and responsibility explicit.' },
        { index: 'EVIDENCE 02', image: './assets/codex-cn-guide-cover.png', alt: 'Cover of the domestic Codex setup guide', title: 'Turn environment friction into methodology', label: 'REAL GUIDE / 2026-08-18', proof: 'A separate path for colleagues in China: DeepSeek, vision, and copyable first steps rather than assuming identical access.' },
        { index: 'PORTRAIT SLOT', image: null, alt: '', title: 'Portrait and field evidence', label: 'RESERVED / YOUR APPROVAL', proof: 'Reserved for work, campus, or exhibition photos you provide and approve. No generated portrait will stand in for you.' },
      ],
    },
    about: {
      kicker: '04 / BACKGROUND', title: 'My edge is not “knowing many things.”\nIt is translating across three systems.',
      statement: 'I translate business problems into AI workflows, model capability into quality rules, and Chinese-team intent into Japan-market context. Economics supports structural judgment, real work supplies constraints, and AI turns method into a running system.',
      columns: [['Product & workflow', ['Problem framing and process design', 'Prompt / agent orchestration', 'MCP / skill-based tooling', 'Source governance and QA rules', 'PRD / SOP / internal enablement']], ['Data & research', ['R / Stata proficiency', 'Econometrics and micro-data analysis', 'Basic Python / SQL with AI-assisted validation', 'Public-information structuring and rule analysis', 'Wind / Bloomberg basics']], ['Japan & biopharma', ['Native Chinese · JLPT N1', 'Four years in Japan; academic and business communication', 'Biopharma Japanese content and terminology', 'Japan-market, exhibition, and interpreting experience', 'English source reading']]],
      timeline: [['2026.06–NOW', 'ACROBiosystems', 'Japan market intern · AI workflow / content / market support'], ['2025–2027', 'Kobe University', 'M.A. Economics'], ['2022–2025', 'Okayama Shoka University', 'B.A. Economics · GPA 3.5 / 4.0'], ['2019–2023', 'Jiangxi Normal University', 'B.A. Japanese']],
      research: { label: 'RESEARCH / PROVISIONAL', title: 'Generative AI and evaluator disagreement', body: 'My master’s research is converging on how generative AI changes disagreement and perceived ownership across evaluators. The current rule is reproduction first using public experimental data; this is a direction, not a finished finding.', methods: ['Public-data reproduction', 'Evaluator disagreement', 'Ownership / attribution', 'R / Stata'] },
      shelfTitle: 'Tool Shelf / Systems still growing',
      shelfIntro: 'Not every project deserves flagship status. These tools each prove one capability while still needing more external validation.',
      shelf: [['Job Hunt v2', 'SEARCH SYSTEM', '40+ company entry points, direct scraping, retries, and bilingual docs.'], ['DeepSeek Web Search MCP', 'OPEN TOOL / v1.2', 'Adds reusable search to models that cannot browse.'], ['JD Match Assistant', 'WORKFLOW PROTOTYPE', '80+ JDs analyzed with reusable screening criteria and application plans.'], ['Fund Decision Coach', 'FINTECH LAB', 'CLI portfolio diagnosis, rule engine, and AKShare market access implemented.'], ['zh-workplace', 'EVIDENCE-FIRST COACH', 'Twenty evaluation cases constrain workplace judgment, privacy, and evidence.'], ['Soli', 'AIGC CREATIVE', 'A character / desktop-pet prototype that preserves creative range beyond workflow systems.']],
      human: 'I rarely wait to finish learning before I begin. I usually build inside a real problem and name the thing afterward. The advantage is low fear of unfamiliar technology; the cost is a constant need to calibrate boundaries and avoid overstating adjacent skills.',
    },
    contact: {
      kicker: '05 / CONTACT', title: 'If you need someone who can\nmake AI accountable to real outcomes.',
      body: 'I would rather discuss sources, rules, quality gates, and artifacts than stack buzzwords. Start with Hot Tracker, or send me a real business problem directly.',
      email: 'tenltrist@outlook.com', emailLabel: 'Email me', github: 'GitHub', tracker: 'Live Product', resume: 'Resume PDF', location: 'KOBE, JAPAN / 神户',
    },
    footer: 'Evidence first. Human judgment stays in control.',
  },
}

function SectionHeading({ kicker, title, intro, dark = false }) {
  return (
    <header className={'section-heading' + (dark ? ' is-dark' : '')} data-reveal>
      <p className="kicker"><span />{kicker}</p>
      <h2>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </header>
  )
}

function App() {
  const [language, setLanguage] = useState('zh')
  const t = useMemo(() => content[language], [language])

  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en'
    document.title = t.pageTitle
  }, [language, t.pageTitle])

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [language])

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#top"><strong>LYJ</strong><span>AI PRODUCT PORTFOLIO</span></a>
        <nav>{t.nav.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav>
        <div className="topbar-actions"><a href={links.resume} download>PDF</a><button type="button" onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')} aria-label="Switch language">{t.lang}</button></div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-grid">
            <div className="hero-copy" data-reveal>
              <p className="kicker"><span />{t.hero.label}</p>
              <h1>{t.hero.title}</h1>
              <p className="hero-role">{t.hero.role}</p>
              <p className="hero-body">{t.hero.body}</p>
              <div className="hero-actions">
                <a className="button-primary" href="#cases">{t.hero.primary}<span>↓</span></a>
                <a href={links.tracker} target="_blank" rel="noreferrer">{t.hero.live}<span>↗</span></a>
                <a href={links.resume} download>{t.hero.resume}<span>↓</span></a>
              </div>
              <div className="hero-meta">{t.hero.meta.map((item) => <span key={item}>{item}</span>)}</div>
            </div>

            <figure className="hero-portrait" data-reveal>
              <div className="portrait-frame portrait-placeholder" role="img" aria-label={t.hero.photoNote}>
                <div className="portrait-placeholder-copy"><small>PORTRAIT SLOT / 04:05</small><span>{language === 'zh' ? '由你补充真实形象照' : 'Your approved portrait goes here'}</span></div>
                <span className="portrait-coordinate">34.6901° N / 135.1955° E</span>
              </div>
              <figcaption><strong>{t.hero.photoCaption}</strong><span>{t.hero.photoNote}</span></figcaption>
            </figure>
          </div>
          <div className="hero-status"><span>{t.hero.status}</span><i /><span>SCROLL TO EVIDENCE</span></div>
        </section>

        <section className="proof-rail" aria-label="Selected proof">
          {t.proof.map((item) => (
            <a href={item.href} key={item.index} data-reveal>
              <div className="proof-top"><span>{item.index}</span><small>{item.tag}</small><i>↘</i></div>
              <h2>{item.title}</h2><p>{item.body}</p><strong>{item.foot}</strong>
            </a>
          ))}
        </section>

        <section className="method-section" id="method">
          <div className="page-grid">
            <SectionHeading kicker={t.method.kicker} title={t.method.title} intro={t.method.intro} />
            <figure className="instrument-figure" data-reveal>
              <img src="./assets/ai-instrument-field-v1.webp" alt="Four transparent AI modules connected to a human control dial" />
              <figcaption><strong>{t.method.imageLabel}</strong><span>{t.method.imageNote}</span></figcaption>
            </figure>
            <div className="principle-list">
              {t.method.principles.map(([title, body], index) => (
                <article key={title} data-reveal><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="cases-section" id="cases">
          <div className="page-grid">
            <SectionHeading kicker={t.cases.kicker} title={t.cases.title} intro={t.cases.intro} />

            <article className="flagship-case" id="case-tracker">
              <header className="case-header" data-reveal>
                <div><p className="case-index">{t.cases.tracker.index}</p><h3>{t.cases.tracker.title}</h3><p className="case-subtitle">{t.cases.tracker.subtitle}</p></div>
                <div className="case-tags">{t.cases.tracker.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </header>

              <blockquote className="case-claim" data-reveal>{t.cases.tracker.claim}</blockquote>

              <div className="tracker-instrument" data-reveal>
                <div className="instrument-bar"><span>LIVE PRODUCT / SNAPSHOT</span><span>DATA SYSTEM 01</span></div>
                <div className="tracker-screen"><img src="./assets/ai-hot-tracker-dashboard.png" alt="AI Hot Tracker live dashboard" /></div>
                <div className="annotation-list">
                  {t.cases.tracker.annotations.map(([number, title, note]) => <div key={number}><span>{number}</span><strong>{title}</strong><small>{note}</small></div>)}
                </div>
              </div>

              <div className="signal-flow" data-reveal>{t.cases.tracker.stages.map((stage, index) => <React.Fragment key={stage}><span>{stage}</span>{index < t.cases.tracker.stages.length - 1 && <i>→</i>}</React.Fragment>)}</div>

              <div className="case-analysis">
                {t.cases.tracker.sections.map(([title, body], index) => <article key={title} data-reveal><span>0{index + 1}</span><h4>{title}</h4><p>{body}</p></article>)}
              </div>

              <div className="case-result" data-reveal>
                <div className="metric-grid">{t.cases.tracker.metrics.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
                <div className="result-link"><small>{t.cases.tracker.metricNote}</small><a href={links.tracker} target="_blank" rel="noreferrer">{t.cases.tracker.link}<span>↗</span></a></div>
              </div>
            </article>

            <div className="support-cases">
              <article className="support-case translator-case" id="case-translator" data-reveal>
                <header><p className="case-index">{t.cases.translator.index}</p><h3>{t.cases.translator.title}</h3><p>{t.cases.translator.subtitle}</p></header>
                <blockquote>{t.cases.translator.claim}</blockquote>
                <div className="translator-board">
                  <div className="translator-bar"><span>EN SOURCE</span><i>→</i><span>TRUSTED MEMORY</span><i>→</i><span>JA DELIVERY</span></div>
                  <div className="translator-steps">
                    {t.cases.translator.steps.map(([index, title, note]) => <article key={index}><span>{index}</span><strong>{title}</strong><small>{note}</small></article>)}
                  </div>
                  <div className="quality-gate"><strong>QUALITY GATE</strong>{t.cases.translator.constraints.map((item) => <span key={item}>{item}</span>)}</div>
                </div>
                <div className="tool-evidence">{t.cases.translator.metrics.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
                <p className="case-proof">{t.cases.translator.proof}</p>
              </article>

              <article className="support-case enablement-case" id="case-enablement" data-reveal>
                <header><p className="case-index">{t.cases.enablement.index}</p><h3>{t.cases.enablement.title}</h3><p>{t.cases.enablement.subtitle}</p></header>
                <blockquote>{t.cases.enablement.claim}</blockquote>
                <div className="enablement-gallery">
                  {t.cases.enablement.decks.map((deck) => <figure key={deck.title}><div><img src={deck.image} alt={deck.title} /><span>{deck.label}</span></div><figcaption><strong>{deck.title}</strong><small>{deck.note}</small></figcaption></figure>)}
                </div>
                <div className="tool-evidence">{t.cases.enablement.metrics.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
                <p className="case-proof">{t.cases.enablement.proof}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="lab-section">
          <div className="page-grid">
            <div className="lab-heading" data-reveal><p className="kicker light"><span />{t.lab.kicker}</p><h2>{t.lab.title}</h2><span className="lab-state">{t.lab.state}</span></div>
            <p className="lab-intro" data-reveal>{t.lab.intro}</p>
            <div className="lab-decisions">{t.lab.decisions.map(([title, body], index) => <article key={title} data-reveal><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
            <p className="lab-note" data-reveal>{t.lab.note}</p>
          </div>
        </section>

        <section className="field-section" id="field">
          <div className="page-grid">
            <SectionHeading kicker={t.field.kicker} title={t.field.title} intro={t.field.intro} />
            <div className="photo-slots">
              {t.field.slots.map((slot) => (
                <article key={slot.index} data-reveal>
                  {slot.image ? <figure className="evidence-media"><img src={slot.image} alt={slot.alt} /><figcaption><span>{slot.index}</span><small>{slot.label}</small></figcaption></figure> : <div className="photo-placeholder portrait-evidence-slot"><span>{slot.index}</span><i className="slot-mark mark-3" /><p>{slot.label}</p></div>}
                  <h3>{slot.title}</h3><p>{slot.proof}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="page-grid">
            <SectionHeading kicker={t.about.kicker} title={t.about.title} />
            <p className="about-statement" data-reveal>{t.about.statement}</p>
            <div className="capability-columns">{t.about.columns.map(([title, items], index) => <article key={title} data-reveal><span>0{index + 1}</span><h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
            <div className="education-timeline">{t.about.timeline.map(([years, school, degree]) => <article key={school} data-reveal><span>{years}</span><strong>{school}</strong><p>{degree}</p></article>)}</div>
            <article className="research-card" data-reveal>
              <div><span>{t.about.research.label}</span><h3>{t.about.research.title}</h3></div>
              <div><p>{t.about.research.body}</p><div className="evidence-chips">{t.about.research.methods.map((item) => <span key={item}>{item}</span>)}</div></div>
            </article>
            <div className="shelf-heading" data-reveal><p className="kicker"><span />05 / WORKBENCH</p><h3>{t.about.shelfTitle}</h3><p>{t.about.shelfIntro}</p></div>
            <div className="tool-shelf">{t.about.shelf.map(([name, state, note], index) => <article key={name} data-reveal><span>0{index + 1}</span><small>{state}</small><h4>{name}</h4><p>{note}</p></article>)}</div>
            <p className="human-note" data-reveal>{t.about.human}</p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="page-grid contact-grid">
            <div data-reveal><p className="kicker light"><span />{t.contact.kicker}</p><h2>{t.contact.title}</h2><p className="contact-body">{t.contact.body}</p></div>
            <div className="contact-panel" data-reveal>
              <span className="contact-coordinate">34.6901° N / 135.1955° E</span>
              <a className="email-link" href={links.email}><small>{t.contact.emailLabel}</small><strong>{t.contact.email}</strong><span>↗</span></a>
              <div className="contact-links"><a href={links.github} target="_blank" rel="noreferrer">{t.contact.github}<span>↗</span></a><a href={links.tracker} target="_blank" rel="noreferrer">{t.contact.tracker}<span>↗</span></a><a href={links.resume} download>{t.contact.resume}<span>↓</span></a></div>
              <span className="contact-location">{t.contact.location}</span>
            </div>
          </div>
        </section>
      </main>

      <footer><strong>LONG YUJIE / 龙裕杰</strong><span>{t.footer}</span><span>© 2026</span></footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
