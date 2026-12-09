// Synthesized sci-fi UI & atmospheric audio via Web Audio API + BGM track player

const STORAGE_KEY = "jeckdevl_portfolio_sfx"
const BGM_TRACKS_KEY = "jeckdevl_portfolio_bgm_tracks"
const BGM_ACTIVE_KEY = "jeckdevl_portfolio_bgm_active"
const BGM_ENABLED_KEY = "jeckdevl_portfolio_bgm_enabled"

function readInitialEnabled() {
  if (typeof window === "undefined") return true
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === null ? true : saved === "true"
  } catch {
    return true
  }
}

class PortfolioSoundEngine {
  constructor() {
    this.ctx = null
    this.enabled = readInitialEnabled()
    this.listeners = new Set()
    this.lastHoverAt = 0
    this.lastGlitchAt = 0
    this.lastWhooshAt = 0
    this._unlockBound = false

    this.audioEl = null
    this.bgmEnabled = false
    this.bgmTracks = []
    this.activeTrackId = ""
    this.bgmListeners = new Set()

    this._bindAutoUnlock()
    this._initBgm()
  }

  _bindAutoUnlock() {
    if (this._unlockBound || typeof window === "undefined") return
    this._unlockBound = true

    const handleGesture = () => {
      this.unlock()
    }

    window.addEventListener("pointerdown", handleGesture, { passive: true })
    window.addEventListener("keydown", handleGesture, { passive: true })
  }

  unlock() {
    if (typeof window === "undefined" || !this.enabled) return false
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return false
      try {
        this.ctx = new AudioCtx()
      } catch {
        return false
      }
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx.state === "running"
  }

  isEnabled() {
    return this.enabled
  }

