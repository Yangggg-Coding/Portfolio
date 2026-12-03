import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useEffect, useState } from "react";
const testimonials = [
  {
    qoute: "Talk is cheap. Show me the code.",
    author: "Linus Torvalds",
    role: "creator of Linux and Git",
    avatar:
      "https://imgs.search.brave.com/BSgVRMSScbkGaN7vrxXvuyvwKIrPs9LjS-EzM2r4MYE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/YnJpdGFubmljYS5j/b20vOTkvMTI0Mjk5/LTA1MC00QjRENTA5/Ri9MaW51cy1Ub3J2/YWxkcy0yMDEyLmpw/Zz93PTQwMCZoPTMw/MCZjPWNyb3A",
  },
  {
    qoute:
      "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    author: "Martin Fowler",
    role: "software engineer and author of Refactoring",
    avatar:
      "https://imgs.search.brave.com/onw2FTNU2GmN8TsXbs8g9V28lgtM34BTRmXPWzvTI7s/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/Yi53aWtpbWVkaWEu/b3JnL3dpa2lwZWRp/YS9jb21tb25zL3Ro/dW1iL2UvZTIvV2Vi/eXN0aGVyXzIwMTUw/NDE0MTkzMjA4Xy1f/TWFydGluX0Zvd2xl/ci5qcGcvMjUwcHgt/V2VieXN0aGVyXzIw/MTUwNDE0MTkzMjA4/Xy1fTWFydGluX0Zv/d2xlci5qcGc_dXRt/X3NvdXJjZT1lbi53/aWtpcGVkaWEub3Jn/JnV0bV9jYW1wYWln/bj1wYXJzZXImdXRt/X2NvbnRlbnQ9dGh1/bWJuYWls",
  },
  {
    qoute: "Premature optimization is the root of all evil.",
    author: "Donald Knuth",
    role: " computer scientist and author of The Art of Computer Programming",
    avatar:
      "https://imgs.search.brave.com/D8n2NbqJEhnP2W_a8bS9w2uR-x56XhIuZ44W0dRPPrQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9uZXJk/ZWFybGEuY29tL3N0/YXRpYy9pbWcvc3Bl/YWtlcnMvZG9uYWxk/LWtudXRoLmpwZw",
  },
  {
    qoute:
      "Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.",
    author: "Brian Kernighan",
    role: "computer scientist and co-author of The C Programming Language",
    avatar:
      "https://imgs.search.brave.com/XSAAgwfSWZqm9JRM3htFxKdy2hVOr6yyE712_tVF64c/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zbndv/cmtzY2VvLmltZ2l4/Lm5ldC9wcmkvYzcy/M2ZiZjctYmViYy00/N2Q3LWEyY2UtMDJm/YmQ2MzFjNzgzLnNp/emVkLTEwMDB4MTAw/MC5wbmc_dz0xMDAw",
  },
  {
    qoute: "Simplicity is prerequisite for reliability.",
    author: "Edsger Dijkstra",
    role: "computer scientist and Turing Award winner",
    avatar:
      "https://imgs.search.brave.com/GXXlj9Kx9Q8M2ibaG6v1vhMaB5SxGBtrt0NSa3wdgLY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/am9obmRjb29rLmNv/bS9FV0QuanBn",
  },
];
export function Testimonial() {
  const [active, setAtive] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setAtive((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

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
              onClick={() => previous()}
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
