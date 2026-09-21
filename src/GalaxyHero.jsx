import React, { useEffect, useRef, useState } from 'react'
import { galaxyArtwork, galaxyContent, mascotAssets } from './galaxyContent.js'
import MascotStage from './MascotStage.jsx'
import './galaxy.css'

// Fixed positions keep SSR/client output identical. Sparse highlights, not a
// second dense star field over the approved artwork.
const stars = [
  [9, 21, 2], [17, 57, 1], [24, 14, 1], [32, 40, 2],
  [41, 17, 1], [46, 46, 1], [53, 25, 2], [58, 11, 1],
  [64, 41, 1], [70, 18, 2], [77, 54, 1], [85, 28, 1],
  [92, 46, 2], [6, 64, 1], [37, 62, 1], [88, 66, 1],
]

export default function GalaxyHero({ language, motion, onToggleMotion, onVisibilityChange }) {
  const t = galaxyContent[language]
  const root = useRef(null)
  const frame = useRef(null)
  const [visible, setVisible] = useState(true)
  const [pageActive, setPageActive] = useState(true)
  const [imageError, setImageError] = useState(false)
  const [layersReady, setLayersReady] = useState(false)
  const running = motion && visible && pageActive

  useEffect(() => {
    let cancelled = false
    const images = Object.values(mascotAssets).map((src) => {
      const img = new Image()
      const loaded = new Promise((resolve, reject) => {
        img.onload = () => img.decode().then(resolve, reject)
        img.onerror = reject
      })
      img.src = src
      return { img, loaded }
    })
    Promise.all(images.map(({ loaded }) => loaded)).then(() => {
      if (!cancelled) setLayersReady(true)
    }).catch(() => {
      // Keep the approved static A panorama and all navigation usable.
      if (!cancelled) setLayersReady(false)
    })
    return () => {
      cancelled = true
      images.forEach(({ img }) => { img.onload = null; img.onerror = null })
    }
  }, [])

  useEffect(() => {
    const syncPage = () => setPageActive(!document.hidden)
    syncPage()
    document.addEventListener('visibilitychange', syncPage)
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      onVisibilityChange(entry.isIntersecting)
    }, { rootMargin: '-110px 0px 0px 0px', threshold: 0 })
    observer.observe(root.current)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncPage)
    }
  }, [onVisibilityChange])

  useEffect(() => {
    if (!running) {
      cancelAnimationFrame(frame.current)
      root.current?.style.setProperty('--look-x', '0px')
      root.current?.style.setProperty('--look-y', '0px')
    }
    return () => cancelAnimationFrame(frame.current)
  }, [running])

  const resetPointer = () => {
    cancelAnimationFrame(frame.current)
    root.current?.style.setProperty('--look-x', '0px')
    root.current?.style.setProperty('--look-y', '0px')
  }

  const followPointer = (event) => {
    if (!running || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 14
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      root.current?.style.setProperty('--look-x', `${x.toFixed(2)}px`)
      root.current?.style.setProperty('--look-y', `${y.toFixed(2)}px`)
    })
  }

  return (
    <section className="galaxy-cover" id="top" aria-labelledby="galaxy-title"
      ref={root} data-running={running} data-image-error={imageError} data-layered={layersReady}
      onPointerMove={followPointer} onPointerLeave={resetPointer}>
      <div className="galaxy-scene">
        <div className="galaxy-parallax">
          <div className="galaxy-panorama">
            <img className="galaxy-art" src={layersReady ? mascotAssets.background : galaxyArtwork} alt={t.alt}
              width="1916" height="821" fetchPriority="high" decoding="async"
              onError={() => { setLayersReady(false); setImageError(true) }} />
          </div>
        </div>
        <div className="galaxy-starlight" aria-hidden="true">
          {stars.map(([x, y, size], index) => <i key={index} style={{
            left: `${x}%`, top: `${y}%`, width: size, height: size,
            '--delay': `${-index * 0.73}s`, '--duration': `${5 + index % 5}s`,
          }} />)}
          <span className="galaxy-meteor galaxy-meteor-one" />
          <span className="galaxy-meteor galaxy-meteor-two" />
        </div>
      </div>

      <div className="galaxy-editorial">
        <div className="galaxy-copy">
          <p className="galaxy-eyebrow"><span />{t.label}</p>
          <h1 id="galaxy-title">{t.title}</h1>
          <p className="galaxy-identity">{t.identity}</p>
          <p className="galaxy-note">{t.note}</p>
          <div className="galaxy-actions">
            <a className="galaxy-enter" href="#workbench">{t.enter}<span aria-hidden="true">↓</span></a>
            <a className="galaxy-direct" href="#cases">{t.cases}<span aria-hidden="true">↗</span></a>
          </div>
          {imageError && <p className="galaxy-image-error" role="status">{t.unavailable}</p>}
        </div>
        {layersReady && <MascotStage copy={t} ready={layersReady} running={running} />}
        <span className="galaxy-side-note" aria-hidden="true">人が考え、AI とつくる。</span>
      </div>

      <div className="galaxy-footer">
        <div className="galaxy-caption"><span>{t.chapter}</span><small>{t.artwork}</small></div>
        <a className="galaxy-scroll" href="#workbench"><span className="galaxy-scroll-line" aria-hidden="true" />{t.scroll}<span aria-hidden="true">↓</span></a>
        <button className="galaxy-motion" type="button" onClick={onToggleMotion} aria-pressed={motion}>
          <span aria-hidden="true">{motion ? 'Ⅱ' : '▷'}</span>{motion ? t.pause : t.play}
        </button>
      </div>
    </section>
  )
}
