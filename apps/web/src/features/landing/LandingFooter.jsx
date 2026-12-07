import React from 'react'
import { Link } from 'react-router-dom'

const COLUMNS = [
  {
    heading: 'Product',
    links: [
      { label: 'Architecture Designer', href: '#capabilities' },
      { label: 'System Simulation', href: '#showcase' },
      { label: 'Performance Analysis', href: '#capabilities' },
      { label: 'Cost Optimization', href: '#capabilities' },
      { label: 'Security Compliance', href: '#capabilities' },
      { label: 'AI Assistant', href: '#closing' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { label: 'Microservices', href: '#capabilities' },
      { label: 'Cloud Architecture', href: '#capabilities' },
      { label: 'Enterprise Systems', href: '#capabilities' },
      { label: 'DevOps', href: '#how-it-works' },
      { label: 'Cloud Migration', href: '#how-it-works' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '#introduction' },
      { label: 'Careers', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Contact', href: '#' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
    ],
  },
]

export const LandingFooter = () => (
  <footer className="mt-20 bg-[var(--landing-footer-bg)] px-5 pb-[60px] pt-20">
    <div className="mx-auto w-full max-w-[1152px]">
      <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Link to="/landing" className="text-base font-normal leading-5 tracking-[-0.5px] text-[var(--landing-ink)]">
            Resonance
          </Link>
          <div className="mt-[18px] text-xs leading-4 text-[var(--landing-footer-ink)]">Copyright © 2025 Resonance. All rights reserved.</div>
          <div className="mt-4 text-xs leading-4 text-[var(--landing-footer-ink)]">
            Designed by <a href="#" className="underline underline-offset-2">4D Design</a>
          </div>
          <div className="mt-[30px] inline-flex items-center gap-[7px] rounded-lg border border-[var(--landing-badge-border)] px-2.5 py-[5px] text-xs leading-4 text-[var(--landing-footer-ink)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--landing-green)]" />
            v1.0.0
          </div>
        </div>

        {COLUMNS.map((column) => (
          <div key={column.heading}>
            <div className="mb-[25px] text-xs font-normal leading-4 text-[var(--landing-footer-heading)]">{column.heading}</div>
            <ul className="flex list-none flex-col gap-[13px]">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-xs leading-4 text-[var(--landing-footer-ink)] transition-colors hover:text-[var(--landing-ink)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </footer>
)
