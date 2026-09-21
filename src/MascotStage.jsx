import React, { useEffect, useId, useRef, useState } from 'react'
import { mascotAssets } from './galaxyContent.js'
import './mascot.css'

/**
 * 2D artwork compositor, not a video or a live 3D mesh. The visible color layer
 * is the owner's approved A-v34 PNG; an AI-generated luminance matte separates
 * it from the background. Only two feathered eye patches use the blink frame.
 * No green-screen/checkerboard extraction or new identity is shipped.
 */
export default function MascotStage({ copy, ready, running }) {
  const id = useId().replace(/:/g, '')
  const [greeting, setGreeting] = useState(false)
  const timer = useRef(null)
  const url = (name) => `url(#${id}-${name})`

  useEffect(() => () => clearTimeout(timer.current), [])

  const greet = () => {
    clearTimeout(timer.current)
    setGreeting(true)
    timer.current = setTimeout(() => setGreeting(false), 2100)
  }

  return (
    <div className="mascot-stage" data-ready={ready} data-running={running}>
      <div className="mascot-presence">
        <div className="mascot-ground-shadow" aria-hidden="true" />
        <button type="button" className={`mascot-character${greeting ? ' is-greeting' : ''}`}
          aria-label={copy.greet} onClick={greet} onPointerEnter={(event) => {
            if (event.pointerType === 'mouse' && running) greet()
          }} disabled={!ready}>
          <span className="mascot-idle">
            <svg className="mascot-artwork" viewBox="744 438 415 302" aria-hidden="true" focusable="false">
              <defs>
                <filter id={`${id}-soften`} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
                  <feMorphology operator="dilate" radius="2" />
                  <feGaussianBlur stdDeviation="1" />
                </filter>
                <filter id={`${id}-feather`}><feGaussianBlur stdDeviation="1.1" /></filter>
                <mask id={`${id}-cutout`} maskUnits="userSpaceOnUse" x="0" y="0" width="1916" height="821" style={{ maskType: 'luminance' }}>
                  <image href={mascotAssets.matte} width="1916" height="821" preserveAspectRatio="none"
                    transform="translate(0 43.5) scale(1 .94)" filter={url('soften')} />
                </mask>
                <mask id={`${id}-left-eye`} maskUnits="userSpaceOnUse" x="920" y="524" width="29" height="22">
                  <ellipse cx="935" cy="534" rx="10" ry="7" fill="white" filter={url('feather')} />
                </mask>
                <mask id={`${id}-right-eye`} maskUnits="userSpaceOnUse" x="951" y="524" width="28" height="22">
                  <ellipse cx="964" cy="534" rx="10" ry="7" fill="white" filter={url('feather')} />
                </mask>
                <radialGradient id={`${id}-light`}>
                  <stop offset="0" stopColor="#d9ebff" stopOpacity=".6" />
                  <stop offset="1" stopColor="#b4d4ff" stopOpacity="0" />
                </radialGradient>
              </defs>
              <g mask={url('cutout')}>
                <image className="mascot-approved-pixels" href={mascotAssets.original} width="1916" height="821" />
                <g className="mascot-eyelids">
                  <image href={mascotAssets.blink} x="2" y="-2" width="1916" height="821" preserveAspectRatio="none" mask={url('left-eye')} />
                  <image href={mascotAssets.blink} x="-2" y="-3" width="1916" height="821" preserveAspectRatio="none" mask={url('right-eye')} />
                </g>
                {[[847, 564], [865, 485], [1066, 534], [1057, 595]].map(([cx, cy], index) => (
                  <circle key={cx} className="mascot-agent-light" cx={cx} cy={cy} r="27" fill={url('light')} style={{ '--light-delay': `${index * -2}s` }} />
                ))}
              </g>
            </svg>
          </span>
        </button>
        <div className="mascot-greeting" role="status" aria-live="polite">{greeting ? copy.greeting : ''}</div>
        <span className="mascot-hint" aria-hidden="true">{copy.hint}<span>↗</span></span>
      </div>
      <nav className="mascot-works" aria-label={copy.worksLabel}>
        {copy.works.map((work, index) => (
          <a href={work.href} className={`mascot-work mascot-work-${index}`} key={work.href}>
            <div className="mascot-work-image" aria-hidden="true">
              {work.image ? <img src={work.image} alt="" loading="lazy" decoding="async" width="1280" height="720" /> : <div className="mascot-language-pair"><span>EN</span><i>↗</i><span>日本語</span></div>}
            </div>
            <div className="mascot-work-copy"><small>{work.type}</small><strong>{work.title}</strong><span>{work.note}</span></div>
            <span className="mascot-work-arrow" aria-hidden="true">↗</span>
          </a>
        ))}
      </nav>
    </div>
  )
}
