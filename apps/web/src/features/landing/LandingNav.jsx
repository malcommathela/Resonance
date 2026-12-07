import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const LINKS = [
  { label: 'Product', href: '#capabilities' },
  { label: 'About', href: '#introduction' },
  { label: 'Pricing', href: '#showcase' },
  { label: 'Resources', href: '#how-it-works', chevron: true },
]

export const LandingNav = () => (
  <header className="mx-auto w-full max-w-[1440px] px-5 pt-4">
    <nav
      aria-label="Primary"
      className="flex h-16 items-center justify-between rounded-xl bg-white px-5 text-[var(--landing-ink-dark)]"
    >
      <Link to="/landing" className="text-base font-normal leading-5 tracking-[-0.5px] text-[var(--landing-ink-black)]">
        Resonance
      </Link>

      <div className="hidden items-center gap-[25px] md:flex">
        {LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="relative inline-flex items-center gap-1 py-1 text-xs leading-4 text-[var(--landing-ink-dark)] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[var(--landing-ink-dark)] after:transition-transform after:duration-150 after:content-[''] hover:after:scale-x-100"
          >
            {link.label}
            {link.chevron ? <ChevronDown className="h-3 w-3" strokeWidth={1.75} /> : null}
          </a>
        ))}
      </div>

      <Button
        asChild
        size="sm"
        className="group h-10 rounded-lg bg-[var(--landing-ink-black)] px-3.5 text-xs font-normal text-white hover:bg-[#1a1a1a]"
      >
        <Link to="/sign-up">
          Get a demo
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
        </Link>
      </Button>
    </nav>
  </header>
)
