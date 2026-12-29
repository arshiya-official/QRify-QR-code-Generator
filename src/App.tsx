import { useRef, useState, type FormEvent } from 'react'
import {
  ArrowRight, Check, Copy, Download, Globe2, Heart, LoaderCircle,
  QrCode, ScanLine, ShieldCheck, Sparkles, Trash2, Type, Zap,
} from 'lucide-react'
import QRCode from 'qrcode'

const MAX_LENGTH = 500
const ACTION = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold transition-colors'
const PRIMARY = `${ACTION} bg-[#6d36e4] text-white hover:bg-[#5826c9] disabled:cursor-wait disabled:bg-[#6d36e4]`
const SECONDARY = `${ACTION} border border-[#e6def2] bg-white text-[#502ba0] hover:bg-[#f6f0ff]`
const CARD = 'min-w-0 rounded-[26px] border border-[#e9e0f5] bg-white p-5 shadow-[0_10px_36px_-21px_#9b7ec9] sm:p-7'

const features = [
  { icon: Zap, title: 'Instant generation', description: 'From text to QR in a click.' },
  { icon: ShieldCheck, title: 'Private by design', description: 'Your content stays on your device.' },
  { icon: Download, title: 'High-quality PNG', description: 'Ready to share or print.' },
]

function Brand() {
  return (
    <a href="#home" className="inline-flex min-h-11 items-center gap-2.5 rounded-lg font-display text-[25px] leading-none font-extrabold tracking-[-.06em] text-[#201439]" aria-label="QRify home">
      <span className="grid size-[37px] place-items-center rounded-[11px] bg-[#6d36e4] text-white shadow-[0_4px_10px_#6d36e447]">
        <QrCode size={22} strokeWidth={2.25} aria-hidden="true" />
      </span>
      QRify<span className="-ml-[9px] text-[#7138e8]">.</span>
    </a>
  )
}

function HeroArtwork() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[390px] bg-[radial-gradient(#b49ae04f_1px,transparent_1px)] bg-[size:19px_19px] [mask-image:radial-gradient(ellipse_at_50%_10%,#000_10%,transparent_75%)]" />
      <svg className="absolute top-[78px] left-[max(24px,calc(50%-620px))] hidden h-[134px] w-[136px] text-[#c9b1fb] lg:block" viewBox="0 0 136 134" fill="none">
        <path d="M20 119C20 52 50 18 119 18M5 117C5 43 44 4 117 4" stroke="currentColor" strokeDasharray="3 6" />
        <rect x="34" y="36" width="43" height="43" rx="10" transform="rotate(-13 34 36)" fill="#f0e7ff" stroke="#e0cdfc" />
        <path d="M53 49v12m-6-6h12" stroke="#9262e6" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="108" cy="53" r="3" fill="#c9a8fa" />
        <circle cx="86" cy="105" r="2" fill="#dac4fb" />
      </svg>
      <svg className="absolute top-[107px] right-[max(24px,calc(50%-620px))] hidden h-[128px] w-[140px] text-[#c9b1fb] lg:block" viewBox="0 0 140 128" fill="none">
        <path d="M11 15c67 0 102 33 102 98M11 1c75 0 116 39 116 115" stroke="currentColor" strokeDasharray="3 6" />
        <rect x="64" y="38" width="47" height="47" rx="11" transform="rotate(12 64 38)" fill="#f0e7ff" stroke="#e0cdfc" />
        <path d="M81 52c.4 6.4 2.6 9.8 8.5 11-6 .9-8.1 4.3-8.5 10.5-.7-6.2-3.2-9.6-9-10.5 5.8-1.2 8.3-4.6 9-11Z" stroke="#9262e6" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="36" cy="65" r="3" fill="#c9a8fa" />
      </svg>
    </div>
  )
}

function PreviewArtwork() {
  return (
    <svg viewBox="0 0 94 94" width="94" height="94" fill="none" aria-hidden="true">
      <rect x="9" y="9" width="76" height="76" rx="19" fill="#f0e7ff" />
      <path d="M3 24V15A12 12 0 0 1 15 3h9m46 0h9a12 12 0 0 1 12 12v9m0 46v9a12 12 0 0 1-12 12h-9m-46 0h-9A12 12 0 0 1 3 79v-9" stroke="#a27ae6" strokeWidth="2" strokeLinecap="round" />
      <path d="M29 29h13v13H29zm23 0h13v13H52zM29 52h13v13H29zm23 0v6h6v7h7m0-13v6m-13 7h1" stroke="#7747cb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M35.5 35.5h.01m23 0h.01m-23 23h.01" stroke="#7747cb" strokeWidth="3.25" strokeLinecap="round" />
    </svg>
  )
}

