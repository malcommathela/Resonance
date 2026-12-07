import React from 'react'
import { Cloud, Cpu, Database, FileText, Layers, Zap } from 'lucide-react'
import {
  ArchNode,
  CanvasSurface,
  Connectors,
  LegendCard,
  MiniCanvas,
  StatusColumn,
} from './LandingPrimitives'

const PATHS = [
  'M 150 220 L 290 220',
  'M 130 250 L 130 350',
  'M 130 410 L 130 500',
  'M 150 380 L 290 380',
  'M 330 250 L 330 350',
  'M 330 410 L 330 500',
]

const NODES = [
  { icon: Cpu, title: 'EC2 Instance', subtitle: 'us-east-1 · Running', className: 'md:left-[7.5%] md:top-[190px]' },
  { icon: FileText, title: 'EFS', subtitle: 'File Storage', className: 'md:left-[7.5%] md:top-[350px]' },
  { icon: Cloud, title: 'S3 Bucket', subtitle: 'static-website-assets', className: 'md:left-[7.5%] md:top-[500px]' },
  { icon: Database, title: 'DynamoDB', subtitle: 'users-table · on-demand', className: 'md:left-[56.25%] md:top-[190px]' },
  { icon: Zap, title: 'Lambda Function', subtitle: 'image-resizer.py', className: 'md:left-[56.25%] md:top-[350px]' },
  { icon: Layers, title: 'CloudFormation', subtitle: 'prod-stack · v2.4.1', className: 'md:left-[56.25%] md:top-[500px]' },
]

const METRICS = [
  { label: 'CPU Usage', value: '45%' },
  { label: 'Request Count', value: '1,284' },
  { label: 'Response Time', value: '142ms' },
]

const MetricsMini = () => (
  <div className="mt-2.5 grid grid-cols-3 gap-2">
    {[
      { label: 'CPU Usage', value: '45%' },
      { label: 'Memory Usage', value: '6.2 GB' },
      { label: 'Network Latency', value: '23ms' },
    ].map((item) => (
      <div key={item.label} className="rounded-xl border border-[var(--landing-node-border)] bg-white px-2 py-2.5 text-center shadow-[0_0_0_4px_rgba(246,246,248,0.8)]">
        <div className="text-[8px] leading-[11px] text-[var(--landing-node-label)]">{item.label}</div>
        <div className="mt-1 text-[11px] font-semibold leading-[14px] text-[var(--landing-readout)]">{item.value}</div>
      </div>
    ))}
  </div>
)

const NodesMini = () => (
  <div className="mt-2 flex flex-wrap gap-1.5">
    {[
      { title: 'S3 Bucket', role: 'Store' },
      { title: 'EC2 Instance', role: 'Compute' },
      { title: 'Lambda Function', role: 'Process' },
      { title: 'CloudFront', role: 'Serve' },
      { title: 'DynamoDB', role: 'Query' },
    ].map((item) => (
      <div key={item.title} className="flex-1 basis-[44%] rounded-[10px] border border-[var(--landing-node-border)] bg-white px-2 py-[7px]">
        <strong className="block text-[9px] font-medium leading-3 text-[var(--landing-node-title)]">{item.title}</strong>
        <span className="text-[8px] leading-[11px] text-[var(--landing-node-label)]">{item.role}</span>
      </div>
    ))}
  </div>
)

const ServersMini = () => (
  <div>
    <div className="rounded-lg border border-[var(--landing-node-border)] bg-white px-2.5 py-1.5 text-center text-[10px] font-medium text-[var(--landing-node-title)]">
      Load Balancer
    </div>
    <div aria-hidden="true" className="mx-auto my-1 h-3.5 w-[68%] border-x border-t border-dashed border-[var(--landing-connector)]" />
    <div className="grid grid-cols-2 gap-1.5">
      {['Web Server 1', 'Web Server 2', 'Web Server 3', 'Web Server 4'].map((server, index) => (
        <div key={server} className="flex items-center justify-between rounded-lg border border-[var(--landing-node-border)] bg-white px-2 py-1.5 text-[9px] text-[var(--landing-node-title)]">
          <span>{server}</span>
          <span className={index < 2 ? 'text-[8px] font-semibold text-[var(--landing-green)]' : 'text-[8px] font-semibold text-[var(--landing-red)]'}>
            {index < 2 ? 'Healthy' : 'Error'}
          </span>
        </div>
      ))}
    </div>
  </div>
)

const SecurityMini = () => (
  <div>
    <span className="mb-2 inline-block rounded border border-[var(--landing-orange-border)] bg-[rgba(239,112,42,0.14)] px-1.5 py-0.5 text-[8px] leading-[11px] text-[var(--landing-orange)]">
      Security
    </span>
    <div className="mt-2 grid grid-cols-3 gap-1.5">
      {['API Gateway', 'Auth Service', 'Token Vault'].map((item, index) => (
        <div
          key={item}
          className={
            index === 2
              ? 'rounded-lg border border-[var(--landing-red)] bg-white px-1.5 py-2.5 text-center text-[9px] leading-3 text-[var(--landing-node-title)] shadow-[0_0_0_3px_rgba(229,72,77,0.12)]'
              : 'rounded-lg border border-[var(--landing-node-border)] bg-white px-1.5 py-2.5 text-center text-[9px] leading-3 text-[var(--landing-node-title)]'
          }
        >
          {item}
        </div>
      ))}
    </div>
  </div>
)

