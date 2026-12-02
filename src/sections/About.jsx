import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with the latest technologies and best practices.",
  },
];

export function About() {
  return (
    /*   <section id="about" className="py-20 sm:py-28">
      <div className="container mx-auto px-5 sm:px-6">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-lg border border-[#293b4f] bg-[#182132] shadow-2xl shadow-black/20">
          <div className="border-b border-[#293b4f] bg-[#1b2636] px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
          </div>

          <div className="overflow-x-auto px-4 py-5 font-mono text-[13px] leading-[1.78] sm:px-6 sm:text-[16px] sm:leading-[1.65]">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon;
              const startLine = 1 + index * 6;

              return (
                <div
                  key={highlight.title}
                  className="grid grid-cols-[34px_1fr] sm:grid-cols-[44px_1fr]"
                  aria-label={highlight.title}
                >
                  <div className="select-none pr-3 text-right text-[#5f6d82]">
                    {startLine}
                  </div>
                  <div>
                    <span className="text-[#61c7b5]">icon</span>
                    <span className="text-[#d7dbe3]">: </span>
                    <span className="inline-flex items-center text-[#7ec7ff]">
                      <Icon className="mr-1 h-4 w-4" aria-hidden="true" />
                      {highlight.icon.name},
                    </span>
                  </div>

                  <div className="select-none pr-3 text-right text-[#5f6d82]">
                    {startLine + 1}
                  </div>
                  <div>
                    <span className="text-[#61c7b5]">title</span>
                    <span className="text-[#d7dbe3]">: </span>
                    <span className="text-[#d8b8ff]">&quot;{highlight.title}&quot;,</span>
                  </div>

                  <div className="select-none pr-3 text-right text-[#5f6d82]">
                    {startLine + 2}
                  </div>
                  <div className="whitespace-nowrap">
                    <span className="text-[#61c7b5]">description</span>
                    <span className="text-[#d7dbe3]">: </span>
                    <span className="text-[#d8b8ff]">
                      &quot;{highlight.description}&quot;
                    </span>
                  </div>

                  {index < highlights.length - 1 && (
                    <>
                      <div className="select-none pr-3 text-right text-[#5f6d82]">
                        {startLine + 3}
                      </div>
                      <div className="text-[#d7dbe3]">{"},"}</div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section> */

    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* left */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Buiding the Future,
              <span className="font-serif italic font-normal text-white">
                {" "}
                one component at a time.
              </span>
            </h2>{" "}
            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm currently a third-year Software Development student at
                Norton University, where I'm building a strong foundation in
                programming, software development, and problem-solving while
                continuously improving my technical skills.
              </p>
              <p>
                I'm passionate about frontend development and enjoy creating
                modern, responsive, and user-friendly websites using HTML, CSS,
                JavaScript, React, Sql, Oracle. I love turning ideas into
                functional and visually appealing web experiences.
              </p>
              <p>
                I'm always eager to learn new technologies, explore different
                approaches to solving problems, and challenge myself through
                personal projects. I believe every project is an opportunity to
                grow, improve, and become a better developer.
              </p>
            </div>
            <div className="glass rounded-2xl p-6 grow-border animamte-fade-in">
              <p className="text-lg font-medium italic text-foreground">
                I'm a detail-oriented and self-motivated person who enjoys
                learning through hands-on experience. I value consistency,
                creativity, and continuous improvement, and I'm always looking
                for opportunities to grow as a developer and contribute to
                meaningful projects.
              </p>
            </div>
          </div>

          {/* right */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={item.title}
                className="glass p-6 rounded-2xl animate-fade-in "
                style={{
                  animationDelay: `${(idx + 1) * 100}ms`,
                }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover;bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
