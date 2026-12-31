import { useEffect, useState } from "react";
import { testimonials } from "../data/testimonials";

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = testimonials.length;

  useEffect(() => {
    if (paused || total < 2) return;

    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [paused, total]);

  const previous = () => {
    setCurrent((prev) => (prev - 1 + total) % total);
  };

  const next = () => {
    setCurrent((prev) => (prev + 1) % total);
  };

  if (!total) return null;

  const visible = [testimonials[current]];

  if (total > 1) {
    visible.push(testimonials[(current + 1) % total]);
  }

  return (
    <section
      className="px-6 py-16 text-[#40101f] md:px-12 lg:px-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setPaused(false);
        }
      }}
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="font-bozza text-4xl md:text-5xl">
          Lo que dicen nuestros clientes
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visible.map((testimonial, index) => (
            <article
              key={testimonial.id}
              className={`rounded-lg border border-[#40101f]/20 bg-[#faf6ee] p-6 md:p-8 ${
                index === 1 ? "hidden md:block" : ""
              }`}
            >
              <span
                className="font-bozza text-6xl leading-none"
                aria-hidden="true"
              >
                “
              </span>

              <blockquote className="font-menu text-base leading-relaxed md:text-lg">
                {testimonial.comment}
              </blockquote>

              <div className="mt-6">
                <p className="font-bozza text-2xl">{testimonial.name}</p>

                <p className="font-menu text-sm text-[#40101f]/70">
                  {testimonial.company}
                </p>
              </div>
            </article>
          ))}
        </div>

        {total > 1 && (
          <div className="mt-6 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              className="font-menu text-sm underline"
            >
              {paused ? "Reanudar" : "Pausar"}
            </button>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={previous}
                aria-label="Testimonio anterior"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#40101f]/40 text-xl hover:bg-[#40101f]/10"
              >
                ←
              </button>

              <button
                type="button"
                onClick={next}
                aria-label="Siguiente testimonio"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#40101f]/40 text-xl hover:bg-[#40101f]/10"
              >
                →
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
