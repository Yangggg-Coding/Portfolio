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
              <div key={link.id}>
                <a>{link.label}</a>;
              </div>;
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}
