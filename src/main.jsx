import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const links = {
  email: 'mailto:tenltrist@outlook.com',
  phone: 'tel:+8617607065236',
  github: 'https://github.com/tenltrist',
  tracker: 'https://tenltrist.github.io/acro-ai-hot-tracker/web/',
  soli: 'https://github.com/tenltrist/codex-pet-soli',
}

const content = {
  zh: {
    pageTitle: '龙裕杰｜英雄联盟电竞品牌运营 × AI',
    nav: [['为什么是我', '#fit'], ['案例', '#cases'], ['LPL 方案', '#lpl-plan'], ['我怎么做事', '#character'], ['经历', '#timeline'], ['联系', '#contact']],
    language: 'EN',
    resume: '下载 LPL 定向简历',
    hero: {
      eyebrow: 'LONG YUJIE / 龙裕杰 · ESPORTS BRAND OPERATIONS',
      title: '我从 S3 玩到\n超凡大师。',
      statement: '现在，我想把 8,000 小时的玩家理解，做成 LPL 的品牌影响力。',
      intro: '我不是因为想进电竞，才开始理解英雄联盟；也不只把 AI 写在技能栏。十余年玩家体验、日本市场运营与一套真实运行的 AI 情报产品，让我能同时看见玩家情绪、内容机会和执行细节。',
      primary: '看我能带来的价值',
      metrics: [['8,000+', '英雄联盟小时'], ['MASTER', '单双排超凡大师'], ['S3—NOW', '持续玩家'], ['4 YEARS', '日本生活与工作']],
      card: { role: 'PLAYER / OPERATOR / BUILDER', name: 'LONG YUJIE', meta: '25 · KOBE · ECONOMICS M.A.', caption: '懂峡谷里的情绪，也能把峡谷外的事情做完。' },
    },
    fit: {
      kicker: '01 / WHY THIS COMBINATION MATTERS',
      title: '不是“我很热爱”，而是这份热爱能产生什么岗位价值',
      intro: 'LPL 品牌运营需要的不只是电竞浓度，也不是单纯的内容执行。我的稀缺点，是四种能力在同一个人身上交叉。',
      items: [
        { index: '01', signal: 'PLAYER TRUTH', title: '玩家体感够深', detail: 'S3 至今、8,000+ 小时、单双排超凡大师。版本强弱、排位目标、队友协作、连败情绪和赛事叙事，不是调研报告里的词。', value: '更快判断什么内容是玩家真正在意，而不是品牌自我感动。' },
        { index: '02', signal: 'BRAND EXECUTION', title: '品牌工作做过全链路', detail: '在 ACROBiosystems 日本市场部参与日语内容、官方 X、展会、品牌资产与跨团队交付，做过从发布前 QA 到现场落地。', value: '能把创意落到排期、素材、口径、协作和复盘，而不只停在提案。' },
        { index: '03', signal: 'AI MULTIPLIER', title: 'AI 能力有真实产品证据', detail: '独立定义并持续迭代 AI Hot Tracker：19 家公司、134 个公开入口、1,470 条信号、12 个功能模块。', value: '能把舆情、竞品、热点和合作线索从信息噪音变成可行动判断。' },
        { index: '04', signal: 'JAPAN CONTEXT', title: '日本市场不是标签', detail: '在日 4 年，日语 N1；做过日语本地化、亚马逊日本站支持、展会口译与跨文化沟通。', value: '能为 LPL 的日本受众、海外传播与中日内容语境提供一手判断。' },
      ],
    },
    featured: {
      kicker: '02 / FEATURED CASE',
      title: '把 1,470 条噪音，变成能行动的品牌信号',
      subtitle: 'AI Hot Tracker · 市场情报与业务信号 Dashboard · 2026.07—至今',
      badge: 'LIVE PRODUCT', view: '打开真实产品',
      facts: [
        ['问题', '公开信息分散在官网、新闻、活动与社媒里。人工检索慢、噪音高，也很难追溯“为什么值得关注”。'],
        ['我做了什么', '定义业务场景、信息口径、评分规则和验收标准；用 AI 协作完成采集、去重、分层、Dashboard 与持续迭代。'],
        ['结果', '覆盖 19 家公司、134 个数据入口与 1,470 条信号；建立 6 组规则、67 个中英日标签、612 条结构化命中，累计生成 28 份日报。'],
        ['我的边界', '代码实现主要由 AI 协作完成；我负责问题定义、数据口径、规则设计、结果验收与 badcase 复盘——不把“会调度 AI”伪装成“独立全栈开发”。'],
      ],
      metrics: [['12', '产品模块'], ['19', '目标公司'], ['134', '公开数据入口'], ['1,470', '累计信号']],
      transferTitle: '它为什么与电竞品牌运营有关？',
      transfer: '行业会变，底层工作不变：持续监听信号、区分噪音与机会、保留证据、给出下一步动作。把公司池换成战队 / 选手 / 平台 / 赞助商，它就能成为赛事品牌的情报底座。',
    },
    cases: {
      kicker: '03 / PROOF OF EXECUTION',
      title: '不只有一个 AI 项目：我也做过内容、现场与轻量 IP',
      intro: '三个案例分别证明：我能把品牌内容发出去、把项目落到现场，也能把生成式创意做成可发布资产。',
      items: [
        { number: 'CASE 02', type: 'JAPAN MARKETING / BRAND OPS', title: 'ACROBiosystems 日本市场运营', image: './assets/project-ai-process.png', alt: '日本市场内容与流程工作视觉', summary: '从日语内容与官方 X，到 JSGCT 展会与品牌资产管理；我第一次把“内容正确”推进到“团队能稳定交付”。', bullets: ['数十篇 Newsletter / Webinar / 产品内容日语翻译与发布前校验', '参与 JSGCT 从物料、物流、布展到数百张线索整理的完整流程', '标准化资产索引，识别 91 份待翻译资料；定义 8 种 Banner 规格'], takeaway: '给 LPL 的价值：内容口径、跨团队协作、活动现场与赛后沉淀都能接住。' },
        { number: 'CASE 03', type: 'AIGC / CHARACTER CONTENT', title: 'Soli / 朔璃原创桌宠', image: './assets/soli-three-forms.png', alt: 'Soli 朔璃桌宠三种形态', summary: '不是停在一张 AI 图：从角色人格、三形态机制到 8×9 spritesheet、安装验证、发布包与版权材料，做成可交付作品。', bullets: ['角色设定与视觉资产保持人格一致性', '围绕透明背景、动作连贯、配置与安装做素材 QA', '完成 README、预览、发布包和 IP 保护说明'], takeaway: '给 LPL 的价值：理解角色资产、粉丝内容与 UGC 不只是创意，还需要一致性和发布闭环。', link: links.soli, linkLabel: '查看 GitHub' },
        { number: 'CASE 04', type: 'EVENT / SPONSORSHIP', title: '300+ 人校级活动与赞助转化', image: './assets/about-human-ai.png', alt: '活动策划与内容思考视觉', summary: '主导覆盖 22 个学院的外语配音大赛。面对赞助被拒、场地限制与隐私边界，不硬拗规则，而是重构方案。', bullets: ['赞助提案重构后，金额从 6,000 元提升至 10,000 元', '用主持人口播、票券 Logo、决赛 PPT 组合替代违规立牌', '拒绝直接交付学生名单，改为自愿扫码，约 120 人注册'], takeaway: '给 LPL 的价值：能同时算品牌曝光、合作方诉求、用户感受与执行边界。' },
      ],
    },
    lplPlan: {
      kicker: '04 / TRANSFER CONCEPT', title: '如果进入 LPL，我会先搭一张“品牌信号作战图”',
      intro: '这是能力迁移方案，不是伪装成已上线项目。目标不是再造一个复杂系统，而是让每个比赛周的内容判断更快、更有证据。',
      conceptLabel: 'LPL BRAND SIGNAL DESK / CONCEPT', lanes: ['玩家与社区信号', '赛事与人物叙事', '品牌与合作机会'], core: 'BRAND\nDECISION',
      steps: [
        { number: '01', title: 'LISTEN / 监听', detail: '战队、选手、平台、社区、合作伙伴与海外受众，多源采集但保留原始证据。' },
        { number: '02', title: 'TRIAGE / 分层', detail: '按时效、品牌相关度、情绪风险、受众规模和叙事潜力分层，不让热度替代判断。' },
        { number: '03', title: 'NARRATIVE / 成稿', detail: '把比赛结果翻译成人物弧光、队伍关系和玩家共同记忆，并检查中日语境差异。' },
        { number: '04', title: 'ACTION / 复盘', detail: '输出内容 brief、传播窗口、合作机会与风险提示；赛后把反馈回填成下一轮规则。' },
      ],
      outputsTitle: '第一阶段可以交付', outputs: ['每日品牌信号雷达', '比赛周叙事 Brief', '合作伙伴机会板', '中日内容本地化 QA', '赛后传播复盘'], principle: 'AI 负责扩大听力，人负责做品牌判断。',
    },
    character: {
      kicker: '05 / HOW I WORK', title: '我身上最像运营的，不是会热闹，是会把反馈变成下一版',
      quote: '能向真正懂的人低头学习，但不会把判断权交出去。',
      body: '我不是先把术语学齐再开始的人。缺搜索就做 MCP，抓不到动态页就补渲染脚本，信息太散就搭 Hot Tracker。很多东西是先做出来，后来才发现它叫 Agent、Workflow 或数据产品。',
      principles: [
        { title: '先做，再命名', detail: '不等“完美再开始”。先让问题出现一个可用版本，再用结果校准方法。' },
        { title: '失败 → 复盘 → 武器化', detail: '一次反馈不是情绪终点，而是下一版的输入；我会把踩过的坑迅速变成规则。' },
        { title: '真，比包装重要', detail: '不会把 AI 协作开发说成独立全栈，也不会把简单项目吹成宏大叙事。' },
      ],
    },
    timeline: {
      kicker: '06 / FIELD NOTES', title: '这些经历，组成了我看电竞品牌的方式',
      items: [
        { date: '2019—2021', title: '江西师范大学 · 学术实践中心部长', detail: '策划 22 个学院、300+ 人活动；做赞助、传播、现场与合规取舍。', tag: '活动与品牌' },
        { date: '2022—NOW', title: '冈山 → 神户 · 在日 4 年', detail: '日语 N1，本科经济学优秀毕业生；现为神户大学经济学硕士，持续在中日语境之间工作。', tag: '日本市场' },
        { date: '2025—NOW', title: 'TA / 展会口译 / 日本站支持', detail: '从课堂、商务现场到跨境电商，训练需求澄清、信息转译和现场应变。', tag: '跨文化执行' },
        { date: '2026—NOW', title: 'ACROBiosystems 日本市场部', detail: '内容、社媒、展会、品牌资产与 AI 市场情报产品并行推进。', tag: '品牌 × AI' },
      ],
      stackTitle: '我能直接带进团队的能力',
      stack: [['品牌运营', ['内容策划', '社媒发布', '活动执行', '品牌资产', 'SOP / 复盘']], ['AI 与数据', ['Prompt / Context', 'Agent Workflow', 'Dashboard', '质量规则', 'R / Stata']], ['玩家与市场', ['MOBA 玩家洞察', '赛事叙事', '日本本地化', '日语 N1', '中日英资料']]],
    },
    contact: {
      kicker: '07 / CONTACT', title: '如果你在找一个既在峡谷里待得够久，\n又能走出峡谷把事情做完的人。',
      body: '我正在寻找英雄联盟电竞品牌运营、赛事内容、游戏发行与日本市场相关机会。可以从一场比赛、一条内容，或这份作品集聊起。',
      email: '发邮件', github: 'GitHub', tracker: 'AI Hot Tracker', phone: '电话', note: 'Kobe, Japan · Available for China / Japan opportunities',
    },
    disclaimer: '本网站为个人求职作品集。英雄联盟与 LPL 名称仅用于说明本人游戏经历及求职方向；页面未使用官方 Logo、角色美术或赛事素材。',
  },
  en: {
    pageTitle: 'Yujie Long | LoL Esports Brand Operations × AI',
    nav: [['Why me', '#fit'], ['Cases', '#cases'], ['LPL concept', '#lpl-plan'], ['How I work', '#character'], ['Experience', '#timeline'], ['Contact', '#contact']],
    language: '中', resume: 'Download LPL Resume',
    hero: {
      eyebrow: 'LONG YUJIE · ESPORTS BRAND OPERATIONS', title: 'From Season 3\nto Master.',
      statement: 'Now I want to turn 8,000 hours of player insight into brand impact for the LPL.',
      intro: 'I did not start understanding League because I wanted an esports job, and I do not keep AI as a line on my skills list. A decade of play, Japan-facing brand operations, and a live AI intelligence product let me connect player emotion, narrative opportunities, and execution.',
      primary: 'See the value I bring', metrics: [['8,000+', 'League hours'], ['MASTER', 'Solo / duo rank'], ['S3—NOW', 'Active player'], ['4 YEARS', 'Living in Japan']],
      card: { role: 'PLAYER / OPERATOR / BUILDER', name: 'LONG YUJIE', meta: '25 · KOBE · ECONOMICS M.A.', caption: 'I understand the emotion in the Rift—and finish the work outside it.' },
    },
    fit: {
      kicker: '01 / WHY THIS COMBINATION MATTERS', title: 'Not just passion—what that passion can produce in the role',
      intro: 'Esports brand operations requires more than fandom or content execution. My edge is the intersection of four capabilities in one person.',
      items: [
        { index: '01', signal: 'PLAYER TRUTH', title: 'First-hand player depth', detail: 'Season 3 to today, 8,000+ hours, Master in solo / duo. Patches, ranked goals, teamwork, loss streaks, and match narratives are lived context—not research vocabulary.', value: 'I can tell what players truly care about instead of creating brand-first content.' },
        { index: '02', signal: 'BRAND EXECUTION', title: 'End-to-end brand work', detail: 'At ACROBiosystems Japan marketing, I work across Japanese content, official X, exhibitions, brand assets, and cross-team delivery.', value: 'I can move ideas into schedules, assets, messaging, collaboration, and review.' },
        { index: '03', signal: 'AI MULTIPLIER', title: 'AI with product evidence', detail: 'I defined and iterate AI Hot Tracker: 19 companies, 134 public sources, 1,470 signals, and 12 product modules.', value: 'I can turn noise across sentiment, competitors, trends, and partnerships into decisions.' },
        { index: '04', signal: 'JAPAN CONTEXT', title: 'Japan is lived context', detail: 'Four years in Japan, JLPT N1, with localization, Amazon Japan support, exhibitions, and cross-cultural communication.', value: 'I bring first-hand judgment for Japanese audiences and cross-border content.' },
      ],
    },
    featured: {
      kicker: '02 / FEATURED CASE', title: 'Turning 1,470 pieces of noise into actionable brand signals', subtitle: 'AI Hot Tracker · Market Intelligence Dashboard · Jul 2026—Present', badge: 'LIVE PRODUCT', view: 'Open live product',
      facts: [['Problem', 'Public signals were scattered across websites, news, events, and social media. Manual review was slow, noisy, and hard to explain.'], ['What I did', 'Defined user scenarios, data scope, scoring rules, and acceptance criteria; used AI collaboration to build collection, deduplication, triage, dashboard, and iteration.'], ['Outcome', '19 companies, 134 data sources, 1,470 signals, six rule groups, 67 multilingual tags, 612 structured hits, and 28 daily briefs.'], ['My boundary', 'AI handled much of the implementation. I owned problem framing, data scope, rules, acceptance, and badcase reviews—I do not mislabel AI orchestration as solo full-stack development.']],
      metrics: [['12', 'Product modules'], ['19', 'Companies'], ['134', 'Public sources'], ['1,470', 'Signals']], transferTitle: 'Why does this matter for esports brand operations?', transfer: 'Industries change; the core work does not: listen continuously, separate noise from opportunity, preserve evidence, and recommend an action. Replace the company pool with teams, players, platforms, and partners, and it becomes an esports brand intelligence layer.',
    },
    cases: {
      kicker: '03 / PROOF OF EXECUTION', title: 'Beyond one AI product: content, field operations, and lightweight IP', intro: 'Three cases show that I can publish brand content, deliver on-site work, and turn generative ideas into release-ready assets.',
      items: [
        { number: 'CASE 02', type: 'JAPAN MARKETING / BRAND OPS', title: 'ACROBiosystems Japan Marketing', image: './assets/project-ai-process.png', alt: 'Japan marketing workflow visual', summary: 'From Japanese content and official X to JSGCT and brand asset governance, I learned to turn correct content into repeatable team delivery.', bullets: ['Dozens of Japanese newsletters, webinars, and product-content QA checks', 'JSGCT delivery from assets and logistics to booth operations and lead handling', 'Standardized asset index, found 91 translation gaps, defined eight banner specifications'], takeaway: 'For LPL: I can own messaging, cross-team delivery, event execution, and post-event learning.' },
        { number: 'CASE 03', type: 'AIGC / CHARACTER CONTENT', title: 'Soli — Original Desktop Pet', image: './assets/soli-three-forms.png', alt: 'Three forms of the Soli desktop pet', summary: 'Not just an AI image: character personality, three-state mechanics, 8×9 spritesheet, install QA, release package, and IP materials.', bullets: ['Kept character voice and visual assets consistent', 'QA for transparency, motion, configuration, and installation', 'Completed README, previews, release package, and IP notes'], takeaway: 'For LPL: character assets and fan UGC need consistency and a release loop, not only ideas.', link: links.soli, linkLabel: 'View on GitHub' },
        { number: 'CASE 04', type: 'EVENT / SPONSORSHIP', title: '300+ Person Campus Campaign', image: './assets/about-human-ai.png', alt: 'Event planning visual', summary: 'I led a 22-school dubbing competition. When sponsorship, venue rules, and privacy constraints collided, I redesigned the plan instead of forcing it through.', bullets: ['Reworked the proposal and grew sponsorship from RMB 6,000 to 10,000', 'Replaced prohibited standees with host mentions, ticket logo, and deck placement', 'Protected student data and used opt-in QR conversion for about 120 registrations'], takeaway: 'For LPL: I balance brand exposure, partner goals, audience trust, and execution constraints.' },
      ],
    },
    lplPlan: {
      kicker: '04 / TRANSFER CONCEPT', title: 'My first build for LPL: a Brand Signal Desk', intro: 'This is a capability-transfer concept, not a pretend deployed project. The goal is a lightweight system that makes each match-week decision faster and more traceable.', conceptLabel: 'LPL BRAND SIGNAL DESK / CONCEPT', lanes: ['Player & community signals', 'Match & talent narratives', 'Brand & partner opportunities'], core: 'BRAND\nDECISION',
      steps: [{ number: '01', title: 'LISTEN', detail: 'Teams, players, platforms, communities, partners, and overseas audiences—with original evidence retained.' }, { number: '02', title: 'TRIAGE', detail: 'Rank by urgency, brand relevance, sentiment risk, audience size, and narrative potential.' }, { number: '03', title: 'NARRATIVE', detail: 'Translate match outcomes into character arcs, team relationships, shared memories, and CN-JP context.' }, { number: '04', title: 'ACTION', detail: 'Deliver briefs, windows, partner opportunities, and risk notes; feed post-match response back into the rules.' }],
      outputsTitle: 'Phase-one outputs', outputs: ['Daily signal radar', 'Match-week narrative brief', 'Partner opportunity board', 'CN-JP localization QA', 'Post-match review'], principle: 'AI expands listening. Humans make the brand judgment.',
    },
    character: {
      kicker: '05 / HOW I WORK', title: 'What makes me an operator is not noise—it is turning feedback into the next version', quote: 'I can learn with humility from people who know more, without outsourcing my judgment.', body: 'I do not wait until every term is mastered. When search was missing, I built an MCP; when dynamic pages failed, I added rendering; when signals became fragmented, I built Hot Tracker. I often build first and later discover the industry name: agent, workflow, or data product.',
      principles: [{ title: 'Build, then name it', detail: 'Do not wait for a perfect start. Make a usable version and let the result refine the method.' }, { title: 'Failure → review → weapon', detail: 'Feedback is input for the next version. I turn repeated mistakes into explicit rules quickly.' }, { title: 'Truth over packaging', detail: 'I will not call AI-assisted implementation solo full-stack work, or inflate small projects into heroic stories.' }],
    },
    timeline: {
      kicker: '06 / FIELD NOTES', title: 'The experiences behind how I see esports brands',
      items: [{ date: '2019—2021', title: 'Jiangxi Normal University · Center Lead', detail: 'Led a 22-school, 300+ person campaign across sponsorship, media, field delivery, and compliance.', tag: 'Events & brand' }, { date: '2022—NOW', title: 'Okayama → Kobe · Four years in Japan', detail: 'JLPT N1, economics graduate with honors, now an Economics M.A. candidate at Kobe University.', tag: 'Japan market' }, { date: '2025—NOW', title: 'TA / Exhibitions / Japan e-commerce', detail: 'Needs clarification, real-time translation, and cross-cultural execution across classrooms, trade shows, and commerce.', tag: 'Cross-cultural ops' }, { date: '2026—NOW', title: 'ACROBiosystems Japan Marketing', detail: 'Content, social, exhibitions, brand assets, and an AI market-intelligence product.', tag: 'Brand × AI' }],
      stackTitle: 'Capabilities I can bring into the team', stack: [['Brand Operations', ['Content planning', 'Social publishing', 'Events', 'Brand assets', 'SOP / reviews']], ['AI & Data', ['Prompt / Context', 'Agent workflow', 'Dashboard', 'Quality rules', 'R / Stata']], ['Players & Markets', ['MOBA insight', 'Esports narrative', 'Japan localization', 'JLPT N1', 'CN / JP / EN research']]],
    },
    contact: { kicker: '07 / CONTACT', title: 'If you need someone who has spent enough time in the Rift—\nand can still finish the work outside it.', body: 'I am looking for opportunities in League esports brand operations, match content, game publishing, and Japan-facing markets. We can start with a match, a piece of content, or this portfolio.', email: 'Email', github: 'GitHub', tracker: 'AI Hot Tracker', phone: 'Phone', note: 'Kobe, Japan · Available for China / Japan opportunities' },
    disclaimer: 'Personal career portfolio. League of Legends and LPL are referenced only to describe my playing history and career direction; no official logos, character art, or tournament assets are used.',
  },
}

