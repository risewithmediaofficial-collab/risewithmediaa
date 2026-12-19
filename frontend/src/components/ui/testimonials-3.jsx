import { Plus, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

const defaultTestimonials = [
  {
    quote:
      "High-intent leads surged within weeks. The WhatsApp automation saved hours every single day.",
    name: "Saranya",
    role: "Founder",
  },
  {
    quote:
      "A completely different caliber of speed, creative quality, and execution across every campaign.",
    name: "Prem Charles",
    role: "Founder",
  },
  {
    quote:
      "Our digital presence went from invisible to booking consistent, qualified revenue every week.",
    name: "Meera Krishnan",
    role: "Director",
  },
];

function DecorIcon({ className, ...props }) {
  return (
    <Plus
      aria-hidden="true"
      strokeWidth={1.25}
      className={cn(
        "pointer-events-none absolute top-0 left-0 z-10 size-3.5 shrink-0 -translate-x-[calc(50%+0.5px)] -translate-y-[calc(50%+0.5px)] text-[var(--muted-foreground)]",
        className
      )}
      {...props}
    />
  );
}

function QuoteIcon({ className, ...props }) {
  return (
    <Quote
      aria-hidden="true"
      strokeWidth={1.25}
      className={cn("size-6 shrink-0 rotate-180 text-[var(--muted-foreground)]/70", className)}
      {...props}
    />
  );
}

export function TestimonialsSection({ items = defaultTestimonials, className }) {
  return (
    <div
      className={cn(
        "mx-auto mt-2 md:-mt-10 grid w-full max-w-5xl grid-cols-1 gap-10 md:grid-cols-3 md:gap-6",
        className
      )}
    >
      {items.map((testimonial, index) => (
        <TestimonialCard
          index={index}
          key={testimonial.name}
          testimonial={testimonial}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial, index, className, ...props }) {
  const { quote, name, role } = testimonial;

  return (
    <figure
      className={cn(
        "group relative flex flex-col justify-between gap-6 px-6 sm:px-8 pt-7 sm:pt-8 pb-6 shadow-xs md:translate-y-[calc(3rem*var(--t-card-index))]",
        "bg-white/80",
        className
      )}
      style={{ "--t-card-index": index }}
      {...props}
    >
      <div className="absolute -inset-y-4 -left-px w-px bg-[var(--border)]" />
      <div className="absolute -inset-y-4 -right-px w-px bg-[var(--border)]" />
      <div className="absolute -inset-x-4 -top-px h-px bg-[var(--border)]" />
      <div className="absolute -right-4 -bottom-px -left-4 h-px bg-[var(--border)]" />
      <DecorIcon />

      <blockquote className="flex gap-3.5 sm:gap-4">
        <QuoteIcon className="mt-0.5 size-5 sm:size-6 text-[#12b7d4]/70" />

        <p className="flex-1 font-normal text-sm sm:text-base text-[var(--muted-foreground)] leading-relaxed font-['Manrope']">
          {quote}
        </p>
      </blockquote>

      <figcaption className="flex flex-col">
        <cite className="font-semibold text-[var(--foreground)] text-sm not-italic font-['Outfit']">
          {name}
        </cite>
        {role && (
          <p className="text-[var(--muted-foreground)] text-xs font-['Manrope']">
            {role}
          </p>
        )}
      </figcaption>
    </figure>
  );
}

export default TestimonialsSection;
