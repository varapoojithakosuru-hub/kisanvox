import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { detectIntent, transcribeAudio } from '../src/services/sarvamClient.js'

process.env.PORT = '0'
process.env.SARVAM_API_KEY = 'test-only'
const { server } = await import('./sarvam-server.js')
if (!server.listening) await once(server, 'listening')
const origin = 'http://127.0.0.1:' + server.address().port
const original = globalThis.fetch
let form
globalThis.fetch = (url, options) => {
  if (url === 'https://api.sarvam.ai/speech-to-text') {
    form = options.body
    return Response.json({ transcript: 'వరి ధర ఎంత', language_code: 'te-IN' })
  }
  assert.ok(url.startsWith('/api/'))
  return original(origin + url, options)
}
after(() => {
  globalThis.fetch = original
  server.close()
})

for (const [intent, en, te] of [
  ['weather', 'Will it rain on Sunday?', 'నేడు వర్షం పడుతుందా'],
  ['mandi_price', 'Current cotton price in Guntur?', 'మిర్చి ధర ఎంత'],
  ['crop_advisory', 'Why are my rice leaves turning yellow?', 'పత్తికి ఏ ఎరువు వేయాలి'],
  ['general_agriculture', 'What is organic farming?', 'రైతు పథకాలు ఏమిటి'],
  ['unknown', 'What is the time?', 'మీ పేరు ఏమిటి'],
]) {
  for (const [language, transcript] of Object.entries({ en, te })) {
    test(language + ' ' + intent, async () => {
      assert.deepEqual(await detectIntent(transcript), { language, transcript, intent })
    })
  }
}
test('reject invalid and unsupported inputs', async () => {
  for (const value of ['', 42, 'a'.repeat(1001)]) {
    await assert.rejects(detectIntent(value), { code: 'INVALID_TRANSCRIPT' })
  }
  for (const args of [['आज मौसम कैसा है'], ['Hola mundo'], ['weather', 'hi-IN']]) {
    await assert.rejects(detectIntent(...args), { code: 'UNSUPPORTED_LANGUAGE' })
  }
})
test('audio through HTTP and simulated Sarvam to intent, independent of UI language', async () => {
  const blob = new Blob([new Uint8Array(500)], { type: 'audio/webm' })
  const speech = await transcribeAudio({ blob, language: 'en' })
  assert.equal(form.get('language_code'), 'unknown')
  assert.equal(form.get('file').size, 500)
  assert.equal(speech.languageCode, 'te-IN')
  assert.equal((await detectIntent(speech.transcript, speech.languageCode)).intent, 'mandi_price')
})