function SectionHeader({ kicker, title, intro, wide = false }) {
  return <div className={`section-header${wide ? ' section-header-wide' : ''}`}><span className="section-kicker">{kicker}</span><h2>{title}</h2>{intro && <p>{intro}</p>}</div>
}

function ArenaMap({ labels, core }) {
  const nodes = [['105', '499'], ['198', '410'], ['309', '309'], ['407', '216'], ['503', '112'], ['105', '470'], ['470', '150'], ['118', '500'], ['500', '118']]
  return (
    <div className="arena-map" aria-hidden="true">
      <svg viewBox="0 0 620 620" role="presentation">
        <defs>
          <linearGradient id="laneGold" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#506272" stopOpacity=".25" /><stop offset=".55" stopColor="#d1af70" stopOpacity=".95" /><stop offset="1" stopColor="#56ded4" stopOpacity=".38" /></linearGradient>
          <radialGradient id="coreGlow"><stop offset="0" stopColor="#56ded4" stopOpacity=".48" /><stop offset="1" stopColor="#56ded4" stopOpacity="0" /></radialGradient>
        </defs>
        <circle cx="310" cy="310" r="268" fill="none" stroke="rgba(221,205,172,.13)" />
        <circle cx="310" cy="310" r="212" fill="none" stroke="rgba(221,205,172,.07)" strokeDasharray="3 10" />
        <path d="M98 498 C198 410 210 230 500 112" fill="none" stroke="url(#laneGold)" strokeWidth="3" />
        <path d="M105 500 C210 482 355 394 505 116" fill="none" stroke="url(#laneGold)" strokeWidth="2" opacity=".78" />
        <path d="M98 500 L503 110" fill="none" stroke="url(#laneGold)" strokeWidth="1.4" opacity=".56" />
        <path d="M122 472 C220 425 333 315 470 150" fill="none" stroke="rgba(86,222,212,.18)" strokeWidth="34" strokeLinecap="round" />
        <circle cx="310" cy="310" r="84" fill="url(#coreGlow)" />
        {nodes.map(([cx, cy], index) => <g key={`${cx}-${cy}`}><circle cx={cx} cy={cy} r={index === 2 ? 9 : 5} fill={index === 2 ? '#56ded4' : '#d1af70'} /><circle cx={cx} cy={cy} r={index === 2 ? 20 : 12} fill="none" stroke={index === 2 ? 'rgba(86,222,212,.3)' : 'rgba(209,175,112,.2)'} /></g>)}
      </svg>
      {labels?.map((label, index) => <span className={`lane-label lane-label-${index + 1}`} key={label}>{label}</span>)}
      {core && <strong className="map-core">{core}</strong>}
    </div>
  )
}

