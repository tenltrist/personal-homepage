import React from 'react'
import { createRoot } from 'react-dom/client'
// Experiments stay available locally, but the public link has one stable version.
try {
 let loadApp = () => Promise.all([import('./PulseApp.jsx'), import('./pulse.css')])
 if (import.meta.env.DEV) {
  const version = new URLSearchParams(window.location.search).get('version')
  if (version === 'legacy') loadApp = () => Promise.all([import('./LegacyApp.jsx'), import('./legacy.css')])
  if (version === 'observatory') loadApp = () => Promise.all([import('./App.jsx'), import('./styles.css')])
 }
 const [module] = await loadApp()
 createRoot(document.getElementById('root')).render(<React.StrictMode>{React.createElement(module.default)}</React.StrictMode>)
} catch (error) {
 console.error('Portfolio could not load:', error)
 const status = document.getElementById('boot-status')
 if (status) status.textContent = '页面加载未完成，请刷新重试。你仍可下载简历或邮件联系我。 / Please reload, or use the résumé and email links below.'
}
