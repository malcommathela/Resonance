import { PlusIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

const LOGOS = [
  { src: '/logos/nvidia.svg', alt: 'Nvidia Logo' },
  { src: '/logos/supabase.svg', alt: 'Supabase Logo' },
  { src: '/logos/github.svg', alt: 'GitHub Logo' },
  { src: '/logos/openai.svg', alt: 'OpenAI Logo' },
  { src: '/logos/turso.svg', alt: 'Turso Logo' },
  { src: '/logos/clerk.svg', alt: 'Clerk Logo' },
  { src: '/logos/claude.svg', alt: 'Claude AI Logo' },
  { src: '/logos/vercel.svg', alt: 'Vercel Logo' },
]

export const LogoCloud = ({ className, ...props }) => (
  <div
    className={cn(
      'relative grid grid-cols-2 border-x border-[var(--landing-badge-border)] text-[var(--landing-muted)] [&>div]:border-[var(--landing-badge-border)] md:grid-cols-4',
      className
    )}
    {...props}
  >
    <div className="pointer-events-none absolute -top-px left-1/2 w-screen -translate-x-1/2 border-t" />

    <LogoCard
      className="relative border-r border-b bg-white/[0.03]"
      logo={LOGOS[0]}
    >
      <PlusIcon className="absolute -right-[12.5px] -bottom-[12.5px] z-10 size-6" strokeWidth={1} />
    </LogoCard>

    <LogoCard className="border-b md:border-r" logo={LOGOS[1]} />

    <LogoCard
      className="relative border-r border-b md:bg-white/[0.03]"
      logo={LOGOS[2]}
    >
      <PlusIcon className="absolute -right-[12.5px] -bottom-[12.5px] z-10 size-6" strokeWidth={1} />
      <PlusIcon className="absolute -bottom-[12.5px] -left-[12.5px] z-10 hidden size-6 md:block" strokeWidth={1} />
    </LogoCard>

    <LogoCard
      className="relative border-b bg-white/[0.03] md:bg-[var(--landing-bg)]"
      logo={LOGOS[3]}
    />

    <LogoCard
      className="relative border-r border-b bg-white/[0.03] md:border-b-0 md:bg-[var(--landing-bg)]"
      logo={LOGOS[4]}
    >
      <PlusIcon className="absolute -right-[12.5px] -bottom-[12.5px] z-10 size-6 md:-left-[12.5px] md:hidden" strokeWidth={1} />
    </LogoCard>

    <LogoCard
      className="border-b md:border-r md:border-b-0 md:bg-white/[0.03]"
      logo={LOGOS[5]}
    />

    <LogoCard className="border-r" logo={LOGOS[6]} />

    <LogoCard className="bg-white/[0.03]" logo={LOGOS[7]} />

    <div className="pointer-events-none absolute -bottom-px left-1/2 w-screen -translate-x-1/2 border-b" />
  </div>
)

const LogoCard = ({ logo, className, children, ...props }) => (
  <div
    className={cn('flex items-center justify-center bg-[var(--landing-bg)] px-4 py-8 md:p-8', className)}
    {...props}
  >
    <img
      alt={logo.alt}
      className="pointer-events-none h-4 select-none opacity-70 brightness-0 invert md:h-5"
      src={logo.src}
    />
    {children}
  </div>
)
