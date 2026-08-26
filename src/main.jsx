import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const links = {
  email: 'mailto:tenltrist@outlook.com',
  github: 'https://github.com/tenltrist',
  tracker: 'https://tenltrist.github.io/acro-ai-hot-tracker/web/',
  soli: 'https://github.com/tenltrist/codex-pet-soli',
}

const content = {
  zh: {
    pageTitle: '龙裕杰｜在神户生活，做 AI、游戏与日本市场',
    nav: [['现在', '#now'], ['游戏', '#game'], ['做过的东西', '#things'], ['来路', '#journey'], ['想法', '#beliefs'], ['联系', '#contact']],
    lang: 'EN',
    hero: {
      eyebrow: 'LONG YUJIE / 龙裕杰',
      title: '你好，\n我是龙裕杰。',
      lead: '现在住在神户。白天做日本市场，晚上折腾 AI，也在英雄联盟里待了十几年。',
      body: '这里放一些我做出来的东西，也放一些我还在想的事。它不是一份展开的简历，更像我此刻的一张切片。',
      primary: '看看最近在做什么',
      secondary: '给我写信',
      tags: ['25 岁', '江西吉安 → 神户', '经济学', 'AI', '游戏'],
      photoNote: '一张普通的生活照。\n比证件照更接近我。',
    },
    now: {
      kicker: '01 / THESE DAYS',
      title: '最近的生活，\n大概由三条线组成。',
      intro: '它们看起来不太一样，但都和同一件事有关：怎样把模糊的问题，慢慢变成自己能掌握的东西。',
      threads: [
        {
          number: '01',
          title: '在一个真实团队里，学习“做完”是什么意思',
          body: '我在 ACROBiosystems 日本市场部做日语内容、官方 X、展会和品牌资料。进了团队才发现，“我做完了”和“别人能接着用”是两回事。命名、尺寸、口径、交接，这些不起眼的地方才决定事情能不能继续。',
          note: 'JAPAN MARKETING / CONTENT / EVENTS',
        },
        {
          number: '02',
          title: '给信息过载，造一只会先看一遍的雷达',
          body: '每天在几十个网页里翻消息让我越来越烦，于是有了 AI Hot Tracker。它会先收集、去重、分层，再把值得看的东西留给人。现在它还在长，我也还在和各种 badcase 较劲。',
          note: 'AI HOT TRACKER / STILL GROWING',
        },
        {
          number: '03',
          title: '继续把 AI 从聊天框里拖出来',
          body: '我真正着迷的不是“模型又会了什么”，而是它能不能进入一个具体流程：记住上下文、调用工具、留下证据、接受纠错。缺什么就补什么，很多工具都是这样开始的。',
          note: 'AGENT / MCP / WORKFLOW',
        },
      ],
    },
    game: {
      kicker: '02 / A GAME I NEVER REALLY LEFT',
      title: '英雄联盟陪了我十几年。',
      opening: '我没有打算把每一段爱好都翻译成职业能力。英雄联盟首先只是我真的喜欢。',
      body: [
        '从 S3 开始，8,000 多个小时，最高打到单双排超凡大师。版本会变，段位会掉，队友永远不受控制。有时赢一局只想再开一局，连输几把又会怀疑自己为什么还在玩。',
        '后来我慢慢意识到，我留下来不只因为胜负。还有英雄、朋友、共同语言，以及“下一局也许会更好”的未完成感。一个游戏能让这么多人围绕同一场比赛高兴、争吵、失望再回来，本身就很迷人。',
        '我也会看 LPL。比起把它当一个岗位关键词，我更好奇：一个赛区怎样用选手、队伍、胜负和共同记忆，让原本陌生的人站到同一边。',
      ],
      stats: [['S3', '开始'], ['8,000+', '小时'], ['MASTER', '最高段位'], ['NOW', '还在玩']],
      caption: '不是“为了面试玩了几天”。\n是真的玩了十几年。',
    },
    things: {
      kicker: '03 / THINGS I MADE',
      title: '我喜欢把想法，\n做成可以继续使用的东西。',
      intro: '有些是产品，有些只是小工具。共同点是：它们都来自一个我真的遇到过的问题。',
      tracker: {
        index: 'THING 01',
        title: '我受不了每天翻几十个网页，于是做了一个会先替我看一遍的雷达。',
        body: 'AI Hot Tracker 从一张很粗糙的需求表开始，后来慢慢有了公司池、来源健康、结构化规则、关系情报和行动面板。它不是一个“展示 AI 的 Demo”，而是我自己和团队真的会打开的东西。',
        honesty: '代码大部分由 AI 协作完成。我做的是问题定义、数据口径、规则、验收，以及不断指出“这里不对”。这更接近我理解的 AI 能力。',
        metrics: [['19', '家公司'], ['134', '个公开入口'], ['1,470', '条信号'], ['28', '份日报']],
        link: '自己点开看看',
      },
      soli: {
        index: 'THING 02',
        title: '我想知道，一个 AI 角色如果被认真养，会不会真的有性格。',
        body: '于是有了朔璃。她不是一张生成图，而是角色设定、三种形态、72 帧动作、配置、安装验证、发布包和一整套反复挑错之后留下来的东西。做 Agent 的方式有时不像设计，更像养。',
        link: '看看朔璃',
      },
      secondBrain: {
        index: 'THING 03',
        title: '最开始，我只是想给自己找几种不同的说话方式。',
        body: '采访官会追问，决策教练只给框架，情绪陪伴助手负责接住，灵感整理师把散掉的东西收回来。四个角色一起在 Obsidian 里生活了半年，我后来才知道，这也可以叫 Multi-Agent。',
        roles: ['采访官', '决策教练', '情绪陪伴', '灵感整理'],
        quote: '先做了，再发现自己在做什么。',
      },
      shelfTitle: '另外一些小东西',
      shelf: [
        ['DeepSeek Web Search MCP', '因为 API 不会联网'],
        ['JD Match Assistant', '因为岗位太多，判断容易乱'],
        ['动态页面渲染脚本', '因为有些网页就是抓不到'],
        ['Codex 配置工具', '因为重复配置很浪费时间'],
      ],
    },
    journey: {
      kicker: '04 / FROM JIANGXI TO KOBE',
      title: '我从江西走到神户，\n路上换了几种语言，也换了几次看世界的方法。',
      body: '吉安、南昌、冈山、神户。日语从专业变成了生活，经济学从课表变成了看问题的工具。每换一个地方，都得重新理解别人怎么说话，也重新决定自己要怎么表达。',
      photoNote: '大多数时候，生活并不像作品集。\n只是坐下来，把眼前的事情想清楚。',
      stops: [
        ['吉安', '出生和长大的地方。很多“不觉得自己比别人差”的底气从这里来。'],
        ['南昌', '学日语、做活动，也第一次发现自己其实很享受把一群人组织起来。'],
        ['冈山', '第一次长期生活在另一个国家。语言开始不只是考试答案。'],
        ['神户', '读经济学硕士，做日本市场，也在这里把 AI 从兴趣变成每天会用的工具。'],
      ],
      resumePrefix: '如果你想看日期、学校和经历的完整版本，',
      resumeLink: '这里有一页简历。',
    },
    beliefs: {
      kicker: '05 / A FEW THINGS I BELIEVE',
      title: '一些暂时没有变过的东西。',
      items: [
        ['真，比漂亮重要', '里面和外面最好是同一件事。做得小可以，别把它说成丰功伟绩。'],
        ['AI 是参谋，不是司令', '它可以帮我看得更全，但拍板和后果还是自己的。'],
        ['先做，再命名', '很多时候不是学会了才开始，而是做出来以后，才知道它叫什么。'],
        ['低得下去，但心里不跪', '遇到真正懂的人，我愿意从头问；但地位本身不能替代判断。'],
      ],
    },
    contact: {
      kicker: '06 / SAY HELLO',
      title: '如果你对其中任何一件事好奇，来找我。',
      body: '可以聊 AI、游戏、日本生活，或者我做过的东西。工作机会当然欢迎，但不必先有一个正式理由。',
      email: '发一封邮件',
      github: '去 GitHub 看看',
      tracker: '打开 Hot Tracker',
      resumePrefix: '想看更完整的履历？',
      resume: '下载简历',
      location: 'Kobe, Japan / 神户',
    },
    footer: '这是一个会继续变化的个人主页。',
  },
  en: {
    pageTitle: 'Yujie Long | Living in Kobe, making things with AI',
    nav: [['Now', '#now'], ['Game', '#game'], ['Things', '#things'], ['Journey', '#journey'], ['Notes', '#beliefs'], ['Hello', '#contact']],
    lang: '中',
    hero: {
      eyebrow: 'LONG YUJIE / 龙裕杰',
      title: 'Hello,\nI’m Yujie.',
      lead: 'I live in Kobe. By day I work on the Japan market; at night I tinker with AI. League has been around for more than a decade.',
      body: 'This is where I keep a few things I have made, and a few things I am still thinking through. It is less an expanded résumé than a snapshot of where I am now.',
      primary: 'See what I am doing', secondary: 'Write to me',
      tags: ['25', 'Jiangxi → Kobe', 'Economics', 'AI', 'Games'],
      photoNote: 'An ordinary photo.\nCloser to me than a headshot.',
    },
    now: {
      kicker: '01 / THESE DAYS', title: 'Life lately runs along\nthree loose threads.',
      intro: 'They look different, but all circle the same question: how do I turn something vague into something I can understand and shape?',
      threads: [
        { number: '01', title: 'Learning what “finished” means inside a real team', body: 'At ACROBiosystems Japan marketing, I work on Japanese content, official X, exhibitions, and brand materials. “I finished it” and “someone else can keep using it” are not the same thing. Naming, dimensions, wording, and handoff are where continuity lives.', note: 'JAPAN MARKETING / CONTENT / EVENTS' },
        { number: '02', title: 'Building a radar for information overload', body: 'I got tired of checking dozens of pages every day, so I started AI Hot Tracker. It collects, deduplicates, and sorts signals before a person reads them. It is still growing, and I am still arguing with its badcases.', note: 'AI HOT TRACKER / STILL GROWING' },
        { number: '03', title: 'Pulling AI out of the chat box', body: 'What fascinates me is not the next model trick, but whether AI can live inside a concrete process—remember context, use tools, keep evidence, and accept correction. Many of my tools began with one missing piece.', note: 'AGENT / MCP / WORKFLOW' },
      ],
    },
    game: {
      kicker: '02 / A GAME I NEVER REALLY LEFT', title: 'League has been with me\nfor more than a decade.',
      opening: 'I do not need to translate every hobby into professional value. I play League first because I genuinely like it.',
      body: [
        'I started in Season 3: more than 8,000 hours, with Master as my highest solo / duo rank. Patches change, ranks fall, and teammates remain uncontrollable. Some wins lead straight into another queue; some losing streaks make me wonder why I am still here.',
        'Eventually I realized I stay for more than winning: champions, friends, shared language, and the unfinished promise that the next game could be better. A game that makes millions celebrate, argue, leave, and return around the same match is fascinating in itself.',
        'I follow the LPL too. More than treating it as a career keyword, I wonder how a league uses players, teams, victories, defeats, and shared memory to make strangers feel they are on the same side.',
      ],
      stats: [['S3', 'Started'], ['8,000+', 'Hours'], ['MASTER', 'Peak rank'], ['NOW', 'Still playing']],
      caption: 'Not a game I picked up for an interview.\nA game I have played for years.',
    },
    things: {
      kicker: '03 / THINGS I MADE', title: 'I like turning ideas\ninto things that can keep living.',
      intro: 'Some are products; some are small tools. Each began with a problem I actually had.',
      tracker: {
        index: 'THING 01', title: 'I was tired of checking dozens of pages, so I made a radar that reads first.',
        body: 'AI Hot Tracker began as a rough requirement sheet. It gradually grew a company pool, source health, structured rules, relationship intelligence, and action panels. It is not a demo for showing AI—it is something I and the team actually open.',
        honesty: 'Most implementation was completed with AI collaboration. I owned the problem, data scope, rules, acceptance, and the repeated “this is wrong.” That is closer to what AI capability means to me.',
        metrics: [['19', 'Companies'], ['134', 'Sources'], ['1,470', 'Signals'], ['28', 'Briefs']], link: 'Open it yourself',
      },
      soli: {
        index: 'THING 02', title: 'I wondered whether an AI character could develop a personality if I kept caring for it.',
        body: 'That became Soli—not one generated image, but a character voice, three forms, 72 frames, configuration, installation QA, a release package, and many rounds of noticing what felt wrong. Building an agent sometimes feels less like design and more like raising it.', link: 'Meet Soli',
      },
      secondBrain: {
        index: 'THING 03', title: 'At first, I only wanted a few different ways to talk to myself.',
        body: 'The interviewer asks follow-ups. The decision coach offers a frame, not an answer. The companion catches the emotion. The idea keeper gathers what would otherwise scatter. Four roles lived in Obsidian for half a year before I learned this could be called multi-agent.',
        roles: ['Interviewer', 'Decision coach', 'Companion', 'Idea keeper'], quote: 'I build first, then discover the name.',
      },
      shelfTitle: 'A few smaller things',
      shelf: [['DeepSeek Web Search MCP', 'because the API could not browse'], ['JD Match Assistant', 'because too many roles blur judgment'], ['Dynamic-page renderer', 'because some pages refused to be fetched'], ['Codex setup helper', 'because repeated configuration wastes time']],
    },
    journey: {
      kicker: '04 / FROM JIANGXI TO KOBE', title: 'I walked from Jiangxi to Kobe,\nchanging languages and ways of seeing along the way.',
      body: 'Ji’an, Nanchang, Okayama, Kobe. Japanese changed from a major into everyday life; economics changed from coursework into a lens. Every move meant learning how other people speak—and deciding again how I wanted to express myself.',
      photoNote: 'Most days do not look like a portfolio.\nYou sit down and make sense of what is in front of you.',
      stops: [['Ji’an', 'Where I grew up, and where much of my quiet refusal to feel inferior began.'], ['Nanchang', 'I studied Japanese, organized events, and learned that I enjoy bringing people together.'], ['Okayama', 'My first long life in another country. Language stopped being an exam answer.'], ['Kobe', 'Economics M.A., Japan marketing, and the place where AI became a daily working tool.']],
      resumePrefix: 'For dates, schools, and the complete timeline, ', resumeLink: 'here is a one-page résumé.',
    },
    beliefs: {
      kicker: '05 / A FEW THINGS I BELIEVE', title: 'A few things that have not changed much.',
      items: [['Truth matters more than polish', 'A small real thing is better than a small thing inflated into a grand story.'], ['AI is an adviser, not a commander', 'It can widen the view, but the decision and consequence remain mine.'], ['Build first, name it later', 'Often I do not begin after learning; I learn what it is after building it.'], ['Bow to learn, not to surrender judgment', 'I will ask from the beginning when someone truly knows more. Status alone is not an argument.']],
    },
    contact: {
      kicker: '06 / SAY HELLO', title: 'If any of this makes you curious, say hello.',
      body: 'We can talk about AI, games, living in Japan, or anything I have made. Work opportunities are welcome, but you do not need a formal reason to write.',
      email: 'Send an email', github: 'Browse GitHub', tracker: 'Open Hot Tracker', resumePrefix: 'Looking for the formal version?', resume: 'Download résumé', location: 'Kobe, Japan / 神户',
    },
    footer: 'A personal page that will keep changing.',
  },
}

