import React, { useEffect, useMemo, useState } from 'react'
import { content, links, profileMedia } from './content.js'
import WorkStage from './WorkStage.jsx'
import GalaxyHero from './GalaxyHero.jsx'

function CaseContext({ items }) {
  return <dl className="case-context">{items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
}

function SectionHeading({ kicker, title, intro, dark = false }) {
  return (
    <header className={'section-heading' + (dark ? ' is-dark' : '')}>
      <p className="kicker"><span />{kicker}</p>
      <h2>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </header>
  )
}

export default function App({ initialLanguage = 'zh' }) {
  const [language, setLanguage] = useState(initialLanguage)
  const [coverVisible, setCoverVisible] = useState(true)
  const t = useMemo(() => content[language], [language])

  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en'
    document.title = t.pageTitle
  }, [language, t.pageTitle])

  const [motion, setMotion] = useState(false)
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setMotion(!preference.matches)
    sync()
    preference.addEventListener('change', sync)
    return () => preference.removeEventListener('change', sync)
  }, [])

  return (
    <div className="site-shell" data-motion={motion ? 'on' : 'off'}>
      <a className="skip-link" href="#main-content">{t.ui.skip}</a>
      <header className="topbar" data-theme={coverVisible ? 'cosmos' : 'paper'}>
        <a className="wordmark" href="#top"><strong>LYJ</strong><span>AI PRODUCT PORTFOLIO</span></a>
        <nav aria-label={t.ui.nav}>{t.nav.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav>
        <div className="topbar-actions"><a href={links.resume} download>PDF</a><button type="button" onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')} aria-label={t.ui.language}>{t.lang}</button></div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <GalaxyHero language={language} motion={motion} onToggleMotion={() => setMotion(!motion)} onVisibilityChange={setCoverVisible} />
        <section className="hero hero-after-galaxy" id="workbench" aria-labelledby="workbench-title">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="kicker"><span />{t.hero.label}</p>
              <h2 className="hero-title" id="workbench-title">{t.hero.title}</h2>
              <p className="hero-role">{t.hero.role}</p>
              <p className="hero-body">{t.hero.body}</p>
              <div className="hero-actions">
                <a className="button-primary" href="#cases">{t.hero.primary}<span>↓</span></a>
                <a href={links.tracker} target="_blank" rel="noreferrer">{t.hero.live}<span>↗</span></a>
                <a href={links.resume} download>{t.hero.resume}<span>↓</span></a>
              </div>
              <div className="hero-meta">{t.hero.meta.map((item) => <span key={item}>{item}</span>)}</div>
            </div>

            <WorkStage language={language} motion={motion} onToggleMotion={() => setMotion(!motion)} />
            {profileMedia.portrait && <figure className="hero-portrait"><img src={profileMedia.portrait} alt={t.ui.portraitAlt} /></figure>}
          </div>
          <div className="hero-status"><span>{t.hero.status}</span><i /><span>{t.ui.updated}</span></div>
        </section>

        <section className="proof-rail" aria-label={t.ui.overview}>
          {t.proof.map((item) => (
            <a href={item.href} key={item.index}>
              <div className="proof-top"><span>{item.index}</span><small>{item.tag}</small><i>↘</i></div>
              <h2>{item.title}</h2><p>{item.body}</p><strong>{item.foot}</strong>
            </a>
          ))}
        </section>

        <section className="cases-section" id="cases">
          <div className="page-grid">
            <SectionHeading kicker={t.cases.kicker} title={t.cases.title} intro={t.cases.intro} />

            <article className="flagship-case" id="case-tracker">
              <header className="case-header">
                <div><p className="case-index">{t.cases.tracker.index}</p><h3>{t.cases.tracker.title}</h3><p className="case-subtitle">{t.cases.tracker.subtitle}</p></div>
                <div className="case-tags">{t.cases.tracker.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </header>

              <CaseContext items={t.cases.tracker.context} />
              <blockquote className="case-claim">{t.cases.tracker.claim}</blockquote>

              <div className="tracker-instrument">
                <div className="instrument-bar"><span>{t.ui.screenshot}</span><span>DATA SYSTEM 01</span></div>
                <div className="tracker-screen"><img src="./assets/ai-hot-tracker-dashboard.png" alt={t.ui.screenshotAlt} loading="lazy" decoding="async" width="1280" height="720" /></div>
                <div className="annotation-list">
                  {t.cases.tracker.annotations.map(([number, title, note]) => <div key={number}><span>{number}</span><strong>{title}</strong><small>{note}</small></div>)}
                </div>
              </div>

              <div className="signal-flow">{t.cases.tracker.stages.map((stage, index) => <React.Fragment key={stage}><span>{stage}</span>{index < t.cases.tracker.stages.length - 1 && <i>→</i>}</React.Fragment>)}</div>

              <div className="case-analysis">
                {t.cases.tracker.sections.map(([title, body], index) => <article key={title}><span>0{index + 1}</span><h4>{title}</h4><p>{body}</p></article>)}
              </div>

              <div className="case-result">
                <div className="metric-grid">{t.cases.tracker.metrics.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
                <div className="result-link"><small>{t.cases.tracker.metricNote}</small><a href={links.tracker} target="_blank" rel="noreferrer">{t.cases.tracker.link}<span>↗</span></a></div>
              </div>
            </article>

            <div className="support-cases">
              <article className="support-case translator-case" id="case-translator">
                <header><p className="case-index">{t.cases.translator.index}</p><h3>{t.cases.translator.title}</h3><p>{t.cases.translator.subtitle}</p></header>
                <CaseContext items={t.cases.translator.context} />
                <blockquote>{t.cases.translator.claim}</blockquote>
                <div className="translator-board">
                  <div className="translator-bar"><span>EN SOURCE</span><i>→</i><span>TRUSTED MEMORY</span><i>→</i><span>JA / ZH DELIVERY</span></div>
                  <div className="translator-steps">
                    {t.cases.translator.steps.map(([index, title, note]) => <article key={index}><span>{index}</span><strong>{title}</strong><small>{note}</small></article>)}
                  </div>
                  <div className="quality-gate"><strong>QUALITY GATE</strong>{t.cases.translator.constraints.map((item) => <span key={item}>{item}</span>)}</div>
                </div>
                <div className="tool-evidence">{t.cases.translator.metrics.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
                <p className="metric-date">{t.ui.snapshot}</p>
                <p className="case-proof">{t.cases.translator.proof}</p>
              </article>

              <article className="support-case enablement-case" id="case-enablement">
                <header><p className="case-index">{t.cases.enablement.index}</p><h3>{t.cases.enablement.title}</h3><p>{t.cases.enablement.subtitle}</p></header>
                <CaseContext items={t.cases.enablement.context} />
                <blockquote>{t.cases.enablement.claim}</blockquote>
                <div className="enablement-gallery">
                  {t.cases.enablement.decks.map((deck) => <figure key={deck.title}><div><img src={deck.image} alt={deck.title} loading="lazy" decoding="async" width="1600" height="900" /><span>{deck.label}</span></div><figcaption><strong>{deck.title}</strong><small>{deck.note}</small></figcaption></figure>)}
                </div>
                <div className="tool-evidence">{t.cases.enablement.metrics.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
                <p className="case-proof">{t.cases.enablement.proof}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="method-section" id="method">
          <div className="page-grid">
            <SectionHeading kicker={t.method.kicker} title={t.method.title} intro={t.method.intro} />
            <figure className="instrument-figure">
              <img src="./assets/ai-instrument-field-v1.webp" alt={t.method.imageNote} loading="lazy" decoding="async" width="1536" height="1024" />
              <figcaption><strong>{t.method.imageLabel}</strong><span>{t.method.imageNote}</span></figcaption>
            </figure>
            <div className="principle-list">
              {t.method.principles.map(([title, body], index) => (
                <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="lab-section">
          <div className="page-grid">
            <div className="lab-heading"><p className="kicker light"><span />{t.lab.kicker}</p><h2>{t.lab.title}</h2><span className="lab-state">{t.lab.state}</span></div>
            <p className="lab-intro">{t.lab.intro}</p>
            <div className="lab-decisions">{t.lab.decisions.map(([title, body], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
            <p className="lab-note">{t.lab.note}</p>
          </div>
        </section>

        <section className="field-section" id="field">
          <div className="page-grid">
            <SectionHeading kicker={t.field.kicker} title={t.field.title} intro={t.field.intro} />
            <div className="experience-grid">
              {t.field.slots.map((slot) => (
                <article key={slot.index}>
                  {slot.image && <figure className="experience-photo"><img src={slot.image} alt={slot.alt} loading="lazy" decoding="async" /></figure>}
                  <div className="experience-label"><span>{slot.index}</span><small>{slot.label}</small></div>
                  <h3>{slot.title}</h3><p>{slot.proof}</p><strong>{slot.capability}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="page-grid">
            <SectionHeading kicker={t.about.kicker} title={t.about.title} />
            <p className="about-statement">{t.about.statement}</p>
            <div className="capability-columns">{t.about.columns.map(([title, items], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
            <div className="education-timeline">{t.about.timeline.map(([years, school, degree]) => <article key={school}><span>{years}</span><strong>{school}</strong><p>{degree}</p></article>)}</div>
            <article className="research-card">
              <div><span>{t.about.research.label}</span><h3>{t.about.research.title}</h3></div>
              <div><p>{t.about.research.body}</p><div className="evidence-chips">{t.about.research.methods.map((item) => <span key={item}>{item}</span>)}</div></div>
            </article>
            <div className="shelf-heading"><p className="kicker"><span />WORKBENCH / EXPERIMENTS</p><h3>{t.about.shelfTitle}</h3><p>{t.about.shelfIntro}</p></div>
            <div className="tool-shelf">{t.about.shelf.map(([name, state, note], index) => <article key={name}><span>0{index + 1}</span><small>{state}</small><h4>{name}</h4><p>{note}</p></article>)}</div>
            <p className="human-note">{t.about.human}</p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="page-grid contact-grid">
            <div><p className="kicker light"><span />{t.contact.kicker}</p><h2>{t.contact.title}</h2><p className="contact-body">{t.contact.body}</p></div>
            <div className="contact-panel">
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
