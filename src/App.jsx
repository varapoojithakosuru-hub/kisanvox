import { useEffect, useState } from 'react'
import { translations } from './data/translations'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Schemes from './components/Schemes'
import HowItWorks from './components/HowItWorks'
import About from './components/About'
import CtaBanner from './components/CtaBanner'
import Footer from './components/Footer'
import VoiceModal from './components/VoiceModal'

/**
 * Root application component for Kissan Vox AI.
 * Manages selected language (English / Telugu) and the Voice UI Preview modal.
 */
export default function App() {
  const [language, setLanguage] = useState('en')
  const [voiceModalOpen, setVoiceModalOpen] = useState(false)

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const t = translations[language]

  return (
    <div className="min-h-screen flex flex-col bg-cream-100 text-forest-800">
      <Navbar
        t={t}
        language={language}
        onLanguageChange={setLanguage}
        onStartTalking={() => setVoiceModalOpen(true)}
      />

      <main className="flex-1">
        <Hero t={t} onStartTalking={() => setVoiceModalOpen(true)} />
        <Features t={t} onStartTalking={() => setVoiceModalOpen(true)} />
        <Schemes t={t} onStartTalking={() => setVoiceModalOpen(true)} />
        <HowItWorks t={t} />
        <About t={t} />
        <CtaBanner t={t} onStartTalking={() => setVoiceModalOpen(true)} />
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
      />
    </div>
  )
}

