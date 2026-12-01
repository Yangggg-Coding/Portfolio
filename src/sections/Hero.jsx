import { Button } from "@/components/Button";
import { ArrowRight, Download } from "lucide-react";
const particlePositions = Array.from({ length: 30 }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  top: `${(index * 61 + 7) % 100}%`,
  animation: `slow-drift ${15 + (index % 5) * 4}s ease-in-out infinite`,
  animationDelay: `${(index % 6) * 0.5}s`,
}));

export function Hero() {
  return (
    <>
      <section className="relative min-h-screen  flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="hero-bg.png"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />

          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particlePositions.map((position, index) => (
              <div
                key={index}
                className="absolute w-1.5 h-1.5 rounded-full opacity-60"
                style={{
                  backgroundColor: "#20B2A6",
                  left: position.left,
                  top: position.top,
                  animation: position.animation,
                  animationDelay: position.animationDelay,
                }}
              />
            ))}
          </div>
        </div>
        <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
          <div className="grid lg:grid-clos-2 gap-12 items-center">
            {/* Left */}
            <div className="space-y-8">
              <div className="animate-fade-in">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary animate-fade-in animation-delay-100">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  Frontend Developer
                </span>
              </div>

              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-200">
                  Building{" "}
                  <span className="text-primary glow-text">Modern</span>
                  <br />
                  Responsive
                  <br />
                  <span className="font-serif italic font-normal text-white">
                    Web Experiences.
                  </span>
                </h1>
                <p className="text-sm text-muted-foreground max-w-lg animation-delay-300 animate-fade-in ">
                  I'm Yang, a Software Development student passionate about
                  frontend development. I enjoy creating clean, responsive, and
                  user-friendly websites using React, JavaScript, HTML, and CSS.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 animate-fade-in animation-delay-400">
                <Button size="lg">
                  Contact Me <ArrowRight className="w-5 h-5" />
                </Button>

                <button
                  type="button"
                  disabled
                  aria-label="Download CV (not available yet)"
                  title="Add your CV file to enable downloads"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/30 px-8 py-4 text-lg font-medium text-foreground/70 backdrop-blur transition-colors hover:border-primary/70 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <span className="flex items-center gap-2">
                    <Download className="h-5 w-5" />
                    Download CV
                  </span>
                </button>
              </div>

              <div>
                <span>Follow: </span>
                {[
                  { icon: "Github", href: "#" },
                  { icon: "Facebook", href: "#" },
                  { icon: "LinkIn", href: "#" },
                ].map((social) => (
                  <a key={social.id} href={social.href}>
                    {<social.icon />}
                  </a>
                ))}
              </div>
            </div>
            {/* right */}
          </div>
        </div>
      </section>
    </>
  );
}
