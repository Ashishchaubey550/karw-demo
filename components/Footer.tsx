import { nav, studio } from "@/lib/content";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <nav aria-label="Footer">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
        </nav>
        <nav aria-label="Social">
          {studio.social.map((sc) => (
            <a key={sc.href} href={sc.href} target="_blank" rel="noreferrer">{sc.label}</a>
          ))}
        </nav>
        <p>© 2026 {studio.name}</p>
        <p>Homepage sample by Kripon Digital</p>
      </div>
      <div className="mark plaster">
        <Logo />
      </div>
    </footer>
  );
}
