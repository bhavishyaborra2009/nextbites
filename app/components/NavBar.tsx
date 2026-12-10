import Link from "next/link";

export default function NavBar() {
  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <Link className="brand" href="/" aria-label="NextBites home">
          <span className="brand__mark" aria-hidden="true">
            n
          </span>
          <span>
            next<span className="brand__accent">bites</span>
          </span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <a className="site-nav__link" href="#recipes">
            Recipes
          </a>
          <a className="site-nav__link" href="#about">
            About
          </a>
          <a className="nav-cta" href="#recipes">
            Find a recipe <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
