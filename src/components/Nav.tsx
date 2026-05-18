import { site } from '../data/content.tsx';
import { MailIcon } from './icons.tsx';
import { ThemeToggle } from './ThemeToggle.tsx';

const links = [
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#opensource', label: 'Open source' },
];

export function Nav() {
  return (
    <nav className="nav" aria-label="Primary navigation">
      <div className="nav-inner">
        <a className="nav-logo" href="#home">
          {site.name}
        </a>

        <ul className="nav-links" role="list">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <ThemeToggle />
          <a className="nav-cta" href={`mailto:${site.email}`}>
            <MailIcon className="icon" />
            Get in touch
          </a>
        </div>
      </div>
    </nav>
  );
}
