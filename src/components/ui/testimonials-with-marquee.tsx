import { cn } from "../../lib/utils"
import { TestimonialCard, TestimonialAuthor } from "./testimonial-card"

interface TestimonialsSectionProps {
  title: string
  description: string
  testimonials: Array<{
    author: TestimonialAuthor
    text: string
    href?: string
  }>
  className?: string
  darkMode?: boolean
}

export function TestimonialsSection({ 
  title,
  description,
  testimonials,
  className,
  darkMode = false
}: TestimonialsSectionProps) {
  return (
    <section className={cn(
      "relative py-12 sm:py-16 px-0 transition-colors duration-500 overflow-hidden",
      darkMode ? "bg-[#051719] text-white" : "bg-[#fcf9f2] text-[#0e3835]",
      className
    )}>
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 text-center sm:gap-10">
        <div className="flex flex-col items-center gap-3 px-4 sm:gap-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f3bd5a]/20 text-[#f3bd5a] border border-[#f3bd5a]/40 text-xs font-black uppercase tracking-wider shadow-sm">
            ⭐ 4.95 / 5.0 Rated Traveler Stories
          </div>
          <h2 className="max-w-[760px] font-display text-3xl font-black leading-tight sm:text-5xl sm:leading-tight">
            {title}
          </h2>
          <p className={cn(
            "text-base max-w-[620px] font-medium sm:text-lg",
            darkMode ? "text-white/80" : "text-[#0e3835]/80"
          )}>
            {description}
          </p>
        </div>

        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden py-4">
          <div className="group flex w-full overflow-hidden p-2 [--gap:1.5rem] [gap:var(--gap)] flex-row [--duration:32s]">
            <div className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row group-hover:[animation-play-state:paused]">
              {[...Array(4)].map((_, setIndex) => (
                testimonials.map((testimonial, i) => (
                  <TestimonialCard 
                    key={`${setIndex}-${i}`}
                    {...testimonial}
                    darkMode={darkMode}
                  />
                ))
              ))}
            </div>
          </div>

          {/* Narrow Edge Fade Overlay Masks for Full Card Clarity */}
          <div className={cn(
            "pointer-events-none absolute inset-y-0 left-0 hidden w-16 sm:w-28 sm:block z-10",
            darkMode
              ? "bg-gradient-to-r from-[#051719] to-transparent"
              : "bg-gradient-to-r from-[#fcf9f2] to-transparent"
          )} />
          <div className={cn(
            "pointer-events-none absolute inset-y-0 right-0 hidden w-16 sm:w-28 sm:block z-10",
            darkMode
              ? "bg-gradient-to-l from-[#051719] to-transparent"
              : "bg-gradient-to-l from-[#fcf9f2] to-transparent"
          )} />
        </div>
      </div>
    </section>
  )
}
