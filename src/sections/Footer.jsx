import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ArrowUp, Mail } from "lucide-react";

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experiences", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-8">
      <div className="container mx-auto flex flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
        <a
          href="#"
          className="w-fit text-xl font-semibold tracking-tight hover:text-primary"
          aria-label="Back to top"
        >
          Yang<span className="text-primary">.</span>
        </a>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="mailto:hhyangg4@gmail.com"
            aria-label="Email"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <Mail className="h-5 w-5" />
          </a>
          <a
            href="https://github.com/Yangggg-Coding"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <FontAwesomeIcon icon={faGithub} className="h-5 w-5" />
          </a>
        </div>

        <p className="text-sm text-muted-foreground md:text-right">
          © {new Date().getFullYear()} PM. All rights reserved.
        </p>

        <a
          href="#"
          className="flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          Back to top <ArrowUp className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
