import { useState, useEffect, useRef, useCallback } from 'react'
import { assetUrl } from '../utils/assetUrl.js'

const BGM_ASSET_PATH = 'assets/audio/tokyo-ambient-theme.mp3'
const DEFAULT_VOLUME = 20
const TRACK_START_SEC = 0
const TRACK_LOOP_END_SEC = 510.0

export function AmbientMusicPlayer({ lang = 'en' }) {
  const isJp = lang === 'jp'
  const [volume, setVolume] = useState(DEFAULT_VOLUME)
  const [isPlaying, setIsPlaying] = useState(false)
  const [awaitingUnlock, setAwaitingUnlock] = useState(false)
  const [expanded, setExpanded] = useState(false)

  const audioRef = useRef(null)
  const mountedRef = useRef(true)
  const userPausedRef = useRef(false)
  const isPlayingRef = useRef(false)
  const volumeRef = useRef(DEFAULT_VOLUME)

  const applyVolume = useCallback((vol) => {
    const a = audioRef.current
    if (!a) return
    const clamped = Math.max(0, Math.min(1, vol / 100))
    a.volume = clamped
  }, [])

  const attemptPlay = useCallback(() => {
    const a = audioRef.current
    if (!a || userPausedRef.current) return
    a.muted = false
    applyVolume(volumeRef.current)
    if (TRACK_START_SEC > 0 && a.duration > 10 && a.currentTime < TRACK_START_SEC) {
      try {
        a.currentTime = TRACK_START_SEC
      } catch {
        // ignore pre-seek errors before buffer ready
      }
    }
    try {
      const playPromise = a.play()
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (!mountedRef.current) return
            isPlayingRef.current = true
            setIsPlaying(true)
            setAwaitingUnlock(false)
          })
          .catch(() => {
            if (!mountedRef.current || userPausedRef.current) return
            isPlayingRef.current = false
            setIsPlaying(false)
            setAwaitingUnlock(true)
          })
      } else {
        isPlayingRef.current = true
        setIsPlaying(true)
        setAwaitingUnlock(false)
      }
    } catch {
      if (!userPausedRef.current) {
        setAwaitingUnlock(true)
      }
    }
  }, [applyVolume])

  useEffect(() => {
    volumeRef.current = volume
    applyVolume(volume)
  }, [volume, applyVolume])

  useEffect(() => {
    mountedRef.current = true
    const a = audioRef.current
    if (!a) return

    // Default ON at 20% volume immediately on load
    a.volume = DEFAULT_VOLUME / 100
    a.muted = false
    attemptPlay()

    // Unlock immediately on first visitor click/tap/keypress if browser cold-tab policy deferred unmuted autoplay
    const unlockOnGesture = (e) => {
      if (userPausedRef.current || isPlayingRef.current) return
      if (e && e.target && typeof e.target.closest === 'function' && e.target.closest('.bgm-toggle-btn')) {
        return
      }
      attemptPlay()
    }

    document.addEventListener('pointerdown', unlockOnGesture, { capture: true, passive: true })
    document.addEventListener('click', unlockOnGesture, { capture: true, passive: true })
    document.addEventListener('touchstart', unlockOnGesture, { capture: true, passive: true })
    document.addEventListener('touchend', unlockOnGesture, { capture: true, passive: true })
    document.addEventListener('keydown', unlockOnGesture, { capture: true })

    return () => {
      mountedRef.current = false
      document.removeEventListener('pointerdown', unlockOnGesture, { capture: true })
      document.removeEventListener('click', unlockOnGesture, { capture: true })
      document.removeEventListener('touchstart', unlockOnGesture, { capture: true })
      document.removeEventListener('touchend', unlockOnGesture, { capture: true })
      document.removeEventListener('keydown', unlockOnGesture, { capture: true })
      try {
        a.pause()
      } catch {
        // ignore cleanup errors
      }
    }
  }, [attemptPlay])

  const handleLoadedMetadata = () => {
    const a = audioRef.current
    if (!a) return
    applyVolume(volumeRef.current)
    if (TRACK_START_SEC > 0 && a.duration > 10 && a.currentTime < TRACK_START_SEC) {
      try {
        a.currentTime = TRACK_START_SEC
      } catch {
        // ignore
      }
    }
    if (!userPausedRef.current && !isPlayingRef.current) {
      attemptPlay()
    }
  }

  const handleTimeUpdate = () => {
    const a = audioRef.current
    if (!a || userPausedRef.current) return
    if (a.duration > TRACK_LOOP_END_SEC + 1 && a.currentTime >= TRACK_LOOP_END_SEC) {
      try {
        a.currentTime = TRACK_START_SEC
        const p = a.play()
        if (p && typeof p.catch === 'function') p.catch(() => {})
      } catch {
        // ignore
      }
    }
  }

  const handleTogglePlay = () => {
    const a = audioRef.current
    if (!a) return

    if (isPlayingRef.current) {
      userPausedRef.current = true
      isPlayingRef.current = false
      setAwaitingUnlock(false)
      setIsPlaying(false)
      try {
        a.pause()
      } catch {
        // ignore
      }
    } else {
      userPausedRef.current = false
      attemptPlay()
    }
  }

  const statusText = isJp
    ? isPlaying
      ? `アニメBGM 再生中 (${volume}%)`
      : awaitingUnlock
        ? `タップでBGM再生 (${volume}%)`
        : `アニメBGM 停止中 (${volume}%)`
    : isPlaying
      ? `Anime BGM · ${volume}%`
      : awaitingUnlock
        ? `Tap for BGM · ${volume}%`
        : `Play BGM · ${volume}%`

  return (
    <aside
      className={`bgm-floating-bar ${awaitingUnlock ? 'is-awaiting' : ''}`}
      data-testid="ambient-music-player"
      data-default-on="true"
      data-volume={String(volume)}
      aria-label={isJp ? 'バックグラウンドBGMプレーヤー' : 'Background anime instrumental music player'}
    >
      <audio
        ref={audioRef}
        data-testid="ambient-audio-element"
        src={assetUrl(BGM_ASSET_PATH)}
        autoPlay
        loop
        preload="auto"
        playsInline
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onPlay={() => {
          isPlayingRef.current = true
          setIsPlaying(true)
          setAwaitingUnlock(false)
        }}
        onPause={() => {
          if (userPausedRef.current) {
            isPlayingRef.current = false
            setIsPlaying(false)
          }
        }}
      />

      <button
        type="button"
        className={`bgm-toggle-btn ${isPlaying ? 'is-playing' : ''}`}
        onClick={handleTogglePlay}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying
            ? isJp
              ? 'BGMを一時停止'
              : 'Pause background music'
            : isJp
              ? 'BGMを再生'
              : 'Play background music'
        }
      >
        <span className="bgm-eq" aria-hidden="true">
          <span className="bgm-bar b1" />
          <span className="bgm-bar b2" />
          <span className="bgm-bar b3" />
        </span>
        <span className="bgm-label">{statusText}</span>
      </button>

      <button
        type="button"
        className="bgm-expand-btn"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-label={isJp ? '音量調整を開く' : 'Adjust BGM volume'}
        title={isJp ? '音量調整' : 'Volume'}
      >
        {expanded ? '−' : '+'}
      </button>

      {expanded && (
        <div className="bgm-popover">
          <label className="bgm-slider-label">
            <span>{isJp ? `音量: ${volume}%` : `Volume: ${volume}%`}</span>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label={isJp ? 'BGM音量スライダー' : 'BGM Volume Slider'}
            />
          </label>
        </div>
      )}
    </aside>
  )
}
