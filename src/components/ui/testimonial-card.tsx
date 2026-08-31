import { cn } from "../../lib/utils"
import { Avatar, AvatarImage, AvatarFallback } from "./avatar"
import { Star, ShieldCheck } from "lucide-react"

export interface TestimonialAuthor {
  name: string
  handle: string
  avatar: string
  location?: string
  rating?: number
}

export interface TestimonialCardProps {
  author: TestimonialAuthor
  text: string
  href?: string
  className?: string
  darkMode?: boolean
}

export function TestimonialCard({ 
  author,
  text,
  href,
  className,
  darkMode = false
}: TestimonialCardProps) {
  const Card = href ? 'a' : 'div'
  const rating = author.rating || 5
  
  return (
    <Card
      {...(href ? { href, target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "flex flex-col justify-between rounded-2xl border transition-all duration-300",
        "p-5 text-start sm:p-6 select-none shadow-lg hover:shadow-2xl hover:-translate-y-1",
        "w-[320px] sm:w-[360px] shrink-0",
        darkMode 
          ? "bg-[#071d1f]/85 border-white/15 text-white hover:border-[#f3bd5a] hover:bg-[#092528]" 
          : "bg-white/90 border-[#dcd0a8]/60 text-[#0e3835] hover:border-[#f3bd5a] hover:bg-white",
        className
      )}
    >
      <div>
        {/* Rating Stars & Verified Badge */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1 text-amber-400">
            {[...Array(rating)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className={cn(
            "text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full flex items-center gap-1 border",
            darkMode 
              ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" 
              : "bg-emerald-500/10 text-emerald-700 border-emerald-500/20"
          )}>
            <ShieldCheck className="h-3 w-3" /> Verified Trip
          </span>
        </div>

        {/* Testimonial Text */}
        <p className={cn(
          "text-sm font-medium leading-relaxed mb-4",
          darkMode ? "text-white/90" : "text-[#0e3835]/90"
        )}>
          "{text}"
        </p>
      </div>

      {/* Author Details */}
      <div className="flex items-center gap-3 pt-3 border-t border-current/10 mt-auto">
        <Avatar className="h-11 w-11 ring-2 ring-[#f3bd5a]/40 shrink-0">
          <AvatarImage src={author.avatar} alt={author.name} />
          <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col min-w-0">
          <h3 className={cn("text-sm font-black truncate", darkMode ? "text-white" : "text-[#0e3835]")}>
            {author.name}
          </h3>
          <p className="text-xs font-bold text-[#f3bd5a] truncate">
            {author.handle} {author.location ? `• ${author.location}` : ''}
          </p>
        </div>
      </div>
    </Card>
  )
}
