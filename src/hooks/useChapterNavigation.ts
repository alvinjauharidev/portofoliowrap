import { useEffect, useState } from 'react'
import { chapters } from '../data/portfolio'

export function useChapterNavigation() {
  const [active, setActive] = useState(chapters[0].id)

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'))
    if (typeof IntersectionObserver === 'undefined') {
      const updateActive = () => {
        const marker = window.scrollY + window.innerHeight * 0.4
        const current = [...sections].reverse().find((section) => section.offsetTop <= marker)
        if (current) setActive(current.id)
      }
      updateActive()
      window.addEventListener('scroll', updateActive, { passive: true })
      return () => window.removeEventListener('scroll', updateActive)
    }

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(visible.target.id)
    }, { threshold: [0.2, 0.45, 0.7] })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const goTo = (id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    target.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'start',
    })
  }

  return { active, goTo }
}
