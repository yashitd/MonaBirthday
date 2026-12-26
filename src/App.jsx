import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Flower2 } from 'lucide-react'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { OpeningScreen } from './components/opening/OpeningScreen'
import { HeroSection } from './components/home/HeroSection'
import { RelationshipCounter } from './components/home/RelationshipCounter'
import { OurStorySection } from './components/story/OurStorySection'
import { LongDistanceSection } from './components/story/LongDistanceSection'
import { MemoryScrapbook } from './components/memories/MemoryScrapbook'
import { MemoryJar } from './components/memories/MemoryJar'
import { OurFirstsSection } from './components/memories/OurFirstsSection'
import { OpenWhenLetters } from './components/letters/OpenWhenLetters'
import { BirthdayCakeSection } from './components/cake/BirthdayCakeSection'
import { EnchantedRoseGarden } from './components/rose/EnchantedRoseGarden'
import { ReasonsSection } from './components/forever/ReasonsSection'
import { FutureDreamsSection } from './components/forever/FutureDreamsSection'
import { FinalSurpriseSection } from './components/forever/FinalSurpriseSection'
import { MusicPlayer } from './components/common/MusicPlayer'
import { PersonalizationDashboard } from './components/admin/PersonalizationDashboard'
import { useBackgroundMusic } from './hooks/useBackgroundMusic'
import { useStoryStore } from './hooks/useStoryStore'
import { SITE_CONFIG } from './config/siteConfig'

function isEditRoute() {
  return (
    window.location.hash === '#/edit' ||
    new URLSearchParams(window.location.search).get('edit') === '1'
  )
}

export default function App() {
  const [hasEntered, setHasEntered] = useState(false)
  const [roseGardenOpen, setRoseGardenOpen] = useState(false)
  const [editMode, setEditMode] = useState(isEditRoute)
  const [activeSection, setActiveSection] = useState('home')
  const [scrapbookYearFilter, setScrapbookYearFilter] = useState('All')

  const music = useBackgroundMusic()
  const {
    store,
    addMemory,
    updateMemory,
    deleteMemory,
    updateLongDistance,
    addJarNote,
    updateJarNote,
    deleteJarNote,
    updateLetter,
    updateMilestone,
  } = useStoryStore()

  useEffect(() => {
    const syncRoute = () => setEditMode(isEditRoute())
    window.addEventListener('hashchange', syncRoute)
    return () => window.removeEventListener('hashchange', syncRoute)
  }, [])

  const handleOpenSurprise = useCallback(() => {
    setHasEntered(true)
    music.startMusic()
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [music])

  const handleReplayStory = useCallback(() => {
    setRoseGardenOpen(false)
    setHasEntered(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const handleNavigate = useCallback((sectionId) => {
    if (sectionId === 'rose-garden') {
      setActiveSection('rose-garden')
      setRoseGardenOpen(true)
      return
    }
    setRoseGardenOpen(false)
    setActiveSection(sectionId)
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleJumpToScrapbook = useCallback(
    (year) => {
      setScrapbookYearFilter(year)
      handleNavigate('memories')
    },
    [handleNavigate]
  )

  useEffect(() => {
    if (!hasEntered) return

    const ids = SITE_CONFIG.navItems.map((item) => item.id)
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180
      for (let i = ids.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(ids[i])
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(ids[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [hasEntered])

  if (editMode) {
    return (
      <PersonalizationDashboard
        onExit={() => {
          window.location.hash = ''
          setEditMode(false)
        }}
        store={store}
        trackName={music.trackName}
        onLoadCustomTrack={music.loadCustomTrack}
      />
    )
  }

  return (
    <div className="min-h-screen bg-[#FFF0F3] text-[#956B79]">
      <AnimatePresence mode="wait">
        {!hasEntered && (
          <OpeningScreen key="opening" onOpen={handleOpenSurprise} />
        )}
      </AnimatePresence>

      {hasEntered && (
        <motion.div
          key="main-site"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <Navbar
            activeSection={activeSection}
            onNavigate={handleNavigate}
            isMusicPlaying={music.isPlaying}
            onToggleMusic={music.toggleMusic}
          />

          <main>
            {/* Opening → Couple Photo → Counter */}
            <HeroSection onExploreStory={() => handleNavigate('our-story')} />
            <RelationshipCounter />

            {/* Our Love Story → Year-Wise Memories → Miles Apart → Memory Jar → Our Firsts */}
            <OurStorySection
              memories={store.memories}
              onJumpToScrapbook={handleJumpToScrapbook}
            />
            <MemoryScrapbook
              memories={store.memories}
              activeYearFilter={scrapbookYearFilter}
              onChangeYearFilter={setScrapbookYearFilter}
              onAdd={addMemory}
              onUpdate={updateMemory}
              onDelete={deleteMemory}
            />
            <LongDistanceSection
              data={store.longDistance}
              onUpdate={updateLongDistance}
            />
            <MemoryJar
              notes={store.jarNotes}
              onAdd={addJarNote}
              onUpdate={updateJarNote}
              onDelete={deleteJarNote}
            />
            <OurFirstsSection
              milestones={store.milestones}
              onUpdate={updateMilestone}
            />

            {/* Enchanted Rose Garden Portal */}
            <section
              id="rose-garden"
              className="border-b border-[#F8D7E0] bg-gradient-to-b from-[#FFF0F3] via-[#FFD6E0]/55 to-[#FFF0F3] px-6 py-24 text-center text-[#782D49] sm:px-10"
            >
              <div className="mx-auto max-w-2xl">
                <Flower2 className="mx-auto mb-4 h-9 w-9 text-[#F05B85]" strokeWidth={1.4} />
                <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#E6B875]">
                  A Dedicated Sanctuary
                </span>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-medium text-[#782D49] sm:text-5xl">
                  The Enchanted Rose Garden
                </h2>
                <p className="mt-4 font-[family-name:var(--font-editorial)] text-xl italic text-[#956B79]">
                  Step inside a dreamy cherry blossom garden and watch a rose grow from a closed bud and bloom slowly just for you.
                </p>
                <button
                  type="button"
                  onClick={() => setRoseGardenOpen(true)}
                  className="mt-8 cursor-pointer rounded-full bg-[#F05B85] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#FFFAFC] shadow-[0_12px_28px_rgba(240,91,133,0.28)] transition hover:bg-[#C83E68]"
                >
                  Enter Enchanted Rose Garden 🌹
                </button>
              </div>
            </section>

            {/* Magical Birthday Cake */}
            <BirthdayCakeSection />

            {/* Love Letters → 100 Reasons → Future Dreams → Final Surprise */}
            <OpenWhenLetters
              letters={store.letters}
              onUpdateLetter={updateLetter}
            />
            <ReasonsSection />
            <FutureDreamsSection />
            <FinalSurpriseSection onReplayStory={handleReplayStory} />
          </main>

          <Footer />

          {/* Floating Music Controls */}
          <MusicPlayer
            isPlaying={music.isPlaying}
            isMuted={music.isMuted}
            volume={music.volume}
            isLooping={music.isLooping}
            trackName={music.trackName}
            onTogglePlay={music.toggleMusic}
            onToggleMute={music.toggleMute}
            onVolumeChange={music.setVolume}
            onToggleLoop={music.toggleLoop}
          />
        </motion.div>
      )}

      {/* Full-Screen Dedicated Enchanted Rose Garden */}
      <AnimatePresence>
        {roseGardenOpen && (
          <EnchantedRoseGarden
            onClose={() => setRoseGardenOpen(false)}
            onContinueForever={() => handleNavigate('forever')}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
