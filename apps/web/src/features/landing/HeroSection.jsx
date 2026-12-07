import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Cloud, Cpu, Database, FileText, Layers, Zap } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import {
  ArchNode,
  CanvasSurface,
  ChatCard,
  Connectors,
  LegendCard,
  OrangeUnderline,
  StatusColumn,
} from './LandingPrimitives'
import { LogoCloud } from './LogoCloud'

const PATHS = [
  'M 388 125 L 716 125',
  'M 294 156 L 294 270',
  'M 294 332 L 294 450',
  'M 388 300 L 716 300',
  'M 810 156 L 810 270',
  'M 810 332 L 810 450',
]

const NODES = [
  { icon: Cpu, title: 'EC2 Instance', subtitle: 'us-east-1 · Running', className: 'md:left-[18.1%] md:top-[96px]' },
  { icon: FileText, title: 'EFS', subtitle: 'File Storage', className: 'md:left-[18.1%] md:top-[270px]' },
  { icon: Cloud, title: 'S3 Bucket', subtitle: 'static-website-assets', className: 'md:left-[18.1%] md:top-[450px]' },
  { icon: Database, title: 'DynamoDB', subtitle: 'users-table · on-demand', className: 'md:left-[64.9%] md:top-[96px]' },
  { icon: Zap, title: 'Lambda Function', subtitle: 'image-resizer.py', className: 'md:left-[64.9%] md:top-[270px]' },
  { icon: Layers, title: 'CloudFormation', subtitle: 'prod-stack · v2.4.1', className: 'md:left-[64.9%] md:top-[450px]' },
]

const METRICS = [
  { label: 'CPU Usage', value: '45%' },
  { label: 'Request Count', value: '1,284' },
  { label: 'Response Time', value: '142ms' },
]

export const HeroSection = () => {
  const reduce = useReducedMotion()

  return (
    <section className="relative px-5 pt-16 text-center md:pt-[100px]">
      <div className="mx-auto w-full max-w-[1152px]">
        <div className="inline-flex items-center justify-center rounded-[18px] bg-white/[0.08] px-2 py-[3px] text-xs leading-4 text-[var(--landing-ink)]">
          Introducing Resonance
        </div>

        <h1 className="mt-7 text-[42px] font-normal leading-[48px] tracking-[-2px] text-[var(--landing-ink)] md:text-[68px] md:leading-[75px] md:tracking-[-3px]">
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              initial={reduce ? false : { y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              Design, Simulate and
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              initial={reduce ? false : { y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              Optimize Architectures
            </motion.span>
          </span>
        </h1>

        <p className="mx-auto mt-[18px] max-w-[560px] text-[15px] leading-6 text-[var(--landing-muted)]">
          AI-powered platform for software architecture intelligence, simulation, and optimization
        </p>

        <div className="mt-[30px]">
          <Button
            asChild
            size="sm"
            className="group h-10 rounded-lg bg-[var(--landing-orange-btn)] px-3.5 text-xs font-normal text-white hover:bg-[#ea7e46]"
          >
            <Link to="/sign-up">
              Start now
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
            </Link>
          </Button>
        </div>
      </div>

      <div className="mx-auto mt-10 w-full max-w-[1104px] px-5 md:px-0">
        <CanvasSurface
          role="img"
          aria-label="Architecture canvas showing AWS services, live metrics, and the Resonance AI assistant"
          className="flex min-h-[520px] flex-col gap-3 p-4 md:block md:h-[650px] md:p-0"
        >
          <LegendCard className="relative md:absolute md:left-5 md:top-5" />
          <StatusColumn metrics={METRICS} className="relative md:absolute md:right-5 md:top-5" />
          <Connectors paths={PATHS} />

          {NODES.map((node) => (
            <ArchNode
              key={node.title}
              icon={node.icon}
              title={node.title}
              subtitle={node.subtitle}
              className={`md:absolute ${node.className}`}
            />
          ))}

          <ChatCard
            className="relative mx-auto mt-3 md:absolute md:left-1/2 md:top-1/2 md:mt-0 md:-translate-x-1/2 md:-translate-y-[44%]"
            question="Where are the static assets being stored and served from?"
            answer={
              <>
                The static website assets are stored in the S3 Bucket named{' '}
                <OrangeUnderline>static-website-assets</OrangeUnderline> (us-east-1) and served globally via{' '}
                <OrangeUnderline>CloudFront CDN</OrangeUnderline>.
              </>
            }
          />

          <div className="pointer-events-none absolute inset-y-0 right-0 z-[6] hidden w-40 bg-gradient-to-l from-[var(--landing-bg)] to-transparent md:block" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] hidden h-[200px] bg-gradient-to-t from-[var(--landing-bg)] to-transparent md:block" />
        </CanvasSurface>
      </div>

      <div className="mx-auto mt-16 w-full max-w-[1104px] md:mt-20">
        <h2 className="mb-6 text-center text-lg font-medium tracking-tight text-[var(--landing-muted)] md:text-2xl">
          Companies we <span className="font-semibold text-[var(--landing-orange)]">collaborate</span> with.
        </h2>
        <LogoCloud />
      </div>
    </section>
  )
}
