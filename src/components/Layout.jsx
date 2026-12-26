import { useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { LanguageToggle, ThemeToggle } from '../i18n/LanguageContext'
import mikaelButton from '../assets/button.gif'
import PiscesMark from './PiscesMark'
import Starfield from './Starfield'

const nav = [
  { to: '/', label: 'home', index: '00', end: true },
  { to: '/about', label: 'about', index: '01' },
  { to: '/works', label: 'works', index: '02' },
  { to: '/portfolio', label: 'projects', index: '03' },
]

const socials = [
  { href: 'https://github.com/sneakiee', label: 'github' },
  { href: 'https://linkedin.com/in/mikael-a-gomez', label: 'linkedin' },
  { href: 'https://www.youtube.com/@SteelTownPowerRangers', label: 'stpr' },
]

const friends = [
  { href: '/', src: mikaelButton, label: 'Mikael Gomez' },
  { href: 'https://www.ethantran.ca', src: 'https://www.ethantran.ca/button.gif', label: 'Ethan Tran', external: true },
  { href: 'https://www.wcagas.com', src: 'https://www.wcagas.com/assets/buttons/button.gif', label: 'William Cagas', external: true },
  { href: 'https://www.oscarzhao.ca', src: 'https://www.oscarzhao.ca/button.gif', label: 'Oscar Zhao', external: true },
  { href: 'https://chayanth.me', src: 'https://chayanth.me/button.gif', label: 'Chayanth', external: true },
  { href: 'https://possiblyselena.vercel.app', src: 'https://possiblyselena.vercel.app/buttons/possiblyselena.gif', label: 'Selena', external: true },
]

export default function Layout({ title, children }) {
  const pageTitle = title ? `${title} — mikael's website` : "mikael's website"

  useEffect(() => {
    document.title = pageTitle
  }, [pageTitle])

  return (
    <div className="site">
      <div className="page-ambience" aria-hidden="true">
        <Starfield variant="wide" className="ambience-stars ambience-stars-top" />
      </div>

      <a className="skip" href="#main">
        skip to content
      </a>

      <div className="site-frame shell">
        <header className="masthead">
          <div className="browser-bar" aria-hidden="true">
            <span className="browser-site">
              mikael's personal webpage
            </span>
            <span className="browser-buttons">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="masthead-inner">
            <Link to="/" className="brand">
              <span className="brand-name">
                mikael gomez
                <span className="brand-star" aria-hidden="true">✶</span>
              </span>
            </Link>

            <div className="masthead-sky" aria-hidden="true">
              <Starfield variant="wide" className="masthead-stars" />
            </div>

            <div className="controls">
              <span className="label coords">43.2557° N / 79.8711° W</span>
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main id="main" className="site-main" tabIndex={-1}>
          <div className="main-sky" aria-hidden="true">
            <Starfield variant="wide" className="main-sky-field" />
            <Starfield variant="cluster" className="main-sky-field main-sky-field-c" />
            <Starfield variant="knot" className="main-sky-field main-sky-field-b" />
          </div>
          <div className="portal-grid">
          <aside className="sidebar sidebar-left" aria-label="Site navigation">
              <section className="sidebar-widget">
                <div className="sidebar-title">
                  <span>site map</span>
                  <span className="sidebar-title-mark">✣</span>
                </div>
                <nav className="sidebar-nav" aria-label="Primary">
                  {nav.map((item) => (
                    <NavLink key={item.to} to={item.to} end={item.end}>
                      <span className="sidebar-nav-index">{item.index}</span>
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
              </section>
            </aside>

            <div className="main-column">{children}</div>

            <aside className="sidebar sidebar-right" aria-label="Links and friends">
              <section className="sidebar-widget">
                <div className="sidebar-title">
                  <span>star links</span>
                  <span className="sidebar-title-mark">↗</span>
                </div>
                <ul className="sidebar-social-list">
                  {socials.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} target="_blank" rel="noopener noreferrer">
                        <span>{link.label}</span>
                        <span aria-hidden="true">↗</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="sidebar-widget sidebar-friends">
                <div className="sidebar-title">
                  <span>friends</span>
                  <span className="sidebar-title-mark">☆</span>
                </div>
                <div className="sidebar-inset">
                  <ul className="friend-row" aria-label="Friends' sites">
                    {friends.map((friend) => {
                      const badge = (
                        <>
                          <img
                            src={friend.src}
                            width="88"
                            height="31"
                            alt={friend.label}
                            onError={(event) => {
                              event.currentTarget.closest('a')?.classList.add('is-missing')
                            }}
                          />
                          {friend.external && (
                            <span className="sr-only"> (opens in a new tab)</span>
                          )}
                        </>
                      )

                      return (
                        <li key={friend.src}>
                          {friend.external ? (
                            <a
                              className="friend-badge"
                              href={friend.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-label={friend.label}
                            >
                              {badge}
                            </a>
                          ) : (
                            <Link className="friend-badge" to={friend.href} data-label={friend.label}>
                              {badge}
                            </Link>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </section>
            </aside>
          </div>

        </main>

        <footer className="footer">
          <div className="footer-inner">
            <div className="footer-panel">
              <div className="footer-contact">
                <span className="tag">contact / signal</span>
                <a className="footer-mail" href="mailto:gomezm9@mcmaster.ca">
                  gomezm9@mcmaster.ca <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className="footer-pisces">
                <PiscesMark className="footer-pisces-mark" />
                <span className="label">pisces / 00h 49m / +06°</span>
                <span className="label">alrescha / circlet / alpherg</span>
              </div>

              <div className="footer-meta">
                <div>
                  <span className="label">origin</span>
                  <p className="mono">
                    43.2557° N
                    <br />
                    79.8711° W
                  </p>
                </div>
                <div>
                  <span className="label">epoch</span>
                  <p className="mono">
                    rev. 2026.10
                    <br />
                    hamilton, ontario
                  </p>
                </div>
              </div>
            </div>

            <div className="footer-base">
              <span className="label">© {new Date().getFullYear()} mikael gomez</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
