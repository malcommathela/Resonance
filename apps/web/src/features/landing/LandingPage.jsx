import React from 'react'
import { LandingNav } from './LandingNav'
import { HeroSection } from './HeroSection'
import { IntroductionSection } from './IntroductionSection'
import { CapabilitiesSection } from './CapabilitiesSection'
import { HowItWorksSection } from './HowItWorksSection'
import { ShowcaseSection } from './ShowcaseSection'
import { ClosingSection } from './ClosingSection'
import { LandingFooter } from './LandingFooter'

export const LandingPage = () => (
  <div className="landing-root min-h-screen overflow-x-hidden bg-[var(--landing-bg)] font-sans text-[var(--landing-ink)] antialiased">
    <LandingNav />
    <main>
      <HeroSection />
      <IntroductionSection />
      <CapabilitiesSection />
      <HowItWorksSection />
      <ShowcaseSection />
      <ClosingSection />
    </main>
    <LandingFooter />
  </div>
)
