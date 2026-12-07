import React, { Suspense } from 'react'

const FuzzyCritterFooter = React.lazy(() => import('./FuzzyCritterFooter'))

const COLUMNS = [
  {
    title: 'Product',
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
    title: 'Solutions',
    links: [
      { label: 'Microservices', href: '#capabilities' },
      { label: 'Cloud Architecture', href: '#capabilities' },
      { label: 'Enterprise Systems', href: '#capabilities' },
      { label: 'DevOps', href: '#how-it-works' },
      { label: 'Cloud Migration', href: '#how-it-works' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#introduction' },
      { label: 'Careers', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
]

const LEGAL = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
]

const CRITTERS = [
  { shape: 'cloud', colors: ['#e3743a', '#ffd9c2'], eyes: 'dashes', size: 1.08 },
  { shape: 'flower', colors: ['#c05a86', '#fad9f2'], eyes: 'short', size: 0.86 },
  { shape: 'cube', colors: ['#2e7ed6', '#d9f4f5'], eyes: 'pills', size: 1.22 },
  { shape: 'triangle', colors: ['#e5484d', '#ffa89c'], eyes: 'short', size: 1.05 },
  { shape: 'bean', colors: ['#28a765', '#d4edc5'], eyes: 'big', size: 0.96 },
  { shape: 'puff', colors: ['#8a6fd4', '#e7ddfa'], eyes: 'pills', size: 0.95 },
]

export const LandingFooter = () => (
  <Suspense fallback={<div className="h-[420px] border-t border-[var(--landing-badge-border)] bg-[var(--landing-bg)]" />}>
    <FuzzyCritterFooter
      wordmark="Resonance"
      name="Resonance"
      tagline="AI-powered architecture intelligence, simulation, and optimization."
      columns={COLUMNS}
      legal={LEGAL}
      copyright="Copyright © 2025 Resonance. All rights reserved."
      critters={CRITTERS}
      dropLabel="Drop them again"
    />
  </Suspense>
)
