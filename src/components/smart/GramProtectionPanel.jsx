import { useState } from 'react'
import { Bug, CheckCircle2, Info, Mic, ShieldCheck, Sprout } from 'lucide-react'
import { GRAM_PROTECTION } from '../../data/agronomyData'

/**
 * Dedicated Gram (Chickpea / Bengal Gram) Crop Protection section.
 * Highlights crop-stage preventive practices alongside common pests
 * and fungal diseases with preventive and safe treatment suggestions.
 */
export default function GramProtectionPanel({ language, onAskVoice }) {
  const isTe = language === 'te'
  const [filterKind, setFilterKind] = useState('all')

  const filteredIssues =
    filterKind === 'all'
      ? GRAM_PROTECTION.issues
      : GRAM_PROTECTION.issues.filter((i) => i.kind === filterKind)

  return (
    <div className="space-y-7">
      {/* Top Editorial Banner with Custom Gram Image & Stage Guide */}
      <div className="grid gap-6 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 relative overflow-hidden rounded-3xl border-4 border-white shadow-card bg-forest-900">
          <img
            src="/images/gram-crop.jpg"
            alt={
              isTe
                ? 'ఆరోగ్యకరమైన పచ్చని శనగ మొక్కలు మరియు కాయలు'
                : 'Healthy green chickpea (Bengal gram) plants and pods glistening with morning dew'
            }
            className="h-full min-h-[260px] w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-900/85 via-forest-900/40 to-transparent p-5 text-cream-50">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-700/90 px-3 py-1 text-[11px] font-semibold text-forest-100">
              <Sprout className="h-3.5 w-3.5" />
              <span>{isTe ? 'ప్రత్యేక శనగ పంట విభాగం' : 'Dedicated Gram (Chickpea) Guide'}</span>
            </span>
            <h3 className="mt-2 font-display text-xl font-bold">
              {isTe ? 'శనగ పంట రక్షణ & సమగ్ర యాజమాన్యం' : 'Gram Crop Protection & Preventive Care'}
            </h3>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl border border-cream-300/90 bg-white p-6 shadow-soft flex flex-col justify-between space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="font-display text-lg font-bold text-forest-900">
                {isTe ? 'దశలవారీ నివారణ ప్రణాళిక' : 'Stage-Wise Preventive Calendar'}
              </h4>
              <p className="text-xs text-forest-700/80 mt-0.5">
                {isTe
                  ? 'ముందస్తు జాగ్రత్తలతో ఎండు తెగులు మరియు శనగ పచ్చ పురుగును తగ్గించవచ్చు.'
                  : 'Early preventive steps reduce wilt, root rot, and pod borer damage naturally.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onAskVoice(
                  'Farmer is viewing Gram (Chickpea) crop protection for pod borer, Fusarium wilt, collar rot, and Ascochyta blight.'
                )
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-forest-800 px-4 py-2 text-xs font-semibold text-cream-50 hover:bg-forest-700"
            >
              <Mic className="h-3.5 w-3.5 text-forest-300" />
              <span>{isTe ? 'శనగ గురించి అడగండి' : 'Ask Gram AI'}</span>
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {GRAM_PROTECTION.stages.map((item) => (
              <div
                key={item.stage.en}
                className="rounded-2xl border border-cream-200 bg-cream-50 p-4"
              >
                <p className="text-xs font-bold text-forest-800 flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-forest-600 shrink-0" />
                  <span>{isTe ? item.stage.te : item.stage.en}</span>
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-forest-700/90">
                  {isTe ? item.action.te : item.action.en}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter Pills for Gram Pests vs Diseases */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className="font-display text-lg font-bold text-forest-900">
          {isTe
            ? 'శనగ పంటలో సాధారణ చీడపీడలు & తెగుళ్లు'
            : 'Common Gram Pests & Diseases'}
        </h4>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', en: 'All Issues', te: 'అన్నీ' },
            { id: 'pest', en: 'Pests', te: 'పురుగులు' },
            { id: 'disease', en: 'Diseases', te: 'తెగుళ్లు' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterKind(tab.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                filterKind === tab.id
                  ? 'bg-forest-800 text-cream-50'
                  : 'bg-white text-forest-700 border border-cream-300 hover:bg-forest-50'
              }`}
            >
              {isTe ? tab.te : tab.en}
            </button>
          ))}
        </div>
      </div>

      {/* Gram Pest & Disease Cards */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredIssues.map((issue) => (
          <article
            key={issue.id}
            className="flex flex-col justify-between rounded-3xl border border-cream-300/90 bg-white p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-forest-300 hover:shadow-card"
          >
            <div className="space-y-3.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-forest-50 text-forest-700 border border-forest-100">
                  {issue.kind === 'pest' ? (
                    <Bug className="h-5 w-5" />
                  ) : (
                    <ShieldCheck className="h-5 w-5" />
                  )}
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    issue.kind === 'pest'
                      ? 'bg-harvest-100 text-harvest-600 border border-harvest-200'
                      : 'bg-forest-50 text-forest-700 border border-forest-100'
                  }`}
                >
                  {isTe ? issue.kindLabel.te : issue.kindLabel.en}
                </span>
              </div>

              <div>
                <h5 className="font-display text-lg font-bold text-forest-900">
                  {isTe ? issue.name.te : issue.name.en}
                </h5>
                {issue.scientific && (
                  <p className="text-[11px] italic text-forest-600/80">
                    {issue.scientific}
                  </p>
                )}
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
                  {isTe ? 'లక్షణాలు' : 'Symptoms'}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-forest-700/90">
                  {isTe ? issue.symptoms.te : issue.symptoms.en}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
                  {isTe ? 'ముందస్తు నివారణ' : 'Prevention'}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-forest-700/90">
                  {isTe ? issue.prevention.te : issue.prevention.en}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
                  {isTe ? 'నియంత్రణ సూచన' : 'Treatment Suggestion'}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-forest-700/90">
                  {isTe ? issue.treatment.te : issue.treatment.en}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="flex items-start gap-2.5 rounded-2xl border border-cream-300 bg-white px-5 py-4 text-xs leading-relaxed text-forest-800">
        <Info className="h-4 w-4 shrink-0 text-forest-600 mt-0.5" />
        <span>
          {isTe
            ? 'సలహా: శనగ పంటలో ఏదైనా రసాయన నివారణ చేపట్టే ముందు స్థానిక వ్యవసాయ అధికారి లేదా KVK ద్వారా వ్యాధిని నిర్ధారించుకోండి.'
            : 'Advisory: Always confirm severe wilt or blight symptoms with your local agriculture officer or KVK before applying any chemical control.'}
        </span>
      </div>
    </div>
  )
}
