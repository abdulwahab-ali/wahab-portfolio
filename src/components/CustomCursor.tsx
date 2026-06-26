import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const posRef = useRef({ x: -100, y: -100 })
  const ringPosRef = useRef({ x: -100, y: -100 })
  const rafRef = useRef<number>(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches
    if (isTouchDevice) return

    document.body.style.cursor = 'none'

    function getElementBg(el: Element | null): 'dark' | 'light' {
      if (!el) return 'dark'
      const style = window.getComputedStyle(el)
      const bg = style.backgroundColor
      const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/)
      if (match) {
        const r = parseInt(match[1])
        const g = parseInt(match[2])
        const b = parseInt(match[3])
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
        if (luminance > 0.55) return 'light'
      }
      const parent = el.parentElement
      if (parent && parent !== document.body) return getElementBg(parent)
      return 'dark'
    }

    function getCursorState(x: number, y: number): {
      color: string
      ringColor: string
      dotScale: number
      ringScale: number
      blend: string
    } {
      const el = document.elementFromPoint(x, y)

      const isLink = el?.closest('a, button, [role="button"], input, textarea, select, label, .project-card') !== null
      const isText = el?.closest('h1, h2, h3, p, span, li') !== null
      const isInput = el?.closest('input, textarea') !== null
      const isHero = el?.closest('#home') !== null
      const isCard = el?.closest('.project-card-hover') !== null

      const bgMode = getElementBg(el)

      let color = '#C8F135'
      let ringColor = 'rgba(200,241,53,0.35)'
      let blend = 'normal'

      if (bgMode === 'light') {
        color = '#0B0B0B'
        ringColor = 'rgba(11,11,11,0.3)'
      } else if (isHero) {
        color = '#C8F135'
        ringColor = 'rgba(200,241,53,0.3)'
      }

      let dotScale = 1
      let ringScale = 1

      if (isInput) {
        dotScale = 0.2
        ringScale = 1.8
        color = '#ffffff'
        ringColor = 'rgba(255,255,255,0.25)'
      } else if (isLink) {
        dotScale = 0.3
        ringScale = 2.8
        blend = 'difference'
        color = '#ffffff'
        ringColor = 'rgba(200,241,53,0.2)'
      } else if (isCard) {
        dotScale = 0.5
        ringScale = 3.5
      } else if (isText) {
        dotScale = 0.15
        ringScale = 1.4
      }

      return { color, ringColor, dotScale, ringScale, blend }
    }

    function onMouseMove(e: MouseEvent) {
      posRef.current = { x: e.clientX, y: e.clientY }
      if (!visible) setVisible(true)
    }

    function onMouseLeave() { setVisible(false) }
    function onMouseEnter() { setVisible(true) }

    function animate() {
      const dot = dotRef.current
      const ring = ringRef.current
      if (!dot || !ring) { rafRef.current = requestAnimationFrame(animate); return }

      const tx = posRef.current.x
      const ty = posRef.current.y

      ringPosRef.current.x += (tx - ringPosRef.current.x) * 0.12
      ringPosRef.current.y += (ty - ringPosRef.current.y) * 0.12

      const state = getCursorState(tx, ty)

      dot.style.transform = `translate(${tx}px, ${ty}px) translate(-50%, -50%) scale(${state.dotScale})`
      dot.style.backgroundColor = state.color
      dot.style.mixBlendMode = state.blend as any

      ring.style.transform = `translate(${ringPosRef.current.x}px, ${ringPosRef.current.y}px) translate(-50%, -50%) scale(${state.ringScale})`
      ring.style.borderColor = state.ringColor

      rafRef.current = requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mouseenter', onMouseEnter)
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      document.body.style.cursor = ''
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mouseenter', onMouseEnter)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '10px',
          height: '10px',
          borderRadius: '50%',
          backgroundColor: '#C8F135',
          pointerEvents: 'none',
          zIndex: 99999,
          willChange: 'transform',
          transition: 'background-color 0.15s ease, opacity 0.2s ease',
          opacity: visible ? 1 : 0,
        }}
      />
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          border: '1.5px solid rgba(200,241,53,0.35)',
          backgroundColor: 'transparent',
          pointerEvents: 'none',
          zIndex: 99998,
          willChange: 'transform',
          transition: 'border-color 0.2s ease, opacity 0.2s ease',
          opacity: visible ? 1 : 0,
        }}
      />
    </>
  )
}