  setEnabled(next) {
    this.enabled = Boolean(next)
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, String(this.enabled))
      } catch {
        // Ignore storage restrictions
      }
    }
    if (this.enabled) {
      this.unlock()
      this.click()
    }
    this._notify()
  }

  toggle() {
    this.setEnabled(!this.enabled)
    return this.enabled
  }

  subscribe(fn) {
    this.listeners.add(fn)
    return () => this.listeners.delete(fn)
  }

  _notify() {
    for (const fn of this.listeners) {
      fn(this.enabled)
    }
  }

  _canPlay() {
    if (!this.enabled || typeof window === "undefined") return false
    this._bindAutoUnlock()
    if (!this.ctx || this.ctx.state !== "running") return false
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false
    return true
  }

  _tone({
    freq,
    slideTo = null,
    type = "sine",
    duration = 0.08,
    volume = 0.05,
    delay = 0,
  }) {
    if (!this._canPlay()) return
    try {
      const now = this.ctx.currentTime + delay
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()

      osc.type = type
      osc.frequency.setValueAtTime(freq, now)
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration)
      }

      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.008, duration * 0.2))
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

      osc.connect(gain)
      gain.connect(this.ctx.destination)
      osc.start(now)
      osc.stop(now + duration + 0.015)
    } catch {
      // Safe fallback if audio context is interrupted
    }
  }

  hover() {
    const now = performance.now()
    if (now - this.lastHoverAt < 55) return
    this.lastHoverAt = now
    this._tone({
      freq: 980,
      slideTo: 1360,
      type: "sine",
      duration: 0.045,
      volume: 0.022,
    })
  }

  click() {
    this.unlock()
    if (!this._canPlay()) return
    // Punchy cyber low-end thud + crisp high transient
    this._tone({
      freq: 170,
      slideTo: 52,
      type: "triangle",
      duration: 0.09,
      volume: 0.085,
    })
    this._tone({
      freq: 1450,
      slideTo: 620,
      type: "sine",
      duration: 0.04,
      volume: 0.035,
    })
  }

  shockwave() {
    if (!this._canPlay()) return
    this._tone({
      freq: 120,
      slideTo: 38,
      type: "sine",
      duration: 0.16,
      volume: 0.06,
    })
    this._tone({
      freq: 640,
      slideTo: 220,
      type: "sine",
      duration: 0.09,
      volume: 0.02,
    })
  }

  glitchTick() {
    const now = performance.now()
    if (now - this.lastGlitchAt < 45) return
    this.lastGlitchAt = now
    const randomFreq = 850 + Math.random() * 900
    this._tone({
      freq: randomFreq,
      slideTo: randomFreq * 0.82,
      type: "square",
      duration: 0.025,
      volume: 0.009,
    })
  }

  laserSweep() {
    const now = performance.now()
    if (now - this.lastWhooshAt < 350) return
    this.lastWhooshAt = now
    this._tone({
      freq: 220,
      slideTo: 880,
      type: "sine",
      duration: 0.22,
      volume: 0.022,
    })
  }

  powerUp() {
    this.unlock()
    if (!this._canPlay()) return
    const notes = [440, 554.37, 659.25, 880, 1108.73]
    notes.forEach((freq, idx) => {
      this._tone({
        freq,
        slideTo: freq * 1.03,
        type: "triangle",
        duration: 0.22,
        volume: 0.045,
        delay: idx * 0.055,
      })
    })
  }

  // --- Background Music (BGM) Controller ---

  _initBgm() {
    if (typeof window === "undefined") return
    try {
      const savedTracks = JSON.parse(window.localStorage.getItem(BGM_TRACKS_KEY) || "[]")
      this.bgmTracks = Array.isArray(savedTracks) ? savedTracks : []
      this.activeTrackId =
        window.localStorage.getItem(BGM_ACTIVE_KEY) || (this.bgmTracks[0]?.id ?? "")
      this.bgmEnabled = window.localStorage.getItem(BGM_ENABLED_KEY) === "true"
    } catch {
      this.bgmTracks = []
      this.activeTrackId = ""
      this.bgmEnabled = false
    }

    this.audioEl = new Audio()
    this.audioEl.loop = true
    this.audioEl.volume = 0.35

    const active = this.getActiveTrack()
    if (active?.url) {
      this.audioEl.src = active.url
    }
  }

  subscribeBgm(fn) {
    this.bgmListeners.add(fn)
    return () => this.bgmListeners.delete(fn)
  }

  _notifyBgm() {
    const state = this.getBgmState()
    for (const fn of this.bgmListeners) {
      fn(state)
    }
  }

  getTracks() {
    return this.bgmTracks
  }

  getActiveTrack() {
    return this.bgmTracks.find((t) => t.id === this.activeTrackId) || this.bgmTracks[0] || null
  }

  getBgmState() {
    return {
      enabled: this.bgmEnabled,
      tracks: this.bgmTracks,
      activeTrackId: this.activeTrackId,
      activeTrack: this.getActiveTrack(),
    }
  }

  _persistBgm() {
    if (typeof window === "undefined") return
    try {
      window.localStorage.setItem(BGM_TRACKS_KEY, JSON.stringify(this.bgmTracks))
      window.localStorage.setItem(BGM_ACTIVE_KEY, this.activeTrackId || "")
      window.localStorage.setItem(BGM_ENABLED_KEY, String(this.bgmEnabled))
    } catch {
      // Ignore storage restrictions
    }
  }

  addTrack({ title, url }) {
    const cleanUrl = (url || "").trim()
    if (!cleanUrl) throw new Error("URL lagu wajib diisi.")
    const track = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: (title || "").trim() || "Untitled Track",
      url: cleanUrl,
    }
    this.bgmTracks = [...this.bgmTracks, track]
    if (!this.activeTrackId) {
      this.activeTrackId = track.id
      if (this.audioEl) this.audioEl.src = track.url
    }
    this._persistBgm()
    this._notifyBgm()
    return track
  }

  removeTrack(id) {
    this.bgmTracks = this.bgmTracks.filter((t) => t.id !== id)
    if (this.activeTrackId === id) {
      const next = this.bgmTracks[0] || null
      this.activeTrackId = next?.id || ""
      if (this.audioEl) {
        this.audioEl.pause()
        this.audioEl.src = next?.url || ""
        if (this.bgmEnabled && next?.url) {
          this.audioEl.play().catch(() => {})
        }
      }
    }
    this._persistBgm()
    this._notifyBgm()
  }

  selectTrack(id, { autoPlay = true } = {}) {
    const found = this.bgmTracks.find((t) => t.id === id)
    if (!found || !this.audioEl) return
    this.activeTrackId = found.id
    this.audioEl.src = found.url
    this.audioEl.currentTime = 0
    if (autoPlay) {
      this.bgmEnabled = true
      this.audioEl.play().catch(() => {})
    } else if (this.bgmEnabled) {
      this.audioEl.play().catch(() => {})
    }
    this._persistBgm()
    this._notifyBgm()
  }

  setBgmEnabled(next) {
    this.bgmEnabled = Boolean(next)
    if (this.audioEl) {
      if (this.bgmEnabled) {
        const active = this.getActiveTrack()
        if (active?.url && this.audioEl.src !== active.url) {
          this.audioEl.src = active.url
        }
        if (this.audioEl.src) {
          this.audioEl.play().catch(() => {})
        }
      } else {
        this.audioEl.pause()
      }
    }
    this._persistBgm()
    this._notifyBgm()
  }

  toggleBgm() {
    this.setBgmEnabled(!this.bgmEnabled)
    return this.bgmEnabled
  }
}

export const portfolioAudio = new PortfolioSoundEngine()