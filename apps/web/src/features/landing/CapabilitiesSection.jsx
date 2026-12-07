import React from 'react'
import { motion } from 'framer-motion'
import {
  Activity,
  Boxes,
  Building2,
  CircleDollarSign,
  Code2,
  FileCheck2,
  Gauge,
  Lightbulb,
  Network,
  ShieldCheck,
  TrendingUp,
  Waypoints,
} from 'lucide-react'
import { Card } from '@/components/ui/Card'

const CAPABILITIES = [
  {
    icon: Boxes,
    title: 'Architecture Designer',
    copy: 'Create comprehensive system designs with our intuitive drag-and-drop interface. Model complex relationships and visualize your entire technology landscape.',
  },
  {
    icon: Code2,
    title: 'Code-to-Architecture Mapping',
    copy: 'Automatically generate architectural views from your codebase. Maintain synchronization between implementation and design with real-time updates and validation.',
  },
  {
    icon: Network,
    title: 'Architecture Analysis',
    copy: 'Get instant insights into your system design. Identify potential bottlenecks, single points of failure, and areas for improvement through advanced analysis algorithms.',
  },
  {
    icon: Activity,
    title: 'System Simulation',
    copy: 'Test your architecture under different scenarios. Simulate traffic patterns, component failures, and growth situations to validate your design decisions.',
  },
  {
    icon: Gauge,
    title: 'Performance Prediction',
    copy: 'Predict system behavior under various load conditions. Identify scaling requirements and optimize resource allocation before deployment.',
  },
  {
    icon: CircleDollarSign,
    title: 'Cost Optimization',
    copy: 'Analyze infrastructure costs and identify optimization opportunities. Compare different architectural approaches based on cost efficiency and performance metrics.',
  },
  {
    icon: ShieldCheck,
    title: 'Security Compliance',
    copy: 'Ensure your architecture meets security standards and compliance requirements. Get recommendations for improving security posture and data protection.',
  },
  {
    icon: Waypoints,
    title: 'Microservices Analysis',
    copy: 'Understand and optimize your microservices architecture. Analyze service dependencies, communication patterns, and identify opportunities for better service boundaries.',
  },
  {
    icon: Building2,
    title: 'Enterprise Architecture',
    copy: 'Manage complex enterprise landscapes with multi-layer architectural views. Align technology decisions with business capabilities and strategic objectives.',
  },
  {
    icon: Lightbulb,
    title: 'Architecture Recommendations',
    copy: 'Get AI-powered suggestions for architectural improvements. Receive data-driven recommendations based on industry best practices and your specific requirements.',
  },
  {
    icon: TrendingUp,
    title: 'Scalability Planning',
    copy: 'Plan for future growth with capacity modeling and scaling simulations. Predict resource needs and architectural changes required to support business growth.',
  },
  {
    icon: FileCheck2,
    title: 'Documentation & Reporting',
    copy: 'Generate comprehensive architecture documentation and reports. Create stakeholder-ready presentations of your architectural decisions and system design.',
  },
]

export const CapabilitiesSection = () => (
  <section id="capabilities" className="rounded-t-[22px] bg-white px-5 pb-[100px] pt-[110px] text-[var(--landing-ink-dark)]">
    <div className="mx-auto w-full max-w-[1152px]">
      <h2 className="text-center text-[30px] font-normal leading-9 tracking-[-1px] text-[var(--landing-ink-dark)] md:text-[40px] md:leading-[46px]">
        Core Capabilities
      </h2>

      <div className="mt-[60px] grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {CAPABILITIES.map((item, index) => (
          <Card
            key={item.title}
            hover={false}
            className="group relative rounded-2xl border-0 bg-white p-4 shadow-none"
          >
            <motion.span
              aria-hidden="true"
              className="absolute left-4 right-4 top-0 h-[3px] origin-left rounded-sm bg-[var(--landing-rule)] transition-colors group-hover:bg-[var(--landing-muted)]"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            />

            <div className="mt-2 flex h-[51px] w-[51px] items-center justify-center rounded-[10px] border border-[var(--landing-tile-border)] bg-[var(--landing-tile)] text-[var(--landing-icon)] shadow-[inset_0_0_0_3px_var(--landing-tile-ring)]">
              <item.icon className="h-6 w-6" strokeWidth={1.5} />
            </div>

            <h3 className="mt-4 text-[15px] font-normal leading-5 tracking-[-0.2px] text-[var(--landing-ink-dark)]">{item.title}</h3>
            <p className="mt-3 text-xs font-normal leading-4 text-[var(--landing-body)]">{item.copy}</p>
          </Card>
        ))}
      </div>
    </div>
  </section>
)
