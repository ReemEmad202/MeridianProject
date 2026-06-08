import { CalendarDays, Globe2, Heart, LogOut, Map, Menu, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import Brand from "./Brand";
import { useLanguage } from "../i18n/LanguageContext";
import { clearSession, getSession } from "../services/storage";

const navItems = [
  ["properties", "/properties"],
  ["mapSearch", "/map-search"],
  ["scheduleVisit", "/schedule-visit"],
  ["agents", "/agents"],
  ["about", "/about"],
  ["contact", "/contact"],
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState(getSession());
  const location = useLocation();
  const { t, toggleLanguage } = useLanguage();

  useEffect(() => {
    setOpen(false);
    setSession(getSession());
  }, [location.pathname]);

  const logout = () => {
    clearSession();
    setSession(null);
  };

  return (
    <>
      <header className="site-header">
        <Link to="/" className="brand-link" aria-label="Meridian home">
          <Brand />
        </Link>
        <button className="icon-button mobile-only" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
        <nav className={`main-nav ${open ? "open" : ""}`}>
          {navItems.map(([key, href]) => (
            <NavLink key={href} to={href}>
              {key === "mapSearch" && <Map size={17} />}
              {key === "scheduleVisit" && <CalendarDays size={17} />}
              {t(key)}
            </NavLink>
          ))}
          <NavLink to="/favorites" className="nav-icon-link">
            <Heart size={18} /> {t("favorites")}
          </NavLink>
          {session?.role === "admin" && <NavLink to="/admin">{t("admin")}</NavLink>}
          <button className="ghost-button compact" onClick={toggleLanguage} aria-label={t("languageLabel")}>
            <Globe2 size={17} /> {t("language")}
          </button>
          {session ? (
            <button className="ghost-button" onClick={logout}>
              <LogOut size={17} /> {t("signOut")}
            </button>
          ) : (
            <Link className="solid-button compact" to="/login">
              <UserRound size={17} /> {t("login")}
            </Link>
          )}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <Brand />
        <p>{t("footerText")}</p>
        <div className="footer-links">
          <Link to="/properties">{t("listings")}</Link>
          <Link to="/agents">{t("agents")}</Link>
          <Link to="/contact">{t("inquiries")}</Link>
        </div>
      </footer>
    </>
  );
}
