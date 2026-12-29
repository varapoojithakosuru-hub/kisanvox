import {
  Bug,
  ClipboardCheck,
  CloudSun,
  Droplets,
  FlaskConical,
  Landmark,
  Layers,
  Leaf,
  Ruler,
  Scissors,
  Sprout,
  Tractor,
  TrendingUp,
  UserCheck,
} from 'lucide-react'
import { useReveal } from '../hooks/useReveal'
import MarketPricesPanel from './smart/MarketPricesPanel'
import WeatherPanel from './smart/WeatherPanel'
import SoilCropPanel from './smart/SoilCropPanel'
import FertilizerPanel from './smart/FertilizerPanel'
import PesticidePanel from './smart/PesticidePanel'
import GramProtectionPanel from './smart/GramProtectionPanel'
import MachineryPanel from './smart/MachineryPanel'
import HarvestingPanel from './smart/HarvestingPanel'
import IrrigationDroughtPanel from './smart/IrrigationDroughtPanel'
import OrganicPanel from './smart/OrganicPanel'
import SpacingCalculatorPanel from './smart/SpacingCalculatorPanel'
import LoanAssistantPanel from './smart/LoanAssistantPanel'
import FarmerDashboardPanel from './smart/FarmerDashboardPanel'
import ExpertValidationPanel from './smart/ExpertValidationPanel'

const TABS = [
  { id: 'market', icon: TrendingUp, en: 'Market Prices & MSP', te: 'మార్కెట్ ధరలు & MSP' },
  { id: 'weather', icon: CloudSun, en: 'Weather Advice', te: 'వాతావరణ సలహా' },
  { id: 'soil', icon: Layers, en: 'Soil & Crops', te: 'మట్టి & పంటలు' },
  { id: 'fertilizer', icon: FlaskConical, en: 'Fertilizer Advisor', te: 'ఎరువుల సలహా' },
  { id: 'pesticide', icon: Bug, en: 'Pests, Weeds & Photo', te: 'పురుగులు & కలుపు' },
  { id: 'gram', icon: Sprout, en: 'Gram Protection', te: 'శనగ రక్షణ' },
  { id: 'machinery', icon: Tractor, en: 'Smart Machinery', te: 'స్మార్ట్ యంత్రాలు' },
  { id: 'harvesting', icon: Scissors, en: 'Harvesting', te: 'పంట కోత' },
  { id: 'irrigation', icon: Droplets, en: 'Irrigation & Drought', te: 'నీటిపారుదల & కరువు' },
  { id: 'organic', icon: Leaf, en: 'Organic Farming', te: 'సేంద్రీయ సాగు' },
  { id: 'spacing', icon: Ruler, en: 'Spacing Calculator', te: 'మొక్కల దూరం' },
  { id: 'loans', icon: Landmark, en: 'Agri Loans (KCC)', te: 'వ్యవసాయ రుణాలు' },
  { id: 'validation', icon: ClipboardCheck, en: 'AP Data & Expert QA', te: 'AP డేటా & ధృవీకరణ' },
  { id: 'dashboard', icon: UserCheck, en: 'My Dashboard', te: 'నా డాష్‌బోర్డ్' },
]

/**
 * Agricultural Service Dashboard & Interactive Smart Farming Hub.
 * Brings all 12 intelligent farming tools together in one clean,
 * mobile-responsive workspace matching the cream/green identity.
 */
export default function SmartFarmingHub({
  activeTab,
  onTabChange,
  language,
  onAskVoice,
}) {
  const [sectionRef, isVisible] = useReveal()
  const isTe = language === 'te'

  const jumpToSchemes = () => {
    const el = document.getElementById('schemes')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="smart-tools"
      className="relative bg-cream-100 bg-cream-grid py-20 sm:py-24 lg:py-28 border-b border-cream-200"
    >
      <div
        ref={sectionRef}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700 border border-cream-300 shadow-sm">
            {isTe ? 'సమగ్ర వ్యవసాయ సేవా డాష్‌బోర్డ్' : 'Agricultural Service Dashboard'}
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-forest-900 sm:text-4xl">
            {isTe
              ? 'విత్తనం నుండి కోత వరకు — అన్ని స్మార్ట్ సాధనాలు ఒకే చోట'
              : 'Every Smart Farming Tool in One Unified Platform'}
          </h2>
          <p className="text-base leading-relaxed text-forest-700/80 sm:text-lg">
            {isTe
              ? 'వాతావరణం, మట్టి, ఎరువులు, పురుగు & కలుపు నివారణ, యంత్రాలు, నీటిపారుదల, మొక్కల దూరం మరియు రుణ సమాచారాన్ని సులభంగా చూడండి.'
              : 'Switch effortlessly between live weather, soil & crops, fertilizer advisor, pest & weed control, smart machinery, irrigation, plant spacing, loans, and your personal dashboard.'}
          </p>
        </div>

        {/* Service Dashboard Tab Grid */}
        <div
          role="tablist"
          aria-label={isTe ? 'వ్యవసాయ సాధనాల విభాగాలు' : 'Smart farming modules'}
          className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center gap-2 rounded-2xl px-3.5 py-3 text-left text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-forest-800 text-cream-50 shadow-card -translate-y-0.5'
                    : 'bg-white text-forest-800 border border-cream-300/90 hover:border-forest-300 hover:bg-forest-50'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-forest-300' : 'text-forest-600'
                  }`}
                />
                <span className="truncate">{isTe ? tab.te : tab.en}</span>
              </button>
            )
          })}
        </div>

        {/* Active Module View */}
        <div className="mt-8">
          {activeTab === 'market' && (
            <MarketPricesPanel language={language} onAskVoice={onAskVoice} />
          )}
          {activeTab === 'weather' && (
            <WeatherPanel language={language} onAskVoice={onAskVoice} />
          )}
          {activeTab === 'soil' && (
            <SoilCropPanel language={language} onAskVoice={onAskVoice} />
          )}
          {activeTab === 'fertilizer' && (
            <FertilizerPanel language={language} onAskVoice={onAskVoice} />
          )}
          {activeTab === 'pesticide' && (
            <PesticidePanel language={language} onAskVoice={onAskVoice} />
          )}
          {activeTab === 'gram' && (
            <GramProtectionPanel language={language} onAskVoice={onAskVoice} />
          )}
          {activeTab === 'machinery' && (
            <MachineryPanel language={language} onAskVoice={onAskVoice} />
          )}
          {activeTab === 'harvesting' && (
            <HarvestingPanel language={language} onAskVoice={onAskVoice} />
          )}
          {activeTab === 'irrigation' && (
            <IrrigationDroughtPanel language={language} onAskVoice={onAskVoice} />
          )}
          {activeTab === 'organic' && (
            <OrganicPanel language={language} onAskVoice={onAskVoice} />
          )}
          {activeTab === 'spacing' && (
            <SpacingCalculatorPanel language={language} onAskVoice={onAskVoice} />
          )}
          {activeTab === 'loans' && (
            <LoanAssistantPanel language={language} onAskVoice={onAskVoice} />
          )}
          {activeTab === 'validation' && (
            <ExpertValidationPanel language={language} />
          )}
          {activeTab === 'dashboard' && (
            <FarmerDashboardPanel
              language={language}
              onAskVoice={onAskVoice}
              onOpenTool={onTabChange}
              onJumpToSchemes={jumpToSchemes}
            />
          )}
        </div>
      </div>
    </section>
  )
}
