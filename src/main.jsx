import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const contacts = [
  { label: 'Email', href: 'mailto:tenltrist@outlook.com' },
  { label: 'Website', href: 'https://tenltrist.github.io/personal-homepage/' },
  { label: 'GitHub', href: 'https://github.com/tenltrist' },
  { label: 'Phone', href: 'tel:+8617607065236' },
]

const content = {
  zh: {
    nav: ['关于我', '复合优势', '作品集', '经历证据', '能力', '联系'],
    hero: {
      eyebrow: 'LONG YUJIE / 龙裕杰',
      title: `我不把 AI 当标签。\n我把它做成自己手里的能力。`,
      signature: 'AI 产品实践者 / Agent Native Builder / 中日双语候选人',
      intro:
        '神户大学经济学硕士在读。我的主页不是一份压缩简历，而是一组真实做过的 AI 产品实践：从 Agent、数据标准、工作流，到金融、游戏、日本语境里的用户理解。',
      meta: ['AI 产品作品集', 'Agent / Workflow', '中日双语', '2026 暑期实习'],
      primary: '看作品集',
      secondary: '下载简历',
    },
    about: {
      title: '我怎么做事',
      body:
        '我不是先学完术语再开始行动的人。很多时候，我先把东西做出来，后来才发现那叫 Multi-Agent、A2A、Workflow。对我来说，方法不是装饰认知的，是把复杂问题拆成能被自己掌握、能被复盘、能持续迭代的系统。',
      note:
        '所以这个网站不只写“我会什么”，而是展示我如何从真实问题出发，定义理想态、搭工具、做评估，并把 AI 放进人的具体场景里。',
      stats: [
        ['4', '长期运行的 AI 角色'],
        ['80+', 'JD 的 AI 匹配评估'],
        ['50+', '金融 AI 项目调研'],
        ['3', '语工作与表达能力'],
      ],
    },
    fit: {
      title: '我的复合优势',
      intro: '不是把经历平均摊开，而是把它们收成几条能被招聘方理解的能力线。',
      items: [
        {
          title: 'Agent 实践',
          detail: '长期使用并迭代数字分身、MCP 工具链、JD 助手，把 AI 从聊天工具推进到可协作的工作系统。',
        },
        {
          title: '数据标准与质检意识',
          detail: '从经济学计量训练、funcrowd 语音数据、新闻校对流程中，形成对数据口径、质量标准和复盘机制的敏感度。',
        },
        {
          title: '跨文化与日本场景',
          detail: '在日 4 年，日语 N1，展会口译、亚马逊日本站推广、神户大学 TA 经历，让我能处理跨语言用户表达。',
        },
        {
          title: '用户洞察与内容感',
          detail: '游戏长期体验、志愿活动、活动策划和自我分析型 Agent，让我更关注人的动机、情绪和反馈。',
        },
      ],
    },
    portfolio: {
      title: 'Portfolio by Direction',
      intro: '按求职方向组织案例：每个方向都有一个主案例和一组支撑证据，避免变成散乱项目列表。',
      categories: [
        {
          direction: 'AI 数据运营 / 多模态 AI 助手',
          intent: '适合数据生产、助手体验、Prompt 策略、质量评估、用户感知类岗位。',
          image: './assets/second-brain-map.svg',
          featured: {
            name: 'Obsidian Second Brain',
            type: 'Multi-Agent AI 助手原型',
            problem: '人并不缺记录工具，缺的是能长期理解自己、参与决策、持续演化的系统。',
            action: '搭建 4 个 AI 角色，设计人设、边界、记忆策略和多轮对话逻辑，用 A2A 协作完成信息流转。',
            proof: '每天真实使用、每天迭代；沉淀面试教练、决策教练、JD 筛选助手等可复用 Prompt SOP。',
            ability: '证明我能定义 AI 助手理想态、发现 badcase、设计质量边界和复盘机制。',
          },
          supports: ['JD Match Assistant', 'funcrowd 日语语音数据', '神户新闻社内容质量观察'],
        },
        {
          direction: '金融科技 AI PM',
          intent: '适合金融科技产品、基金工具、AI 投资辅助、数据分析与产品策略类岗位。',
          image: './assets/fund-architecture.svg',
          featured: {
            name: 'Fund Decision Coach',
            type: 'AI × 金融产品旗舰案例',
            problem: '基金工具很容易滑向“推荐”和“预测”，但普通投资者真正缺的是决策过程里的理解与约束。',
            action: '调研 GitHub 50+ 金融 AI 项目，自建五层分类法，定义持仓诊断、每日简报、情景推演、行为偏差识别。',
            proof: 'Claude API + MCP + Python + AKShare/Pandas + 天天基金数据源；明确不荐基、不预测、不替决策。',
            ability: '证明我能同时处理市场空白、产品定位、模块拆解、技术选型和合规边界。',
          },
          supports: ['AI 经济不确定性研究', '经济学 / 金融工学训练', 'R / Stata 计量分析'],
        },
        {
          direction: '游戏发行 / 日本运营本地化',
          intent: '适合日本运营、本地化、发行、内容体验、玩家洞察类岗位。',
          image: './assets/project-ai-process.png',
          featured: {
            name: 'Soli / 朔璃 Codex Pet',
            type: '多模态创作与发布项目',
            problem: '一个 AI 助手体验不只来自模型，也来自形象、状态、反馈、节奏和可持续更新的资产体系。',
            action: '使用 Codex 协作完成原创桌宠角色设定、三形态机制、spritesheet、pet.json、预览图、发布包和版权材料。',
            proof: '完成从角色概念、视觉素材、安装验证到发布说明的闭环，并围绕素材一致性和体验做 QA。',
            ability: '证明我能把 AI 生成内容推进到可安装、可验证、可发布的轻量 IP / UGC 项目。',
          },
          supports: ['英雄联盟 8000h+ / 原神 AR59', '亚马逊日本站推广', '展会口译 / 日本用户沟通'],
        },
        {
          direction: 'Agent 工具链 / 个人系统',
          intent: '适合 Agent 工具、内部效率平台、AI 工作流、个人生产力系统类岗位。',
          image: './assets/mcp-toolchain.svg',
          featured: {
            name: 'MCP Toolchain',
            type: 'Agent 开发与效率工具链',
            problem: '真正影响 Agent 可用性的，往往不是模型，而是联网、检索、配置、聚合这些没人补的小缺口。',
            action: '开发 DeepSeek Web Search MCP、多源求职搜索聚合引擎、Claude Code 一键配置工具。',
            proof: '覆盖搜索、聚合、权限配置、API 代理、多 MCP 服务接入，走过需求识别到开源落地的闭环。',
            ability: '证明我不只是会用 AI，而是能在工具链层面让 AI 更可用。',
          },
          supports: ['DeepSeek Web Search MCP', '多源求职搜索聚合', 'Claude Code 自动配置'],
        },
      ],
    },
    proofs: {
      title: '经历证据 / 待补充真实照片',
      intro:
        '这一组不是生活相册，而是给经历加“现场感”。你后续提供照片后，每张图会绑定一个能力点。',
      items: [
        {
          title: '志愿活动与非语言沟通',
          tag: '用户洞察',
          image: './assets/contact-human-ai.png',
          proof: '残障儿童教育支援经历可以证明我不是只会分析文本，也接触过更细腻、更非标准化的人类反馈。',
          needed: '可替换为志愿活动现场照 / 活动材料照',
        },
        {
          title: '展会口译与跨文化需求澄清',
          tag: '跨文化运营',
          image: './assets/about-human-ai.png',
          proof: '展会现场能证明我在真实商务压力下做过需求澄清、产品转译和买家沟通。',
          needed: '可替换为展会证件、现场照、合影或展台照片',
        },
        {
          title: 'AI 工作桌面与项目过程',
          tag: 'Agent 实践',
          image: './assets/project-ai-studio.png',
          proof: 'Obsidian、Claude/Codex、项目截图能把“我每天在用 AI 做系统”变成可见证据。',
          needed: '可替换为 Obsidian / Claude / Codex / GitHub 截图',
        },
        {
          title: '日本生活与校园场景',
          tag: '中日语境',
          image: './assets/profile-portrait-editorial.png',
          proof: '神户大学、研究室、城市生活照片能补足“在日 4 年”的真实语境，而不是只写在简历里。',
          needed: '可替换为校园、研究室、神户街景或日常学习照片',
        },
      ],
    },
    skills: {
      title: '能力结构',
      groups: [
        ['AI / Agent', ['Prompt Engineering', 'Agent 编排', 'MCP', 'A2A', 'RAG', 'Workflow', 'Codex']],
        ['数据与评估', ['R', 'Stata', 'Python 基础', '数据标准', 'SOP', '质量复盘']],
        ['产品与运营', ['市场调研', 'PRD', '用户研究', '内容审核', '本地化', '项目推进']],
        ['复合底盘', ['经济学', '金融工学', '日语 N1', '英语资料阅读', '中日英三语']],
      ],
    },
    contact: {
      title: '如果你在找一个真正把 AI 用进问题里的人，我们可以聊聊',
      body:
        '我在寻找 AI 产品、AI 数据运营、多模态 AI 助手、金融科技产品、日本运营/本地化相关实习。这个网站会持续更新成我的作品集。',
    },
    labels: {
      language: 'EN',
      lens: ['问题', '做法', '产出', '能力'],
      support: '支撑证据',
      replaceWith: '待替换素材',
    },
  },
  en: {
    nav: ['About', 'Edge', 'Portfolio', 'Proofs', 'Skills', 'Contact'],
    hero: {
      eyebrow: 'LONG YUJIE',
      title: `I do not treat AI as a label.\nI turn it into a capability I can actually use.`,
      signature: 'AI Product Practitioner / Agent Native Builder / CN-JP bilingual candidate',
      intro:
        'M.A. candidate in Economics at Kobe University. This site is not a compressed resume, but a portfolio of AI product practice across agents, data standards, workflows, finance, games, and Japan-facing user contexts.',
      meta: ['AI Product Portfolio', 'Agent / Workflow', 'CN-JP bilingual', 'Summer 2026 Internship'],
      primary: 'View Portfolio',
      secondary: 'Download Resume',
    },
    about: {
      title: 'How I work',
      body:
        'I often build before I know the perfect name for what I am building. Only later do I realize it maps to multi-agent systems, A2A, or workflow design. Methods matter when they help me make complex problems observable, reviewable, and improvable.',
      note:
        'This site shows not just what I know, but how I define target states, build tools, evaluate outputs, and place AI inside real human situations.',
      stats: [
        ['4', 'Long-running AI roles'],
        ['80+', 'JDs evaluated by workflow'],
        ['50+', 'Finance AI projects reviewed'],
        ['3', 'Working languages'],
      ],
    },
    fit: {
      title: 'Compound edge',
      intro: 'The point is not to list everything I have done, but to connect them into several understandable capability lines.',
      items: [
        { title: 'Agent practice', detail: 'Second Brain, MCP tools, and JD assistant move AI from chat into cooperative work systems.' },
        { title: 'Data standards', detail: 'Econometrics, voice data, and newsroom QA trained my sensitivity to quality, standards, and review loops.' },
        { title: 'Japan-facing context', detail: 'Japanese N1, four years in Japan, exhibitions, Amazon JP promotion, and TA work support cross-language user understanding.' },
        { title: 'User insight', detail: 'Games, volunteering, event planning, and self-analysis agents make me attentive to motivation, emotion, and feedback.' },
      ],
    },
    portfolio: {
      title: 'Portfolio by Direction',
      intro: 'Cases are grouped by career direction, each with a flagship case and supporting evidence.',
      categories: [
        {
          direction: 'AI Data Operations / Multimodal AI Assistants',
          intent: 'For roles around data production, assistant quality, prompt strategy, evaluation, and user perception.',
          image: './assets/second-brain-map.svg',
          featured: {
            name: 'Obsidian Second Brain',
            type: 'Multi-Agent Assistant Prototype',
            problem: 'People do not lack note tools; they lack systems that understand them over time and support decisions.',
            action: 'Built four AI roles with boundaries, memory strategy, and multi-turn logic, coordinated through A2A-style workflows.',
            proof: 'Used and iterated daily; produced reusable SOPs for interview coaching, decisions, and JD filtering.',
            ability: 'Shows target-state definition, badcase discovery, quality boundaries, and review mechanisms.',
          },
          supports: ['JD Match Assistant', 'funcrowd Japanese voice data', 'Kobe Shimbun content QA observation'],
        },
        {
          direction: 'Fintech AI PM',
          intent: 'For fintech products, fund tools, AI-assisted investment, data analysis, and product strategy.',
          image: './assets/fund-architecture.svg',
          featured: {
            name: 'Fund Decision Coach',
            type: 'AI × Fintech Flagship Case',
            problem: 'Fund tools easily become recommendation or prediction machines, while users need better decision support.',
            action: 'Reviewed 50+ finance AI projects, built a taxonomy, and defined diagnosis, briefing, simulation, and bias detection modules.',
            proof: 'Claude API + MCP + Python + fund data sources, with explicit boundaries: no recommendation, no prediction, no delegated decision.',
            ability: 'Shows market scanning, product positioning, module design, technical choices, and compliance awareness.',
          },
          supports: ['AI economic uncertainty research', 'Economics / finance training', 'R / Stata econometrics'],
        },
        {
          direction: 'Game Publishing / Japan Operations',
          intent: 'For Japan operations, localization, publishing, content experience, and player insight roles.',
          image: './assets/project-ai-process.png',
          featured: {
            name: 'Soli / Codex Pet',
            type: 'Multimodal Creation & Release Project',
            problem: 'An AI assistant experience is shaped by character, state, feedback, rhythm, and maintainable assets.',
            action: 'Used Codex to create character settings, three-state mechanics, spritesheet, pet.json, preview, release package, and IP materials.',
            proof: 'Completed the loop from concept and assets to install validation and release documentation.',
            ability: 'Shows AI-generated content pushed into a validated, publishable lightweight IP / UGC project.',
          },
          supports: ['LoL 8000h+ / Genshin AR59', 'Amazon Japan promotion', 'Exhibition interpreting'],
        },
        {
          direction: 'Agent Toolchain / Personal Systems',
          intent: 'For agent tooling, internal efficiency platforms, AI workflows, and personal productivity systems.',
          image: './assets/mcp-toolchain.svg',
          featured: {
            name: 'MCP Toolchain',
            type: 'Agent Tooling Practice',
            problem: 'Useful agents are often blocked not by models, but by missing links such as search, scraping, setup, and aggregation.',
            action: 'Built DeepSeek Web Search MCP, multi-source job search, and Claude Code setup automation.',
            proof: 'Covered search, aggregation, permissions, API proxy, and MCP service setup from need discovery to release.',
            ability: 'Shows that I can make AI more usable at the toolchain layer.',
          },
          supports: ['DeepSeek Web Search MCP', 'Multi-source job search', 'Claude Code setup automation'],
        },
      ],
    },
    proofs: {
      title: 'Experience Proofs / Photos to Add',
      intro: 'These are not lifestyle photos. Each image should prove one experience or capability point.',
      items: [
        { title: 'Volunteering and non-verbal communication', tag: 'User insight', image: './assets/contact-human-ai.png', proof: 'Volunteering can show contact with nuanced, non-standard human feedback beyond text analysis.', needed: 'Replace with volunteering photos or activity materials.' },
        { title: 'Exhibition interpreting', tag: 'Cross-cultural ops', image: './assets/about-human-ai.png', proof: 'Exhibition scenes prove real-time product translation, needs clarification, and buyer communication.', needed: 'Replace with badge, venue, booth, or event photos.' },
        { title: 'AI work desk and project process', tag: 'Agent practice', image: './assets/project-ai-studio.png', proof: 'Screenshots of Obsidian, Claude/Codex, or GitHub make daily AI practice visible.', needed: 'Replace with Obsidian / Claude / Codex / GitHub screenshots.' },
        { title: 'Japan and campus context', tag: 'CN-JP context', image: './assets/profile-portrait-editorial.png', proof: 'Kobe University or Japan life photos make four years in Japan more concrete.', needed: 'Replace with campus, lab, city, or study photos.' },
      ],
    },
    skills: {
      title: 'Capability Stack',
      groups: [
        ['AI / Agent', ['Prompt Engineering', 'Agent Orchestration', 'MCP', 'A2A', 'RAG', 'Workflow', 'Codex']],
        ['Data & Evaluation', ['R', 'Stata', 'Basic Python', 'Data Standards', 'SOP', 'QA Review']],
        ['Product & Ops', ['Market Research', 'PRD', 'User Research', 'Content QA', 'Localization', 'Project Delivery']],
        ['Compound Base', ['Economics', 'Financial Engineering', 'Japanese N1', 'English Reading', 'CN / JP / EN']],
      ],
    },
    contact: {
      title: 'If you need someone who puts AI into real problems, let’s talk',
      body:
        'I am looking for internships around AI product, AI data operations, multimodal AI assistants, fintech products, and Japan-facing operations/localization. This site will keep evolving as my portfolio.',
    },
    labels: { language: '中', lens: ['Problem', 'Action', 'Proof', 'Ability'], support: 'Supporting evidence', replaceWith: 'Replace with' },
  },
}

