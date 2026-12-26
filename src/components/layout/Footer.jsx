import { OrnamentalDivider } from '../common/OrnamentalDivider'
import { SITE_CONFIG } from '../../config/siteConfig'

export function Footer() {
  return (
    <footer className="relative border-t border-[#F8D7E0] bg-[#FFF0F3]/65 px-6 py-14 text-center">
      <div className="mx-auto max-w-3xl">
        <p className="font-[family-name:var(--font-display)] text-2xl font-medium text-[#782D49] sm:text-3xl">
          Our Little Forever
        </p>
        <p className="mt-2 font-[family-name:var(--font-editorial)] text-lg italic text-[#956B79]/85">
          {SITE_CONFIG.subtitle}
        </p>

        <OrnamentalDivider className="my-6" />

        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#956B79]/80">
          {SITE_CONFIG.couple.boyfriend.name} &amp; {SITE_CONFIG.couple.girlfriend.name} ·{' '}
          {SITE_CONFIG.couple.boyfriend.city} &amp; {SITE_CONFIG.couple.girlfriend.city}
        </p>
        <p className="mt-3 text-xs text-[#956B79]/60">
          Crafted with endless love for Mona&apos;s Birthday.
        </p>
      </div>
    </footer>
  )
}
