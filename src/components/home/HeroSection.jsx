import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Camera, Heart, ImagePlus, Trash2 } from 'lucide-react'
import { SITE_CONFIG } from '../../config/siteConfig'
import { useLocalPhoto } from '../../hooks/useLocalPhoto'
import { OrnamentalDivider } from '../common/OrnamentalDivider'

export function HeroSection({ onExploreStory }) {
  const { photoUrl, uploadPhoto, removePhoto } = useLocalPhoto()
  const fileInputRef = useRef(null)

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    if (file) {
      uploadPhoto(file)
    }
    event.target.value = ''
  }

  return (
    <section
      id="home"
      className="paper-grain relative flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-[#FFF0F3] via-[#FFF0F3] to-[#FFF0F3]/55 pt-28 pb-20 sm:pt-32 lg:pt-28"
    >
      {/* Delicate ambient watercolor shapes */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#FFD6E0]/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#FFE5EC]/45 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12">
        {/* Left editorial typography */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left"
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-[#F8D7E0] bg-[#FFF0F3]/65 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.26em] text-[#956B79]">
            <Heart className="h-3 w-3 fill-[#FF9EB5] text-[#FF9EB5]" />
            {SITE_CONFIG.relationshipStartDisplay}
          </span>

          <h1 className="mt-7 font-[family-name:var(--font-display)] text-5xl leading-[1.08] font-medium tracking-tight text-[#782D49] sm:text-6xl lg:text-[4.25rem]">
            {SITE_CONFIG.hero.headline}
          </h1>

          <p className="mt-5 max-w-lg font-[family-name:var(--font-editorial)] text-xl italic leading-relaxed text-[#956B79]/90 sm:text-2xl">
            {SITE_CONFIG.hero.supportingText}
          </p>

          <OrnamentalDivider className="my-7 lg:justify-start" />

          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#956B79]/75">
            {SITE_CONFIG.couple.boyfriend.name} ({SITE_CONFIG.couple.boyfriend.city}) &nbsp;·&nbsp;{' '}
            {SITE_CONFIG.couple.girlfriend.name} ({SITE_CONFIG.couple.girlfriend.city})
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <button
              type="button"
              onClick={onExploreStory}
              className="cursor-pointer rounded-full border border-[#E6B875] bg-[#F05B85] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#FFF0F3] shadow-[0_12px_28px_rgba(113,59,82,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C83E68]"
            >
              Begin Our Story
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-[#E6B875]/65 bg-[#FFF0F3] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#782D49] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFF0F3]"
            >
              <Camera className="h-3.5 w-3.5 text-[#E6B875]" />
              {photoUrl ? 'Change Our Photo' : 'Add Our Photo'}
            </button>
          </div>
        </motion.div>

        {/* Right Luxury Polaroid / Editorial Couple Photo Frame */}
        <motion.div
          initial={{ opacity: 0, y: 28, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-6 lg:justify-end"
        >
          <div className="relative w-full max-w-[410px]">
            {/* Decorative gold back frame */}
            <div
              className="pointer-events-none absolute -top-3 -right-3 -bottom-3 -left-3 rotate-2 rounded-sm border border-[#F8D7E0] bg-[#FFD6E0]/25"
              aria-hidden="true"
            />

            {/* Main Polaroid card */}
            <div className="relative rotate-[-1deg] rounded-sm border border-[#F8D7E0] bg-[#FFFAFC] p-4 pb-8 shadow-[0_24px_60px_rgba(113,59,82,0.14)] transition-transform duration-500 hover:rotate-0 sm:p-5 sm:pb-9">
              {/* Subtle top tape accent */}
              <div
                className="pointer-events-none absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-[-1deg] border border-[#F8D7E0] bg-[#FFF0F3]/80 backdrop-blur-[2px]"
                aria-hidden="true"
              />

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                aria-label="Upload our real couple photograph"
              />

              {photoUrl ? (
                <div className="group relative aspect-[4/5] w-full overflow-hidden bg-[#FFF0F3]">
                  <img
                    src={photoUrl}
                    alt="Yash and Mona"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute right-3 bottom-3 flex gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="cursor-pointer rounded-full border border-[#FFF0F3]/80 bg-[#782D49]/85 p-2 text-[#FFF0F3] backdrop-blur-sm transition hover:bg-[#C83E68]"
                      title="Replace photograph"
                    >
                      <Camera className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={removePhoto}
                      className="cursor-pointer rounded-full border border-[#FFF0F3]/80 bg-[#782D49]/85 p-2 text-[#FFF0F3] backdrop-blur-sm transition hover:bg-[#C83E68]"
                      title="Remove photograph"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="group flex aspect-[4/5] w-full cursor-pointer flex-col items-center justify-center border border-dashed border-[#E6B875]/60 bg-gradient-to-b from-[#FFF0F3]/65 to-[#FFE5EC]/40 px-6 text-center transition-colors duration-300 hover:border-[#782D49]/60 hover:from-[#FFF0F3]"
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#F8D7E0] bg-[#FFF0F3] text-[#782D49] shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <ImagePlus className="h-6 w-6 text-[#FF9EB5]" />
                  </div>
                  <p className="font-[family-name:var(--font-display)] text-lg font-medium text-[#782D49]">
                    Our Special Photograph
                  </p>
                  <p className="mt-2 max-w-[230px] text-xs leading-relaxed text-[#956B79]/75">
                    Click here to place our real photograph together. It stays private on your device.
                  </p>
                  <span className="mt-5 rounded-full border border-[#E6B875]/60 bg-[#FFF0F3] px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#782D49]">
                    Upload Photo
                  </span>
                </button>
              )}

              {/* Polaroid caption */}
              <div className="mt-5 text-center">
                <p className="font-[family-name:var(--font-hand)] text-xl text-[#782D49] sm:text-2xl">
                  &ldquo;{SITE_CONFIG.hero.photoCaption}&rdquo;
                </p>
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.26em] text-[#E6B875]">
                  Yash &amp; Mona · Est. 05.09.2024
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
