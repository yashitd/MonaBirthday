import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Volume2, VolumeX, X } from 'lucide-react'
import { SITE_CONFIG } from '../../config/siteConfig'

export function Navbar({ activeSection, onNavigate, isMusicPlaying, onToggleMusic }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (id) => {
    setMobileOpen(false)
    onNavigate(id)
  }

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#F8D7E0] bg-[#FFF0F3]/92 py-3 shadow-[0_6px_24px_rgba(117,71,93,0.06)] backdrop-blur-md'
          : 'border-b border-transparent bg-[#FFF0F3]/70 py-5 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="cursor-pointer text-left focus:outline-none"
        >
          <span className="block font-[family-name:var(--font-display)] text-lg font-medium tracking-wide text-[#782D49] sm:text-xl">
            Our Little Forever
          </span>
          <span className="block text-[9px] font-medium uppercase tracking-[0.28em] text-[#E6B875]">
            Yash &amp; Mona
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {SITE_CONFIG.navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`relative cursor-pointer py-1 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
                  isActive
                    ? 'text-[#782D49]'
                    : 'text-[#956B79]/70 hover:text-[#782D49]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[#E6B875]"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
              </button>
            )
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={isMusicPlaying ? 'Mute ambient music' : 'Play ambient music'}
            title={isMusicPlaying ? 'Pause music' : 'Play gentle music'}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F8D7E0] bg-[#FFF0F3]/70 text-[#782D49] transition-colors hover:bg-[#FFD6E0]/70"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F8D7E0] bg-[#FFF0F3] text-[#782D49] transition-colors hover:bg-[#FFF0F3] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile collapsible menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-[#F8D7E0] bg-[#FFF0F3]/98 lg:hidden"
          >
            <nav className="flex flex-col px-6 py-4" aria-label="Mobile navigation">
              {SITE_CONFIG.navItems.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className={`cursor-pointer border-b border-[#FFD6E0]/40 py-3 text-left text-xs font-medium uppercase tracking-[0.22em] last:border-b-0 ${
                      isActive ? 'text-[#782D49]' : 'text-[#956B79]/75'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
