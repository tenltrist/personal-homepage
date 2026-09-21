import React, { useEffect, useRef, useState } from 'react'

const stageCopy = {
  zh: {
    label: 'YUJIE’S WORKBENCH', hint: '悬停探索 · 点击进入作品',
    pause: '暂停动效', play: '开启动效', motion: '动态作品舞台',
    note: '先动手，再迭代。', caption: '我的 AI 工作台',
    works: [
      { title: 'AI Hot Tracker', tag: '01 / INTELLIGENCE', image: './assets/ai-hot-tracker-dashboard.png', note: '从公开信号，到下一步行动。', href: '#case-tracker' },
      { title: '医学翻译系统', tag: '02 / TRANSLATION', image: null, note: '不只翻译，更要能够交付。', href: '#case-translator' },
      { title: '团队 AI 使用路径', tag: '03 / ENABLEMENT', image: './assets/codex-team-training-cover.png', note: '把一个人的经验，变成可复用的路径。', href: '#case-enablement' },
    ],
  },
  en: {
    label: 'YUJIE’S WORKBENCH', hint: 'Hover to explore · Click a case',
    pause: 'Pause motion', play: 'Enable motion', motion: 'Interactive work stage',
    note: 'Make. Learn. Repeat.', caption: 'My AI workbench',
    works: [
      { title: 'AI Hot Tracker', tag: '01 / INTELLIGENCE', image: './assets/ai-hot-tracker-dashboard.png', note: 'From public signals to a next step.', href: '#case-tracker' },
      { title: 'Medical Translator', tag: '02 / TRANSLATION', image: null, note: 'Beyond translation. Ready for delivery.', href: '#case-translator' },
      { title: 'Team AI Adoption', tag: '03 / ENABLEMENT', image: './assets/codex-team-training-cover.png', note: 'Turn personal experience into a reusable path.', href: '#case-enablement' },
    ],
  },
}

export default function WorkStage({ language, motion, onToggleMotion }) {
  const stage = useRef(null)
  const frame = useRef(null)
  const [active, setActive] = useState(0)
  const t = stageCopy[language]

  const reset = () => {
    cancelAnimationFrame(frame.current)
    stage.current?.style.setProperty('--pointer-x', '0')
    stage.current?.style.setProperty('--pointer-y', '0')
  }

  useEffect(() => {
    if (!motion) reset()
    return () => cancelAnimationFrame(frame.current)
  }, [motion])

  const follow = (event) => {
    if (!motion || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      stage.current?.style.setProperty('--pointer-x', String(x))
      stage.current?.style.setProperty('--pointer-y', String(y))
    })
  }

  return (
    <div className="workbench" ref={stage} onPointerMove={follow} onPointerLeave={reset}>
      <div className="workbench-top"><span>{t.label}</span><button className="motion-toggle" onClick={onToggleMotion} type="button" aria-pressed={motion}><span aria-hidden="true">{motion ? 'Ⅱ' : '▷'}</span>{motion ? t.pause : t.play}</button></div>
      <div className="workbench-space" role="group" aria-label={t.motion}>
        <div className="workbench-word" aria-hidden="true">つくる。</div>
        <div className="workbench-orbit" aria-hidden="true" />
        {t.works.map((work, index) => (
          <div className={`work-float work-float-${index}${active === index ? ' is-selected' : ''}`} key={work.href}>
            <a className={`work-tile${active === index ? ' is-active' : ''}`} href={work.href} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} aria-label={`${work.title} — ${work.note}`}>
              <div className="work-tile-image">
                {work.image ? <img src={work.image} alt={work.title} decoding="async" width="1280" height="720" /> : <div className="translation-sample" aria-hidden="true"><span>EN</span><i>↗</i><div><strong>日本語</strong><strong>中文</strong></div><small>TERMS · REVIEW · DELIVERY</small></div>}
              </div>
              <div className="work-tile-caption"><small>{work.tag}</small><strong>{work.title}</strong><span aria-hidden="true">↗</span></div>
            </a>
          </div>
        ))}
        <div className="workbench-signature" aria-hidden="true"><span>LYJ</span><small>{t.note}</small></div>
        <span className="workbench-coordinate" aria-hidden="true">KOBE, JP<br />34°41′ N</span>
      </div>
      <div className="workbench-caption">
        <div className="workbench-select" aria-label={t.caption}>{t.works.map((work, index) => <button key={work.href} type="button" onClick={() => setActive(index)} aria-pressed={active === index} aria-label={work.title}>0{index + 1}</button>)}</div>
        <p>{t.works[active].note}<small>{t.hint}</small></p>
      </div>
    </div>
  )
}
