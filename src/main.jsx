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
    pageTitle: '龙裕杰｜AI 产品实践者与 Agent Native Builder',
    nav: [['方法', '#method'], ['案例', '#cases'], ['现场', '#field'], ['关于', '#about'], ['联系', '#contact']],
    lang: 'EN',
    hero: {
      label: 'AI PRODUCT PRACTICE / KOBE',
      title: '把模糊问题，\n做成可验证的 AI 系统。',
      role: '龙裕杰 — AI 产品实践者 / Agent Native Builder',
      body: '我不把“会使用几个模型”当作 AI 能力。我的工作方式，是先判断哪里值得交给 AI，再把数据、Agent、工具调用与人工校验组织成能运行、可追溯、能继续迭代的产品。',
      primary: '查看重点案例',
      live: '打开实际产品',
      resume: '下载简历',
      meta: ['神户大学 · 经济学硕士', '中日双语 · 日本市场经验', 'AI × 产品 × 数据判断'],
      photoCaption: 'A1 / EDITORIAL PORTRAIT',
      photoNote: '真实身份，彩色呈现。AI 只是一条信号，不是遮住人的特效。',
      status: 'BASED IN KOBE, JAPAN',
    },
    proof: [
      { index: '01', tag: 'RUNNING PRODUCT', title: 'AI Hot Tracker', body: '把分散信息做成可追踪的数据情报系统。', foot: '19 家公司 · 134 个入口 · 1,470 条信号*', href: '#case-tracker' },
      { index: '02', tag: 'LONG-TERM AGENT', title: 'Obsidian Second Brain', body: '四个角色长期协作，而不是一次性聊天 Demo。', foot: '4 个 Agent · 11 阶段采访 · 持续自用', href: '#case-brain' },
      { index: '03', tag: 'CAPABILITY TOOLCHAIN', title: 'MCP × JD Match', body: '发现能力缺口，就把它补成工具并接进工作流。', foot: '16 家公司 + 3 平台 · 80+ JD', href: '#case-toolchain' },
    ],
    method: {
      kicker: '00 / WORKING PRINCIPLE',
      title: 'AI 不是视觉主题。\n它是一组受判断控制的仪器。',
      intro: '我想证明的不是“我接触过 AI”，而是我知道怎样界定问题、组织系统、设定验收标准，并为最后的结果负责。',
      imageLabel: 'HUMAN JUDGMENT / FOUR AGENTS / SHARED EVIDENCE',
      imageNote: '四块透明模块代表不同 Agent；蓝线是信息流；旋钮仍然在人手里。',
      principles: [
        ['判断先于模型', '先确认真正的问题、边界与责任，再决定模型应该介入哪里。'],
        ['系统优于单轮', '让上下文、工具、记忆和人工复核连起来，而不是只优化一句 Prompt。'],
        ['证据可以追溯', '保留来源、规则、badcase 与修改记录，让结果能被检查，也能被继续使用。'],
      ],
    },
    cases: {
      kicker: '01 / SELECTED CASES',
      title: '作品不只说“做过什么”，\n而要暴露我的判断过程。',
      intro: '三个案例分别证明数据产品判断、长期 Agent 体验，以及把能力缺口工具化的能力。',
      tracker: {
        index: 'CASE 01 / FLAGSHIP',
        title: 'AI Hot Tracker',
        subtitle: '从“每天翻几十个网页”到一套真实运行的 AI 情报产品。',
        claim: '普通做法是让模型总结更多内容；我的判断是，真正的问题在总结之前：来源质量、重复信息、结构口径和行动优先级。',
        tags: ['DATA OPS', 'AI WORKFLOW', 'JAPAN MARKET'],
        stages: ['来源池', '健康检查', '抓取结构化', '去重分类', 'AI 解读', '人工复核', '日报 / 行动'],
        annotations: [['01', '来源健康', '先判断数据能不能信'], ['02', '结构口径', '让不同来源进入同一语言'], ['03', '行动面板', '不是读完，而是知道下一步']],
        sections: [
          ['产品判断', '信息过载不是“内容不够少”，而是可信度、重复度与优先级没有被产品化。'],
          ['我负责的部分', '需求定义、公司与来源池、字段口径、规则、验收标准，以及持续指出“这里不对”。'],
          ['AI 的部分', '加速采集、结构化、分类与解读；但不替代来源判断、规则设定和最终责任。'],
          ['验证方式', '看来源健康、抽查原文、记录 badcase、修正规则，再观察日报与行动面板是否仍然可用。'],
        ],
        metrics: [['19', '家公司'], ['134', '公开入口'], ['1,470', '累计信号'], ['28', '已生成日报']],
        metricNote: '* 页面快照数据；以实际运行页面为准。',
        link: '打开真实产品',
      },
      brain: {
        index: 'CASE 02 / AGENT EXPERIENCE',
        title: 'Obsidian Second Brain',
        subtitle: '做 Agent 的方式，不只是设计，更像长期地养。',
        claim: '一个“什么都能做”的助手会混淆职责。我把采访、决策、情绪支持与灵感整理拆成四个角色，让它们共享必要信息，但不互相越界。',
        roles: [
          ['采访官', '11 阶段追问，负责把模糊经验问具体'],
          ['决策教练', '给框架和权衡，不替我做决定'],
          ['情绪陪伴', '先接住感受，再进入分析'],
          ['灵感整理', '把散落想法整理成可继续使用的笔记'],
        ],
        center: 'SHARED\nCONTEXT',
        evidence: ['角色边界', '记忆策略', 'A2A 流转', 'Obsidian 沉淀', '日常反馈迭代'],
        proof: '它的唯一用户是我自己：每天使用、每天挑错。长期使用让我看到 Agent 的人格、记忆与边界问题，而不只是“能不能回答”。',
      },
      toolchain: {
        index: 'CASE 03 / TOOL MAKING',
        title: 'MCP × JD Match Toolchain',
        subtitle: '模型缺什么能力，就沿着问题把能力补出来。',
        claim: '我不是先列一张技术清单再找场景，而是在真实求职工作流里，连续遇到搜索、渲染、聚合与判断缺口，然后把它们接成一条链。',
        chain: [
          ['01', 'DeepSeek 无法联网', 'Web Search MCP'],
          ['02', '动态页面抓不到', 'Playwright 渲染'],
          ['03', '岗位入口太分散', '多源聚合与去重'],
          ['04', '人工判断仍然乱', '硬门槛 + 六维评分'],
          ['05', '结果难以行动', '排名 + 投递方案'],
        ],
        evidence: [['16 + 3', '公司与招聘平台'], ['80+', '已分析 JD'], ['30+', '投递方案'], ['OPEN', '可复用 Prompt / SOP']],
        proof: '这套工具链证明的不是“会调 API”，而是能把连续出现的能力缺口识别出来、补成工具，再接回完整流程。',
        link: '查看 GitHub',
      },
    },
    lab: {
      kicker: '02 / IN THE LAB',
      title: '金融科技方向：Fund Decision Coach',
      state: 'IN PROGRESS / 2026',
      intro: '定位为“投资决策教练”，而不是基金推荐工具。它不替用户预测或拍板，而是帮助看清持仓重叠、行业暴露、情景变化与行为偏差。',
      decisions: [['市场判断', '分析 GitHub 50+ 金融 AI 项目，并用五层分类法定位空白。'], ['系统边界', 'Claude API + MCP + Python / AKShare / Pandas，强调数据与解释链。'], ['合规原则', '不荐基、不预测、不替决策；把 AI 放在解释与行为校准的位置。']],
      note: '为什么它暂时不是首要案例：产品架构已经清楚，但真实运行证据仍在积累。完成度要诚实地排在叙事野心前面。',
    },
    field: {
      kicker: '03 / HUMAN EVIDENCE',
      title: '作品集之外，\n这些现场让能力有了人的来源。',
      intro: '这里不会做生活照墙。每张真实照片都要回答：它证明了什么。下面三个位置已经为你的照片留好，补图后即可替换。',
      slots: [
        { index: 'PHOTO 01', title: '日本市场与展会现场', ask: '待补：展会 / 品牌资料 / 团队协作照片', proof: '证明日语不是证书，而是能进入真实团队、内容与交付流程的工作语言。' },
        { index: 'PHOTO 02', title: '中日英商务口译', ask: '待补：大阪或神户展会口译照片', proof: '证明我能在跨文化现场快速理解双方意图，并把信息变成可继续推进的沟通。' },
        { index: 'PHOTO 03', title: 'Agent 的真实工作桌面', ask: '待补：Obsidian / Claude / Codex 工作桌面', proof: '证明这些系统不是为作品集临时摆出来，而是长期嵌入日常判断与产出。' },
      ],
    },
    about: {
      kicker: '04 / BACKGROUND',
      title: '我的稀缺性不在单点，\n而在交叉口。',
      statement: '经济学训练让我关注结构、激励与约束；四年日本生活让我理解语言背后的市场语境；Agent 实践让我能把模糊需求快速做成原型并持续校准。',
      columns: [
        ['AI 产品', ['Prompt Engineering', 'Agent / Multi-Agent', 'MCP / A2A', 'Workflow Design', 'RAG / Vibe Coding']],
        ['数据与金融', ['R / Stata', 'Python / Pandas', '计量经济学', '金融工学', 'Wind / Bloomberg 基础']],
        ['语言与市场', ['中文母语', '日语 N1 · 在日四年', '英语资料阅读', '日本市场内容与展会', '跨文化沟通']],
      ],
      timeline: [['2025–2027', '神户大学', '经济学硕士'], ['2022–2025', '冈山商科大学', '经济学学士 · GPA 3.5 / 4.0'], ['2019–2023', '江西师范大学', '日语文学学士']],
      human: 'AI 之外：英雄联盟从 S3 玩到现在，8,000+ 小时，最高超凡大师。它不是岗位关键词，只是我确实投入了十几年的一件事。',
    },
    contact: {
      kicker: '05 / CONTACT',
      title: '如果你在找一个\n能把 AI 落进真实流程的人。',
      body: '我更愿意用案例讨论能力，而不是用形容词。可以从 Hot Tracker 开始，也可以直接把一个真实问题发给我。',
      email: 'tenltrist@outlook.com',
      emailLabel: '写邮件',
      github: 'GitHub',
      tracker: 'Live Product',
      resume: 'Resume PDF',
      location: 'KOBE, JAPAN / 神户',
    },
    footer: 'Designed as evidence, not decoration.',
  },
  en: {
    pageTitle: 'Yujie Long | AI Product Practitioner & Agent Native Builder',
    nav: [['Method', '#method'], ['Cases', '#cases'], ['Field', '#field'], ['About', '#about'], ['Contact', '#contact']],
    lang: '中',
    hero: {
      label: 'AI PRODUCT PRACTICE / KOBE',
      title: 'I turn ambiguous problems\ninto verifiable AI systems.',
      role: 'Yujie Long — AI Product Practitioner / Agent Native Builder',
      body: 'I do not count familiarity with a few models as AI capability. I decide where AI belongs, then connect data, agents, tools, and human review into products that run, remain traceable, and keep improving.',
      primary: 'View selected cases', live: 'Open live product', resume: 'Download résumé',
      meta: ['Kobe University · M.A. Economics', 'Chinese–Japanese bilingual', 'AI × Product × Data Judgment'],
      photoCaption: 'A1 / EDITORIAL PORTRAIT',
      photoNote: 'A real identity in full color. AI appears as a signal, not a mask.',
      status: 'BASED IN KOBE, JAPAN',
    },
    proof: [
      { index: '01', tag: 'RUNNING PRODUCT', title: 'AI Hot Tracker', body: 'A traceable intelligence system for fragmented information.', foot: '19 companies · 134 sources · 1,470 signals*', href: '#case-tracker' },
      { index: '02', tag: 'LONG-TERM AGENT', title: 'Obsidian Second Brain', body: 'Four long-running roles, not a one-off chatbot demo.', foot: '4 agents · 11-stage interview · daily use', href: '#case-brain' },
      { index: '03', tag: 'CAPABILITY TOOLCHAIN', title: 'MCP × JD Match', body: 'When a capability is missing, I build it into the workflow.', foot: '16 companies + 3 platforms · 80+ JDs', href: '#case-toolchain' },
    ],
    method: {
      kicker: '00 / WORKING PRINCIPLE',
      title: 'AI is not a visual theme.\nIt is an instrument under judgment.',
      intro: 'I want to show that I can frame a problem, organize a system, define acceptance, and remain responsible for the result—not merely that I have touched AI.',
      imageLabel: 'HUMAN JUDGMENT / FOUR AGENTS / SHARED EVIDENCE',
      imageNote: 'Four transparent modules represent agent roles; the blue thread is information flow; the control dial remains human.',
      principles: [['Judgment before models', 'Define the real problem, boundary, and responsibility before choosing where a model should act.'], ['Systems over single turns', 'Connect context, tools, memory, and human review instead of polishing one prompt.'], ['Evidence stays traceable', 'Keep sources, rules, badcases, and revisions so outputs can be checked and reused.']],
    },
    cases: {
      kicker: '01 / SELECTED CASES',
      title: 'A portfolio should reveal\nhow I make decisions.',
      intro: 'Three cases show data-product judgment, long-term agent experience, and the ability to turn capability gaps into tools.',
      tracker: {
        index: 'CASE 01 / FLAGSHIP', title: 'AI Hot Tracker', subtitle: 'From checking dozens of pages to a live AI intelligence product.',
        claim: 'The obvious solution is to summarize more. My judgment was that the real problem comes earlier: source quality, duplication, shared structure, and action priority.',
        tags: ['DATA OPS', 'AI WORKFLOW', 'JAPAN MARKET'],
        stages: ['Source pool', 'Health check', 'Structure', 'Deduplicate', 'AI analysis', 'Human review', 'Brief / action'],
        annotations: [['01', 'Source health', 'Can the data be trusted?'], ['02', 'Shared schema', 'Different sources, one language'], ['03', 'Action board', 'Reading must lead somewhere']],
        sections: [['Product judgment', 'Information overload is a product problem of trust, repetition, and priority—not merely volume.'], ['My responsibility', 'Problem framing, source pool, data schema, rules, acceptance, and the repeated “this is wrong.”'], ['AI responsibility', 'Accelerate collection, structure, classification, and interpretation without replacing product accountability.'], ['Evaluation', 'Inspect source health, compare originals, log badcases, revise rules, and test whether the brief stays useful.']],
        metrics: [['19', 'companies'], ['134', 'public sources'], ['1,470', 'signals'], ['28', 'daily briefs']], metricNote: '* Snapshot metrics; see the live product for current data.', link: 'Open live product',
      },
      brain: {
        index: 'CASE 02 / AGENT EXPERIENCE', title: 'Obsidian Second Brain', subtitle: 'Building an agent feels less like designing once and more like raising it over time.',
        claim: 'One universal assistant blurs responsibilities. I split interviewing, decision support, emotional support, and idea capture into four roles that share what is necessary without crossing every boundary.',
        roles: [['Interviewer', 'An 11-stage process that turns vague experience into specifics'], ['Decision coach', 'Frames trade-offs without deciding for me'], ['Companion', 'Receives emotion before analysis'], ['Idea keeper', 'Turns scattered thoughts into reusable notes']],
        center: 'SHARED\nCONTEXT', evidence: ['Role boundaries', 'Memory strategy', 'A2A routing', 'Obsidian archive', 'Daily iteration'],
        proof: 'I am its only user: using it every day and correcting it every day. Long-term use exposes personality, memory, and boundary problems that a one-off demo cannot.',
      },
      toolchain: {
        index: 'CASE 03 / TOOL MAKING', title: 'MCP × JD Match Toolchain', subtitle: 'When the model lacks a capability, I follow the problem and build the missing layer.',
        claim: 'I did not start with a technology checklist. A real job-search workflow kept exposing gaps in search, rendering, aggregation, and judgment, so I connected the fixes into one chain.',
        chain: [['01', 'DeepSeek cannot browse', 'Web Search MCP'], ['02', 'Dynamic pages fail', 'Playwright rendering'], ['03', 'Sources are fragmented', 'Aggregation + deduplication'], ['04', 'Human judgment is noisy', 'Gates + six-axis scoring'], ['05', 'Results lack action', 'Ranking + application plan']],
        evidence: [['16 + 3', 'companies / platforms'], ['80+', 'JDs analyzed'], ['30+', 'application plans'], ['OPEN', 'reusable prompts / SOP']],
        proof: 'The proof is not API familiarity. It is the ability to recognize a chain of capability gaps, turn each into a tool, and reconnect them to the workflow.', link: 'View GitHub',
      },
    },
    lab: {
      kicker: '02 / IN THE LAB', title: 'FinTech direction: Fund Decision Coach', state: 'IN PROGRESS / 2026',
      intro: 'A decision coach rather than a fund recommender. It does not predict or decide; it helps users see portfolio overlap, sector exposure, scenarios, and behavioral bias.',
      decisions: [['Market judgment', 'Mapped 50+ financial-AI repositories with a five-layer taxonomy to locate the gap.'], ['System boundary', 'Claude API + MCP + Python / AKShare / Pandas, with an explicit data and explanation chain.'], ['Compliance principle', 'No recommendation, prediction, or delegated decision—AI supports explanation and behavioral calibration.']],
      note: 'Why it is not the lead case yet: the architecture is clear, but operating evidence is still accumulating. Completion matters more than narrative ambition.',
    },
    field: {
      kicker: '03 / HUMAN EVIDENCE', title: 'The work has a human source\noutside the portfolio.',
      intro: 'This will not become a lifestyle gallery. Each real photo must answer what it proves. Three prepared slots can be replaced when the evidence arrives.',
      slots: [
        { index: 'PHOTO 01', title: 'Japan market & exhibitions', ask: 'Needed: booth, brand material, or team-work photo', proof: 'Japanese is not only a certificate; it is a working language inside real content and delivery processes.' },
        { index: 'PHOTO 02', title: 'Chinese–Japanese–English interpreting', ask: 'Needed: Osaka or Kobe exhibition photo', proof: 'Evidence of reading intent across cultures and turning it into communication that keeps business moving.' },
        { index: 'PHOTO 03', title: 'The real Agent workspace', ask: 'Needed: Obsidian / Claude / Codex desk image', proof: 'Evidence that these systems live in daily judgment and output rather than existing only for a portfolio.' },
      ],
    },
    about: {
      kicker: '04 / BACKGROUND', title: 'My rarity lives\nat the intersection.',
      statement: 'Economics trains me to see structure, incentives, and constraints. Four years in Japan gives me market context behind language. Agent practice lets me turn ambiguous needs into prototypes and keep calibrating them.',
      columns: [['AI product', ['Prompt Engineering', 'Agent / Multi-Agent', 'MCP / A2A', 'Workflow Design', 'RAG / Vibe Coding']], ['Data & finance', ['R / Stata', 'Python / Pandas', 'Econometrics', 'Financial engineering', 'Wind / Bloomberg basics']], ['Language & market', ['Native Chinese', 'JLPT N1 · 4 years in Japan', 'English research reading', 'Japan content & exhibitions', 'Cross-cultural communication']]],
      timeline: [['2025–2027', 'Kobe University', 'M.A. Economics'], ['2022–2025', 'Okayama Shoka University', 'B.A. Economics · GPA 3.5 / 4.0'], ['2019–2023', 'Jiangxi Normal University', 'B.A. Japanese']],
      human: 'Beyond AI: I have played League since Season 3—8,000+ hours, peaking at Master. It is not a job keyword; it is simply something I have genuinely stayed with for years.',
    },
    contact: {
      kicker: '05 / CONTACT', title: 'If you need someone who can\nput AI inside a real workflow.',
      body: 'I would rather discuss ability through cases than adjectives. Start with Hot Tracker, or send me a real problem directly.',
      email: 'tenltrist@outlook.com', emailLabel: 'Email me', github: 'GitHub', tracker: 'Live Product', resume: 'Resume PDF', location: 'KOBE, JAPAN / 神户',
    },
    footer: 'Designed as evidence, not decoration.',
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

function AgentMap({ data }) {
  return (
    <div className="agent-map" aria-label="Four-agent collaboration map">
      <div className="agent-center">{data.center}</div>
      {data.roles.map(([name, note], index) => (
        <div className={'agent-node node-' + (index + 1)} key={name}>
          <span>0{index + 1}</span><strong>{name}</strong><small>{note}</small>
        </div>
      ))}
      <svg viewBox="0 0 900 560" aria-hidden="true">
        <path d="M154 132 C330 150 345 245 450 280" />
        <path d="M746 132 C570 150 555 245 450 280" />
        <path d="M154 428 C330 410 345 315 450 280" />
        <path d="M746 428 C570 410 555 315 450 280" />
        <circle cx="450" cy="280" r="117" />
      </svg>
    </div>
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
              <div className="portrait-frame">
                <img src="./assets/yujie-editorial-a1-v3.webp" alt="Long Yujie in a color editorial business portrait" />
                <div className="portrait-signal"><i /><span>HUMAN<br />IN CONTROL</span></div>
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
              <article className="support-case brain-case" id="case-brain" data-reveal>
                <header><p className="case-index">{t.cases.brain.index}</p><h3>{t.cases.brain.title}</h3><p>{t.cases.brain.subtitle}</p></header>
                <blockquote>{t.cases.brain.claim}</blockquote>
                <AgentMap data={t.cases.brain} />
                <div className="evidence-chips">{t.cases.brain.evidence.map((item) => <span key={item}>{item}</span>)}</div>
                <p className="case-proof">{t.cases.brain.proof}</p>
              </article>

              <article className="support-case toolchain-case" id="case-toolchain" data-reveal>
                <header><p className="case-index">{t.cases.toolchain.index}</p><h3>{t.cases.toolchain.title}</h3><p>{t.cases.toolchain.subtitle}</p></header>
                <blockquote>{t.cases.toolchain.claim}</blockquote>
                <div className="capability-chain">
                  {t.cases.toolchain.chain.map(([index, problem, solution]) => <div key={index}><span>{index}</span><p>{problem}</p><i>→</i><strong>{solution}</strong></div>)}
                </div>
                <div className="tool-evidence">{t.cases.toolchain.evidence.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
                <p className="case-proof">{t.cases.toolchain.proof}</p>
                <a className="text-link" href={links.github} target="_blank" rel="noreferrer">{t.cases.toolchain.link}<span>↗</span></a>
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
              {t.field.slots.map((slot, index) => (
                <article key={slot.index} data-reveal>
                  <div className="photo-placeholder"><span>{slot.index}</span><i className={'slot-mark mark-' + (index + 1)} /><p>{slot.ask}</p></div>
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
