const navLinks = [
  { href: "#about", label: "About" },
  { href: "#project", label: "Projects" },
  { href: "#experiences", label: "Experiences" },
  { href: "#testimonials", label: "Testimonials" },
];

export function Navbar() {
  return (
    <header>
      <nav>
        <a href="">
          PM<span>.</span>
        </a>
        <div>
          <div>
            {navLinks.map((link) => {
              <a>{link.label}</a>;
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}
