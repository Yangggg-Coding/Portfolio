import { Button } from "@/components/Button";
import { ArrowRight, ChevronDown, Download } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faGithub,
  faLinkedin,
  faTelegram,
} from "@fortawesome/free-brands-svg-icons";

const particlePositions = Array.from({ length: 30 }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  top: `${(index * 61 + 7) % 100}%`,
  animation: `slow-drift ${15 + (index % 5) * 4}s ease-in-out infinite`,
  animationDelay: `${(index % 6) * 0.5}s`,
}));

const skills = [
  "Vs Code",
  "Html",
  "Css",
  "Javascript",
  "React",
  "Sql",
  "Oracle",
  "Tailwind CSS",
  "Git",
];

export function Hero() {
  function contact() {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }
  return (
    <>
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="hero-bg.png"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/80 to-background" />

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

        <div className="container relative z-10 mx-auto px-5 pt-28 pb-20 sm:px-6 sm:pt-32">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
            {/* Left */}
            <div className="space-y-8">
              <div className="animate-fade-in">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary animate-fade-in animation-delay-100">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  Frontend Developer
                </span>
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl font-bold leading-tight animate-fade-in animation-delay-200 sm:text-5xl md:text-6xl lg:text-7xl">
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
                <Button className="contact" size="lg" onClick={() => contact()}>
                  Contact Me <ArrowRight className="w-5 h-5" />
                </Button>

                <a
                  href="/Heang-Hongyang-CV.pdf"
                  download="Heang-Hongyang-CV.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/30 px-8 py-4 text-lg font-medium text-foreground/70 backdrop-blur transition-colors hover:border-primary/70 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <span className="flex items-center gap-2">
                    <Download className="h-5 w-5" />
                    Download CV
                  </span>
                </a>
              </div>

              <div>
                <span>Follow: </span>
                {[
                  {
                    name: "GitHub",
                    icon: faGithub,
                    href: "https://github.com/Yangggg-Coding",
                  },
                  {
                    name: "Facebook",
                    icon: faFacebook,
                    href: "https://web.facebook.com/Zenryang",
                  },
                  {
                    name: "LinkedIn",
                    icon: faLinkedin,
                    href: "https://www.linkedin.com/in/heang-hongyang-044808373/",
                  },
                  {
                    name: "Telegram",
                    icon: faTelegram,
                    href: "https://t.me/Zenryangg",
                  },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    target={social.href !== "#" ? "_blank" : undefined}
                    rel={
                      social.href !== "#" ? "noopener noreferrer" : undefined
                    }
                    className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                  >
                    <FontAwesomeIcon icon={social.icon} className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            {/* right */}
            <div className="relative animate-fade-in animation-delay-300">
              <div className="relative mx-auto max-w-sm lg:max-w-md">
                <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-primary/30 via-transparent to-primary/10 blue-2x1 animate-pulse" />
                <div className="relative glass rounded-3xl p-2 glass-border">
                  <img
                    src="Face.png"
                    alt="pfp pic"
                    className="w-full aspect-4/5 object-cover rounded-2xl"
                  />

                  {/* floating badge */}
                  <div className="absolute -top-4 -right-4 glass rounded-full px-4 py-3 animate-float">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                      <span>Availble for work</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* skills */}
          <div className="mt-14 animate-fade-in animation-delay-500 sm:mt-20">
            {/* <p className="text-sm text-muted-foreground mb-6 text-center">
                Technologies I work with
              </p> */}
            <div className="relative overflow-hidden">
              <div className="flex w-max animate-marquee">
                {Array.from({ length: 4 }, (_, copyIndex) => (
                  <div
                    key={copyIndex}
                    className="flex shrink-0"
                    aria-hidden={copyIndex > 0}
                  >
                    {skills.map((skill) => (
                      <div key={skill} className="shrink-0 px-8 py-4">
                        <span className="text-lg font-semibold text-muted-foreground/50 transition-colors hover:text-muted-foreground sm:text-xl">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <span className="text-xs uppercase tracking-wider">Scroll</span>
            <ChevronDown className="w-6 h-6 animate-bounce" />
          </a>
        </div>
      </section>
    </>
  );
}