const SummaryMini = () => (
  <div className="rounded-[10px] border border-[var(--landing-node-border)] bg-white px-3 py-2.5">
    <div className="mb-1.5 text-[10px] font-semibold text-[var(--landing-ink-dark)]">Summary</div>
    <ul className="grid list-none grid-cols-2 gap-x-2 gap-y-[5px]">
      {['Architecture Overview', 'Component Analysis', 'Bottleneck Identification', 'Risk Assessment', 'Cost Optimization', 'Recommendations'].map((item) => (
        <li key={item} className="flex items-center gap-1 text-[8px] leading-[11px] text-[var(--landing-node-label)]">
          <span className="h-1 w-1 shrink-0 rounded-full bg-[var(--landing-orange)]" />
          {item}
        </li>
      ))}
    </ul>
  </div>
)

const STEPS = [
  {
    number: '01',
    title: 'Analyze Architecture',
    copy: 'Upload your existing architecture or start from scratch. Resonance automatically analyzes your system components, relationships, and potential improvement areas.',
  },
  {
    number: '02',
    title: 'Configure Simulation',
    copy: 'Set up simulation scenarios tailored to your needs. Define traffic patterns, failure modes, scaling events, and custom test conditions.',
    preview: <MetricsMini />,
  },
  {
    number: '03',
    title: 'Run Simulation',
    copy: 'Execute comprehensive simulations to test your architecture under various conditions. Visualize system behavior and performance metrics in real-time.',
    preview: <NodesMini />,
  },
  {
    number: '04',
    title: 'Analyze Results',
    copy: 'Review detailed simulation results with AI-powered insights. Identify bottlenecks, failure points, and optimization opportunities with clear visualizations.',
    preview: <ServersMini />,
  },
  {
    number: '05',
    title: 'Iterate & Optimize',
    copy: 'Refine your architecture based on simulation insights. Test improvements instantly and validate changes before implementation.',
    preview: <SecurityMini />,
  },
  {
    number: '06',
    title: 'Share Insights',
    copy: 'Collaborate with your team using comprehensive reports and interactive architecture views. Present findings and drive better technical decisions.',
    preview: <SummaryMini />,
  },
]

export const HowItWorksSection = () => (
  <section id="how-it-works" className="bg-[var(--landing-bg)] px-5 pb-[60px] pt-[130px]">
    <div className="mx-auto w-full max-w-[1152px]">
      <h2 className="text-center text-[30px] font-normal leading-9 tracking-[-1px] text-[var(--landing-ink)] md:text-[40px] md:leading-[46px]">
        How it works
      </h2>
      <p className="mx-auto mt-[22px] max-w-[520px] text-center text-[15px] leading-6 text-[var(--landing-muted-strong)]">
        Transform your architectural process in five simple steps, from initial design to continuous optimization
      </p>

      <div className="mt-[60px] grid gap-16 lg:grid-cols-[1fr_480px] lg:items-start">
        <div className="flex flex-col gap-6">
          {STEPS.map((step) => (
            <div key={step.number} className="relative flex flex-col justify-between border-l border-[var(--landing-step-divider)] p-5 md:min-h-[192px] md:p-8">
              <div>
                <div className="font-mono text-[13px] leading-4 tracking-[1px] text-[var(--landing-muted-strong)]">{step.number}</div>
                <h3 className="mt-4 text-xl font-normal leading-6 tracking-[-0.5px] text-[var(--landing-ink)]">{step.title}</h3>
                <p className="mt-3 max-w-[480px] text-[15px] leading-6 text-[var(--landing-muted)]">{step.copy}</p>
              </div>
              {step.preview ? <MiniCanvas>{step.preview}</MiniCanvas> : null}
            </div>
          ))}
        </div>

        <div className="order-first lg:order-none lg:sticky lg:top-10">
          <CanvasSurface
            role="img"
            aria-label="Analyze Architecture canvas displaying system components, legend, and live telemetry"
            className="flex min-h-[520px] flex-col gap-3 p-4 md:block md:h-[650px] md:p-0"
          >
            <LegendCard className="relative md:absolute md:left-5 md:top-5" />
            <StatusColumn metrics={METRICS} className="relative md:absolute md:right-5 md:top-5" />
            <Connectors paths={PATHS} viewBox="0 0 480 650" />

            {NODES.map((node) => (
              <ArchNode
                key={node.title}
                icon={node.icon}
                title={node.title}
                subtitle={node.subtitle}
                className={`min-w-[170px] md:absolute ${node.className}`}
              />
            ))}
          </CanvasSurface>
        </div>
      </div>
    </div>
  </section>
)
