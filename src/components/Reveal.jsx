import { useEffect, useRef } from 'react'

export default function Reveal({ children, className = '', delay = 0, as = 'div' }) {
  const ref = useRef(null)
  const Tag = as

  useEffect(() => {
    const el = ref.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      el.classList.add('is-in')
      return
    }

    const frame = window.requestAnimationFrame(() => {
      el.classList.add('is-in')
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal${className ? ` ${className}` : ''}`}
      style={delay ? { '--delay': `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
