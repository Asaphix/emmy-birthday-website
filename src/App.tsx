import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowLeft, ArrowRight, Copy, LockKeyhole, Menu, Music2, Pause,
  Play, Printer, Volume2, VolumeX, X
} from 'lucide-react'
import './App.css'

const birthday = new Date(2026, 10, 28)
const dayAfterBirthday = new Date(2026, 10, 29)
const wishes = [
  ['HAPPINESS', 'May joy find you in the ordinary moments and the extraordinary ones.'],
  ['GROWTH', 'May every season help you understand yourself with more confidence.'],
  ['WISDOM', 'May curiosity become one of your greatest forms of courage.'],
  ['SUCCESS', 'May the things you work for meet the person you are becoming.'],
  ['ADVENTURE', 'May the next chapter contain beautiful surprises and new horizons.'],
  ['FRIENDSHIP', 'May you keep the people who make life feel generous and true.'],
  ['PEACE', 'May your future feel spacious, calm and entirely yours.'],
  ['CREATIVITY', 'May your imagination keep finding new ways to become real.'],
]
const constellationWishes = [
  'May happiness find you in unexpected places.',
  'May your curiosity always lead you somewhere beautiful.',
  'May wisdom accompany every new chapter.',
  'May your dreams keep becoming possibilities.',
  'May you always find reasons to appreciate the journey.',
  'May meaningful friendships enrich your experiences.',
  'May your creativity never run out of inspiration.',
  'May the future surprise you beautifully.',
]
const generatorWishes = [
  'May ordinary days leave room for extraordinary joy.',
  'May every new skill remind you how much you can do.',
  'May your ideas find the courage to become real.',
  'May you meet good opportunities with a curious mind.',
  'May the people around you make laughter easy.',
  'May confidence grow every time you try something new.',
  'May peaceful moments keep you grounded through busy days.',
  'May success feel meaningful because the journey did too.',
  'May every kind choice return to you in unexpected ways.',
  'May your imagination always have somewhere to wander.',
  'May this year bring friendships that feel like sunshine.',
  'May you be proud of every small step forward.',
  'May new places, books and ideas keep you curious.',
  'May you find joy in creating things only you could imagine.',
  'May the next chapter be generous with beautiful surprises.',
  'May you always have the courage to ask the questions that matter to you.',
  'May good ideas find you when you least expect them.',
  'May every season bring something new to learn and something good to celebrate.',
  'May you find the confidence to take up space and the patience to grow.',
  'May laughter make even the ordinary moments feel special.',
]
const friendshipQuotes = [
  'The best friendships do not demand perfection; they make room for authenticity.',
  'Some people make ordinary moments worth remembering.',
  'A genuine friend is not measured by the number of conversations, but by the sincerity behind them.',
  "Friendship is one of life's quiet reminders that we do not have to experience everything alone.",
  "The beautiful thing about friendship is that it gives ordinary days extraordinary meaning.",
  'May we never become too busy for the conversations that once made us forget the time.',
  'Distance may change routines, but genuine appreciation does not need constant reminders.',
  "Some of life's finest memories begin with the simplest conversations.",
  'A good friendship leaves room for laughter, honesty, growth and individuality.',
  'The rarest connections are those in which people can simply be themselves.',
]
const musicNotes = [
  'A little room for joy.',
  'Let the good moments linger.',
  'Here is to finding your own rhythm.',
  'May the next page surprise you.',
  'Keep a little wonder close.',
  'Some days deserve their own soundtrack.',
  'More laughter, at your own pace.',
  'A bright thought for the road ahead.',
]
const emotionalParagraphs = [
  'Some people may never fully realise how much brightness they bring into ordinary moments. Sometimes, a simple conversation, a shared laugh or someone’s presence is enough to make an otherwise ordinary day feel a little different.',
  'I hope life is gentle with you, that your dreams find room to grow and that you never forget how deserving you are of beautiful things.',
  'And wherever life takes us, I hope the friendship remains something we can always look back on with a smile.',
]

function formatTime(seconds: number): string {
  const safeSeconds = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0
  return `${Math.floor(safeSeconds / 60)}:${String(safeSeconds % 60).padStart(2, '0')}`
}
const timelineSteps = [
  ['NOW', 'A new chapter begins.'],
  ['AHEAD', 'New things to discover.'],
  ['IN PROGRESS', 'New skills to explore.'],
  ['OPEN DOOR', 'New opportunities to embrace.'],
  ['NEXT', 'New memories to create.'],
]
const littleThings = [
  ['APPRECIATION', 'Your presence can make an ordinary day feel a little brighter.'],
  ['LAUGHTER', 'May you always find people who make it easy to laugh.'],
  ['ENCOURAGEMENT', 'You are allowed to learn as you go; progress does not need to be perfect.'],
  ['KEEP SHINING', 'There is room in the world for the things only you can bring to it.'],
  ['THE FUTURE', 'May the next year offer new doors, good questions and kind surprises.'],
  ['KINDNESS', 'Small acts of kindness have a way of travelling further than we expect.'],
  ['BEING YOU', 'Your own way of seeing things is worth keeping.'],
  ['FRIENDSHIP', 'I hope we keep sharing laughter and good conversations for a long time.'],
]
const chapterCards = [
  ['NEW BEGINNINGS', 'You do not need to have every next step figured out to begin.'],
  ['NEW DISCOVERIES', 'Stay curious about the places, ideas and skills still waiting for you.'],
  ['NEW OPPORTUNITIES', 'Some doors appear quietly; give yourself the confidence to notice them.'],
  ['NEW LESSONS', 'Every attempt can teach you something, even when it changes your plans.'],
  ['NEW ADVENTURES', 'Leave room for the unexpected and take the moments at your own pace.'],
  ['NEW POSSIBILITIES', 'The story ahead is unwritten, and there is space for your own ideas.'],
]
const commandResponses: Record<string, string> = {
  HELP: 'AVAILABLE COMMANDS: HELP · ABOUT · CHAPTER16 · FRIENDSHIP · SURPRISE · ASAPHIX',
  ABOUT: 'A tiny birthday experience, made with care, curiosity and a little too much coding enthusiasm.',
  CHAPTER16: 'CHAPTER 16 STATUS: OPEN. NEXT PAGE: YOURS TO WRITE.',
  FRIENDSHIP: 'FRIENDSHIP MODULE: MAY THE LAUGHTER AND GOOD CONVERSATIONS CONTINUE.',
  SURPRISE: 'SURPRISE: YOU ARE APPRECIATED. THAT IS THE WHOLE SECRET.',
  ASAPHIX: 'ASAPHIX: WHERE CODE MEETS CREATIVITY.',
}
const quotes = [
  ['Are you a plot twist?', 'Because the ordinary became interesting.'],
  ['Is your birthday a national event?', 'Because the calendar deserves a little attention.'],
  ['Are you an algorithm?', 'Somehow, you keep appearing in the most interesting parts of the equation.'],
  ['Some people have good timing.', 'You apparently have excellent calendar placement.'],
  ['Not every beautiful connection needs an explanation.', 'Sometimes appreciation is enough, and that is already something beautiful.'],
]
const galleryImages = [
  { src: '/images/emmy/photo-01.jpg', alt: 'Emmy smiling softly in a grey hooded top' },
  { src: '/images/emmy/photo-02.jpg', alt: 'Emmy in a warm portrait with pink lighting' },
  { src: '/images/emmy/photo-03.jpg', alt: 'Emmy posing in a dramatic black, white and blue portrait' },
]

const reveal = {
  hidden: { opacity: 0, y: 28, filter: 'blur(7px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

const revealX = {
  hidden: { opacity: 0, x: -24, filter: 'blur(5px)' },
  visible: { opacity: 1, x: 0, filter: 'blur(0px)' },
}

type Countdown = { days: number; hours: number; minutes: number; seconds: number }

function getCountdown(): Countdown {
  const remaining = Math.max(0, birthday.getTime() - Date.now())
  return {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining / 3600000) % 24),
    minutes: Math.floor((remaining / 60000) % 60),
    seconds: Math.floor((remaining / 1000) % 60),
  }
}

