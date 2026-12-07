import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Cloud, Cpu, Database, FileText, Layers, Zap } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ArchNode, CanvasSurface, Connectors, LegendCard, StatusColumn } from './LandingPrimitives'

const TABS = [
  'Architecture Designer',
  'Code-to-Architecture Mapping',
  'Architecture Analysis',
  'System Simulation',
  'Performance Prediction',
  'Cost Optimization',
  'Security Compliance',
]

const PATHS = [
  'M 388 125 L 764 125',
  'M 294 156 L 294 270',
  'M 294 332 L 294 450',
  'M 388 300 L 764 300',
  'M 858 156 L 858 270',
  'M 858 332 L 858 450',
]

const NODES = [
  { icon: Cpu, title: 'EC2 Instance', subtitle: 'us-east-1 · Running', className: 'md:left-[17.4%] md:top-[96px]' },
  { icon: FileText, title: 'EFS', subtitle: 'File Storage', className: 'md:left-[17.4%] md:top-[270px]' },
  { icon: Cloud, title: 'S3 Bucket', subtitle: 'static-website-assets', className: 'md:left-[17.4%] md:top-[450px]' },
  { icon: Database, title: 'DynamoDB', subtitle: 'users-table · on-demand', className: 'md:left-[66.3%] md:top-[96px]' },
  { icon: Zap, title: 'Lambda Function', subtitle: 'image-resizer.py', className: 'md:left-[66.3%] md:top-[270px]' },
  { icon: Layers, title: 'CloudFormation', subtitle: 'prod-stack · v2.4.1', className: 'md:left-[66.3%] md:top-[450px]' },
]

const SCENARIOS = {
  spike: { label: 'Traffic Spike', rate: '1,500 req/min', load: '500 concurrent', fail: '2%', cpu: '78%', req: '2,840', rt: '214ms' },
  failure: { label: 'Failure Injection', rate: '920 req/min', load: '310 concurrent', fail: '18%', cpu: '64%', req: '1,092', rt: '485ms' },
  custom: { label: 'Custom Scenario', rate: '2,200 req/min', load: '850 concurrent', fail: '4%', cpu: '86%', req: '3,410', rt: '188ms' },
}

const IDLE_METRICS = { cpu: '45%', req: '1,284', rt: '142ms' }