export default function App() {
  const input = useRef<HTMLTextAreaElement>(null)
  const [content, setContent] = useState('')
  const [result, setResult] = useState<{ png: string; content: string } | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [imageFailed, setImageFailed] = useState(false)

  async function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    setNotice('')
    if (!content.trim()) {
      setError('Enter some text or a URL to generate a QR code.')
      input.current?.focus()
      return
    }
    setError('')
    setBusy(true)
    setResult(null)
    setImageFailed(false)
    try {
      const [png] = await Promise.all([
        Promise.resolve().then(() => QRCode.toDataURL(content, {
          errorCorrectionLevel: 'M', scale: 12, margin: 4,
          color: { dark: '#171124', light: '#ffffff' },
        })),
        new Promise<void>((resolve) => window.setTimeout(resolve, 320)),
      ])
      setResult({ png, content })
    } catch {
      setError('Could not generate a QR code. Try using shorter text.')
      input.current?.focus()
    } finally {
      setBusy(false)
    }
  }

  async function copyContent() {
    if (!result) return
    try {
      await navigator.clipboard.writeText(result.content)
      setNotice('Content copied to your clipboard.')
    } catch {
      setNotice('Clipboard unavailable. Select and copy the content from the text field.')
      setContent(result.content)
      input.current?.focus()
      input.current?.select()
    }
  }

  function clear() {
    setContent('')
    setResult(null)
    setError('')
    setNotice('')
    setImageFailed(false)
    input.current?.focus()
  }

  return (
    <div id="home" className="flex min-h-screen flex-col bg-[#faf7ff] text-[#241739]">
      <header className="relative z-10 border-b border-[#eae2f5] bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-4 px-5 py-3.5 sm:px-8">
          <Brand />
          <nav aria-label="Main navigation" className="order-last flex w-full items-center justify-center gap-6 sm:order-none sm:w-auto sm:gap-8">
            {[['Home', '#home'], ['About', '#about'], ['Features', '#features']].map(([label, href]) => (
              <a key={href} href={href} className={`inline-flex min-h-11 items-center rounded text-sm font-bold transition-colors hover:text-[#6d36e4] ${label === 'Home' ? 'text-[#6d36e4]' : 'text-[#594b6b]'}`}>{label}</a>
            ))}
          </nav>
          <a href="#generator" onClick={() => input.current?.focus({ preventScroll: true })} className={`${PRIMARY} rounded-[10px] sm:px-5`}>Get Started <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
      </header>

      <main className="relative isolate flex-1 bg-[radial-gradient(ellipse_at_50%_0%,#eee3ff_0%,#f8f2ff_46%,#faf7ff_78%)]">
        <HeroArtwork />
        <div className="relative mx-auto max-w-[1184px] px-5 pt-12 pb-10 sm:px-8 sm:pt-[52px] sm:pb-12">
          <section aria-labelledby="hero-title" className="mx-auto mb-9 max-w-[970px] text-center sm:mb-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e5d5fa] bg-[#f6eeff] px-3.5 py-1.5 text-xs font-extrabold tracking-[.105em] text-[#6334af] uppercase">
              <Sparkles size={14} aria-hidden="true" /> Free QR code generator
            </div>
            <h1 id="hero-title" className="mt-4 font-display text-[clamp(2.35rem,5vw,3.75rem)] leading-[1.08] font-extrabold tracking-[-.058em] text-[#211437]">
              Create Your QR Code <span className="text-[#7138e8]">Instantly</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#5c4f70] sm:text-lg">Transform any text or URL into a scannable QR code.</p>
          </section>

          <section id="generator" aria-label="QR code generator" className="grid scroll-mt-5 gap-5 md:grid-cols-[1.14fr_1fr] lg:gap-6">
            <form onSubmit={generate} className={CARD} noValidate>
              <div className="flex items-center gap-3.5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#f0e7ff] text-[#6d36ce]"><Type size={21} aria-hidden="true" /></span>
                <div>
                  <h2 className="font-display text-xl font-extrabold tracking-tight">Enter your content</h2>
                  <p className="mt-0.5 text-sm text-[#615471]">Add any URL or plain text to get started.</p>
                </div>
              </div>

              <label htmlFor="qr-content" className="mt-5 mb-2 block text-sm font-bold">Text or URL</label>
              <textarea
                id="qr-content" ref={input} value={content} required readOnly={busy} maxLength={MAX_LENGTH}
                onChange={(event) => { setContent(event.target.value); setError(''); setNotice('') }}
                placeholder="Enter your text or paste your URL here..."
                aria-invalid={Boolean(error)} aria-describedby={error ? 'qr-error qr-count' : 'qr-count'}
                className={`block min-h-[118px] w-full resize-y rounded-xl border bg-[#fdfbff] px-3.5 py-3 text-sm leading-relaxed text-[#27183d] outline-offset-1 transition-colors placeholder:text-[#6f607f] focus:border-[#8a55e7] focus:outline-[#8a55e7] ${error ? 'border-[#bf3151]' : 'border-[#e5dcec]'}`}
              />
              <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-2">
                <button type="button" disabled={busy} onClick={() => { setContent('https://example.com'); setError(''); setNotice(''); input.current?.focus() }} className="inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-bold text-[#6334b8] hover:underline disabled:cursor-wait">
                  <Globe2 size={15} aria-hidden="true" /> Try an example
                </button>
                <span id="qr-count" className="text-sm text-[#665873]">{content.length} / {MAX_LENGTH} characters</span>
              </div>
              {error && <p id="qr-error" role="alert" className="mb-2 text-sm font-semibold text-[#a32241]">{error}</p>}
              <button type="submit" disabled={busy} className={`${PRIMARY} min-h-[50px] w-full bg-linear-to-r from-[#6430dc] to-[#7840e9] shadow-[0_5px_12px_#6d36e43d] hover:from-[#5524c7] hover:to-[#652dd6]`}>
                {busy ? <LoaderCircle size={19} className="motion-safe:animate-spin" aria-hidden="true" /> : <QrCode size={19} aria-hidden="true" />}
                {busy ? 'Generating…' : 'Generate QR Code'}
              </button>
            </form>

            <section aria-labelledby="preview-title" className={`${CARD} flex flex-col`}>
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#f0e7ff] text-[#6d36ce]"><ScanLine size={21} aria-hidden="true" /></span>
                <div className="grow">
                  <h2 id="preview-title" className="font-display text-xl font-extrabold tracking-tight">QR Code Preview</h2>
                  <p className="mt-0.5 text-sm text-[#615471]">Your generated code appears here.</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3edf9] px-2.5 py-1 text-xs font-bold text-[#654b84]">
                  <span className={`size-1.5 rounded-full ${result ? 'bg-[#2c836d]' : 'bg-[#8b65b8]'}`} /> {result ? 'Ready' : busy ? 'Working' : 'Preview'}
                </span>
              </div>

              <div aria-busy={busy} className="mt-5 flex min-h-[216px] grow flex-col items-center justify-center gap-3 rounded-[17px] border border-dashed border-[#d8c4f0] bg-[#fbf8ff] px-3 py-5 text-center">
                {result ? (
                  <>
                    {imageFailed ? <p className="text-sm text-[#615471]">Preview unavailable. You can still download the PNG.</p> : <img src={result.png} onError={() => setImageFailed(true)} alt="Scannable QR code for your generated content" className="size-36 rounded-lg bg-white object-contain [image-rendering:pixelated]" />}
                    <p className="font-display text-base font-extrabold" role="status">Your QR Code is Ready!</p>
                    {content !== result.content && <p className="text-sm text-[#615471]">Input changed. Generate again to update your code.</p>}
                  </>
                ) : (
                  <>
                    {busy ? <LoaderCircle className="size-[94px] p-5 text-[#7747cb] motion-safe:animate-spin" aria-hidden="true" /> : <PreviewArtwork />}
                    <div className="mt-0.5">
                      <p className="font-display text-base font-extrabold">{busy ? 'Creating your QR code…' : 'Your QR code goes here'}</p>
                      <p className="mt-1 text-sm text-[#615471]">{busy ? 'This will only take a moment.' : 'Generate a code to see it in this space.'}</p>
                    </div>
                  </>
                )}
              </div>

              {result && (
                <div className="mt-3 space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <a className={`${PRIMARY} grow`} href={result.png} download="qrify-code.png"><Download size={17} aria-hidden="true" /> Download QR Code</a>
                    <button type="button" className={`${SECONDARY} grow`} onClick={copyContent}><Copy size={16} aria-hidden="true" /> Copy Content</button>
                    <button type="button" className={`${SECONDARY} grow`} onClick={clear}><Trash2 size={16} aria-hidden="true" /> Clear</button>
                  </div>
                  <p role="status" className="text-sm text-[#544269] empty:hidden">{notice && <><Check size={15} aria-hidden="true" className={notice.startsWith('Content copied') ? 'mr-1 inline' : 'hidden'} />{notice}</>}</p>
                </div>
              )}
            </section>
          </section>

          <section id="features" aria-label="Features" className="mt-6 grid scroll-mt-5 gap-4 rounded-[20px] border border-[#e9e0f5] bg-white/60 p-4 sm:grid-cols-3 sm:divide-x sm:divide-[#e9e0f5] sm:gap-0 sm:px-3 sm:py-4">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-center gap-3 px-1 sm:px-3 lg:px-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-[11px] bg-[#efe5ff] text-[#6d36ce]"><Icon size={19} aria-hidden="true" /></span>
                <div>
                  <h2 className="font-display text-sm font-extrabold">{title}</h2>
                  <p className="mt-0.5 text-sm leading-snug text-[#615471]">{description}</p>
                </div>
              </div>
            ))}
          </section>
        </div>
      </main>

      <footer id="about" aria-label="About QRify" className="border-t border-[#eae2f5] bg-white">
        <div className="mx-auto flex max-w-[1184px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-3 text-sm text-[#615471] sm:px-8">
          <p className="inline-flex min-h-11 flex-wrap items-center gap-1.5">
            Made with <Heart size={15} className="fill-[#e9d8ff] text-[#733ecb]" aria-label="love" role="img" />
            <span aria-hidden="true" className="mx-1 text-[#897798]">|</span>
            <span className="font-bold text-[#433251]">QRify 2026</span>
          </p>
          <p>QRify is a free, browser-based tool for creating shareable QR codes.</p>
        </div>
      </footer>
    </div>
  )
}
