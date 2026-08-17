import { useEffect, useRef, useState } from 'react'

interface UseScrollVisibilityOptions {
  threshold?: number
  rootMargin?: string
  once?: boolean
}

/**
 * Returns true when the referenced element enters the viewport.
 * Automatically disconnects after first trigger when `once` is true (default).
 */
export function useScrollVisibility<T extends Element = HTMLDivElement>(
  options: UseScrollVisibilityOptions = {}
): [React.RefObject<T | null>, boolean] {
  const { threshold = 0.15, rootMargin = '0px 0px -60px 0px', once = true } = options
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return [ref, inView]
}