function App() {
  const [lang, setLang] = useState('zh')
  const t = useMemo(() => content[lang], [lang])

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    document.title = t.pageTitle
  }, [lang, t.pageTitle])

  return (
    <div className="page-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Long Yujie home"><span>LYJ</span><i /></a>
        <nav aria-label="Primary navigation">{t.nav.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav>
        <div className="topbar-actions">
          <a className="resume-link" href="./resume.pdf" download>{t.resume}</a>
          <button className="language-switch" onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')} aria-label="Switch language">{t.language}</button>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-grid" /><div className="hero-orbit hero-orbit-one" /><div className="hero-orbit hero-orbit-two" />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">{t.hero.eyebrow}</p><h1>{t.hero.title}</h1><p className="hero-statement">{t.hero.statement}</p><p className="hero-intro">{t.hero.intro}</p>
              <div className="hero-actions"><a href="#fit" className="button button-primary">{t.hero.primary}<span aria-hidden="true">↘</span></a><a href="./resume.pdf" className="button button-secondary" download>{t.resume}</a></div>
              <div className="hero-metrics">{t.hero.metrics.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
            </div>
            <div className="hero-visual">
              <ArenaMap />
              <div className="portrait-card"><img src="./assets/profile-portrait-editorial.png" alt="Long Yujie portrait" /><div className="portrait-shade" /><span className="portrait-role">{t.hero.card.role}</span><div className="portrait-meta"><p>{t.hero.card.name}</p><small>{t.hero.card.meta}</small></div></div>
              <div className="hero-callout"><span>01</span><p>{t.hero.card.caption}</p></div>
            </div>
          </div>
          <a className="scroll-cue" href="#fit"><span>SCROLL</span><i /></a>
        </section>

        <section className="section fit-section" id="fit">
          <SectionHeader kicker={t.fit.kicker} title={t.fit.title} intro={t.fit.intro} wide />
          <div className="fit-grid">{t.fit.items.map((item) => <article className="fit-card" key={item.index}><div className="fit-card-head"><span>{item.index}</span><em>{item.signal}</em></div><h3>{item.title}</h3><p>{item.detail}</p><div className="fit-value"><i />{item.value}</div></article>)}</div>
        </section>

        <section className="section featured-section" id="cases">
          <SectionHeader kicker={t.featured.kicker} title={t.featured.title} />
          <div className="featured-layout">
            <div className="product-visual">
              <div className="browser-frame"><div className="browser-bar"><span /><span /><span /><em>ACRO AI HOT TRACKER</em></div><img src="./assets/ai-hot-tracker-dashboard.png" alt="AI Hot Tracker dashboard screenshot" /></div>
              <div className="product-badge"><i />{t.featured.badge}</div><a href={links.tracker} target="_blank" rel="noreferrer" className="product-link">{t.featured.view}<span>↗</span></a>
            </div>
            <div className="featured-copy">
              <p className="case-subtitle">{t.featured.subtitle}</p>
              <dl className="case-facts">{t.featured.facts.map(([label, detail]) => <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>)}</dl>
              <div className="case-metrics">{t.featured.metrics.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
              <aside className="transfer-note"><span>→ TRANSFER</span><h3>{t.featured.transferTitle}</h3><p>{t.featured.transfer}</p></aside>
            </div>
          </div>
        </section>

        <section className="section supporting-cases">
          <SectionHeader kicker={t.cases.kicker} title={t.cases.title} intro={t.cases.intro} wide />
          <div className="case-grid">{t.cases.items.map((item) => <article className="case-card" key={item.number}><div className="case-image"><img src={item.image} alt={item.alt} /><span>{item.number}</span></div><div className="case-card-copy"><p className="case-type">{item.type}</p><h3>{item.title}</h3><p>{item.summary}</p><ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul><div className="case-takeaway">{item.takeaway}</div>{item.link && <a href={item.link} target="_blank" rel="noreferrer">{item.linkLabel}<span>↗</span></a>}</div></article>)}</div>
        </section>

        <section className="section lpl-plan" id="lpl-plan">
          <SectionHeader kicker={t.lplPlan.kicker} title={t.lplPlan.title} intro={t.lplPlan.intro} wide />
          <div className="plan-board">
            <div className="plan-map-panel"><span className="concept-label">{t.lplPlan.conceptLabel}</span><ArenaMap labels={t.lplPlan.lanes} core={t.lplPlan.core} /><p className="map-principle">{t.lplPlan.principle}</p></div>
            <div className="plan-process">{t.lplPlan.steps.map((step) => <article key={step.number}><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.detail}</p></div></article>)}<div className="plan-outputs"><h3>{t.lplPlan.outputsTitle}</h3><div>{t.lplPlan.outputs.map((output) => <span key={output}>{output}</span>)}</div></div></div>
          </div>
        </section>

        <section className="character-section" id="character">
          <img src="./assets/hero-human-ai.png" alt="AI workflow studio" /><div className="character-overlay" />
          <div className="section character-content"><SectionHeader kicker={t.character.kicker} title={t.character.title} /><div className="character-copy"><blockquote>{t.character.quote}</blockquote><p>{t.character.body}</p></div><div className="principle-grid">{t.character.principles.map((principle, index) => <article key={principle.title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{principle.title}</h3><p>{principle.detail}</p></article>)}</div></div>
        </section>

        <section className="section timeline-section" id="timeline">
          <SectionHeader kicker={t.timeline.kicker} title={t.timeline.title} />
          <div className="timeline-layout">
            <div className="timeline-list">{t.timeline.items.map((item) => <article key={item.date}><time>{item.date}</time><div><h3>{item.title}</h3><p>{item.detail}</p></div><span>{item.tag}</span></article>)}</div>
            <aside className="stack-panel"><span className="section-kicker">CAPABILITY STACK</span><h3>{t.timeline.stackTitle}</h3>{t.timeline.stack.map(([group, items]) => <div className="stack-group" key={group}><h4>{group}</h4><div>{items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</aside>
          </div>
        </section>

        <section className="contact" id="contact">
          <img src="./assets/contact-human-ai.png" alt="Quiet Japanese workspace at night" /><div className="contact-overlay" />
          <div className="contact-inner"><span className="section-kicker">{t.contact.kicker}</span><h2>{t.contact.title}</h2><p>{t.contact.body}</p><div className="contact-links"><a href={links.email}>{t.contact.email}<span>↗</span></a><a href={links.github} target="_blank" rel="noreferrer">{t.contact.github}<span>↗</span></a><a href={links.tracker} target="_blank" rel="noreferrer">{t.contact.tracker}<span>↗</span></a><a href={links.phone}>{t.contact.phone}<span>↗</span></a></div><small>{t.contact.note}</small></div>
        </section>
      </main>

      <footer><div><strong>LONG YUJIE / 龙裕杰</strong><span>© 2026</span></div><p>{t.disclaimer}</p></footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
