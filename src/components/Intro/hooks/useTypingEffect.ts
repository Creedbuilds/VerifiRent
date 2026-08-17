import { useState, useEffect, useRef } from 'react'

interface UseTypingEffectOptions {
  text: string
  speed?: number
  delay?: number
  enabled?: boolean
}

export function useTypingEffect({
  text,
  speed = 65,
  delay = 300,
  enabled = true
}: UseTypingEffectOptions): { displayedText: string; isComplete: boolean } {
  const [displayedText, setDisplayedText] = useState('')
  const [isComplete, setIsComplete] = useState(false)
  const enabledRef = useRef(enabled)
  const textRef = useRef(text)

  useEffect(() => {
    enabledRef.current = enabled
    textRef.current = text
  }, [enabled, text])

  useEffect(() => {
    if (!enabledRef.current) {
      setDisplayedText('')
      setIsComplete(false)
      return
    }

    setDisplayedText('')
    setIsComplete(false)

    const startTimeout = setTimeout(() => {
      let currentIndex = 0

      const typeNextChar = () => {
        if (currentIndex < textRef.current.length) {
          currentIndex++
          setDisplayedText(textRef.current.slice(0, currentIndex))
          // Realistic slight variance in typing interval
          const randomSpeed = speed + (Math.random() * 40 - 20)
          timer = setTimeout(typeNextChar, Math.max(30, randomSpeed))
        } else {
          setIsComplete(true)
        }
      }

      let timer = setTimeout(typeNextChar, speed)
      return () => clearTimeout(timer)
    }, delay)

    return () => clearTimeout(startTimeout)
  }, [speed, delay])

  return { displayedText, isComplete }
}
