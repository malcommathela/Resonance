import React, { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Badge } from '@/components/ui/Badge'

const Line = ({ children, delay }) => {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { once: true, amount: 0.4 })

  return (
    <span ref={ref} className="block overflow-hidden">
      <motion.span
        className="block"
        initial={false}
        animate={inView || reduce ? { y: 0, opacity: 1 } : { y: '105%', opacity: 0 }}
        transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export const IntroductionSection = () => (
  <section
    id="introduction"
    className="relative flex min-h-[650px] flex-col items-center overflow-hidden px-5 pb-[100px] pt-[110px] text-center"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-[-180px] left-1/2 z-0 h-[360px] w-[820px] max-w-none -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(55,148,134,0.34)_0%,rgba(55,148,134,0)_70%)]"
    />

    <div className="relative z-[1] max-w-[980px]">
      <Badge
        variant="outline"
        className="rounded-[5px] border-[var(--landing-orange-border)] px-[9px] py-1.5 text-xs font-normal leading-4 text-[var(--landing-orange)]"
      >
        Intelligent Architecture Management
      </Badge>

      <h2 className="mt-[30px] text-[32px] font-normal leading-[38px] tracking-[-1px] text-[var(--landing-muted-strong)] md:text-[48px] md:leading-[55px]">
        <Line delay={0}>Transform software architecture from static diagrams</Line>
        <Line delay={0.08}>into dynamic, intelligent systems that evolve</Line>
        <Line delay={0.16}>with your business needs</Line>
      </h2>
    </div>
  </section>
)