function App() {
  const reducedMotion = useReducedMotion()
  const [gateOpen, setGateOpen] = useState(false)
  const [flowerWelcomeOpen, setFlowerWelcomeOpen] = useState(false)
  const [entered, setEntered] = useState(false)
  const [phrase, setPhrase] = useState('')
  const [error, setError] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [countdown, setCountdown] = useState(getCountdown)
  const [birthdayHasPassed, setBirthdayHasPassed] = useState(false)
  const [envelopeOpen, setEnvelopeOpen] = useState(false)
  const [finalOpen, setFinalOpen] = useState(false)
  const [activeQuote, setActiveQuote] = useState<number | null>(null)
  const [friendshipQuote, setFriendshipQuote] = useState(0)
  const [friendshipQuoteStatus, setFriendshipQuoteStatus] = useState('')
  const [lastFriendshipQuote, setLastFriendshipQuote] = useState(0)
  const [musicNotesVisible, setMusicNotesVisible] = useState(true)
  const [musicExpanded, setMusicExpanded] = useState(false)
  const [musicTime, setMusicTime] = useState(0)
  const [musicDuration, setMusicDuration] = useState(0)
  const [musicError, setMusicError] = useState('')
  const [audioReactive, setAudioReactive] = useState(true)
  const [memoryMode, setMemoryMode] = useState(false)
  const [noteOpen, setNoteOpen] = useState(false)
  const [noteReplayKey, setNoteReplayKey] = useState(0)
  const [theme, setTheme] = useState<'midnight' | 'champagne' | 'obsidian'>('midnight')
  const [discoveredStars, setDiscoveredStars] = useState<number[]>([])
  const [selectedStar, setSelectedStar] = useState<number | null>(null)
  const [letterModalOpen, setLetterModalOpen] = useState(false)
  const [runStatus, setRunStatus] = useState(false)
  const [runComplete, setRunComplete] = useState(false)
  const [exeBooted, setExeBooted] = useState(false)
  const [exeWindow, setExeWindow] = useState<'ideas' | 'messages' | null>(null)
  const [exeNotice, setExeNotice] = useState('')
  const [generatedWish, setGeneratedWish] = useState<number | null>(null)
  const [lastGeneratedWish, setLastGeneratedWish] = useState<number | null>(null)
  const [revealedLittleThings, setRevealedLittleThings] = useState<number[]>([])
  const [activeChapter, setActiveChapter] = useState(0)
  const [goldenMomentOpen, setGoldenMomentOpen] = useState(false)
  const [goldenMomentKey, setGoldenMomentKey] = useState(0)
  const [commandOpen, setCommandOpen] = useState(false)
  const [commandClicks, setCommandClicks] = useState(0)
  const [commandText, setCommandText] = useState('')
  const [commandResponse, setCommandResponse] = useState('TYPE HELP OR CHOOSE A COMMAND.')
  const [celebrationOpen, setCelebrationOpen] = useState(false)
  const [cardOpen, setCardOpen] = useState(false)
  const [vaultOpen, setVaultOpen] = useState(false)
  const [vaultAnswer, setVaultAnswer] = useState('')
  const [vaultError, setVaultError] = useState('')
  const [vaultUnlocked, setVaultUnlocked] = useState(false)
  const [vaultMessages, setVaultMessages] = useState<number[]>([])
  const [gallerySlideshow, setGallerySlideshow] = useState(false)
  const [musicVolume, setMusicVolume] = useState(0.38)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showTop, setShowTop] = useState(false)
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [musicReady, setMusicReady] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [musicBlocked, setMusicBlocked] = useState(false)
  const fadeFrameRef = useRef<number | null>(null)
  const visualizerFrameRef = useRef<number | null>(null)
  const visualizerLastUpdateRef = useRef(0)
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const frequencyDataRef = useRef<Uint8Array<ArrayBuffer> | null>(null)
  const musicVisualizerRef = useRef<HTMLDivElement>(null)
  const controllerVisualizerRef = useRef<HTMLDivElement>(null)
  const hasFadedInRef = useRef(false)
  const targetVolume = musicVolume
  const audioRef = useRef<HTMLAudioElement>(null)

  const fadeInMusic = (audio: HTMLAudioElement) => {
    if (fadeFrameRef.current !== null) window.cancelAnimationFrame(fadeFrameRef.current)
    const startVolume = 0
    const duration = 6000
    let startTime: number | null = null
    audio.volume = 0

    const frame = (now: number) => {
      if (startTime === null) startTime = now
      const progress = Math.max(0, Math.min(1, (now - startTime) / duration))
      const eased = 1 - Math.pow(1 - progress, 3)
      audio.volume = muted ? 0 : startVolume + (targetVolume - startVolume) * eased
      if (progress < 1) {
        fadeFrameRef.current = window.requestAnimationFrame(frame)
      } else {
        fadeFrameRef.current = null
        hasFadedInRef.current = true
      }
    }
    fadeFrameRef.current = window.requestAnimationFrame(frame)
  }

  const prepareAudioVisualizer = async (audio: HTMLAudioElement) => {
    try {
      if (!audioContextRef.current) {
        const context = new window.AudioContext()
        const analyser = context.createAnalyser()
        analyser.fftSize = 64
        analyser.smoothingTimeConstant = 0.82
        const source = context.createMediaElementSource(audio)
        source.connect(analyser)
        analyser.connect(context.destination)
        audioContextRef.current = context
        analyserRef.current = analyser
        frequencyDataRef.current = new Uint8Array(analyser.frequencyBinCount)
      }
      if (audioContextRef.current.state === 'suspended') await audioContextRef.current.resume()
      setAudioReactive(true)
    } catch {
      setAudioReactive(false)
    }
  }

  const startVisualizer = (audio: HTMLAudioElement) => {
    if (!analyserRef.current || !frequencyDataRef.current || visualizerFrameRef.current !== null) return
    const update = (now: number) => {
      if (audio.paused) {
        visualizerFrameRef.current = null
        return
      }
      if (now - visualizerLastUpdateRef.current >= 90) {
        const analyser = analyserRef.current
        const frequencies = frequencyDataRef.current
        if (analyser && frequencies) {
          analyser.getByteFrequencyData(frequencies)
          const bars = musicVisualizerRef.current?.children
          const controllerBars = controllerVisualizerRef.current?.children
          for (let index = 0; index < frequencies.length; index += 1) {
            const level = Math.max(0.08, frequencies[Math.min(frequencies.length - 1, Math.floor(index * frequencies.length / 24))] / 255)
            bars?.[index]?.setAttribute('style', `--bar-level:${level}`)
            if (index < 8) {
              const controllerLevel = Math.max(0.08, frequencies[Math.min(frequencies.length - 1, Math.floor(index * frequencies.length / 8))] / 255)
              controllerBars?.[index]?.setAttribute('style', `--bar-level:${controllerLevel}`)
            }
          }
        }
        visualizerLastUpdateRef.current = now
      }
      visualizerFrameRef.current = window.requestAnimationFrame(update)
    }
    visualizerFrameRef.current = window.requestAnimationFrame(update)
  }

  useEffect(() => () => {
    if (fadeFrameRef.current !== null) window.cancelAnimationFrame(fadeFrameRef.current)
    if (visualizerFrameRef.current !== null) window.cancelAnimationFrame(visualizerFrameRef.current)
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') void audioContextRef.current.close()
  }, [])

  useEffect(() => {
    const updateCountdown = () => {
      setCountdown(getCountdown())
      setBirthdayHasPassed(Date.now() >= dayAfterBirthday.getTime())
    }
    updateCountdown()
    const timer = window.setInterval(updateCountdown, 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id)
    }, { rootMargin: '-35% 0px -55%' })
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [entered])

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0)
      setShowTop(window.scrollY > window.innerHeight * 0.75)
    }
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll)
    return () => {
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
    }
  }, [entered])

  useEffect(() => {
    if (!runStatus) return
    const timer = window.setTimeout(() => {
      setRunStatus(false)
      setRunComplete(true)
    }, reducedMotion ? 50 : 1900)
    return () => window.clearTimeout(timer)
  }, [runStatus, reducedMotion])

  useEffect(() => {
    if (!entered) return
    const timer = window.setTimeout(() => setExeBooted(true), reducedMotion ? 0 : 950)
    return () => window.clearTimeout(timer)
  }, [entered, reducedMotion])

  useEffect(() => {
    if (!goldenMomentOpen) return
    const timer = window.setTimeout(() => setGoldenMomentOpen(false), reducedMotion ? 6000 : 8200)
    return () => window.clearTimeout(timer)
  }, [goldenMomentOpen, goldenMomentKey, reducedMotion])

  useEffect(() => {
    if (!commandClicks) return
    const timer = window.setTimeout(() => setCommandClicks(0), 1800)
    return () => window.clearTimeout(timer)
  }, [commandClicks])

  useEffect(() => {
    if (!goldenMomentOpen && !commandOpen && !noteOpen && !flowerWelcomeOpen) return
    const previous = document.activeElement as HTMLElement | null
    const overlay = document.querySelector<HTMLElement>('.golden-moment-overlay, .command-overlay, .flower-welcome-overlay, .hidden-note-overlay')
    const focusable = overlay?.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled])')
    focusable?.[0]?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      previous?.focus()
    }
  }, [goldenMomentOpen, commandOpen, noteOpen, flowerWelcomeOpen])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onCanPlay = () => setMusicReady(true)
    const onTimeUpdate = () => setMusicTime(audio.currentTime)
    const onDurationChange = () => setMusicDuration(Number.isFinite(audio.duration) ? audio.duration : 0)
    const onAudioError = () => setMusicError('The music file could not be loaded. You can still enjoy the rest of the experience.')
    audio.addEventListener('canplay', onCanPlay)
    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('durationchange', onDurationChange)
    audio.addEventListener('loadedmetadata', onDurationChange)
    audio.addEventListener('error', onAudioError)
    if (audio.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) setMusicReady(true)
    onDurationChange()
    return () => {
      audio.removeEventListener('canplay', onCanPlay)
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('durationchange', onDurationChange)
      audio.removeEventListener('loadedmetadata', onDurationChange)
      audio.removeEventListener('error', onAudioError)
    }
  }, [])

  useEffect(() => {
    if (!galleryOpen) return
    const previous = document.activeElement as HTMLElement
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setGalleryOpen(false)
        setGallerySlideshow(false)
        setMemoryMode(false)
      }
      if (event.key === 'ArrowLeft') setGalleryIndex((value) => (value - 1 + galleryImages.length) % galleryImages.length)
      if (event.key === 'ArrowRight') setGalleryIndex((value) => (value + 1) % galleryImages.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      previous?.focus()
    }
  }, [galleryOpen])

  useEffect(() => {
    const modalOpen = galleryOpen || letterModalOpen || celebrationOpen || cardOpen || vaultOpen || goldenMomentOpen || commandOpen || noteOpen || flowerWelcomeOpen
    if (!modalOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [galleryOpen, letterModalOpen, celebrationOpen, cardOpen, vaultOpen, goldenMomentOpen, commandOpen, noteOpen, flowerWelcomeOpen])

  useEffect(() => {
    if (!letterModalOpen && !celebrationOpen && !cardOpen && !vaultOpen && !goldenMomentOpen && !commandOpen && !noteOpen && !flowerWelcomeOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLetterModalOpen(false)
        setCelebrationOpen(false)
        setCardOpen(false)
        setVaultOpen(false)
        setGoldenMomentOpen(false)
        setCommandOpen(false)
        setNoteOpen(false)
        if (entered) setFlowerWelcomeOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [letterModalOpen, celebrationOpen, cardOpen, vaultOpen, goldenMomentOpen, commandOpen, noteOpen, flowerWelcomeOpen, entered])

  useEffect(() => {
    if (!galleryOpen || !gallerySlideshow) return
    const timer = window.setInterval(() => {
      setGalleryIndex((index) => (index + 1) % galleryImages.length)
    }, 3500)
    return () => window.clearInterval(timer)
  }, [galleryOpen, gallerySlideshow])

  const unlock = () => {
    const normalizedPhrase = phrase.trim().replace(/\s+/g, ' ').toLowerCase()
    if (normalizedPhrase !== 'hbd emmy') {
      setError("Almost there, fellow explorer. That isn't quite the right key.")
      return
    }
    setError('')
    setGateOpen(true)
    setFlowerWelcomeOpen(true)
  }

  const continueExperience = () => {
    setEntered(true)
    setFlowerWelcomeOpen(false)
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const greeting = new SpeechSynthesisUtterance('Welcome, Emmy.')
      greeting.rate = 0.88
      greeting.pitch = 1.08
      window.speechSynthesis.speak(greeting)
    }
    void startMusic()
  }

  const startMusic = async () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      const needsPlayback = audio.paused
      if (!hasFadedInRef.current && needsPlayback) audio.volume = 0
      const playback = needsPlayback ? audio.play() : Promise.resolve()
      await prepareAudioVisualizer(audio)
      await playback
      setPlaying(true)
      setMusicBlocked(false)
      setMusicError('')
      if (!hasFadedInRef.current && needsPlayback) fadeInMusic(audio)
      startVisualizer(audio)
    } catch {
      setPlaying(false)
      setMusicBlocked(true)
      setMusicError('Music is unavailable right now. Use the play control to try again.')
    }
  }

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
      if (fadeFrameRef.current !== null) {
        window.cancelAnimationFrame(fadeFrameRef.current)
        fadeFrameRef.current = null
      }
      if (visualizerFrameRef.current !== null) {
        window.cancelAnimationFrame(visualizerFrameRef.current)
        visualizerFrameRef.current = null
      }
    } else {
      await startMusic()
    }
  }

  const toggleMute = () => {
    if (!audioRef.current) return
    const nextMuted = !muted
    audioRef.current.muted = nextMuted
    if (!nextMuted && hasFadedInRef.current) audioRef.current.volume = musicVolume
    setMuted(nextMuted)
  }

  const discoverStar = (index: number) => {
    setSelectedStar(index)
    setDiscoveredStars((found) => found.includes(index) ? found : [...found, index])
  }

  const generateWish = () => {
    const candidates = generatorWishes.map((_, index) => index).filter((index) => index !== lastGeneratedWish)
    const next = candidates[Math.floor(Math.random() * candidates.length)]
    setLastGeneratedWish(next)
    setGeneratedWish(next)
  }

  const generateFriendshipQuote = () => {
    const candidates = friendshipQuotes.map((_, index) => index).filter((index) => index !== lastFriendshipQuote)
    const next = candidates[Math.floor(Math.random() * candidates.length)]
    setFriendshipQuote(next)
    setLastFriendshipQuote(next)
    setFriendshipQuoteStatus('')
  }

  const copyFriendshipQuote = async (quote: string) => {
    try {
      await navigator.clipboard.writeText(`“${quote}”`)
      setFriendshipQuoteStatus('QUOTE COPIED')
    } catch {
      setFriendshipQuoteStatus('COPY IS NOT AVAILABLE IN THIS BROWSER. YOU CAN SELECT THE QUOTE TO COPY IT.')
    }
  }

  const startMemoryMode = () => {
    setMemoryMode(true)
    setGallerySlideshow(true)
    setGalleryOpen(true)
    void startMusic()
  }

  const closeGallery = () => {
    setGalleryOpen(false)
    setGallerySlideshow(false)
    setMemoryMode(false)
  }

  const seekMusic = (seconds: number) => {
    const audio = audioRef.current
    if (!audio || !Number.isFinite(audio.duration)) return
    audio.currentTime = Math.max(0, Math.min(seconds, audio.duration))
    setMusicTime(audio.currentTime)
  }

  const runBirthdayCheck = () => {
    setRunComplete(false)
    setRunStatus(true)
  }

  const openCelebration = () => {
    setCelebrationOpen(true)
    const audio = audioRef.current
    if (audio && playing && !muted) audio.volume = Math.min(audio.volume + 0.06, 0.44)
  }

  const submitVaultAnswer = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (vaultAnswer.trim() !== '16') {
      setVaultError('Not quite. Try adding eight and eight.')
      return
    }
    setVaultError('')
    setVaultUnlocked(true)
  }

  const revealVaultMessage = (index: number) => {
    setVaultMessages((messages) => messages.includes(index) ? messages : [...messages, index])
  }

  const toggleLittleThing = (index: number) => {
    setRevealedLittleThings((revealed) => revealed.includes(index)
      ? revealed.filter((item) => item !== index)
      : [...revealed, index])
  }

  const playGoldenMoment = () => {
    setGoldenMomentKey((key) => key + 1)
    setGoldenMomentOpen(true)
  }

  const discoverCommandConsole = () => {
    const next = commandClicks + 1
    if (next >= 5) {
      setCommandOpen(true)
      setCommandResponse(commandResponses.HELP)
      setCommandClicks(0)
      return
    }
    setCommandClicks(next)
  }

  const runCommand = (command: string) => {
    const normalized = command.trim().toUpperCase()
    setCommandResponse(commandResponses[normalized] ?? 'COMMAND NOT FOUND. TRY HELP TO SEE THE AVAILABLE OPTIONS.')
    setCommandText('')
  }

  const updateMusicVolume = (value: number) => {
    setMusicVolume(value)
    if (fadeFrameRef.current !== null) {
      window.cancelAnimationFrame(fadeFrameRef.current)
      fadeFrameRef.current = null
      hasFadedInRef.current = true
    }
    if (audioRef.current && !muted) audioRef.current.volume = value
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
    setMenuOpen(false)
  }

  const countdownReached = countdown.days === 0 && countdown.hours === 0 && countdown.minutes === 0 && countdown.seconds === 0
  const nav = [
    ['home', 'HOME'], ['chapter', 'THE LETTER'], ['music', 'MUSIC'],
    ['emotional-note', 'A NOTE'], ['friendship', 'FRIENDSHIP'], ['wishes', 'WISHES'],
    ['little-things', 'LITTLE THINGS'], ['discoveries', 'DISCOVERIES'],
    ['chapter16', 'CHAPTER 16'], ['gallery', 'ARCHIVE'], ['surprise', 'SURPRISE'],
    ['closing', 'CLOSING'],
  ]

  return (
    <MotionConfig reducedMotion="user">
      <audio ref={audioRef} src="/audio/birthday-instrumental.mp3" loop preload="metadata" playsInline />

      <AnimatePresence>
        {!entered && !gateOpen && (
          <motion.div className="gate-screen" initial={{ opacity: 1 }} exit={{ opacity: 0, pointerEvents: 'none' }} transition={{ duration: 0.55 }}>
            <div className="stars" />
            <motion.div className="gate-panel" animate={gateOpen ? { scale: 1.08, opacity: 0, filter: 'blur(18px)' } : {}}>
              <p className="gate-wordmark">ASAPHIX <span>— A LITTLE CREATION BY ASAPH —</span></p>
              <p className="eyebrow">ACCESS REQUEST · 28.11.2026</p>
              <h1>A LITTLE SOMETHING<br />FOR YOU.</h1>
              <p className="gate-copy">An experience has been created to celebrate a rather special occasion.</p>
              <form onSubmit={(event) => { event.preventDefault(); unlock() }}>
                <label htmlFor="access">ENTER YOUR LITTLE BIRTHDAY KEY.</label>
                <div className="access-row">
                  <LockKeyhole size={17} aria-hidden="true" />
                  <input
                    id="access" value={phrase} onChange={(event) => setPhrase(event.target.value)}
                    placeholder="HBD EMMY" autoComplete="off"
                    aria-describedby={error ? 'access-error' : undefined}
                  />
                </div>
                {error && <p id="access-error" className="error" role="alert">{error}</p>}
                <button className="primary-button" type="submit">UNLOCK MY EXPERIENCE <ArrowRight size={16} /></button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {flowerWelcomeOpen && (
          <motion.div className="flower-welcome-overlay" role="dialog" aria-modal="true" aria-label="A flower for Emmy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flower-welcome-glow" aria-hidden="true" />
            <div className="flower-welcome-particles" aria-hidden="true">
              {Array.from({ length: 14 }, (_, index) => <i key={index} style={{ left: `${(index * 37 + 11) % 100}%`, animationDelay: `${(index % 7) * .28}s` }}>✦</i>)}
            </div>
            <motion.div className="flower-welcome-content" initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: reducedMotion ? 0 : .7 }}>
              <p className="eyebrow">A LITTLE WELCOME FROM ASAPHIX</p>
              <svg className="welcome-flower" viewBox="0 0 240 300" role="img" aria-label="An ivory and champagne-gold flower unfolding">
                <defs>
                  <radialGradient id="flower-petal" cx="38%" cy="28%">
                    <stop offset="0%" stopColor="#fffdf5" />
                    <stop offset="72%" stopColor="#f5f0e6" />
                    <stop offset="100%" stopColor="#d6b779" />
                  </radialGradient>
                  <radialGradient id="flower-center">
                    <stop offset="0%" stopColor="#f5e1a8" />
                    <stop offset="100%" stopColor="#a88b54" />
                  </radialGradient>
                </defs>
                <motion.path className="flower-stem" d="M120 144 C116 190 135 222 119 286" initial={{ pathLength: reducedMotion ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: reducedMotion ? 0 : 1.1, delay: .5 }} />
                <path className="flower-leaf" d="M126 229 C149 202 175 206 178 207 C169 229 149 241 126 237" />
                <g transform="translate(0 6)">
                  {Array.from({ length: 8 }, (_, index) => (
                    <g key={index} transform={`rotate(${index * 45} 120 124)`}>
                      <motion.ellipse cx="120" cy="82" rx="19" ry="43" fill="url(#flower-petal)" initial={{ opacity: 0, scale: reducedMotion ? 1 : .15, y: 13 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : .72, delay: reducedMotion ? 0 : .45 + index * .16, ease: [.16, 1, .3, 1] }} />
                    </g>
                  ))}
                </g>
                <motion.circle cx="120" cy="130" r="17" fill="url(#flower-center)" initial={{ opacity: 0, scale: .2 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: reducedMotion ? 0 : 1.8, duration: .45 }} />
              </svg>
              <motion.h1 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reducedMotion ? 0 : 2.05 }}>You deserve it.</motion.h1>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reducedMotion ? .15 : 2.7 }}>A little flower for someone worth celebrating.</motion.p>
              <div className="flower-welcome-actions">
                <button className="primary-button" onClick={continueExperience}>ENTER YOUR EXPERIENCE <ArrowRight size={16} /></button>
                <button className="flower-skip" onClick={continueExperience}>SKIP INTRO</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {entered && (
        <div className={`experience theme-${theme}`}>
          <div className="ambient-scene" aria-hidden="true" style={{ transform: `translate3d(0, ${-scrollProgress * 0.08}px, 0)` }}>
            {Array.from({ length: 20 }, (_, index) => (
              <i
                key={index}
                className="ambient-particle"
                style={{
                  left: `${(index * 47 + 9) % 100}%`,
                  top: `${(index * 61 + 5) % 100}%`,
                  animationDelay: `${(index % 9) * -1.7}s`,
                  animationDuration: `${18 + (index % 7) * 3}s`,
                }}
              />
            ))}
          </div>
          <div className="scroll-progress" aria-hidden="true" style={{ transform: `scaleX(${scrollProgress / 100})` }} />
          <header className="nav-shell">
            <button className="brand" onClick={() => scrollTo('home')} aria-label="Go to home">EMMY<span>16</span></button>
            <nav className={menuOpen ? 'nav-open' : ''} aria-label="Main navigation">
              {nav.map(([id, label]) => (
                <button key={id} className={activeSection === id ? 'active' : ''} onClick={() => scrollTo(id)}>{label}</button>
              ))}
            </nav>
            <button className="menu-button" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-label="Toggle navigation">
              {menuOpen ? <X /> : <Menu />}
            </button>
          </header>

          <main>
            <section id="home" className="hero-section">
              <div className="hero-orb" />
              <div className="hero-grid">
                <motion.div className="hero-copy" initial="hidden" animate="visible" transition={{ staggerChildren: 0.13 }}>
                  <motion.p className="eyebrow" variants={revealX} transition={{ duration: 0.7 }}>28 NOVEMBER 2026 · CHAPTER OPENING</motion.p>
                  <motion.h1 variants={reveal} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}><span>CHAPTER</span> 16.</motion.h1>
                  <motion.h2 variants={reveal} transition={{ duration: 0.85 }}><span>THE NEXT CHAPTER</span><br />LOOKS BEAUTIFUL.</motion.h2>
                  <motion.p className="hero-lead" variants={reveal} transition={{ duration: 0.8 }}>Some birthdays mark another year. Others introduce an entirely new chapter.</motion.p>
                </motion.div>

                <motion.div className="portrait-frame image-reveal" initial={{ clipPath: 'inset(100% 0 0 0)', opacity: 0, scale: 1.04 }} animate={{ clipPath: 'inset(0% 0 0 0)', opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}>
                  <motion.img className="hero-portrait" src="/images/emmy/photo-01.jpg" alt="Portrait of Emmy" initial={{ scale: 1.06, filter: 'blur(8px)' }} animate={{ scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1.8, delay: 0.2 }} />
                  <div className="portrait-caption"><span>THE NEXT CHAPTER</span><strong>16</strong></div>
                </motion.div>
              </div>

              <div className="countdown" aria-live="polite">
                {countdownReached ? (
                  <p className="celebration">
                    {birthdayHasPassed
                      ? 'HAPPY 16TH BIRTHDAY, EMMY — I HOPE YOUR DAY WAS BEAUTIFUL.'
                      : 'THE CHAPTER IS HERE — HAPPY SIXTEENTH, EMMY.'}
                  </p>
                ) : (
                  Object.entries(countdown).map(([label, value]) => (
                    <div key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>
                  ))
                )}
              </div>
              <button className="golden-moment-trigger" onClick={playGoldenMoment}>
                EXPERIENCE THE ASAPHIX GOLDEN MOMENT <span aria-hidden="true">✦</span>
              </button>
              <button className="scroll-cue" onClick={() => scrollTo('chapter')} aria-label="Continue to next section"><span /><small>DISCOVER</small></button>
            </section>

            <section id="chapter" className="letter-section">
              <motion.div className="chapter-mark" initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.2 }}>16</motion.div>
              <motion.article className="letter" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.22 }} transition={{ staggerChildren: 0.12 }}>
                <motion.p className="eyebrow" variants={revealX}>A LITTLE ABOUT THIS CREATION</motion.p>
                <motion.h2 variants={reveal} transition={{ duration: 0.9 }}>A birthday is not just<br />the passing of time.</motion.h2>
                <motion.p variants={reveal}>Happy 16th birthday, Emmy! Sixteen already? Time is clearly moving faster than some of us expected.</motion.p>
                <motion.p variants={reveal}>I hope this new chapter brings beautiful opportunities, genuine happiness, unexpected adventures and countless reasons to smile. Keep being your wonderfully interesting self; never underestimate what kindness, a good sense of humour and your unique personality can do.</motion.p>
                <motion.p variants={reveal}>Creating an entire website for your birthday turned out to be quite the project. Some people deserve more than a quick birthday text—and my fellow vibecoder should occasionally see what happens when creativity meets a little too much coding enthusiasm.</motion.p>
                <motion.p variants={reveal}>May you keep discovering new things, growing into your potential and collecting moments worth remembering. I hope we stay best friends, keep sharing laughter and never run out of interesting conversations.</motion.p>
                <motion.p variants={reveal}>Enjoy your day, Emmy. You deserve a beautiful one.</motion.p>
                <motion.p className="signature" variants={reveal}>With appreciation,<br /><strong>Asaph</strong></motion.p>
              </motion.article>

              <motion.aside className="vibecoder-card" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <p className="eyebrow">TO MY FELLOW VIBECODER</p>
                <div className="status-lines">
                  <div><span>USER</span><strong>EMMY</strong></div>
                  <div><span>AGE</span><strong>16</strong></div>
                  <div><span>STATUS</span><strong>LEVEL UP</strong></div>
                  <div><span>CREATIVITY</span><strong>UNLIMITED</strong></div>
                  <div><span>NEXT CHAPTER</span><strong>LOADING...</strong></div>
                </div>
                <p>May your ideas keep evolving, your curiosity stay unlimited, and your creativity never run out of battery.</p>
              </motion.aside>
            </section>

            <section id="music" className="music-section">
              <div className="music-section-heading">
                <p className="eyebrow">A LITTLE MUSIC FOR THE MOMENT</p>
                <h2>LET THE DAY<br /><em>FIND ITS RHYTHM.</em></h2>
                <p>The supplied instrumental track, paired with original notes written for this experience—not song lyrics.</p>
              </div>
              <div className="music-studio">
                <div className="music-studio-topline">
                  <span><Music2 size={16} /> EMMY · CHAPTER 16</span>
                  <span>{audioReactive ? 'LIVE AUDIO VISUALIZER' : 'AMBIENT VISUALIZER'}</span>
                </div>
                <div ref={musicVisualizerRef} className={`music-studio-visualizer${playing ? ' active' : ''}${audioReactive ? ' reactive' : ' ambient'}`} role="img" aria-label={audioReactive && playing ? 'Audio-reactive music visualizer' : 'Gentle music visualizer'}>
                  {Array.from({ length: 24 }, (_, index) => <i key={index} style={{ '--bar-level': .12 } as CSSProperties} />)}
                </div>
                <div className="music-studio-track">
                  <span>{formatTime(musicTime)}</span>
                  <input aria-label="Seek through the birthday music" type="range" min="0" max={musicDuration || 1} step=".1" value={Math.min(musicTime, musicDuration || 0)} onChange={(event) => seekMusic(Number(event.target.value))} disabled={!musicReady || !musicDuration} />
                  <span>{formatTime(musicDuration)}</span>
                </div>
                <div className="music-studio-controls">
                  <button className="music-studio-play" onClick={toggleMusic} aria-label={playing ? 'Pause music' : 'Play music'}>
                    {playing ? <Pause size={18} /> : <Play size={18} />}
                  </button>
                  <span>{playing ? 'NOW PLAYING' : musicReady ? 'READY WHEN YOU ARE' : 'LOADING YOUR MUSIC'}</span>
                  <button className="music-studio-toggle" onClick={() => setMusicNotesVisible((visible) => !visible)} aria-expanded={musicNotesVisible}>
                    {musicNotesVisible ? 'HIDE NOTES' : 'SHOW NOTES'}
                  </button>
                </div>
                {musicError && <p className="music-error" role="status">{musicError}</p>}
                <AnimatePresence mode="wait">
                  {musicNotesVisible && (
                    <motion.div key={Math.min(musicNotes.length - 1, Math.floor((musicTime / Math.max(musicDuration, 1)) * musicNotes.length))} className="music-poetic-note" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                      <span>A LITTLE ORIGINAL NOTE</span>
                      <p>{musicNotes[Math.min(musicNotes.length - 1, Math.floor((musicTime / Math.max(musicDuration, 1)) * musicNotes.length))]}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
                <details className="music-expanded">
                  <summary>EXPAND THE MUSIC EXPERIENCE</summary>
                  <p>These short original messages change with playback position. No song lyrics are displayed.</p>
                  <ol>
                    {musicNotes.map((note, index) => <li key={note} className={Math.min(musicNotes.length - 1, Math.floor((musicTime / Math.max(musicDuration, 1)) * musicNotes.length)) === index ? 'current' : ''}>{note}</li>)}
                  </ol>
                  <div className="theme-selector" aria-label="Experience theme">
                    <span>CHOOSE A MOOD</span>
                    {([
                      ['midnight', 'MIDNIGHT GOLD'],
                      ['champagne', 'CHAMPAGNE IVORY'],
                      ['obsidian', 'CINEMATIC OBSIDIAN'],
                    ] as const).map(([value, label]) => (
                      <button key={value} className={theme === value ? 'selected' : ''} onClick={() => setTheme(value)} aria-pressed={theme === value}>{label}</button>
                    ))}
                  </div>
                </details>
              </div>
            </section>

            <section id="emotional-note" className="emotional-section">
              <div className="emotional-light" aria-hidden="true" />
              <motion.div className="emotional-letter" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }} transition={{ staggerChildren: .3 }}>
                <motion.span className="emotional-quote-mark" variants={revealX} aria-hidden="true">“</motion.span>
                <motion.p className="eyebrow" variants={revealX}>A NOTE TO KEEP</motion.p>
                <motion.h2 variants={reveal}>Some things are best<br /><em>said simply.</em></motion.h2>
                {emotionalParagraphs.map((paragraph) => <motion.p className="emotional-paragraph" key={paragraph} variants={reveal}>{paragraph}</motion.p>)}
                <motion.p className="emotional-signoff" variants={reveal}>WITH APPRECIATION, ASAPH</motion.p>
              </motion.div>
            </section>

            <section id="wishes" className="wishes-section">
              <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} transition={{ staggerChildren: 0.12 }}>
                <motion.p className="eyebrow" variants={revealX}>LITTLE THINGS WORTH CELEBRATING</motion.p>
                <motion.h2 variants={reveal}>SIXTEEN. A NEW CHAPTER.<br /><em>INFINITE POSSIBILITIES.</em></motion.h2>
              </motion.div>
              <div className="wish-grid">
                {wishes.map(([title, text], index) => (
                  <motion.article key={title} initial={{ opacity: 0, y: 26, filter: 'blur(5px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, amount: 0.18 }} transition={{ delay: index * 0.06, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
                    <span>0{index + 1}</span><h3>{title}</h3><p>{text}</p>
                  </motion.article>
                ))}
              </div>
              <div className="quotes-row">
                {quotes.map(([title, text], index) => (
                  <button key={title} className={activeQuote === index ? 'quote-card active' : 'quote-card'} onClick={() => setActiveQuote(activeQuote === index ? null : index)}>
                    <span>“</span><h3>{title}</h3><p>{text}</p>
                  </button>
                ))}
              </div>
              <div className="daredevil">A little note: some adventures are best admired from a respectful distance. Nobody said I had to dare the devil.</div>
            </section>

            <section id="friendship" className="friendship-section">
              <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .3 }} transition={{ staggerChildren: .12 }}>
                <motion.p className="eyebrow" variants={revealX}>A FEW WORDS ABOUT SHOWING UP</motion.p>
                <motion.h2 variants={reveal}>THE ART OF<br /><em>GOOD FRIENDSHIP.</em></motion.h2>
              </motion.div>
              <div className="friendship-feature">
                <span className="friendship-quote-mark" aria-hidden="true">“</span>
                <AnimatePresence mode="wait">
                  <motion.blockquote key={friendshipQuote} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                    {friendshipQuotes[friendshipQuote]}
                  </motion.blockquote>
                </AnimatePresence>
                <div className="friendship-actions">
                  <button className="outline-button" onClick={generateFriendshipQuote}>ANOTHER THOUGHT <ArrowRight size={15} /></button>
                  <button className="outline-button" onClick={() => void copyFriendshipQuote(friendshipQuotes[friendshipQuote])}><Copy size={15} /> COPY QUOTE</button>
                </div>
                {friendshipQuoteStatus && <p className="friendship-copy-status" role="status">{friendshipQuoteStatus}</p>}
              </div>
              <div className="friendship-quote-grid">
                {friendshipQuotes.map((quote, index) => (
                  <button key={quote} className={friendshipQuote === index ? 'friendship-quote-card active' : 'friendship-quote-card'} onClick={() => { setFriendshipQuote(index); setFriendshipQuoteStatus('') }}>
                    <span>0{index + 1}</span><p>{quote}</p>
                  </button>
                ))}
              </div>
            </section>

            <section id="little-things" className="little-things-section">
              <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ staggerChildren: 0.12 }}>
                <motion.p className="eyebrow" variants={revealX}>A SMALL COLLECTION OF KIND WORDS</motion.p>
                <motion.h2 variants={reveal}>THE LITTLE THINGS<br /><em>THAT MAKE SOMEONE MEMORABLE.</em></motion.h2>
              </motion.div>
              <p className="little-things-intro">A few little reminders to open at your own pace.</p>
              <div className="little-things-grid">
                {littleThings.map(([title, message], index) => {
                  const isRevealed = revealedLittleThings.includes(index)
                  return (
                    <motion.button
                      key={title}
                      className={`little-thing-card${isRevealed ? ' revealed' : ''}`}
                      onClick={() => toggleLittleThing(index)}
                      aria-pressed={isRevealed}
                      aria-label={`${isRevealed ? 'Hide' : 'Reveal'} ${title.toLowerCase()} message`}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.06, duration: 0.55 }}
                    >
                      <span className="little-thing-inner">
                        <span className="little-thing-front" aria-hidden={isRevealed}>
                          <small>0{index + 1}</small><strong>A LITTLE</strong><em>{title}</em><span>TOUCH TO REVEAL</span>
                        </span>
                        <span className="little-thing-back" aria-hidden={!isRevealed}>
                          <small>0{index + 1} · {title}</small><span>{message}</span><em>✦</em>
                        </span>
                      </span>
                    </motion.button>
                  )
                })}
              </div>
              <div className="little-things-progress" aria-live="polite">
                <span>{revealedLittleThings.length} / {littleThings.length} LITTLE THINGS DISCOVERED</span>
                <div role="progressbar" aria-label="Little things discovered" aria-valuemin={0} aria-valuemax={littleThings.length} aria-valuenow={revealedLittleThings.length}>
                  <span style={{ transform: `scaleX(${revealedLittleThings.length / littleThings.length})` }} />
                </div>
              </div>
              <AnimatePresence>
                {revealedLittleThings.length === littleThings.length && (
                  <motion.p className="little-things-final" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                    And one last little thing: you are appreciated exactly as you are.
                  </motion.p>
                )}
              </AnimatePresence>
            </section>

            <section id="discoveries" className="discoveries-section">
              <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ staggerChildren: 0.12 }}>
                <motion.p className="eyebrow" variants={revealX}>A FEW THINGS TO DISCOVER</motion.p>
                <motion.h2 variants={reveal}>A LITTLE UNIVERSE<br /><em>OF YOUR OWN.</em></motion.h2>
              </motion.div>

              <div className="constellation-card">
                <div className="constellation-heading">
                  <div><p className="eyebrow">WISHES WRITTEN IN THE STARS</p><h3>THE EMMY CONSTELLATION</h3></div>
                  <span>{discoveredStars.length} / {constellationWishes.length} DISCOVERED</span>
                </div>
                <div className="constellation-map">
                  <svg className="constellation-lines" viewBox="0 0 1000 360" preserveAspectRatio="none" aria-hidden="true">
                    <path className={selectedStar !== null ? 'active' : ''} d="M75 240 L175 125 L285 200 L385 75 L500 175 L610 100 L720 220 L820 115 L930 195" />
                  </svg>
                  {constellationWishes.map((wish, index) => {
                    const positions = [
                      ['8%', '65%'], ['18%', '32%'], ['29%', '54%'], ['39%', '19%'],
                      ['50%', '47%'], ['61%', '27%'], ['72%', '60%'], ['82%', '33%'],
                    ]
                    return (
                      <button
                        key={wish}
                        className={`constellation-star constellation-star-${index} ${discoveredStars.includes(index) ? 'discovered' : ''} ${selectedStar === index ? 'selected' : ''}`}
                        style={{ left: positions[index][0], top: positions[index][1] }}
                        onClick={() => discoverStar(index)}
                        aria-label={`Reveal birthday wish ${index + 1}`}
                        aria-pressed={selectedStar === index}
                      >✦</button>
                    )
                  })}
                </div>
                <AnimatePresence mode="wait">
                  {selectedStar !== null && (
                    <motion.div key={selectedStar} className="constellation-message" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                      <p>{constellationWishes[selectedStar]}</p>
                      <button onClick={() => setSelectedStar(null)} aria-label="Dismiss wish"><X size={15} /></button>
                    </motion.div>
                  )}
                  {discoveredStars.length === constellationWishes.length && selectedStar === null && (
                    <motion.p className="constellation-complete" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Some connections are special simply because they exist. May the future bring more laughter, beautiful memories and reasons to celebrate.</motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div className="feature-grid">
                <article className="emmy-exe">
                  <p className="eyebrow">FICTIONAL BIRTHDAY INTERFACE</p>
                  <h3>EMMY.exe <span>— SIXTEEN EDITION</span></h3>
                  {!exeBooted ? (
                    <motion.p className="run-status" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>INITIALIZING CHAPTER 16 INTERFACE<span className="typing-dots">...</span></motion.p>
                  ) : (
                    <p className="exe-ready"><span /> SYSTEM READY · BIRTHDAY MODE</p>
                  )}
                  <div className="terminal-lines">
                    <p><span>USER:</span> EMMY</p><p><span>AGE:</span> 16</p>
                    <p><span>BIRTHDAY:</span> 28.11.2026</p><p><span>STATUS:</span> CHAPTER 16 ACTIVE</p>
                    <p><span>CREATIVITY:</span> UNLIMITED</p><p><span>CURIOSITY:</span> HIGH</p>
                    <p><span>NEXT CHAPTER:</span> INITIALIZING</p>
                  </div>
                  <div className="exe-apps" aria-label="Fictional interface applications">
                    <button className={exeWindow === 'ideas' ? 'selected' : ''} onClick={() => { setExeWindow(exeWindow === 'ideas' ? null : 'ideas'); setExeNotice('CREATIVE STUDIO OPENED') }}>✦ <span>IDEA STUDIO</span></button>
                    <button className={exeWindow === 'messages' ? 'selected' : ''} onClick={() => { setExeWindow(exeWindow === 'messages' ? null : 'messages'); setExeNotice('MESSAGE MODULE OPENED') }}>✉ <span>MESSAGE BOX</span></button>
                    <button onClick={() => { setExeWindow(null); setExeNotice('VIBECODER CONSOLE ONLINE. CREATIVITY: STILL UNLIMITED.') }}>⌘ <span>VIBE CONSOLE</span></button>
                  </div>
                  <AnimatePresence mode="wait">
                    {exeWindow && (
                      <motion.div className="exe-window" key={exeWindow} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                        <div><span>{exeWindow === 'ideas' ? 'IDEA_STUDIO' : 'MESSAGE_BOX'}</span><button aria-label="Close interface window" onClick={() => setExeWindow(null)}><X size={14} /></button></div>
                        <p>{exeWindow === 'ideas' ? 'A blank canvas, a curious mind, and all the room you need to make something new.' : 'INBOX: A little reminder that your fellow vibecoder is cheering for your next big idea.'}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {exeNotice && <p className="exe-notification" role="status">{exeNotice}</p>}
                  <p className="exe-footnote">System update successful. Sixteen looks interesting already.</p>
                  <AnimatePresence mode="wait">
                    {runStatus && <motion.p className="run-status" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>Checking birthday parameters<span className="typing-dots">...</span></motion.p>}
                    {runComplete && <motion.p className="run-status success" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>ALL SYSTEMS GO. THE WORLD IS READY FOR CHAPTER 16.</motion.p>}
                  </AnimatePresence>
                  <button className="outline-button" onClick={runBirthdayCheck} disabled={runStatus}>{runStatus ? 'RUNNING CHECK...' : 'RUN BIRTHDAY CHECK'} <ArrowRight size={15} /></button>
                </article>

                <article className="wish-generator">
                  <p className="eyebrow">A SMALL RANDOM ACT OF KINDNESS</p>
                  <h3>A WISH, JUST FOR THIS MOMENT.</h3>
                  <div className="generated-wish" aria-live="polite">
                    <AnimatePresence mode="wait">
                      {generatedWish === null
                        ? <motion.p key="prompt" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>A little birthday wish is waiting to be found.</motion.p>
                        : <motion.p key={generatedWish} initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -8 }}>{generatorWishes[generatedWish]}</motion.p>}
                    </AnimatePresence>
                  </div>
                  <span className="wish-count">{generatedWish === null ? '—' : `${String(generatedWish + 1).padStart(2, '0')} / ${generatorWishes.length}`}</span>
                  <button className="outline-button" onClick={generateWish}>GENERATE A LITTLE WISH <ArrowRight size={15} /></button>
                </article>
              </div>

              <div className="timeline-card">
                <p className="eyebrow">A SYMBOLIC LOOK AHEAD</p>
                <h3>THE JOURNEY CONTINUES.</h3>
                <div className="timeline">
                  {timelineSteps.map(([label, text], index) => (
                    <motion.div key={label} className="timeline-step" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                      <span className="timeline-dot">{String(index + 1).padStart(2, '0')}</span><small>{label}</small><p>{text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="card-invitation">
                <span>ONE LITTLE CARD TO KEEP</span>
                <div>
                  <button className="outline-button" onClick={() => setCardOpen(true)}>OPEN YOUR BIRTHDAY CARD <ArrowRight size={15} /></button>
                  <button className="outline-button" onClick={() => { setVaultOpen(true); setVaultUnlocked(false); setVaultMessages([]); setVaultAnswer('') }}>OPEN THE SECRET VAULT <LockKeyhole size={15} /></button>
                </div>
              </div>
            </section>

            <section id="chapter16" className="chapter16-section">
              <div className="chapter16-heading">
                <p className="eyebrow">A BOOK WITH BLANK PAGES AHEAD</p>
                <h2>CHAPTER 16<br /><em>AN UNWRITTEN STORY.</em></h2>
                <p>Choose a page. Each one is a possibility, not a prediction.</p>
              </div>
              <div className="chapter-book">
                <div className="chapter-book-index" aria-label="Choose a chapter">
                  {chapterCards.map(([title], index) => (
                    <button key={title} className={activeChapter === index ? 'active' : ''} onClick={() => setActiveChapter(index)} aria-pressed={activeChapter === index}>
                      <span>0{index + 1}</span>{title}
                    </button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.article
                    key={activeChapter}
                    className="chapter-book-page"
                    initial={{ opacity: 0, rotateY: reducedMotion ? 0 : -8, x: reducedMotion ? 0 : 12 }}
                    animate={{ opacity: 1, rotateY: 0, x: 0 }}
                    exit={{ opacity: 0, rotateY: reducedMotion ? 0 : 6, x: reducedMotion ? 0 : -8 }}
                    transition={{ duration: reducedMotion ? 0 : 0.38 }}
                    aria-live="polite"
                  >
                    <span>CHAPTER 16 · PAGE {String(activeChapter + 1).padStart(2, '0')}</span>
                    <h3>{chapterCards[activeChapter][0]}</h3>
                    <p>{chapterCards[activeChapter][1]}</p>
                    <div className="chapter-page-controls">
                      <button onClick={() => setActiveChapter((page) => (page - 1 + chapterCards.length) % chapterCards.length)} aria-label="Previous chapter"><ArrowLeft size={17} /></button>
                      <small>{activeChapter + 1} / {chapterCards.length}</small>
                      <button onClick={() => setActiveChapter((page) => (page + 1) % chapterCards.length)} aria-label="Next chapter"><ArrowRight size={17} /></button>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>
            </section>

            <section id="gallery" className="gallery-section">
              <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} transition={{ staggerChildren: 0.12 }}>
                <motion.p className="eyebrow" variants={revealX}>A COLLECTION OF LITTLE MOMENTS</motion.p>
                <motion.h2 variants={reveal}>THE EMMY ARCHIVE.</motion.h2>
              </motion.div>
              <div className="photo-grid">
                {galleryImages.map((image, index) => (
                  <motion.button
                    key={image.src}
                    className={`photo-card photo-card-${index + 1}`}
                    onClick={() => { setGalleryIndex(index); setGalleryOpen(true) }}
                    aria-label={`Open photo ${index + 1} in gallery`}
                    initial={{ clipPath: index === 0 ? 'inset(100% 0 0 0)' : 'inset(0 100% 0 0)', opacity: 0 }}
                    animate={{ clipPath: 'inset(0 0 0 0)', opacity: 1 }}
                    transition={{ duration: 1, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <motion.img src={image.src} alt={image.alt} loading="lazy" initial={{ scale: 1.06, filter: 'blur(6px)' }} animate={{ scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1.25, delay: index * 0.12 }} />
                  </motion.button>
                ))}
              </div>
              <p className="gallery-counter">01 — {String(galleryImages.length).padStart(2, '0')} <span>PHOTOGRAPHS</span></p>
              <div className="memory-mode-invitation">
                <p>A gentle slideshow of the photographs supplied for this experience.</p>
                <button className="outline-button" onClick={startMemoryMode}>{memoryMode ? 'RESUME MEMORY MODE' : 'START MEMORY MODE'} <Play size={15} /></button>
              </div>
            </section>

            <section id="surprise" className="surprise-section">
              <div className="envelope-invitation">
                <p className="eyebrow">A PRIVATE LITTLE NOTE</p>
                <h2>YOU HAVE A<br /><em>LITTLE LETTER.</em></h2>
                <div className={envelopeOpen ? 'envelope open' : 'envelope'} aria-hidden="true">
                  <div className="envelope-letter"><p>Dear Emmy,</p><p>May this next chapter feel wide open and wonderfully yours.</p></div>
                  <div className="envelope-front"><span className="wax-seal">A</span><span>FROM ASAPH</span></div>
                </div>
                <button className="primary-button envelope-open-button" onClick={() => { setEnvelopeOpen(true); setLetterModalOpen(true) }}>OPEN YOUR LETTER <ArrowRight size={16} /></button>
              </div>

              <div className="final-surprise">
                <p className="eyebrow">BEFORE YOU GO... ONE LAST THING.</p>
                <button className="hidden-note-star" onClick={() => setNoteOpen(true)} aria-label="Open the hidden birthday note">✦ <span>A LITTLE STAR, A LITTLE NOTE</span></button>
                <button className="primary-button" onClick={() => setFinalOpen((value) => !value)}>ONE LAST LITTLE SURPRISE <ArrowRight size={16} /></button>
                <button className="celebrate-button" onClick={openCelebration}>CELEBRATE CHAPTER 16 <span>✦</span></button>
                <AnimatePresence>
                  {finalOpen && (
                    <motion.div className="final-message" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      <p>May sixteen introduce you to beautiful opportunities, unexpected adventures, meaningful friendships and countless reasons to be proud of the person you are becoming.</p>
                      <p>Keep dreaming, keep creating, and keep making the world a little more interesting.</p>
                      <strong>WITH APPRECIATION,<br />ASAPH.</strong>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </section>

            <section id="closing" className="closing-section">
              <div className="closing-light" aria-hidden="true" />
              <motion.div className="closing-copy" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }} transition={{ staggerChildren: .22 }}>
                <motion.p className="eyebrow" variants={revealX}>A FINAL PAGE FOR CHAPTER SIXTEEN</motion.p>
                <motion.h2 variants={reveal}>The next chapter<br /><em>is waiting for you.</em></motion.h2>
                <motion.p variants={reveal}>Sixteen is another beginning, another chapter and another opportunity to discover beautiful things.</motion.p>
                <motion.p variants={reveal}>May your days be filled with laughter, your ambitions find direction and your future exceed even your brightest expectations.</motion.p>
                <motion.p variants={reveal}>Happy Birthday, Emmy.<br />And here’s to more conversations, more laughter and a friendship worth keeping.</motion.p>
                <motion.strong variants={reveal}>WITH APPRECIATION, ASAPH</motion.strong>
                <motion.button className="outline-button replay-flower" variants={reveal} onClick={() => setFlowerWelcomeOpen(true)}>REPLAY THE FLOWER WELCOME <span>✿</span></motion.button>
              </motion.div>
            </section>
          </main>

          <footer>
            <p>MY LEGACY IS BUILT ONE CREATION AT A TIME.</p>
            <div><span>DESIGNED & DEVELOPED BY ASAPH</span><span>ASAPHIX DIGITAL EXPERIENCE</span><span>© 2026</span></div>
            <button className="asaphix-signature" onClick={discoverCommandConsole} aria-label="ASAPHIX signature. Click five times quickly to open a hidden command experience.">
              ASAPHIX <small>— WHERE CODE MEETS CREATIVITY.</small>
            </button>
          </footer>

          <div className={`music-controller${musicExpanded ? ' expanded' : ''}`} role="group" aria-label="Music controls">
            <div className="music-controller-main">
              <button onClick={toggleMusic} aria-label={playing ? 'Pause music' : 'Play music'}>
                {playing ? <Pause size={16} /> : <Play size={16} />}
              </button>
              <button className="controller-expand" onClick={() => setMusicExpanded((expanded) => !expanded)} aria-expanded={musicExpanded} aria-label={musicExpanded ? 'Collapse music controls' : 'Expand music controls'}><Music2 size={16} /></button>
              <div ref={controllerVisualizerRef} className={playing ? 'equalizer playing' : 'equalizer'} aria-hidden="true">{Array.from({ length: 8 }, (_, index) => <i key={index} style={{ '--bar-level': .12 } as CSSProperties} />)}</div>
              <button onClick={toggleMute} aria-label={muted ? 'Unmute music' : 'Mute music'}>
                {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
              <label className="volume-control">
                <span className="sr-only">Music volume</span>
                <input aria-label="Music volume" type="range" min="0" max="0.6" step="0.01" value={musicVolume} onChange={(event) => updateMusicVolume(Number(event.target.value))} />
              </label>
            </div>
            {musicExpanded && (
              <div className="music-controller-details">
                <div><span>{playing ? 'NOW PLAYING' : musicReady ? 'READY TO PLAY' : 'MUSIC LOADING'}</span><small>{formatTime(musicTime)} / {formatTime(musicDuration)}</small></div>
                <input aria-label="Music progress" type="range" min="0" max={musicDuration || 1} step=".1" value={Math.min(musicTime, musicDuration || 0)} onChange={(event) => seekMusic(Number(event.target.value))} disabled={!musicReady || !musicDuration} />
                <button onClick={() => { setMusicNotesVisible((visible) => !visible); scrollTo('music') }}>{musicNotesVisible ? 'HIDE MUSICAL NOTES' : 'SHOW MUSICAL NOTES'}</button>
                <label className="controller-navigation">JUMP TO
                  <select defaultValue="" onChange={(event) => { if (event.target.value) scrollTo(event.target.value) }}>
                    <option value="" disabled>CHOOSE A SECTION</option>
                    {nav.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
                  </select>
                </label>
                <div className="controller-themes" aria-label="Choose a visual theme">
                  {([
                    ['midnight', 'MIDNIGHT'],
                    ['champagne', 'CHAMPAGNE'],
                    ['obsidian', 'OBSIDIAN'],
                  ] as const).map(([value, label]) => (
                    <button key={value} className={theme === value ? 'selected' : ''} onClick={() => setTheme(value)} aria-pressed={theme === value}>{label}</button>
                  ))}
                </div>
                {musicError && <p role="status">{musicError}</p>}
              </div>
            )}
            {musicBlocked && !musicExpanded && <button className="enable-music" onClick={toggleMusic}>ENABLE MUSIC</button>}
          </div>
          <AnimatePresence>
            {showTop && <motion.button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} aria-label="Back to top"><ArrowDown size={16} /></motion.button>}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {letterModalOpen && (
          <motion.div className="feature-modal" role="dialog" aria-modal="true" aria-label="Birthday letter" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLetterModalOpen(false)}>
            <motion.article className="letter-modal-card" initial={{ y: 28, opacity: 0, scale: .98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 18, opacity: 0 }} onClick={(event) => event.stopPropagation()}>
              <button className="modal-close" onClick={() => setLetterModalOpen(false)} aria-label="Close letter"><X /></button>
              <p className="eyebrow">A LITTLE LETTER FROM ASAPH</p>
              <h2>Dear Emmy,</h2>
              <p>Happy 16th birthday! Sixteen already? Time is clearly moving faster than some of us expected. I hope this new chapter brings you beautiful opportunities, genuine happiness, unexpected adventures and countless reasons to smile.</p>
              <p>Keep being your wonderfully interesting self. Never underestimate the difference a little kindness, a good sense of humour and your unique personality can make.</p>
              <p>Creating an entire website for your birthday turned into quite an interesting project. Some people deserve more than a simple birthday text—and my fellow vibecoder should occasionally experience what happens when creativity meets a little too much coding enthusiasm.</p>
              <p>May you keep discovering new things, growing into your potential and collecting moments worth remembering. I hope we stay best friends, keep sharing laughter and never run out of interesting conversations.</p>
              <p>Enjoy your day, Emmy. You deserve a beautiful one.</p>
              <p className="letter-signoff">With appreciation,<br /><strong>Asaph</strong></p>
            </motion.article>
          </motion.div>
        )}
        {noteOpen && (
          <motion.div className="hidden-note-overlay" role="dialog" aria-modal="true" aria-label="A little note from Asaph" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setNoteOpen(false)}>
            <motion.article key={noteReplayKey} className="hidden-note-card" initial={{ opacity: 0, y: 18, rotate: -1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: 12 }} onClick={(event) => event.stopPropagation()}>
              <button className="modal-close" onClick={() => setNoteOpen(false)} aria-label="Close note"><X /></button>
              <span className="hidden-note-sparkle" aria-hidden="true">✦</span>
              <p className="eyebrow">A LITTLE NOTE FROM ASAPH</p>
              <h2>Well, you found<br /><em>another little surprise.</em></h2>
              <p>I could have made this website a lot simpler, but where would the fun be in that?</p>
              <p>I hope this little creation gives you another reason to smile. Consider it a small reminder that thoughtful gestures do not always need a special occasion.</p>
              <strong>WITH APPRECIATION,<br />ASAPH.</strong>
              <button className="outline-button hidden-note-replay" onClick={() => setNoteReplayKey((key) => key + 1)}>READ IT AGAIN</button>
            </motion.article>
          </motion.div>
        )}
        {goldenMomentOpen && (
          <motion.div className="golden-moment-overlay" role="dialog" aria-modal="true" aria-label="The Asaphix Golden Moment" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div key={goldenMomentKey} className="golden-moment-scene" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="golden-moment-glow" />
              <div className="golden-moment-particles" aria-hidden="true">
                {Array.from({ length: 24 }, (_, index) => <i key={index} style={{ left: `${(index * 43 + 8) % 100}%`, top: `${(index * 59 + 13) % 100}%`, animationDelay: `${(index % 8) * 0.22}s` }}>✦</i>)}
              </div>
              <p className="golden-moment-brand">ASAPHIX</p>
              <strong className="golden-moment-age">16</strong>
              <p className="golden-moment-message">HAPPY BIRTHDAY, EMMY.<br /><span>THE NEXT CHAPTER IS YOURS TO WRITE.</span></p>
              <div className="golden-moment-controls">
                <button className="outline-button" onClick={playGoldenMoment}>REPLAY MOMENT</button>
                <button className="golden-moment-skip" onClick={() => setGoldenMomentOpen(false)}>SKIP &amp; RETURN TO THE EXPERIENCE</button>
              </div>
            </motion.div>
          </motion.div>
        )}
        {commandOpen && (
          <motion.div className="command-overlay" role="dialog" aria-modal="true" aria-label="ASAPHIX command experience" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCommandOpen(false)}>
            <motion.section className="command-console" initial={{ opacity: 0, y: 20, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} onClick={(event) => event.stopPropagation()}>
              <button className="modal-close" onClick={() => setCommandOpen(false)} aria-label="Exit command experience"><X /></button>
              <p className="eyebrow">A SAFE, FICTIONAL EASTER EGG</p>
              <h2>ASAPHIX CONSOLE</h2>
              <p className="command-console-hint">A playful command interface. It does not run system commands.</p>
              <div className="command-response" role="status" aria-live="polite">{commandResponse}</div>
              <div className="command-shortcuts" aria-label="Available commands">
                {Object.keys(commandResponses).map((command) => (
                  <button key={command} onClick={() => runCommand(command)}>{command}</button>
                ))}
              </div>
              <form className="command-form" onSubmit={(event) => { event.preventDefault(); runCommand(commandText) }}>
                <label htmlFor="command-input">COMMAND</label>
                <input id="command-input" value={commandText} onChange={(event) => setCommandText(event.target.value)} autoComplete="off" spellCheck={false} />
                <button type="submit" className="outline-button">RUN</button>
              </form>
              <button className="command-exit" onClick={() => setCommandOpen(false)}>EXIT EXPERIENCE</button>
            </motion.section>
          </motion.div>
        )}
        {celebrationOpen && (
          <motion.div className="celebration-overlay" role="dialog" aria-modal="true" aria-label="Chapter 16 birthday celebration" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="modal-close" onClick={() => setCelebrationOpen(false)} aria-label="Close celebration"><X /></button>
            <div className="celebration-particles" aria-hidden="true">
              {Array.from({ length: 28 }, (_, index) => <i key={index} style={{ left: `${(index * 37) % 100}%`, top: `${(index * 53) % 100}%`, animationDelay: `${(index % 8) * 0.18}s` }}>✦</i>)}
            </div>
            <motion.div className="celebration-content" initial={{ scale: .82, opacity: 0, filter: 'blur(8px)' }} animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }} transition={{ duration: reducedMotion ? 0 : .9 }}>
              <span>✦</span><strong>16</strong><p>HAPPY 16TH BIRTHDAY, EMMY</p>
              <small>May this chapter bring beautiful possibilities, kind people and reasons to be proud of who you are becoming.</small>
            </motion.div>
          </motion.div>
        )}
        {cardOpen && (
          <motion.div className="feature-modal print-card-dialog" role="dialog" aria-modal="true" aria-label="Printable birthday card" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <article className="printable-card">
              <button className="modal-close no-print" onClick={() => setCardOpen(false)} aria-label="Close card"><X /></button>
              <p className="eyebrow">A LITTLE CREATION BY ASAPH</p>
              <h2>TO EMMY,</h2>
              <strong>HAPPY 16TH<br />BIRTHDAY.</strong>
              <p>MAY THIS CHAPTER BE BEAUTIFUL.</p>
              <span>WITH APPRECIATION, ASAPH.</span>
              <button className="outline-button no-print" onClick={() => window.print()}><Printer size={16} /> PRINT THIS CARD</button>
            </article>
          </motion.div>
        )}
        {vaultOpen && (
          <motion.div className="feature-modal" role="dialog" aria-modal="true" aria-label="Secret birthday vault" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setVaultOpen(false)}>
            <motion.article className="vault-card" initial={{ y: 30, opacity: 0, scale: .97 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 18, opacity: 0 }} onClick={(event) => event.stopPropagation()}>
              <button className="modal-close" onClick={() => setVaultOpen(false)} aria-label="Close vault"><X /></button>
              <p className="eyebrow">ASAPHIX · PRIVATE LITTLE VAULT</p>
              <div className={vaultUnlocked ? 'vault-emblem unlocked' : 'vault-emblem'}><LockKeyhole size={32} /></div>
              <h2>{vaultUnlocked ? 'A FEW LITTLE THINGS.' : 'A LITTLE PUZZLE FIRST.'}</h2>
              {!vaultUnlocked ? (
                <form className="vault-puzzle" onSubmit={submitVaultAnswer}>
                  <label htmlFor="vault-answer">What is eight plus eight?</label>
                  <div><input id="vault-answer" inputMode="numeric" pattern="[0-9]*" value={vaultAnswer} onChange={(event) => setVaultAnswer(event.target.value)} aria-describedby={vaultError ? 'vault-error' : undefined} /><button className="outline-button" type="submit">UNLOCK</button></div>
                  {vaultError && <p id="vault-error" role="alert">{vaultError}</p>}
                </form>
              ) : (
                <div className="vault-messages">
                  {[
                    'Your curiosity is a lovely compass. Keep following it.',
                    'You deserve to celebrate every small step that brought you here.',
                    'The next chapter is yours to shape—one bright idea at a time.',
                  ].map((message, index) => (
                    <button key={message} className={vaultMessages.includes(index) ? 'vault-message revealed' : 'vault-message'} onClick={() => revealVaultMessage(index)}>
                      <span>{vaultMessages.includes(index) ? message : `SEALED NOTE 0${index + 1}`}</span><small>{vaultMessages.includes(index) ? 'OPENED' : 'TAP TO REVEAL'}</small>
                    </button>
                  ))}
                  <p className="vault-progress">{vaultMessages.length} / 3 NOTES DISCOVERED</p>
                </div>
              )}
              <button className="vault-replay" onClick={() => { setVaultUnlocked(false); setVaultMessages([]); setVaultAnswer(''); setVaultError('') }}>RESET THE PUZZLE</button>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {galleryOpen && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Photographic gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
            onTouchEnd={(event) => {
              if (touchStart === null) return
              const distance = event.changedTouches[0].clientX - touchStart
              if (Math.abs(distance) > 40) {
                setGalleryIndex((value) => distance > 0
                  ? (value - 1 + galleryImages.length) % galleryImages.length
                  : (value + 1) % galleryImages.length)
              }
              setTouchStart(null)
            }}
          >
            <button className="lightbox-close" onClick={closeGallery} aria-label="Close gallery" autoFocus><X /></button>
            <button className="slideshow-toggle" onClick={() => setGallerySlideshow((active) => !active)} aria-label={gallerySlideshow ? 'Stop slideshow' : 'Start slideshow'}>
              {gallerySlideshow ? <Pause size={17} /> : <Play size={17} />}<span>{gallerySlideshow ? 'PAUSE' : 'SLIDESHOW'}</span>
            </button>
            {memoryMode && (
              <button className="memory-music-toggle" onClick={toggleMusic} aria-label={playing ? 'Pause music' : 'Play music'}>
                {playing ? <Pause size={15} /> : <Play size={15} />} {playing ? 'MUSIC ON' : 'MUSIC OFF'}
              </button>
            )}
            <button className="lightbox-arrow lightbox-prev" onClick={() => setGalleryIndex((value) => (value - 1 + galleryImages.length) % galleryImages.length)} aria-label="Previous photograph"><ArrowLeft /></button>
            <div className="lightbox-image">
              <AnimatePresence mode="wait">
                <motion.img key={galleryIndex} src={galleryImages[galleryIndex].src} alt={galleryImages[galleryIndex].alt} initial={{ opacity: 0, scale: reducedMotion ? 1 : .98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : .35 }} />
              </AnimatePresence>
              <small>{String(galleryIndex + 1).padStart(2, '0')} / {String(galleryImages.length).padStart(2, '0')}</small>
              {memoryMode && <span className="memory-mode-label" role="status">MEMORY MODE · MUSIC {playing ? 'ON' : 'OFF'}</span>}
            </div>
            <button className="lightbox-arrow lightbox-next" onClick={() => setGalleryIndex((value) => (value + 1) % galleryImages.length)} aria-label="Next photograph"><ArrowRight /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}

export default App
