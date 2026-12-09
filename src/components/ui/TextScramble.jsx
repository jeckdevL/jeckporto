import { useCallback, useEffect, useRef, useState } from "react"

// Historical component name kept for compatibility; rendering is a left-to-right typewriter.
export default function TextScramble({ text = "", className = "", as: Component = "span", delay = 0, duration = 900, trigger = "inView", hoverRescramble = false, immediate = false, ...props }) {
  const [display, setDisplay] = useState(text)
  const [progress, setProgress] = useState(text ? 1 : 0)
  const frameRef = useRef(0)
  const timerRef = useRef(0)

  const typeText = useCallback(() => {
    cancelAnimationFrame(frameRef.current)
    if (!text) {
      setDisplay("")
      setProgress(0)
      return
    }

    setDisplay("")
    setProgress(0)
    const startedAt = performance.now()
    const tick = (now) => {
      const nextProgress = Math.min(1, (now - startedAt) / Math.max(260, duration))
      const characterCount = Math.min(text.length, Math.max(1, Math.floor(nextProgress * text.length)))
      setDisplay(text.slice(0, characterCount))
      setProgress(nextProgress)
      if (nextProgress < 1) frameRef.current = requestAnimationFrame(tick)
      else setDisplay(text)
    }
    frameRef.current = requestAnimationFrame(tick)
  }, [text, duration])

  useEffect(() => {
    window.clearTimeout(timerRef.current)
    cancelAnimationFrame(frameRef.current)
    setDisplay(text)
    setProgress(text ? 1 : 0)
    if (immediate || trigger === "hover") return undefined
    timerRef.current = window.setTimeout(typeText, Math.max(0, delay))
    return () => {
      window.clearTimeout(timerRef.current)
      cancelAnimationFrame(frameRef.current)
    }
  }, [text, delay, trigger, typeText, immediate])

  useEffect(() => () => {
    window.clearTimeout(timerRef.current)
    cancelAnimationFrame(frameRef.current)
  }, [])

  const finished = progress >= 1
  return (
    <Component
      data-no-cursor
      aria-label={text}
      className={`text-scramble ${className}`}
      onMouseEnter={hoverRescramble ? typeText : undefined}
      {...props}
    >
      <span className="text-scramble__measure" aria-hidden="true">{text}</span>
      <span className="text-scramble__content" aria-hidden="true">{display}</span>
      <span
        className={`text-scramble__underline${finished ? " is-finished" : ""}`}
        style={{ width: `${progress * 100}%` }}
        aria-hidden="true"
      />
      <span
        className={`text-scramble__caret${finished ? " is-finished" : ""}`}
        style={{ left: `${progress * 100}%` }}
        aria-hidden="true"
      />
    </Component>
  )
}
