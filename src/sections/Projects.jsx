import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Tech Store",
    description:
      "Volt is a responsive tech store I built with React, JavaScript, and CSS. Visitors can search products, filter by category, sort by price or rating, and open a detail page with options, colors, and specs. The cart keeps its items after a refresh. I designed the layout in Figma, kept search and filters in the URL so any view can be shared, and deployed it on GitHub Pages. I used an AI assistant to learn and review code, and I wrote and tested the project myself.",
    image: "tech-store.png",
    tags: ["React", "Javascript", "Html", "Css"],
    link: "https://yangggg-coding.github.io/Tech-Storee/",
    github: "https://github.com/Yangggg-Coding/Tech-Storee",
  },
  {
    title: "Frontend Movie",
    description:
      "A movie discovery web application built with React, featuring a clean and intuitive interface that allows users to explore movies. Developed to strengthen my frontend development skills, focusing on reusable components, responsive design, and smooth navigation.",
    image: "movie.png",
    tags: ["React", "JavaScript", "Css", "React Router DOM"],
    link: "https://yangggg-coding.github.io/Frontend-Movie/",
    github: "https://github.com/Yangggg-Coding/Frontend-Movie",
  },
  {
    title: "Unknown",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem rerum quasi in sint repellat nesciunt maxime earum impedit iusto? Fuga eligendi perferendis rerum ducimus illo corporis, debitis dignissimos facilis velit.",
    image: "",
    tags: [],
    link: "",
    github: "",
  },
  {
    title: "Unknown",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem rerum quasi in sint repellat nesciunt maxime earum impedit iusto? Fuga eligendi perferendis rerum ducimus illo corporis, debitis dignissimos facilis velit.",
    image: "",
    tags: [],
    link: "",
    github: "",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            I'm passionate about building projects that turn ideas into
            practical solutions. Through my personal projects, I explore new
            technologies, practice my coding skills, and gain hands-on
            experience in creating functional, responsive, and user-friendly web
            applications.
          </p>
        </div>

        {/* project */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={project.title}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{
                animationDelay: `${(idx + 1) * 100}ms`,
              }}
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-linear-to-t from-card via-card/50 to-transparent opacity-60" />
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    target="_blank"
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <FontAwesomeIcon icon={faGithub} className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <div key={tag}>
                      <span className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300">
                        {tag}
                      </span>{" "}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center items-center mt-8">
          <a
            href="https://github.com/Yangggg-Coding?tab=repositories"
            target="_blank"
          >
            <button
              type="button"
              aria-label="Download CV (not available yet)"
              title="Add your CV file to enable downloads"
              className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/30 px-8 py-4 text-lg font-medium text-foreground/70 backdrop-blur transition-colors hover:border-primary/70 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-70"
            >
              <span className="flex items-center gap-2">
                View all Projects <ArrowUpRight className="w-5 h-5" />
              </span>
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}