export const ShowcaseSection = () => {
  const [activeTab, setActiveTab] = useState('System Simulation')
  const [scenario, setScenario] = useState('spike')
  const [metrics, setMetrics] = useState(IDLE_METRICS)

  const params = SCENARIOS[scenario]
  const statusMetrics = [
    { label: 'CPU Usage', value: metrics.cpu },
    { label: 'Request Count', value: metrics.req },
    { label: 'Response Time', value: metrics.rt },
  ]

  return (
    <section id="showcase" className="relative overflow-hidden bg-[var(--landing-bg)] px-5 pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-120px] left-1/2 z-0 h-[420px] w-[960px] max-w-none -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(52,142,128,0.3)_0%,rgba(52,142,128,0)_70%)]"
      />

      <div className="relative z-[1] mx-auto w-full max-w-[1152px]">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <h2 className="max-w-[560px] text-[28px] font-normal leading-[34px] tracking-[-0.5px] text-[var(--landing-muted)] md:text-[32px] md:leading-[38px]">
            Experience the complete architecture management workflow
          </h2>
          <Button
            asChild
            size="sm"
            className="group h-10 rounded-lg bg-[var(--landing-dark-btn)] px-3.5 text-xs font-normal text-[var(--landing-ink)] hover:bg-[#333333]"
          >
            <Link to="/sign-up">
              Start now
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
            </Link>
          </Button>
        </div>

        <div role="tablist" aria-label="Workflow capabilities" className="relative mt-10 flex flex-wrap items-center justify-between gap-1 rounded-xl border border-[var(--landing-tab-track-border)] bg-[var(--landing-tab-track)] p-[5px]">
          {TABS.map((tab) => {
            const active = tab === activeTab
            return (
              <Button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                variant="ghost"
                onClick={() => setActiveTab(tab)}
                className={`relative h-auto flex-1 basis-auto rounded-lg px-4 py-[13px] text-xs font-normal hover:bg-transparent ${active ? 'text-white hover:text-white' : 'text-[var(--landing-tab-idle)] hover:text-[var(--landing-ink-dark)]'}`}
              >
                {active ? (
                  <motion.span
                    layoutId="landing-showcase-tab"
                    className="absolute inset-0 rounded-lg bg-[var(--landing-orange-tab)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10">{tab}</span>
              </Button>
            )
          })}
        </div>

        <CanvasSurface
          className="mt-[34px] flex min-h-[520px] flex-col gap-3 p-4 md:block md:h-[650px] md:p-0"
          role="tabpanel"
        >
          <LegendCard className="relative md:absolute md:left-5 md:top-5" />
          <StatusColumn metrics={statusMetrics} className="relative md:absolute md:right-5 md:top-5" />
          <Connectors paths={PATHS} viewBox="0 0 1152 650" />

          {NODES.map((node) => (
            <ArchNode
              key={node.title}
              icon={node.icon}
              title={node.title}
              subtitle={node.subtitle}
              className={`md:absolute ${node.className}`}
            />
          ))}

          <Card
            hover={false}
            className="relative z-[5] mx-auto mt-3 w-[437px] max-w-[90%] rounded-2xl border-[var(--landing-node-border)] bg-white p-[18px] shadow-[0_20px_44px_rgba(0,0,0,0.11)] md:absolute md:left-1/2 md:top-1/2 md:mt-0 md:-translate-x-1/2 md:-translate-y-1/2"
          >
            <div className="mb-3.5 flex items-center justify-between">
              <div className="text-xs font-semibold text-[var(--landing-ink-dark)]">Simulation Control</div>
              <div className="rounded-md border border-[var(--landing-node-border)] bg-[var(--landing-node)] px-2 py-[3px] text-[10px] text-[var(--landing-node-label)]">
                Active Simulations <strong className="text-[var(--landing-ink-dark)]">3</strong>
              </div>
            </div>

            <div className="mb-2 text-[10px] leading-[14px] text-[var(--landing-node-label)]">Scenario</div>
            <div className="mb-3.5 grid grid-cols-3 gap-1.5">
              {Object.entries(SCENARIOS).map(([key, item]) => (
                <Button
                  key={key}
                  type="button"
                  variant="ghost"
                  onClick={() => setScenario(key)}
                  className={`h-auto rounded-lg border px-1.5 py-2 text-[10px] font-normal leading-[14px] ${key === scenario ? 'border-[var(--landing-orange-tab)] bg-[var(--landing-orange-tab)] text-white hover:bg-[var(--landing-orange-tab)] hover:text-white' : 'border-[var(--landing-node-border)] bg-[var(--landing-canvas)] text-[var(--landing-node-label)] hover:bg-[var(--landing-canvas)] hover:text-[var(--landing-node-title)]'}`}
                >
                  {item.label}
                </Button>
              ))}
            </div>

            <div className="mb-2 text-[10px] leading-[14px] text-[var(--landing-node-label)]">Simulation Parameters</div>
            <div className="mb-3.5 flex flex-col gap-2 rounded-[10px] border border-[#ececee] bg-[var(--landing-canvas)] px-3 py-2.5">
              {[
                { label: 'Request Rate', value: params.rate },
                { label: 'User Load', value: params.load },
                { label: 'Failure Rate', value: params.fail },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between text-[10px] leading-[14px]">
                  <span className="text-[var(--landing-node-label)]">{row.label}</span>
                  <strong className="font-semibold text-[var(--landing-readout)]">{row.value}</strong>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setMetrics(IDLE_METRICS)}
                className="h-9 rounded-lg border-[var(--landing-node-border)] bg-white text-[11px] font-normal text-[var(--landing-node-title)] hover:bg-[var(--landing-canvas)] hover:text-[var(--landing-node-title)]"
              >
                Stop Simulation
              </Button>
              <Button
                type="button"
                onClick={() => setMetrics({ cpu: params.cpu, req: params.req, rt: params.rt })}
                className="h-9 rounded-lg bg-[var(--landing-orange-btn)] text-[11px] font-normal text-white hover:bg-[#ea7e46]"
              >
                Run Simulation
              </Button>
            </div>
          </Card>
        </CanvasSurface>
      </div>
    </section>
  )
}
