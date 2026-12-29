import { ExternalLink, Info, Landmark, Mic } from 'lucide-react'
import { FARMER_LOANS } from '../../data/loansAndSchemesData'

/**
 * Farmer Loan Information section:
 * Covers Crop Loans (KCC), Equipment, Tractor, Irrigation, and AIF loans
 * with purpose, eligibility, required documents, application process,
 * repayment considerations, and official links — never inventing interest rates
 * or guaranteeing loan approval.
 */
export default function LoanAssistantPanel({ language, onAskVoice }) {
  const isTe = language === 'te'

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-cream-300/90 bg-white p-5 sm:p-6 shadow-soft">
        <div>
          <h3 className="font-display text-xl font-bold text-forest-900">
            {isTe ? 'రైతు వ్యవసాయ రుణ సహాయకుడు' : 'Agricultural Loan Assistant'}
          </h3>
          <p className="text-xs text-forest-700/80 mt-0.5">
            {isTe
              ? 'KCC పంట రుణాలు, ట్రాక్టర్/యంత్ర రుణాలు మరియు అధికారిక బ్యాంకు మార్గాల స్పష్టమైన సమాచారం.'
              : 'Clear guidance on KCC crop loans, machinery, tractor, irrigation, and AIF development credit.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onAskVoice('Farmer is asking about Kisan Credit Card (KCC) and agricultural loans.')}
          className="inline-flex items-center gap-1.5 rounded-full bg-forest-800 px-4 py-2 text-xs font-semibold text-cream-50 hover:bg-forest-700"
        >
          <Mic className="h-3.5 w-3.5 text-forest-300" />
          <span>{isTe ? 'రుణాల గురించి అడగండి' : 'Ask Loan AI'}</span>
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {FARMER_LOANS.map((loan) => (
          <article
            key={loan.id}
            className="flex flex-col justify-between rounded-3xl border border-cream-300/90 bg-white p-6 shadow-soft space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-forest-50 text-forest-700 border border-forest-100">
                  <Landmark className="h-5 w-5" />
                </div>
                <h4 className="font-display text-lg font-bold text-forest-900">
                  {isTe ? loan.name.te : loan.name.en}
                </h4>
              </div>

              <div className="space-y-2.5 text-xs leading-relaxed text-forest-700/90">
                <p>
                  <span className="font-bold text-forest-900">{isTe ? 'ఉద్దేశ్యం: ' : 'Purpose: '}</span>
                  {isTe ? loan.purpose.te : loan.purpose.en}
                </p>
                <p>
                  <span className="font-bold text-forest-900">{isTe ? 'అర్హత: ' : 'Eligibility: '}</span>
                  {isTe ? loan.eligibility.te : loan.eligibility.en}
                </p>
                <p>
                  <span className="font-bold text-forest-900">{isTe ? 'అవసరమైన పత్రాలు: ' : 'Documents: '}</span>
                  {isTe ? loan.documents.te : loan.documents.en}
                </p>
                <p>
                  <span className="font-bold text-forest-900">{isTe ? 'దరఖాస్తు విధానం: ' : 'Process: '}</span>
                  {isTe ? loan.process.te : loan.process.en}
                </p>
                <p className="rounded-xl bg-cream-50 p-3 border border-cream-200 text-forest-800">
                  <span className="font-bold">{isTe ? 'తిరిగి చెల్లింపు గమనిక: ' : 'Repayment Note: '}</span>
                  {isTe ? loan.repayment.te : loan.repayment.en}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-3 border-t border-cream-200">
              {loan.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-forest-800 px-3.5 py-1.5 text-xs font-semibold text-cream-50 hover:bg-forest-700"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="flex items-start gap-2.5 rounded-2xl border border-harvest-200 bg-harvest-100/70 px-5 py-4 text-xs leading-relaxed text-forest-800">
        <Info className="h-4 w-4 shrink-0 text-harvest-600 mt-0.5" />
        <span>
          {isTe
            ? 'పారదర్శకత గమనిక: కిసాన్ వాక్స్ AI రుణ ఆమోదానికి హామీ ఇవ్వదు లేదా బ్యాంకు వడ్డీ రేట్లను ఊహించదు. తాజా వడ్డీ రేట్లు మరియు ప్రాసెసింగ్ నిబంధనల కోసం మీ సమీప బ్యాంకు లేదా JanSamarth పోర్టల్ చూడండి.'
            : 'Transparency Notice: Kissan Vox AI does not guarantee loan approval or invent bank interest rates. Always verify current interest rates and terms directly with your bank branch or JanSamarth.'}
        </span>
      </div>
    </div>
  )
}
