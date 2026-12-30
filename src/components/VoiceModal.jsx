import { useEffect, useRef, useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Mic,
  MicOff,
  PhoneOff,
  Radio,
  Volume2,
  X,
} from 'lucide-react'
import {
  AgentState,
  BrowserAudioInterface,
  ConversationAgent,
  InteractionType,
} from '@sarvam/voice-agents-sdk/browser'
import LanguageToggle from './LanguageToggle'

/**
 * Integrates the user's EXISTING Sarvam AI Telugu/English Voice Agent
 * using the official `@sarvam/voice-agents-sdk/browser` package:
 * - ConversationAgent + BrowserAudioInterface
 * - Secure backend proxy (`/api/sarvam/`) keeps SARVAM_API_KEY strictly server-side
 * - Live conversation transcripts (user + agent)
 * - Listening / Connecting / Speaking / Error indicators
 * - Mute/Unmute & End Conversation controls
 */
export default function VoiceModal({
  isOpen,
  onClose,
  t,
  language,
  onLanguageChange,
  voiceContext = '',
}) {
  const isTe = language === 'te'
  const isHi = language === 'hi'

  const [agentConfig, setAgentConfig] = useState({
    checked: false,
    reachable: false,
    configured: false,
    hasApiKey: false,
    org_id: '',
    workspace_id: '',
    app_id: '',
  })

  // uiState: 'idle' | 'connecting' | 'listening' | 'speaking' | 'error'
  const [uiState, setUiState] = useState('idle')
  const [isConnected, setIsConnected] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [transcripts, setTranscripts] = useState([])
  const [errorMsg, setErrorMsg] = useState('')

  const agentRef = useRef(null)
  const transcriptEndRef = useRef(null)

  const stopSession = async () => {
    const active = agentRef.current
    agentRef.current = null
    setIsConnected(false)
    setIsMuted(false)
    setUiState('idle')
    if (active) {
      try {
        await active.stop()
      } catch {
        // Ignore cleanup errors on already-closed sockets
      }
    }
  }

  // Load safe public agent config (org_id, workspace_id, app_id — never the API key)
  useEffect(() => {
    if (!isOpen) {
      stopSession()
      setErrorMsg('')
      return
    }

    let cancelled = false
    fetch('/api/sarvam/config')
      .then(async (res) => {
        if (!res.ok) throw new Error('Backend server returned an error.')
        return res.json()
      })
      .then((data) => {
        if (!cancelled) {
          setAgentConfig({
            checked: true,
            reachable: true,
            configured: Boolean(data.configured),
            hasApiKey: Boolean(data.hasApiKey),
            org_id: data.org_id || '',
            workspace_id: data.workspace_id || '',
            app_id: data.app_id || '',
          })
        }
      })
      .catch(() => {
        if (!cancelled) {
          setAgentConfig({
            checked: true,
            reachable: false,
            configured: false,
            hasApiKey: false,
            org_id: '',
            workspace_id: '',
            app_id: '',
          })
        }
      })

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      cancelled = true
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  useEffect(() => {
    return () => {
      stopSession()
    }
  }, [])

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [transcripts])

  if (!isOpen) return null

  const mapSdkState = (sdkState) => {
    if (sdkState === AgentState.CONNECTING) return 'connecting'
    if (sdkState === AgentState.SPEAKING) return 'speaking'
    if (sdkState === AgentState.LISTENING) return 'listening'
    if (sdkState === AgentState.THINKING) return 'speaking'
    return 'listening'
  }

  const startSession = async () => {
    setErrorMsg('')

    // Check secure context FIRST so mobile HTTP gets an unmistakable, helpful message
    if (typeof window !== 'undefined' && (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia)) {
      setUiState('error')
      setErrorMsg(
        isTe
          ? 'మొబైల్ మైక్రోఫోన్ కోసం HTTPS లింక్ అవసరం. దయచేసి HTTP బదులుగా HTTPS టన్నెల్ లింక్‌ను తెరవండి.'
          : isHi
            ? 'मोबाइल माइक्रोफ़ोन के लिए HTTPS लिंक ज़रूरी है। कृपया HTTP के बजाय HTTPS लिंक खोलें।'
            : 'Mobile browsers block the microphone on plain http:// links. Open the HTTPS link on your phone (mobile data) to use the microphone.'
      )
      return
    }

    // Re-check backend proxy live in case the server just came back online
    let liveConfig = agentConfig
    if (!liveConfig.reachable || !liveConfig.configured) {
      setUiState('connecting')
      try {
        const res = await fetch('/api/sarvam/config')
        if (!res.ok) throw new Error('Backend proxy error')
        const data = await res.json()
        liveConfig = {
          checked: true,
          reachable: true,
          configured: Boolean(data.configured),
          hasApiKey: Boolean(data.hasApiKey),
          org_id: data.org_id || '',
          workspace_id: data.workspace_id || '',
          app_id: data.app_id || '',
        }
        setAgentConfig(liveConfig)
      } catch {
        setUiState('error')
        setErrorMsg(
          isTe
            ? 'బ్యాకెండ్ సర్వర్ ఆన్‌లో లేదు. టెర్మినల్‌లో `npm.cmd run server` రన్ చేయండి.'
            : isHi
              ? 'बैकएंड सर्वर चालू नहीं है। टर्मिनल में `npm.cmd run server` चलाएँ।'
              : 'Backend proxy is not reachable. Make sure `npm.cmd run server` is running on the host laptop.'
        )
        return
      }
    }

    if (!liveConfig.configured) {
      setUiState('error')
      setErrorMsg(
        isTe
          ? 'మీ `.env` ఫైల్‌లో SARVAM_API_KEY, SARVAM_ORG_ID, SARVAM_WORKSPACE_ID, SARVAM_APP_ID విలువలను జతచేసి బ్యాకెండ్ సర్వర్‌ను రీస్టార్ట్ చేయండి.'
          : isHi
            ? 'अपनी `.env` फ़ाइल में SARVAM_API_KEY, SARVAM_ORG_ID, SARVAM_WORKSPACE_ID और SARVAM_APP_ID जोड़ें और सर्वर रीस्टार्ट करें।'
            : 'Add SARVAM_API_KEY, SARVAM_ORG_ID, SARVAM_WORKSPACE_ID, and SARVAM_APP_ID to your backend `.env` file and restart the server.'
      )
      return
    }

    setTranscripts([])
    setUiState('connecting')

    try {
      // Slightly boosted gain improves voice clarity on mobile phone speakers
      const audioInterface = new BrowserAudioInterface(16000, { outputGain: 1.8 })

      const agent = new ConversationAgent({
        apiKey: '', // Kept empty on client; backend proxy injects SARVAM_API_KEY securely
        baseUrl: '/api/sarvam/',
        platform: 'browser',
        audioInterface,
        config: {
          org_id: liveConfig.org_id,
          workspace_id: liveConfig.workspace_id,
          app_id: liveConfig.app_id,
          user_identifier: `kissan-vox-${Date.now()}`,
          user_identifier_type: 'custom',
          interaction_type: InteractionType.CALL,
          input_sample_rate: 16000,
          output_sample_rate: 16000,
          initial_language_name: language === 'te' ? 'Telugu' : language === 'hi' ? 'Hindi' : 'English',
          ...(voiceContext ? { agent_variables: { page_context: voiceContext.slice(0, 400) } } : {}),
        },
        stateCallback: async (nextState) => {
          setUiState((prev) => (prev === 'error' ? prev : mapSdkState(nextState)))
        },
        transcriptCallback: async (msg) => {
          const text = (msg?.content || msg?.text || '').trim()
          if (!text) return
          const role = msg?.role === 'user' ? 'user' : 'assistant'
          setTranscripts((prev) => [
            ...prev,
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              role,
              content: text,
            },
          ])
        },
        textCallback: async (msg) => {
          const text = (msg?.text || '').trim()
          if (!text) return
          setTranscripts((prev) => {
            const last = prev[prev.length - 1]
            if (last && last.role === 'assistant' && last.streaming) {
              return [
                ...prev.slice(0, -1),
                { ...last, content: `${last.content}${text}` },
              ]
            }
            return [
              ...prev,
              {
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                role: 'assistant',
                content: text,
                streaming: true,
              },
            ]
          })
        },
        startCallback: async () => {
          setIsConnected(true)
          setUiState('listening')
        },
        endCallback: async () => {
          setIsConnected(false)
          setIsMuted(false)
          setUiState('idle')
          agentRef.current = null
        },
      })

      agentRef.current = agent
      await agent.start()
      const connected = await agent.waitForConnect(12)
      if (!connected) {
        throw new Error(
          isTe
            ? 'Sarvam వాయిస్ ఏజెంట్‌కు కనెక్ట్ కాలేకపోయాము (టైమ్‌అవుట్).'
            : 'Timed out while connecting to your Sarvam voice agent.'
        )
      }
      setIsConnected(true)
      setUiState('listening')
    } catch (err) {
      await stopSession()
      setUiState('error')
      if (err?.name === 'NotAllowedError') {
        setErrorMsg(
          isTe
            ? 'మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. బ్రౌజర్‌లో మైక్ అనుమతి ఇచ్చి మళ్లీ ప్రయత్నించండి.'
            : 'Microphone permission was denied. Please allow mic access in your browser and try again.'
        )
      } else if (err?.name === 'NotFoundError') {
        setErrorMsg(
          isTe
            ? 'మైక్రోఫోన్ పరికరం కనుగొనబడలేదు.'
            : 'No microphone was found on this device.'
        )
      } else {
        setErrorMsg(
          err?.message ||
            (isTe
              ? 'Sarvam వాయిస్ సెషన్ ప్రారంభించడంలో సమస్య వచ్చింది.'
              : 'Could not start the Sarvam voice session. Check your backend logs and `.env` credentials.')
        )
      }
    }
  }

  const handleMuteToggle = () => {
    const active = agentRef.current
    if (!active || !isConnected) return
    if (isMuted) {
      active.unmute()
      setIsMuted(false)
    } else {
      active.mute()
      setIsMuted(true)
    }
  }

  const statusMeta = {
    idle: {
      label: isTe ? 'ప్రారంభించడానికి సిద్ధంగా ఉంది' : 'Ready to connect to your Sarvam agent',
      badge: isTe ? 'సిద్ధం' : 'Idle',
      color: 'bg-cream-200 text-forest-800 border-cream-300',
    },
    connecting: {
      label: isTe ? 'Sarvam వాయిస్ ఏజెంట్‌కు కనెక్ట్ అవుతోంది...' : 'Connecting to your Sarvam voice agent...',
      badge: isTe ? 'కనెక్ట్ అవుతోంది' : 'Connecting',
      color: 'bg-harvest-100 text-harvest-600 border-harvest-200',
    },
    listening: {
      label: isMuted
        ? isTe
          ? 'మైక్రోఫోన్ మ్యూట్‌లో ఉంది'
          : 'Microphone muted — unmute to speak'
        : isTe
          ? 'వింటున్నాను... తెలుగు లేదా ఇంగ్లీష్‌లో మాట్లాడండి'
          : 'Listening... Speak naturally in Telugu or English',
      badge: isMuted ? (isTe ? 'మ్యూట్' : 'Muted') : isTe ? 'వింటున్నాను' : 'Listening',
      color: 'bg-forest-50 text-forest-800 border-forest-200',
    },
    speaking: {
      label: isTe ? 'కిసాన్ వాక్స్ AI మాట్లాడుతోంది...' : 'Agent is speaking...',
      badge: isTe ? 'మాట్లాడుతోంది' : 'Speaking',
      color: 'bg-forest-100 text-forest-900 border-forest-300',
    },
    error: {
      label: isTe ? 'కనెక్షన్ సమస్య' : 'Connection error',
      badge: isTe ? 'లోపం' : 'Error',
      color: 'bg-red-50 text-red-800 border-red-200',
    },
  }[uiState]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-900/60 p-4 backdrop-blur-sm"
      onClick={() => {
        stopSession()
        onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-[2rem] border border-cream-300 bg-cream-50 p-5 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Status Row */}
        <div className="flex items-start justify-between gap-3">
          {agentConfig.checked ? (
            agentConfig.reachable && agentConfig.configured ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-forest-200 bg-forest-50 px-3 py-1 text-[11px] font-bold text-forest-800">
                <CheckCircle2 className="h-3.5 w-3.5 text-forest-600" />
                <span>{isTe ? 'Sarvam ఏజెంట్ సిద్ధంగా ఉంది' : 'Sarvam Agent Configured'}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-harvest-200 bg-harvest-100 px-3 py-1 text-[11px] font-bold text-harvest-600">
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>
                  {!agentConfig.reachable
                    ? isTe
                      ? 'బ్యాకెండ్ సర్వర్ ఆన్‌లో లేదు (npm run server)'
                      : 'Backend Not Running (run npm.cmd run server)'
                    : isTe
                      ? '.env లో Sarvam ఏజెంట్ IDలు & API Key అవసరం'
                      : 'Add Sarvam API Key & Agent IDs in .env'}
                </span>
              </span>
            )
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cream-300 bg-white px-3 py-1 text-[11px] font-semibold text-forest-700">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>{isTe ? 'తనిఖీ చేస్తోంది...' : 'Checking backend proxy...'}</span>
            </span>
          )}

          <button
            type="button"
            onClick={() => {
              stopSession()
              onClose()
            }}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cream-300 bg-white text-forest-700 transition-colors hover:bg-forest-50"
            aria-label={t?.voiceModal?.closeLabel || 'Close'}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Title & Language Toggle */}
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2
              id="voice-modal-title"
              className="font-display text-2xl font-extrabold text-forest-900"
            >
              {isTe
                ? 'కిసాన్ వాక్స్ AI వాయిస్ ఏజెంట్'
                : isHi
                  ? 'किसान वॉक्स AI वॉइस एजेंट'
                  : 'Kissan Vox AI Voice Agent'}
            </h2>
            <p className="text-sm text-forest-700/80 max-w-md">
              {isTe
                ? 'మీ తెలుగు మరియు ఇంగ్లీష్ Sarvam వాయిస్ ఏజెంట్‌తో నేరుగా మాట్లాడండి.'
                : isHi
                  ? 'अपने हिंदी, तेलुगु और अंग्रेज़ी Sarvam वॉइस एजेंट से सीधे बात करें।'
                  : 'Connected to your existing Sarvam AI voice agent via secure backend proxy.'}
            </p>
          </div>
          <LanguageToggle language={language} onChange={onLanguageChange} />
        </div>

        {/* Main Voice Call Control Panel */}
        <div className="mt-5 flex flex-col items-center justify-center rounded-3xl border border-forest-100 bg-white px-6 py-8 shadow-soft">
          {/* Live State Pill */}
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold mb-5 ${statusMeta.color}`}
          >
            {uiState === 'connecting' && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            {uiState === 'listening' && !isMuted && <Radio className="h-3.5 w-3.5 animate-pulse" />}
            {uiState === 'speaking' && <Volume2 className="h-3.5 w-3.5 animate-pulse" />}
            {uiState === 'error' && <AlertTriangle className="h-3.5 w-3.5" />}
            <span>{statusMeta.badge}</span>
          </span>

          {/* Microphone / Session Orb */}
          <div className="relative flex items-center justify-center">
            {(uiState === 'listening' && !isMuted) || uiState === 'speaking' ? (
              <>
                <span
                  className="absolute h-28 w-28 rounded-full bg-forest-400/25 animate-pulse-ring"
                  aria-hidden="true"
                />
                <span
                  className="absolute h-28 w-28 rounded-full bg-forest-300/25 animate-pulse-ring"
                  style={{ animationDelay: '0.8s' }}
                  aria-hidden="true"
                />
              </>
            ) : null}

            <button
              type="button"
              onClick={isConnected ? handleMuteToggle : startSession}
              disabled={uiState === 'connecting'}
              aria-label={isConnected ? (isMuted ? 'Unmute' : 'Mute') : 'Start voice session'}
              className={`relative z-10 flex h-24 w-24 items-center justify-center rounded-full shadow-card transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-forest-300 disabled:opacity-60 ${
                isConnected
                  ? isMuted
                    ? 'bg-harvest-500 text-white hover:bg-harvest-600'
                    : 'bg-forest-600 text-cream-50 scale-105 hover:bg-forest-700'
                  : 'bg-forest-800 text-cream-50 hover:bg-forest-700'
              }`}
            >
              {uiState === 'connecting' ? (
                <Loader2 className="h-9 w-9 animate-spin" />
              ) : isConnected && isMuted ? (
                <MicOff className="h-9 w-9" />
              ) : uiState === 'speaking' ? (
                <Volume2 className="h-9 w-9" />
              ) : (
                <Mic className="h-10 w-10" />
              )}
            </button>
          </div>

          <p className="mt-4 text-center text-sm font-semibold text-forest-800">
            {statusMeta.label}
          </p>

          {/* Action Buttons */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {!isConnected ? (
              <button
                type="button"
                onClick={startSession}
                disabled={uiState === 'connecting'}
                className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-6 py-2.5 text-sm font-semibold text-cream-50 shadow-sm hover:bg-forest-700 disabled:opacity-60"
              >
                <Mic className="h-4 w-4 text-forest-300" />
                <span>{isTe ? 'కాల్ ప్రారంభించండి' : 'Start Conversation'}</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleMuteToggle}
                  className="inline-flex items-center gap-2 rounded-full border border-forest-200 bg-forest-50 px-5 py-2.5 text-sm font-semibold text-forest-800 hover:bg-forest-100"
                >
                  {isMuted ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
                  <span>
                    {isMuted
                      ? isTe
                        ? 'అన్‌మ్యూట్'
                        : 'Unmute Mic'
                      : isTe
                        ? 'మ్యూట్'
                        : 'Mute Mic'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={stopSession}
                  className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
                >
                  <PhoneOff className="h-4 w-4" />
                  <span>{isTe ? 'కాల్ ఆపండి' : 'End Conversation'}</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Error Banner */}
        {errorMsg && (
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50/90 p-4 text-xs leading-relaxed text-red-900">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Live Conversation Transcript */}
        <div className="mt-5 rounded-3xl border border-forest-200 bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-forest-700">
              {isTe ? 'లైవ్ సంభాషణ ట్రాన్స్‌క్రిప్ట్' : 'Live Conversation Transcript'}
            </h3>
            {transcripts.length > 0 && (
              <button
                type="button"
                onClick={() => setTranscripts([])}
                className="text-[11px] font-semibold text-forest-600 hover:text-forest-900"
              >
                {isTe ? 'క్లియర్ చేయి' : 'Clear'}
              </button>
            )}
          </div>

          {transcripts.length > 0 ? (
            <div className="max-h-56 overflow-y-auto space-y-2.5 pr-1">
              {transcripts.map((item) => (
                <div
                  key={item.id}
                  className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    item.role === 'user'
                      ? 'bg-cream-100 text-forest-900 ml-6'
                      : 'bg-forest-50 text-forest-900 border border-forest-100 mr-6'
                  }`}
                >
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-forest-600 mb-0.5">
                    {item.role === 'user'
                      ? isTe
                        ? 'మీరు'
                        : 'You'
                      : isTe
                        ? 'కిసాన్ వాక్స్ AI'
                        : 'Kissan Vox AI'}
                  </span>
                  {item.content}
                </div>
              ))}
              <div ref={transcriptEndRef} />
            </div>
          ) : (
            <p className="text-xs text-forest-700/75">
              {isTe
                ? 'మీరు మాట్లాడటం ప్రారంభించిన వెంటనే మీ మాటలు మరియు ఏజెంట్ సమాధానాలు ఇక్కడ కనిపిస్తాయి.'
                : 'Start a voice session above to see live Telugu or English conversation transcripts here.'}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