function Heading({ kicker, title, intro, light = false }) {
  return (
    <div className={`section-heading${light ? ' section-heading-light' : ''}`}>
      <span>{kicker}</span>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  )
}

function RiftSketch() {
  const nodes = [[89, 511], [181, 422], [310, 310], [425, 183], [527, 87], [112, 477], [492, 121]]
  return (
    <svg className="rift-sketch" viewBox="0 0 620 620" aria-hidden="true">
      <circle cx="310" cy="310" r="265" fill="none" />
      <circle cx="310" cy="310" r="205" fill="none" strokeDasharray="3 12" />
      <path d="M88 514 C198 437 221 236 530 84" />
      <path d="M92 514 C260 506 425 285 530 84" />
      <path d="M88 514 L530 84" />
      {nodes.map(([cx, cy], i) => <g key={`${cx}-${cy}`}><circle cx={cx} cy={cy} r={i === 2 ? 7 : 4} /><circle className="node-ring" cx={cx} cy={cy} r={i === 2 ? 17 : 10} /></g>)}
    </svg>
  )
}

function App() {
  const [language, setLanguage] = useState('zh')
  const t = useMemo(() => content[language], [language])

  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en'
    document.title = t.pageTitle
  }, [language, t.pageTitle])

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#top"><strong>LONG YUJIE</strong><span>个人主页</span></a>
        <nav>{t.nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
        <button onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')} aria-label="Switch language">{t.lang}</button>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1>{t.hero.title}</h1>
            <p className="hero-lead">{t.hero.lead}</p>
            <p className="hero-body">{t.hero.body}</p>
            <div className="hero-actions"><a href="#now">{t.hero.primary}<span>↓</span></a><a href={links.email}>{t.hero.secondary}<span>↗</span></a></div>
            <div className="hero-tags">{t.hero.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </div>
          <figure className="hero-photo">
            <div className="photo-frame"><img src="./assets/yujie-candid.jpg" alt="Long Yujie in an everyday setting" /></div>
            <figcaption><i>01</i><span>{t.hero.photoNote}</span></figcaption>
          </figure>
          <span className="page-number">01 — 06</span>
        </section>

        <section className="section now-section" id="now">
          <Heading kicker={t.now.kicker} title={t.now.title} intro={t.now.intro} />
          <div className="thread-list">{t.now.threads.map((thread) => (
            <article key={thread.number}>
              <span className="thread-number">{thread.number}</span>
              <div><h3>{thread.title}</h3><p>{thread.body}</p><small>{thread.note}</small></div>
            </article>
          ))}</div>
        </section>

        <section className="game-section" id="game">
          <div className="game-inner">
            <Heading kicker={t.game.kicker} title={t.game.title} light />
            <div className="game-layout">
              <div className="game-copy"><p className="game-opening">{t.game.opening}</p>{t.game.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              <div className="game-visual"><RiftSketch /><p>{t.game.caption}</p></div>
            </div>
            <div className="game-stats">{t.game.stats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
          </div>
        </section>

        <section className="section things-section" id="things">
          <Heading kicker={t.things.kicker} title={t.things.title} intro={t.things.intro} />
          <article className="tracker-story">
            <div className="story-visual"><div className="browser-top"><i /><i /><i /><span>AI HOT TRACKER</span></div><img src="./assets/ai-hot-tracker-dashboard.png" alt="AI Hot Tracker live dashboard" /></div>
            <div className="story-copy"><span className="story-index">{t.things.tracker.index}</span><h3>{t.things.tracker.title}</h3><p>{t.things.tracker.body}</p><blockquote>{t.things.tracker.honesty}</blockquote><div className="story-metrics">{t.things.tracker.metrics.map(([value, label]) => <span key={label}><strong>{value}</strong>{label}</span>)}</div><a href={links.tracker} target="_blank" rel="noreferrer">{t.things.tracker.link}<span>↗</span></a></div>
          </article>

          <div className="two-stories">
            <article className="soli-story">
              <div className="soli-image"><img src="./assets/soli-three-forms.png" alt="Soli desktop pet in three forms" /></div>
              <div className="story-copy"><span className="story-index">{t.things.soli.index}</span><h3>{t.things.soli.title}</h3><p>{t.things.soli.body}</p><a href={links.soli} target="_blank" rel="noreferrer">{t.things.soli.link}<span>↗</span></a></div>
            </article>
            <article className="brain-story">
              <div className="brain-orbit">{t.things.secondBrain.roles.map((role, index) => <span className={`role-${index + 1}`} key={role}>{role}</span>)}<strong>ME</strong></div>
              <div className="story-copy"><span className="story-index">{t.things.secondBrain.index}</span><h3>{t.things.secondBrain.title}</h3><p>{t.things.secondBrain.body}</p><blockquote>{t.things.secondBrain.quote}</blockquote></div>
            </article>
          </div>

          <div className="tool-shelf"><h3>{t.things.shelfTitle}</h3>{t.things.shelf.map(([name, reason], index) => <div key={name}><span>{String(index + 1).padStart(2, '0')}</span><strong>{name}</strong><p>{reason}</p></div>)}</div>
        </section>

        <section className="journey-section" id="journey">
          <div className="journey-inner">
            <Heading kicker={t.journey.kicker} title={t.journey.title} />
            <div className="journey-grid">
              <div className="journey-copy"><p>{t.journey.body}</p><div className="route">{t.journey.stops.map(([place, note]) => <article key={place}><span /><div><h3>{place}</h3><p>{note}</p></div></article>)}</div><p className="resume-note">{t.journey.resumePrefix}<a href="./resume.pdf" download>{t.journey.resumeLink}</a></p></div>
              <figure className="quiet-photo"><img src="./assets/yujie-quiet.jpg" alt="Long Yujie in an unposed everyday portrait" /><figcaption>{t.journey.photoNote}</figcaption></figure>
            </div>
          </div>
        </section>

        <section className="section beliefs-section" id="beliefs">
          <Heading kicker={t.beliefs.kicker} title={t.beliefs.title} />
          <div className="belief-list">{t.beliefs.items.map(([title, body], index) => <article key={title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner">
            <Heading kicker={t.contact.kicker} title={t.contact.title} />
            <p className="contact-body">{t.contact.body}</p>
            <div className="contact-links"><a href={links.email}>{t.contact.email}<span>↗</span></a><a href={links.github} target="_blank" rel="noreferrer">{t.contact.github}<span>↗</span></a><a href={links.tracker} target="_blank" rel="noreferrer">{t.contact.tracker}<span>↗</span></a></div>
            <p className="recruiter-note">{t.contact.resumePrefix} <a href="./resume.pdf" download>{t.contact.resume}</a></p>
            <span className="location">{t.contact.location}</span>
          </div>
        </section>
      </main>

      <footer><strong>LONG YUJIE / 龙裕杰</strong><p>{t.footer}</p><span>© 2026</span></footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
