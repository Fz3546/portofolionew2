import { useEffect, useRef, useState } from 'react'

/**
 * Cycles through a list of words with a typewriter effect.
 * Returns the currently visible text.
 */
export function useTypewriter(
  words,
  { typeSpeed = 62, deleteSpeed = 32, holdTime = 1700, startDelay = 250 } = {},
) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [started, setStarted] = useState(false)
  const wordsRef = useRef(words)
  wordsRef.current = words

  useEffect(() => {
    const timer = window.setTimeout(() => setStarted(true), startDelay)
    return () => window.clearTimeout(timer)
  }, [startDelay])

  useEffect(() => {
    if (!started) return undefined

    const list = wordsRef.current
    const current = list[wordIndex % list.length]
    let timer

    if (!deleting && text === current) {
      timer = window.setTimeout(() => setDeleting(true), holdTime)
    } else if (deleting && text === '') {
      timer = window.setTimeout(() => {
        setDeleting(false)
        setWordIndex((index) => (index + 1) % list.length)
      }, 180)
    } else {
      timer = window.setTimeout(
        () => {
          setText(current.slice(0, text.length + (deleting ? -1 : 1)))
        },
        deleting ? deleteSpeed : typeSpeed,
      )
    }

    return () => window.clearTimeout(timer)
  }, [text, deleting, wordIndex, started, typeSpeed, deleteSpeed, holdTime])

  return text
}
