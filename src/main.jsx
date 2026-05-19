import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const content = {
  zh: {
    nav: ['关于我', '匹配度', '案例', '能力', '联系'],
    hero: {
      eyebrow: 'LONG YUJIE / 龙裕杰',
      title: `我不把 AI 当标签。
我把它做成自己手里的能力。`,
      signature: '在金融、AI 和判断之间，做能被自己掌握的东西。',
      intro:
        '神户大学经济学硕士在读。我的主线是金融科技产品，方法是 Agent Native：先看清金融问题，再把 AI 做成真正能进入判断过程的产品。',
      meta: ['金融科技 AI PM', '神户大学 · 经济学硕士', '中日双语'],
      primary: '看案例',
      secondary: '下载简历',
    },
    about: {
      title: '我怎么做事',
      body:
        '我不是先学完一套术语，再开始行动的人。很多时候，我先把东西做出来，后来才发现那叫 Multi-Agent、A2A、Workflow。对我来说，方法不是装饰认知的，是拿来解决问题、夺回掌控感的。',
      note:
        '我想做的不是把 AI 贴在金融上，而是把金融里真正复杂的判断过程，重新做成更好的产品。',
      stats: [
        ['4', '个长期运行的 AI 角色'],
        ['50+', '个金融 AI 项目调研'],
        ['3', '语工作与表达能力'],
      ],
    },
    evidence: {
      title: '为什么是金融科技 AI PM',
      intro: '不是因为我同时碰过金融和 AI，而是因为这三条线已经在我身上接上了。',
      items: [
        {
          role: '我已经在“养 Agent”，不是只在看 Agent',
          company: '数字分身体系',
          period: '2026.02 — 至今',
          detail:
            '采访官、情绪陪伴、决策教练、灵感整理师 4 个角色长期协作；每天使用、每天迭代。做 Agent 对我来说不是概念验证，而是生活里已经在跑的产品。',
        },
        {
          role: '我会自己补工具链缺口',
          company: 'MCP 开源实践',
          period: '2026.05',
          detail:
            'DeepSeek 不能联网，就做 Web Search MCP；动态页面抓不到，就用 Playwright 补渲染；从需求识别、开发到开源验证，我走过完整闭环。',
        },
        {
          role: '我不是只有 AI 这一条腿',
          company: '经济学 × 金融 × 日本市场',
          period: '持续积累',
          detail:
            '经济学本硕、金融工学训练、基金 Agent、日语 N1 和在日 4 年经历，让我能理解金融问题本身，而不是只把模型接到界面上。',
        },
      ],
    },
    projects: {
      title: 'AI Case Studies',
      intro:
        '案例区不想证明“我会 AI”，而是想证明：我能从问题定义一路走到产品边界。' ,
      feature: {
        name: 'Fund Decision Coach',
        type: '旗舰案例 · AI × 金融产品',
        thesis:
          '我没有把它做成“更会说话的基金推荐器”，而是把它定义成“投资决策教练”。',
        overview:
          '这是一个面向个人投资者的 AI 基金分析 Agent。它不替用户下注，而是帮助用户看清持仓、理解变化、识别偏差，在关键节点做出更稳的判断。',
        research: [
          '系统调研 GitHub 50+ 金融 AI 开源项目',
          '自建五层分类法：数据管道 → 回测 → 仪表盘 → LLM 增强 → 策略 Agent',
          '识别出“基金场景 + 决策辅助”这一空白，而不是继续做另一个 dashboard',
        ],
        modules: [
          ['持仓智能诊断', '重叠度、行业暴露、结构问题'],
          ['每日简报', '不是复述涨跌，而是解释因果'],
          ['情景推演', '把风险说成用户能判断的语言'],
          ['行为偏差识别', '约束追涨杀跌，而不是刺激交易'],
        ],
        stack: ['Claude API', 'MCP', 'Python', 'AKShare / Pandas', '天天基金'],
        boundary:
          '不荐基、不预测、不替决策。产品真正难的地方，不只是“能不能生成”，而是“应该生成到哪里为止”。',
        why:
          '这个项目最能说明我适合金融科技 PM：我同时做了市场扫描、机会判断、产品定位、模块拆解、技术选型和合规边界，而不是只完成一个功能。',
      },
      items: [
        {
          name: 'Obsidian Second Brain',
          type: 'Multi-Agent 产品原型',
          problem: '人并不缺记录工具，缺的是能长期理解自己、参与决策、持续演化的系统。',
          build:
            '设计 4 个 AI 角色的人设、记忆策略与多轮对话逻辑，通过 A2A 协作完成信息流转与任务编排。',
          signal:
            '唯一用户就是我自己，因此每天都在真实使用场景里被检验和迭代。',
          tags: ['Multi-Agent', 'A2A', 'Prompt Engineering'],
          visual: './assets/second-brain-map.svg',
        },
        {
          name: 'JD Match Assistant',
          type: 'AI 产品化实践',
          problem: '求职不是缺 JD，而是缺稳定、可复用、可解释的筛选框架。',
          build:
            '搭建硬门槛过滤 → 六维雷达评分 → 实时排名 → 投递方案输出的完整工作流。',
          signal:
            '覆盖 12 家公司、80+ JD，沉淀 30+ 份投递方案和可复用 SOP。',
          tags: ['Workflow', 'Evaluation', 'Career Tech'],
          visual: './assets/jd-workflow.svg',
        },
        {
          name: 'MCP Toolchain',
          type: 'Agent 开发实践',
          problem: '真正影响 Agent 可用性的，往往不是模型，而是工具链里一个个没人补的小缺口。',
          build:
            '开发搜索服务、求职搜索聚合引擎和 Claude Code 一键配置工具，解决联网、聚合、部署等问题。',
          signal:
            '把“我会用 AI”推进成“我能让 AI 更好用”。',
          tags: ['MCP', 'Open Source', 'Tool Building'],
          visual: './assets/mcp-toolchain.svg',
        },
      ],
    },
    skills: {
      title: '能力结构',
      groups: [
        ['AI 产品', ['Prompt Engineering', 'Agent 编排', 'MCP', 'A2A', 'RAG', 'Workflow']],
        ['产品方法', ['市场调研', 'PRD', '竞品分析', '用户研究', '评估标准']],
        ['复合底盘', ['经济学', '金融工学', '日语 N1', 'R / Stata', '中日英三语']],
      ],
    },
    contact: {
      title: '如果你在找金融科技 AI PM，我们可以聊聊',
      body:
        '我在找金融科技方向的 AI 产品经理暑期实习。如果你的团队需要的不是一个会复述趋势的人，而是一个已经开始把 Agent 做进真实问题里的人，我们可以聊聊。',
    },
    labels: {
      profileAlt: '头像占位图',
      language: 'EN',
      lens: ['问题', '做法', '证据'],
    },
  },
  en: {
    nav: ['About', 'Fit', 'Cases', 'Skills', 'Contact'],
    hero: {
      eyebrow: 'LONG YUJIE',
      title: `I do not treat AI as a label.
I turn it into a capability I can actually use.`,
      signature: 'Building what I can truly own, between finance, AI, and judgment.',
      intro:
        'M.A. candidate in Economics at Kobe University. My primary direction is fintech product management, powered by an agent-native way of thinking: understand the financial problem first, then build AI into the judgment process itself.',
      meta: ['Fintech AI PM', 'Kobe University · Economics', 'CN / JP bilingual'],
      primary: 'View Cases',
      secondary: 'Download Resume',
    },
    about: {
      title: 'How I work',
      body:
        'I am not someone who waits to master a vocabulary before acting. Often I build the thing first, and only later realize it already has a name—multi-agent, A2A, workflow. A method matters to me when it solves a problem and restores agency.',
      note:
        'What I want is not to paste AI onto finance, but to redesign the difficult judgment processes inside finance into better products.',
      stats: [
        ['4', 'Long-running AI roles'],
        ['50+', 'Finance AI projects reviewed'],
        ['3', 'Working languages'],
      ],
    },
    evidence: {
      title: 'Why fintech AI PM fits me',
      intro: 'Not because I have touched both finance and AI, but because these three lines already connect in my actual work.',
      items: [
        {
          role: 'I already live with agents, not just read about them',
          company: 'Second Brain System',
          period: 'Feb 2026 — Present',
          detail:
            'Four roles—interviewer, emotional companion, decision coach, and idea curator—work together over time. This is not a demo. It is a product I use and iterate every day.',
        },
        {
          role: 'I patch missing pieces in the toolchain myself',
          company: 'MCP Open-source Practice',
          period: 'May 2026',
          detail:
            'When DeepSeek lacked web search, I built an MCP server. When static scraping failed, I used Playwright for rendered pages. I have gone through the full loop from need discovery to release.',
        },
        {
          role: 'I am not standing on AI alone',
          company: 'Economics × Finance × Japan',
          period: 'Ongoing',
          detail:
            'Economics training, finance coursework, a fund-analysis agent, Japanese N1, and four years in Japan let me understand the financial problem itself—not just wire a model into an interface.',
        },
      ],
    },
    projects: {
      title: 'AI Case Studies',
      intro:
        'These cases are not here to prove that I can use AI. They show how I move from problem definition all the way to product boundaries.',
      feature: {
        name: 'Fund Decision Coach',
        type: 'Flagship Case · AI × Fintech Product',
        thesis:
          'I deliberately did not build “a smarter fund recommender.” I defined it as an investment decision coach.',
        overview:
          'An AI fund-analysis agent for individual investors. It does not place the bet for users; it helps them understand holdings, interpret changes, notice biases, and make steadier decisions at the moments that matter.',
        research: [
          'Reviewed 50+ open-source finance AI projects',
          'Built a five-layer taxonomy: data pipeline → backtest → dashboard → LLM enhancement → strategy agent',
          'Identified a gap around fund-specific decision support rather than producing yet another dashboard',
        ],
        modules: [
          ['Portfolio diagnosis', 'Overlap, sector exposure, structural issues'],
          ['Daily briefing', 'Explain causes instead of repeating price movement'],
          ['Scenario simulation', 'Translate risk into language users can reason with'],
          ['Bias detection', 'Reduce impulsive behavior instead of stimulating trades'],
        ],
        stack: ['Claude API', 'MCP', 'Python', 'AKShare / Pandas', 'Fund data sources'],
        boundary:
          'No recommendations, no predictions, no delegated decisions. The hard product question is not only what AI can generate, but where it should stop.',
        why:
          'This is the clearest proof that fintech AI PM fits me: I worked through market scanning, opportunity judgment, positioning, module design, technical choices, and compliance boundaries—not just one isolated feature.',
      },
      items: [
        {
          name: 'Obsidian Second Brain',
          type: 'Multi-Agent Product Prototype',
          problem: 'People do not lack note-taking tools; they lack systems that can understand them over time and participate in decisions.',
          build:
            'Designed four roles, memory strategies, and multi-turn logic, then used A2A coordination for information flow and task orchestration.',
          signal:
            'I am the only user, which means the product is tested against real life every day rather than staged demos.',
          tags: ['Multi-Agent', 'A2A', 'Prompt Engineering'],
          visual: './assets/second-brain-map.svg',
        },
        {
          name: 'JD Match Assistant',
          type: 'AI Productization Practice',
          problem: 'Job search does not suffer from a lack of listings, but from a lack of stable, reusable, explainable filtering logic.',
          build:
            'Built a full flow from hard filters to six-axis scoring, real-time ranking, and application strategy output.',
          signal:
            'Covered 12 companies and 80+ job descriptions, producing 30+ application plans and reusable SOPs.',
          tags: ['Workflow', 'Evaluation', 'Career Tech'],
          visual: './assets/jd-workflow.svg',
        },
        {
          name: 'MCP Toolchain',
          type: 'Agent Engineering Practice',
          problem: 'The real blocker for useful agents is often not the model, but the small missing links no one bothered to build.',
          build:
            'Built a search server, multi-source job search engine, and Claude Code setup tool to solve connectivity, aggregation, and setup pain points.',
          signal:
            'This is where “I use AI” becomes “I make AI more usable.”',
          tags: ['MCP', 'Open Source', 'Tool Building'],
          visual: './assets/mcp-toolchain.svg',
        },
      ],
    },
    skills: {
      title: 'Capability Stack',
      groups: [
        ['AI Product', ['Prompt Engineering', 'Agent Orchestration', 'MCP', 'A2A', 'RAG', 'Workflow']],
        ['Product Method', ['Market Research', 'PRD', 'Competitive Analysis', 'User Research', 'Evaluation']],
        ['Compound Base', ['Economics', 'Financial Engineering', 'Japanese N1', 'R / Stata', 'Chinese · Japanese · English']],
      ],
    },
    contact: {
      title: 'If you are hiring for fintech AI PM, let’s talk',
      body:
        'I am looking for a summer internship in fintech AI product management. If your team needs someone who can do more than repeat the trend—and has already started building agents into real problems—we should talk.',
    },
    labels: {
      profileAlt: 'Profile placeholder',
      language: '中',
      lens: ['Problem', 'Build', 'Signal'],
    },
  },
}

