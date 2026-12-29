import { useCallback, useEffect, useRef, useState } from 'react'
import { transcribeAudio } from '../services/sarvamClient'

/**
 * Reusable Instant Speech-to-Text (STT) pipeline hook.
 * Combines:
 * 1. Real-time audio level monitoring & automatic silence detection (VAD) via Web Audio API
 * 2. Instant live interim captions via browser SpeechRecognition (when supported)
 * 3. High-accuracy Telugu/English final transcription via Sarvam AI (/api/voice/stt)
 */
export function useInstantStt({ language = 'en', autoStopOnSilence = true, silenceMs = 1500 }) {
  const [isListening, setIsListening] = useState(false)
  const [isTranscribing, setIsTranscribing] = useState(false)
  const [interimText, setInterimText] = useState('')
  const [finalTranscript, setFinalTranscript] = useState('')
  const [audioLevel, setAudioLevel] = useState(0)
  const [sttLatencyMs, setSttLatencyMs] = useState(null)
  const [sttSource, setSttSource] = useState('') // 'sarvam' | 'browser'
  const [error, setError] = useState('')

  const session = useRef(0)
  const [requesting, setRequesting] = useState(false)
  const mediaRecorderRef = useRef(null)
  const streamRef = useRef(null)
  const chunksRef = useRef([])
  const audioCtxRef = useRef(null)
  const rafRef = useRef(null)
  const recognitionRef = useRef(null)
  const interimRef = useRef('')
  const onCompleteRef = useRef(null)

  const cleanup = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {})
      audioCtxRef.current = null
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch {
        // ignore
      }
      recognitionRef.current = null
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop()
      } catch {
        // ignore
      }
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
    setAudioLevel(0)
  }, [])

  const cancel = useCallback(() => {
    session.current++
    cleanup()
    setRequesting(false)
    setIsListening(false)
    setIsTranscribing(false)
    setError('')
  }, [cleanup])

  useEffect(() => cancel, [cancel])

  const stop = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch {
        // ignore
      }
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop()
    } else {
      setIsListening(false)
      cleanup()
    }
  }, [cleanup])

  const start = useCallback(
    async ({ onTranscriptReady } = {}) => {
      const id = ++session.current
      setError('')
      setInterimText('')
      setFinalTranscript('')
      setSttLatencyMs(null)
      setSttSource('')
      interimRef.current = ''
      onCompleteRef.current = onTranscriptReady || null

      if (!window.MediaRecorder || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setError(
          language === 'te'
            ? 'మీ బ్రౌజర్‌లో మైక్రోఫోన్ సపోర్ట్ లేదు. దయచేసి క్రింద టైప్ చేయండి.'
            : 'Microphone recording is not supported in this browser. Please type your question below.'
        )
        return
      }

      try {
        setRequesting(true)
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
        if (id !== session.current) {
          stream.getTracks().forEach(track => track.stop())
          return
        }
        setRequesting(false)
        streamRef.current = stream
        chunksRef.current = []

        // 1. Optional instant browser interim captions (zero-latency visual feedback)
        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition
        if (SpeechRec) {
          try {
            const rec = new SpeechRec()
            rec.lang = language === 'te' ? 'te-IN' : 'en-IN'
            rec.interimResults = true
            rec.continuous = true
            rec.onresult = (event) => {
              if (id !== session.current) return
              let text = ''
              for (let i = 0; i < event.results.length; i++) {
                text += event.results[i][0].transcript
              }
              const trimmed = text.trim()
              interimRef.current = trimmed
              setInterimText(trimmed)
            }
            rec.onerror = () => {
              // Silent fallback: MediaRecorder + Sarvam STT still handles everything
            }
            rec.start()
            recognitionRef.current = rec
          } catch {
            // ignore if browser blocks concurrent SpeechRecognition
          }
        }

        // 2. MediaRecorder for Sarvam AI STT
        const mimeOptions = [
          'audio/webm;codecs=opus',
          'audio/webm',
          'audio/ogg;codecs=opus',
          'audio/mp4',
        ]
        const supportedMime = mimeOptions.find((m) => MediaRecorder.isTypeSupported(m)) || ''
        const recorder = supportedMime
          ? new MediaRecorder(stream, { mimeType: supportedMime })
          : new MediaRecorder(stream)

        mediaRecorderRef.current = recorder

        recorder.ondataavailable = (event) => {
          if (id === session.current && event.data && event.data.size > 0) {
            chunksRef.current.push(event.data)
          }
        }

        recorder.onerror = () => {
          if (id !== session.current) return
          cancel()
          setError(language === 'te' ? 'రికార్డింగ్ విఫలమైంది.' : 'Recording failed. Try again or type your question.')
        }
        recorder.onstop = async () => {
          if (id !== session.current) return
          setIsListening(false)
          if (rafRef.current) {
            cancelAnimationFrame(rafRef.current)
            rafRef.current = null
          }
          if (audioCtxRef.current) {
            audioCtxRef.current.close().catch(() => {})
            audioCtxRef.current = null
          }
          if (recognitionRef.current) {
            try {
              recognitionRef.current.stop()
            } catch {
              // ignore
            }
            recognitionRef.current = null
          }
          if (streamRef.current) {
            streamRef.current.getTracks().forEach((t) => t.stop())
            streamRef.current = null
          }
          setAudioLevel(0)

          const blob = new Blob(chunksRef.current, {
            type: recorder.mimeType || 'audio/webm',
          })

          if (blob.size < 400) {
            setError(
              language === 'te'
                ? 'ఆడియో చాలా చిన్నదిగా ఉంది. దయచేసి మళ్లీ మాట్లాడండి.'
                : 'Recording was too short. Please speak clearly for at least 1–2 seconds.'
            )
            return
          }

          setIsTranscribing(true)
          const startedAt = performance.now()
          try {
            const res = await transcribeAudio({ blob, language })
            if (id !== session.current) return
            const elapsed = Math.round(performance.now() - startedAt)
            const text = (res.transcript || '').trim() || interimRef.current

            if (!text) {
              setError(
                language === 'te'
                  ? 'మాటలు స్పష్టంగా గుర్తించబడలేదు. దయచేసి మళ్లీ మాట్లాడండి.'
                  : 'No speech detected. Please try speaking again.'
              )
              return
            }

            setSttLatencyMs(elapsed)
            setSttSource('sarvam')
            setFinalTranscript(text)
            if (onCompleteRef.current) {
              onCompleteRef.current(text, { source: 'sarvam', languageCode: res.languageCode, latencyMs: elapsed })
            }
          } catch (err) {
            if (id !== session.current) return
            // If browser live SpeechRecognition already captured text, surface it transparently
            if (interimRef.current) {
              const fallbackText = interimRef.current
              setSttSource('browser')
              setFinalTranscript(fallbackText)
              setError(
                `${err.message} (${
                  language === 'te'
                    ? 'బ్రౌజర్ లైవ్ టెక్స్ట్ ఉపయోగించబడింది'
                    : 'Using instant browser transcript instead'
                })`
              )
              if (onCompleteRef.current) {
                onCompleteRef.current(fallbackText, { source: 'browser', latencyMs: null })
              }
            } else {
              setError(
                err.message ||
                  (language === 'te'
                    ? 'వాయిస్‌ను టెక్స్ట్‌గా మార్చడంలో సమస్య వచ్చింది.'
                    : 'Speech-to-text failed.')
              )
            }
          } finally {
            if (id === session.current) setIsTranscribing(false)
          }
        }

        // 3. Web Audio API volume meter + automatic end-of-speech silence detection
        const AudioCtx = window.AudioContext || window.webkitAudioContext
        if (AudioCtx) {
          const audioCtx = new AudioCtx()
          audioCtxRef.current = audioCtx
          const source = audioCtx.createMediaStreamSource(stream)
          const analyser = audioCtx.createAnalyser()
          analyser.fftSize = 512
          source.connect(analyser)

          const dataArray = new Uint8Array(analyser.frequencyBinCount)
          let hasSpoken = false
          let silenceStart = null
          const startTime = performance.now()

          const tick = () => {
            if (!mediaRecorderRef.current || mediaRecorderRef.current.state !== 'recording') {
              return
            }
            analyser.getByteTimeDomainData(dataArray)
            let sum = 0
            for (let i = 0; i < dataArray.length; i++) {
              const v = (dataArray[i] - 128) / 128
              sum += v * v
            }
            const rms = Math.sqrt(sum / dataArray.length)
            const normalized = Math.min(1, rms * 6)
            setAudioLevel(normalized)

            const now = performance.now()
            if (rms > 0.025) {
              hasSpoken = true
              silenceStart = null
            } else if (autoStopOnSilence && hasSpoken && now - startTime > 900) {
              if (!silenceStart) {
                silenceStart = now
              } else if (now - silenceStart >= silenceMs) {
                stop()
                return
              }
            }

            rafRef.current = requestAnimationFrame(tick)
          }

          rafRef.current = requestAnimationFrame(tick)
        }

        recorder.start()
        setIsListening(true)
      } catch (err) {
        if (id !== session.current) return
        setRequesting(false)
        cleanup()
        if (err.name !== 'NotAllowedError') {
          setError(language === 'te' ? 'మైక్ అందుబాటులో లేదు. ప్రశ్న టైప్ చేయండి.' : 'Microphone unavailable. Check your device or type your question.')
          return
        }
        setIsListening(false)
        setError(
          language === 'te'
            ? 'మైక్రోఫోన్ అనుమతి ఇవ్వబడలేదు. దయచేసి బ్రౌజర్‌లో మైక్ అనుమతి ఇవ్వండి.'
            : 'Microphone permission was denied. Please allow mic access in your browser.'
        )
      }
    },
    [language, autoStopOnSilence, silenceMs, stop, cleanup, cancel]
  )

  return {
    requesting,
    cancel,
    isListening,
    isTranscribing,
    interimText,
    finalTranscript,
    audioLevel,
    sttLatencyMs,
    sttSource,
    error,
    setError,
    start,
    stop,
  }
}
