"use client";

import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  CircleHelp,
  Clock3,
  MapPin,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { primaryNav, secondaryNav, site, wa } from "@/lib/data";
import { useCart } from "@/components/CartProvider";
import Logo from "@/components/Logo";
import SearchOverlay from "@/components/SearchOverlay";

export default function Header() {
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;
      if (!typing && (event.key === "/" || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k"))) {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") {
        setAccountOpen(false);
        setHelpOpen(false);
        setMobileOpen(false);
      }
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest(".header-action-wrap")) {
        setAccountOpen(false);
        setHelpOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  const openSearch = () => {
    setSearchOpen(true);
    setMobileOpen(false);
  };

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="header-main">
          <div className="container header-main__in">
            <Logo />

            <button
              type="button"
              className="search-trigger"
              onClick={openSearch}
              aria-label="Search gear, trails and escapes"
            >
              <Search size={16} strokeWidth={1.8} aria-hidden="true" />
              <span>Search gear, trails, escapes</span>
            </button>

            <div className="header-actions">
              <div className="header-action-wrap header-action-wrap--desktop">
                <button
                  type="button"
                  className="header-action"
                  aria-label="Account"
                  title="Account"
                  aria-expanded={accountOpen}
                  onClick={() => {
                    setAccountOpen((open) => !open);
                    setHelpOpen(false);
                  }}
                >
                  <UserRound size={18} strokeWidth={1.6} />
                </button>
                {accountOpen && (
                  <div className="header-pop header-pop--account">
                    <span className="eyebrow">Your account</span>
                    <h3>Bookings live in your WhatsApp.</h3>
                    <p>
                      No passwords here. Message us and we will pull up your rental,
                      delivery or escape — or help you start a new one.
                    </p>
                    <a
                      className="btn btn--dark btn--small"
                      href={wa("Hi Travelgears! I'd like to check my booking / rental.")}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open WhatsApp <ArrowUpRight size={14} />
                    </a>
                    <a className="text-link" href="#support" onClick={() => setAccountOpen(false)}>
                      Delivery & returns <ArrowRight size={13} />
                    </a>
                  </div>
                )}
              </div>

              <div className="header-action-wrap header-action-wrap--desktop">
                <button
                  type="button"
                  className="header-action"
                  aria-label="Help"
                  title="Help"
                  aria-expanded={helpOpen}
                  onClick={() => {
                    setHelpOpen((open) => !open);
                    setAccountOpen(false);
                  }}
                >
                  <CircleHelp size={18} strokeWidth={1.6} />
                </button>
                {helpOpen && (
                  <div className="header-pop header-pop--help">
                    <span className="eyebrow">Here to help</span>
                    <h3>Real people, real trail time.</h3>
                    <ul className="header-pop__list">
                      <li>
                        <Phone size={15} />
                        <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
                      </li>
                      <li>
                        <Clock3 size={15} />
                        <span>Daily · 4 AM — 10 PM</span>
                      </li>
                      <li>
                        <MapPin size={15} />
                        <a href={site.maps} target="_blank" rel="noreferrer">
                          {site.shortAddress}
                        </a>
                      </li>
                    </ul>
                    <a
                      className="btn btn--dark btn--small"
                      href={wa("Hi Travelgears! I need a hand with some gear.")}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Chat with a guide <ArrowUpRight size={14} />
                    </a>
                  </div>
                )}
              </div>

              <button
                type="button"
                className="header-action header-action--search-mobile"
                aria-label="Search"
                onClick={openSearch}
              >
                <Search size={19} strokeWidth={1.7} />
              </button>

              <button
                type="button"
                className="header-action header-action--cart"
                onClick={openCart}
                aria-label={`Open your kit, ${count} items`}
                title="Your kit"
              >
                <span className="header-action__bag">
                  <ShoppingBag size={19} strokeWidth={1.6} />
                  {count > 0 && (
                    <span className="cart-count has-items">{count}</span>
                  )}
                </span>
              </button>

              <button
                type="button"
                className="menu-toggle"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(true)}
              >
                <Menu size={20} strokeWidth={1.7} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className={`mobile-menu${mobileOpen ? " is-open" : ""}`} aria-hidden={!mobileOpen}>
        <div className="mobile-menu__top">
          <Logo />
          <button
            type="button"
            className="round-btn"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} strokeWidth={1.7} />
          </button>
        </div>
        <div className="mobile-menu__body">
          <button type="button" className="mobile-search" onClick={openSearch}>
            <Search size={18} strokeWidth={1.7} />
            <span>Search gear, trails, escapes</span>
          </button>

          <div className="mobile-menu__group">
            <span className="eyebrow">Explore</span>
            {primaryNav.map((group) => (
              <details key={group.label}>
                <summary>
                  {group.label}
                  <ChevronDown size={16} />
                </summary>
                <div className="mobile-sub">
                  {group.items.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </details>
            ))}
          </div>

          <div className="mobile-menu__group">
            <span className="eyebrow">Shop by</span>
            <div className="mobile-links">
              {secondaryNav.map((group) => (
                <a key={group.label} href={group.href} onClick={() => setMobileOpen(false)}>
                  {group.label}
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </div>

          <div className="mobile-menu__foot">
            <a href={wa("Hi Travelgears! I have a question.")} target="_blank" rel="noreferrer">
              WhatsApp a guide <ArrowUpRight size={15} />
            </a>
            <a href={`tel:${site.phoneTel}`}>
              <Phone size={14} /> {site.phoneDisplay}
            </a>
            <p>{site.address}</p>
            <p>{site.hours}</p>
          </div>
        </div>
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
