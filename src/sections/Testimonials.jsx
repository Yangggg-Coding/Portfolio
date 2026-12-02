import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";
const testimonials = [
  {
    qoute:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cupiditate iusto, quis eius optio magnam dolorum molestiae harum velit id exercitationem beatae quaerat dicta accusantium sed in repellendus ipsum maiores molestias.",
    author: "Unknown",
    role: "Leader",
    avatar: "pfp.jpg",
  },
  {
    qoute:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cupiditate iusto, quis eius optio magnam dolorum molestiae harum velit id exercitationem beatae quaerat dicta accusantium sed in repellendus ipsum maiores molestias.",
    author: "Unknown",
    role: "Unknown",
    avatar: "pfp.jpg",
  },
];
export function Testimonial() {
  const [active, setAtive] = useState(0);

  const next = () => {
    setAtive((prev) => (prev + 1) % testimonials.length);
  };
  const previous = () => {
    setAtive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };
  return (
    <section id="testimonials" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />{" "}
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in upper">
            What people say
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            <span className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
              {" "}
              Kind words from{" "}
              <span className="font-serif italic font-normal text-white">
                {" "}
                others developer.{" "}
              </span>
            </span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* main */}
            <div className="glass p-8 rounded-3xl md:p-12 glow-border animate-fae-in animation-delay-200">
              <div className="absolute -top-4 left-8 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <Quote className="w-6 h-6 text-primary-foreground" />
              </div>
              <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-8 pt-4">
                "{testimonials[active].qoute}"
              </blockquote>

              <div className=" flex items-center gap-4">
                <img
                  src={testimonials[active].avatar}
                  className="w-20 h-20 rounded-full object-cover ring-2 ring-primary/20"
                  alt={testimonials[active].author}
                />

                <div className="flex items-center gap-4">
                  <div className="font-semibold">
                    {testimonials[active].author}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonials[active].role}
                  </div>{" "}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              className="p-3 rounded-full glass hover:bg:-primary/10 hover:text-primary transition-all cursor-pointer "
              onClick={()=> previous()}
            >
              <ChevronLeft />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  onClick={() => setAtive(idx)}
                  className={`w-2 h-2 transition-all rounded-full duration-300 ${idx === active ? "w-8 bg-primary" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`}
                />
              ))}
            </div>

            <button
              className="p-3 rounded-full glass hover:bg:-primary/10 hover:text-primary transition-all cursor-pointer"
              onClick={() => next()}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
