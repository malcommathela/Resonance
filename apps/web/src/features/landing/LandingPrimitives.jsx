import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { cn } from '@/lib/utils'

const GRID_STYLE = {
  backgroundImage: 'radial-gradient(var(--landing-grid) 1.25px, transparent 1.25px)',
  backgroundSize: '18px 18px',
}

export const CanvasSurface = ({ className, children, style, ...props }) => (
  <div
    className={cn(
      'relative overflow-hidden rounded-[20px] border border-[var(--landing-canvas-border)] bg-[var(--landing-canvas)] text-left text-[var(--landing-node-title)] shadow-[0_24px_40px_rgba(0,0,0,0.07)]',
      className
    )}
    style={{ ...GRID_STYLE, ...style }}
    {...props}
  >
    {children}
  </div>
)

export const LegendCard = ({ className }) => {
  const items = [
    { label: 'Compute', color: 'var(--landing-aqua)' },
    { label: 'Storage', color: 'var(--landing-pink)' },
    { label: 'Database', color: 'var(--landing-yellow)' },
    { label: 'Serverless', color: 'var(--landing-mint)' },
    { label: 'Infrastructure', color: 'var(--landing-violet)' },
  ]

  return (
    <Card
      hover={false}
      className={cn(
        'z-[4] min-w-[132px] rounded-[14px] border-[var(--landing-node-border)] bg-white px-3.5 py-3 shadow-[0_0_0_10px_rgba(250,250,250,0.72),0_6px_20px_rgba(0,0,0,0.04)]',
        className
      )}
    >
      <div className="mb-2 text-[10px] font-semibold leading-[14px] text-[var(--landing-node-title)]">Legend</div>
      {items.map((item) => (
        <div key={item.label} className="mt-1.5 flex items-center gap-2 text-[9px] leading-3 text-[var(--landing-node-label)]">
          <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ background: item.color }} />
          {item.label}
        </div>
      ))}
    </Card>
  )
}

export const StatusCard = ({ label, value, className }) => (
  <Card
    hover={false}
    className={cn(
      'min-w-[136px] rounded-[10px] border-[var(--landing-node-border)] bg-white px-3.5 py-2.5 shadow-[0_4px_14px_rgba(0,0,0,0.04)]',
      className
    )}
  >
    <div className="text-[9px] leading-3 text-[var(--landing-node-label)]">{label}</div>
    <div className="mt-0.5 text-[13px] font-semibold leading-[18px] text-[var(--landing-readout)]">{value}</div>
  </Card>
)

export const StatusColumn = ({ metrics, className }) => (
  <div className={cn('z-[4] flex flex-wrap gap-2.5 md:flex-col', className)}>
    {metrics.map((metric) => (
      <StatusCard key={metric.label} label={metric.label} value={metric.value} />
    ))}
  </div>
)

export const ArchNode = ({ icon: Icon, title, subtitle, className }) => (
  <Card
    hover={false}
    className={cn(
      'relative z-[3] flex min-w-[188px] items-center gap-2.5 rounded-md border border-[var(--landing-node-border)] bg-[var(--landing-node)] p-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.03)]',
      className
    )}
  >
    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--landing-node-border)] bg-white text-[var(--landing-node-title)]">
      <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
    </div>
    <div>
      <div className="text-[11px] font-medium leading-[14px] text-[var(--landing-node-title)]">{title}</div>
      <div className="mt-0.5 text-[9px] leading-3 text-[var(--landing-node-label)]">{subtitle}</div>
    </div>
  </Card>
)

export const Connectors = ({ paths, viewBox = '0 0 1104 650', className }) => {
  const reduce = useReducedMotion()

  return (
    <svg
      className={cn('pointer-events-none absolute inset-0 z-[2] hidden h-full w-full md:block', className)}
      viewBox={viewBox}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {paths.map((path, index) => (
        <motion.path
          key={path}
          d={path}
          fill="none"
          stroke="var(--landing-connector)"
          strokeWidth="1.25"
          strokeDasharray="4 4"
          initial={reduce ? false : { strokeDashoffset: 320 }}
          whileInView={{ strokeDashoffset: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: 0.85 + index * 0.05, ease: 'easeOut' }}
        />
      ))}
    </svg>
  )
}

export const ChatInput = ({ className }) => (
  <div
    className={cn(
      'flex items-center justify-between rounded-lg border border-[var(--landing-node-border)] bg-[var(--landing-canvas)] px-2.5 py-2 text-[10px] leading-[14px] text-[var(--landing-muted-strong)]',
      className
    )}
  >
    <span>Ask about architecture...</span>
    <span aria-hidden="true" className="flex h-[22px] w-[22px] items-center justify-center rounded-md bg-[var(--landing-orange-btn)] text-white">
      <ArrowUpRight className="h-3 w-3" />
    </span>
  </div>
)

export const ChatCard = ({ brand = 'Resonance AI', time = '12:47 PM', question, answer, className, children }) => (
  <Card
    hover={false}
    className={cn(
      'z-[5] w-[437px] max-w-[90%] rounded-[14px] border-[var(--landing-node-border)] bg-white p-4 shadow-[0_18px_40px_rgba(0,0,0,0.1)]',
      className
    )}
  >
    <div className="mb-3 flex items-center justify-between">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold leading-[14px] text-[var(--landing-ink-dark)]">
        <span className="h-[7px] w-[7px] rounded-full bg-[var(--landing-orange)]" />
        {brand}
      </div>
      <div className="text-[9px] leading-3 text-[var(--landing-muted-strong)]">{time}</div>
    </div>
    <div className="mb-2.5 rounded-lg border border-[#ececee] bg-[var(--landing-node)] px-3 py-[9px] text-[11px] leading-4 text-[var(--landing-ink-dark)]">
      {question}
    </div>
    {answer ? <div className="mb-3.5 text-[11px] leading-[17px] text-[var(--landing-node-label)]">{answer}</div> : null}
    {children}
    <ChatInput />
  </Card>
)

export const OrangeUnderline = ({ children }) => (
  <span className="text-[var(--landing-ink-dark)] underline decoration-[var(--landing-orange)] decoration-[1.5px] underline-offset-2">
    {children}
  </span>
)

export const MiniCanvas = ({ children, className }) => (
  <div
    className={cn(
      'mt-6 w-full self-end rounded-[14px] border border-[var(--landing-canvas-border)] bg-[var(--landing-canvas)] p-3 text-[var(--landing-node-title)] shadow-[0_12px_24px_rgba(0,0,0,0.2)] sm:w-[290px]',
      className
    )}
    style={{ backgroundImage: 'radial-gradient(var(--landing-grid) 1px, transparent 1px)', backgroundSize: '14px 14px' }}
  >
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  </div>
)

export const Reveal = ({ children, className, delay = 0, y = 16 }) => {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
