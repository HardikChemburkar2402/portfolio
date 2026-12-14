import { useState, useEffect, useRef, useCallback } from 'react'
import { Icon } from './Icons.jsx'

const YT_VIDEO_ID = 'QWfVH9Doowg'
const YT_WATCH_URL = 'https://www.youtube.com/watch?v=QWfVH9Doowg'
const DEFAULT_VOLUME = 40

export function AmbientMusicPlayer({ lang = 'en' }) {
  const isJp = lang === 'jp'
  const [volume, setVolume] = useState(DEFAULT_VOLUME)
  const [isPlaying, setIsPlaying] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const userPausedRef = useRef(false)
  const playerRef = useRef(null)
  const mountNodeRef = useRef(null)
  const volumeRef = useRef(DEFAULT_VOLUME)

  useEffect(() => {
    volumeRef.current = volume
    if (playerRef.current && typeof playerRef.current.setVolume === 'function') {
      try {
        playerRef.current.setVolume(volume)
      } catch {
        // ignore transient iframe state errors
      }
    }
  }, [volume])

  const initPlayer = useCallback(() => {
    if (playerRef.current || !mountNodeRef.current) return
    if (typeof window === 'undefined' || !window.YT || typeof window.YT.Player !== 'function') return

    playerRef.current = new window.YT.Player(mountNodeRef.current, {
      height: '1',
      width: '1',
      videoId: YT_VIDEO_ID,
      playerVars: {
        autoplay: 1,
        controls: 0,
        disablekb: 1,
        fs: 0,
        loop: 1,
        modestbranding: 1,
        playlist: YT_VIDEO_ID,
        playsinline: 1,
        rel: 0,
      },
      events: {
        onReady: (event) => {
          try {
            event.target.setVolume(volumeRef.current)
            if (!userPausedRef.current) {
              event.target.playVideo()
            }
          } catch {
            // browser autoplay policy may defer until first user gesture
          }
        },
        onStateChange: (event) => {
          // 1 === YT.PlayerState.PLAYING, 2 === PAUSED, 0 === ENDED
          if (event.data === 1) {
            setIsPlaying(true)
          } else if (event.data === 2) {
            setIsPlaying(false)
          } else if (event.data === 0) {
            try {
              event.target.playVideo()
            } catch {
              // ignore
            }
          }
        },
      },
    })
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return

    if (window.YT && typeof window.YT.Player === 'function') {
      initPlayer()
    } else {
      const prevCallback = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevCallback === 'function') prevCallback()
        initPlayer()
      }

      if (!document.querySelector('script[data-yt-bgm-api="true"]')) {
        const tag = document.createElement('script')
        tag.src = 'https://www.youtube.com/iframe_api'
        tag.async = true
        tag.dataset.ytBgmApi = 'true'
        document.head.appendChild(tag)
      }
    }

    // Unlock subtle 40% playback on first user interaction when browser blocks unmuted autoplay on initial load
    const unlockOnGesture = () => {
      if (userPausedRef.current) return
      const p = playerRef.current
      if (!p || typeof p.playVideo !== 'function') return
      try {
        p.setVolume(volumeRef.current)
        const state = typeof p.getPlayerState === 'function' ? p.getPlayerState() : -1
        if (state !== 1) {
          p.playVideo()
        }
      } catch {
        // ignore
      }
    }

    window.addEventListener('pointerdown', unlockOnGesture, { passive: true })
    window.addEventListener('keydown', unlockOnGesture)

    return () => {
      window.removeEventListener('pointerdown', unlockOnGesture)
      window.removeEventListener('keydown', unlockOnGesture)
      if (playerRef.current && typeof playerRef.current.destroy === 'function') {
        try {
          playerRef.current.destroy()
        } catch {
          // ignore
        }
      }
      playerRef.current = null
    }
  }, [initPlayer])

  const handleTogglePlay = () => {
    const p = playerRef.current
    if (!p) {
      setIsPlaying((prev) => {
        userPausedRef.current = prev
        return !prev
      })
      return
    }
    try {
      if (isPlaying) {
        userPausedRef.current = true
        if (typeof p.pauseVideo === 'function') p.pauseVideo()
        setIsPlaying(false)
      } else {
        userPausedRef.current = false
        if (typeof p.setVolume === 'function') p.setVolume(volume)
        if (typeof p.playVideo === 'function') p.playVideo()
        setIsPlaying(true)
      }
    } catch {
      setIsPlaying((v) => !v)
    }
  }

  return (
    <aside
      className="bgm-floating-bar"
      data-testid="ambient-music-player"
      data-video-id={YT_VIDEO_ID}
      data-volume={String(volume)}
      aria-label={isJp ? 'バックグラウンドBGMプレーヤー' : 'Background anime instrumental music player'}
    >
      <div className="bgm-hidden-iframe" aria-hidden="true">
        <div ref={mountNodeRef} />
      </div>

      <button
        type="button"
        className={`bgm-toggle-btn ${isPlaying ? 'is-playing' : ''}`}
        onClick={handleTogglePlay}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? (isJp ? 'BGMを一時停止' : 'Pause background music') : (isJp ? 'BGMを再生' : 'Play background music')}
      >
        <span className="bgm-eq" aria-hidden="true">
          <span className="bgm-bar b1" />
          <span className="bgm-bar b2" />
          <span className="bgm-bar b3" />
        </span>
        <span className="bgm-label">
          {isJp
            ? isPlaying
              ? `アニメBGM 再生中 (${volume}%)`
              : `アニメBGM (${volume}%)`
            : isPlaying
              ? `Anime BGM · ${volume}%`
              : `Play BGM · ${volume}%`}
        </span>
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
          <a
            href={YT_WATCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bgm-source-link"
          >
            <Icon name="external" size={12} />
            <span>{isJp ? 'YouTube音源' : 'Track Source'}</span>
          </a>
        </div>
      )}
    </aside>
  )
}
