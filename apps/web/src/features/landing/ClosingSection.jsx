import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { CanvasSurface, ChatCard } from './LandingPrimitives'

const BOTTLENECKS = [
  'The single EC2 instance handling all compute operations may become a bottleneck during traffic spikes',
  'The Lambda function for image resizing could experience cold start delays and timeout issues with large image files',
  'The direct connection between Lambda and DynamoDB without a buffering layer might cause throttling under high concurrent write operations',
]

export const ClosingSection = () => (
  <section id="closing" className="bg-[var(--landing-bg)] px-5 pt-[180px] text-center">
    <div className="mx-auto w-full max-w-[1152px]">
      <h2 className="text-[26px] font-normal leading-[32px] tracking-[-1px] text-[var(--landing-ink)] md:text-[30px] md:leading-9">
        Start building better architectures today
      </h2>
      <div className="mt-8">
        <Button
          asChild
          size="sm"
          className="group h-10 rounded-lg bg-[var(--landing-orange-btn)] px-3.5 text-xs font-normal text-white hover:bg-[#ea7e46]"
        >
          <Link to="/sign-up">
            Get started
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
          </Link>
        </Button>
      </div>
    </div>

    <div className="mx-auto mt-10 w-full max-w-[1184px]">
      <CanvasSurface className="flex min-h-[520px] items-center justify-center p-4 md:h-[650px] md:p-6">
        <ChatCard
          time="Ask Resonance AI"
          question="What are the potential bottlenecks in this architecture?"
          answer={
            <span className="text-[11px] leading-[17px] text-[var(--landing-node-label)]">
              Based on the current architecture analysis, I&apos;ve identified several potential bottlenecks that could impact performance under increased load:
            </span>
          }
          className="w-[595px] max-w-[90%] rounded-2xl p-5 shadow-[0_20px_44px_rgba(0,0,0,0.09)]"
        >
          <ul className="my-3 flex list-none flex-col gap-3 rounded-[10px] border border-[#ececee] bg-[var(--landing-canvas)] px-4 py-3.5">
            {BOTTLENECKS.map((item) => (
              <li key={item} className="relative pl-3.5 text-[11px] leading-4 text-[var(--landing-node-title)]">
                <span className="absolute left-0 top-1.5 h-[5px] w-[5px] rounded-full bg-[var(--landing-orange)]" />
                {item}
              </li>
            ))}
          </ul>
        </ChatCard>
      </CanvasSurface>
    </div>
  </section>
)
