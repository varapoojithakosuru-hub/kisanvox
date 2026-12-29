import { useEffect, useState } from 'react'
import { translations } from './data/translations'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import SmartFarmingHub from './components/SmartFarmingHub'
import Schemes from './components/Schemes'
import HowItWorks from './components/HowItWorks'
import About from './components/About'
import CtaBanner from './components/CtaBanner'
import Footer from './components/Footer'
import VoiceModal from './components/VoiceModal'

/**
 * Root application component for Kissan Vox AI.
 * Manages selected language (English / Telugu), active Smart Farming Hub tab,
 * and the Sarvam AI Voice Assistant modal.
 */
export default function App() {
  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem('kissan_vox_lang')
      return saved === 'te' || saved === 'hi' || saved === 'en' ? saved : 'en'
    } catch {
      return 'en'
    }
  })
  const [voiceModalOpen, setVoiceModalOpen] = useState(false)
  const [voiceContext, setVoiceContext] = useState('')
  const [activeSmartTab, setActiveSmartTab] = useState('market')

  useEffect(() => {
    document.documentElement.lang = language
    try {
      localStorage.setItem('kissan_vox_lang', language)
    } catch {
      // ignore storage errors
    }
  }, [language])

  const openVoice = (context = '') => {
    setVoiceContext(context)
    setVoiceModalOpen(true)
  }

  const handleHeroSearch = (queryText) => {
    openVoice(`Farmer searched from homepage: "${queryText}".`)
  }

  const openSmartTool = (tabId) => {
    setActiveSmartTab(tabId)
    const el = document.getElementById('smart-tools')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const t = translations[language] || translations.en

  return (
    <div className="min-h-screen flex flex-col bg-cream-100 text-forest-800">
      <Navbar
        t={t}
        language={language}
        onLanguageChange={setLanguage}
        onStartTalking={() => openVoice('')}
      />

      <main className="flex-1">
        <Hero
          t={t}
          language={language}
          onStartTalking={() => openVoice('')}
          onSearchQuestion={handleHeroSearch}
        />
        <Features
          t={t}
          onStartTalking={() => openVoice('')}
          onOpenSmartTool={openSmartTool}
        />
        <SmartFarmingHub
          activeTab={activeSmartTab}
          onTabChange={setActiveSmartTab}
          language={language}
          onAskVoice={(ctx) => openVoice(ctx)}
        />
        <Schemes language={language} onStartTalking={() => openVoice('')} />
        <HowItWorks t={t} />
        <About t={t} />
        <CtaBanner t={t} onStartTalking={() => openVoice('')} />
      </main>

      <Footer
        t={t}
        language={language}
        onLanguageChange={setLanguage}
      />

      <VoiceModal
        isOpen={voiceModalOpen}
        onClose={() => setVoiceModalOpen(false)}
        t={t}
        language={language}
        onLanguageChange={setLanguage}
        voiceContext={voiceContext}
      />
    </div>
  )
}