const contacts = [
  { label: 'Email', href: 'mailto:tenltrist@outlook.com' },
  { label: 'GitHub', href: 'https://github.com/tenltrist' },
  { label: 'Phone', href: 'tel:+8617607065236' },
  { label: 'WeChat', href: '#' },
]

function App() {
  const [lang, setLang] = useState('zh')
  const t = useMemo(() => content[lang], [lang])

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="brand">TR</div>
        <nav>
          {t.nav.map((item, index) => (
            <a key={item} href={`#section-${index}`}>
              {item}
            </a>
          ))}
        </nav>
        <button className="language-switch" onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}>
          {t.labels.language}
        </button>
      </header>

      <main>
        <section className="hero">
          <img className="hero-art" src="./assets/hero-human-ai.png" alt="" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="avatar portrait-avatar" aria-hidden="true">
              <img src="./assets/profile-portrait-square.png" alt="" />
            </div>
            <p>{t.hero.eyebrow}</p>
            <h1>{t.hero.title}</h1>
            <p className="hero-signature">{t.hero.signature}</p>
            <p className="hero-intro">{t.hero.intro}</p>
            <div className="hero-meta">
              {t.hero.meta.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="hero-actions">
              <a href="#section-2" className="button button-primary">
                {t.hero.primary}
              </a>
              <a href="./resume.pdf" className="button button-secondary" download>
                {t.hero.secondary}
              </a>
            </div>
          </div>
        </section>

        <section className="about section" id="section-0">
          <div>
            <span className="section-kicker">01</span>
            <h2>{t.about.title}</h2>
            <p>{t.about.body}</p>
            <p className="about-note">{t.about.note}</p>
            <div className="stats-grid">
              {t.about.stats.map(([value, label]) => (
                <article key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </article>
              ))}
            </div>
          </div>
          <img className="about-portrait" src="./assets/profile-portrait-editorial.png" alt="Long Yujie portrait" />
        </section>

        <section className="experience section" id="section-1">
          <span className="section-kicker">02</span>
          <h2>{t.evidence.title}</h2>
          <p className="section-intro">{t.evidence.intro}</p>
          <div className="timeline fit-timeline">
            {t.evidence.items.map((item) => (
              <article key={`${item.role}-${item.company}`}>
                <div>
                  <h3>{item.role}</h3>
                  <p>{item.company}</p>
                </div>
                <span>{item.period}</span>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section" id="section-2">
          <div className="section-heading">
            <span className="section-kicker">03</span>
            <h2>{t.projects.title}</h2>
            <p>{t.projects.intro}</p>
          </div>
          <div className="case-feature flagship-case">
            <img src="./assets/project-ai-studio.png" alt="AI case study workspace" />
            <article>
              <img className="flagship-diagram" src="./assets/fund-architecture.svg" alt="" />
              <span>{t.projects.feature.type}</span>
              <h3>{t.projects.feature.name}</h3>
              <strong>{t.projects.feature.thesis}</strong>
              <p className="case-overview">{t.projects.feature.overview}</p>
              <div className="case-columns">
                <section>
                  <h4>{lang === 'zh' ? '市场判断' : 'Market judgment'}</h4>
                  <ul>
                    {t.projects.feature.research.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h4>{lang === 'zh' ? '产品结构' : 'Product structure'}</h4>
                  <div className="module-list">
                    {t.projects.feature.modules.map(([title, detail]) => (
                      <div key={title}>
                        <b>{title}</b>
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
              <div className="stack-row">
                {t.projects.feature.stack.map((item) => (
                  <em key={item}>{item}</em>
                ))}
              </div>
              <blockquote>{t.projects.feature.boundary}</blockquote>
              <p className="case-why">{t.projects.feature.why}</p>
            </article>
          </div>
          <div className="project-grid">
            {t.projects.items.map((project) => (
              <article key={project.name}>
                <span>{project.type}</span>
                <h3>{project.name}</h3>
                <dl>
                  <div><dt>{t.labels.lens[0]}</dt><dd>{project.problem}</dd></div>
                  <div><dt>{t.labels.lens[1]}</dt><dd>{project.build}</dd></div>
                  <div><dt>{t.labels.lens[2]}</dt><dd>{project.signal}</dd></div>
                </dl>
                <div>
                  {project.tags.map((tag) => (
                    <em key={tag}>{tag}</em>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills section" id="section-3">
          <span className="section-kicker">04</span>
          <h2>{t.skills.title}</h2>
          <div className="skill-grid">
            {t.skills.groups.map(([title, items]) => (
              <article key={title}>
                <h3>{title}</h3>
                <div>
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section" id="section-4">
          <img src="./assets/contact-human-ai.png" alt="" />
          <div className="contact-overlay" />
          <div className="contact-content">
            <span className="section-kicker">05</span>
            <h2>{t.contact.title}</h2>
            <p>{t.contact.body}</p>
            <div className="contact-links">
              {contacts.map((contact) => (
                <a key={contact.label} href={contact.href} target="_blank" rel="noreferrer">
                  {contact.label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