function App() {
  const [lang, setLang] = useState('zh')
  const t = useMemo(() => content[lang], [lang])

  return (
    <div className="page-shell">
      <header className="topbar">
        <a className="brand" href="#top">LYJ</a>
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
        <section className="hero" id="top">
          <img className="hero-art" src="./assets/hero-human-ai.png" alt="" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="avatar portrait-avatar" aria-hidden="true">
              <img src="./assets/profile-portrait-square.png" alt="" />
            </div>
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1>{t.hero.title}</h1>
            <p className="hero-signature">{t.hero.signature}</p>
            <p className="hero-intro">{t.hero.intro}</p>
            <div className="hero-meta">
              {t.hero.meta.map((item) => <span key={item}>{item}</span>)}
            </div>
            <div className="hero-actions">
              <a href="#section-2" className="button button-primary">{t.hero.primary}</a>
              <a href="./resume.pdf" className="button button-secondary" download>{t.hero.secondary}</a>
            </div>
          </div>
        </section>

        <section className="about section" id="section-0">
          <div>
            <span className="section-kicker">01 / WORKING STYLE</span>
            <h2>{t.about.title}</h2>
            <p>{t.about.body}</p>
            <p className="about-note">{t.about.note}</p>
            <div className="stats-grid">
              {t.about.stats.map(([value, label]) => (
                <article key={label}><strong>{value}</strong><span>{label}</span></article>
              ))}
            </div>
          </div>
          <img className="about-portrait" src="./assets/profile-portrait-editorial.png" alt="Long Yujie portrait" />
        </section>

        <section className="section" id="section-1">
          <span className="section-kicker">02 / COMPOUND EDGE</span>
          <h2>{t.fit.title}</h2>
          <p className="section-intro">{t.fit.intro}</p>
          <div className="fit-grid">
            {t.fit.items.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section portfolio-section" id="section-2">
          <span className="section-kicker">03 / PORTFOLIO</span>
          <div className="section-heading wide-heading">
            <h2>{t.portfolio.title}</h2>
            <p>{t.portfolio.intro}</p>
          </div>
          <div className="portfolio-categories">
            {t.portfolio.categories.map((category, index) => (
              <article className="direction-card" key={category.direction}>
                <div className="direction-head">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{category.direction}</h3>
                    <p>{category.intent}</p>
                  </div>
                </div>
                <div className="direction-body">
                  <img src={category.image} alt="" />
                  <div className="case-copy">
                    <span className="case-type">{category.featured.type}</span>
                    <h4>{category.featured.name}</h4>
                    <dl>
                      <div><dt>{t.labels.lens[0]}</dt><dd>{category.featured.problem}</dd></div>
                      <div><dt>{t.labels.lens[1]}</dt><dd>{category.featured.action}</dd></div>
                      <div><dt>{t.labels.lens[2]}</dt><dd>{category.featured.proof}</dd></div>
                      <div><dt>{t.labels.lens[3]}</dt><dd>{category.featured.ability}</dd></div>
                    </dl>
                    <div className="support-row">
                      <b>{t.labels.support}</b>
                      {category.supports.map((support) => <em key={support}>{support}</em>)}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="section-3">
          <span className="section-kicker">04 / EXPERIENCE PROOFS</span>
          <h2>{t.proofs.title}</h2>
          <p className="section-intro">{t.proofs.intro}</p>
          <div className="proof-grid">
            {t.proofs.items.map((item) => (
              <article className="proof-card" key={item.title}>
                <img src={item.image} alt="" />
                <div>
                  <span>{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.proof}</p>
                  <small>{t.labels.replaceWith}: {item.needed}</small>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills section" id="section-4">
          <span className="section-kicker">05 / CAPABILITY STACK</span>
          <h2>{t.skills.title}</h2>
          <div className="skill-grid">
            {t.skills.groups.map(([title, items]) => (
              <article key={title}>
                <h3>{title}</h3>
                <div>{items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section" id="section-5">
          <img src="./assets/contact-human-ai.png" alt="" />
          <div className="contact-overlay" />
          <div className="contact-content">
            <span className="section-kicker">06 / CONTACT</span>
            <h2>{t.contact.title}</h2>
            <p>{t.contact.body}</p>
            <div className="contact-links">
              {contacts.map((contact) => (
                <a key={contact.label} href={contact.href} target="_blank" rel="noreferrer">{contact.label}</a>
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
