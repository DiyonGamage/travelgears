import {
  ArrowUpRight,
  MessageCircle,
  RotateCcw,
  Truck,
} from "lucide-react";
import { footerColumns, site, wa } from "@/lib/data";
import Logo from "@/components/Logo";
import NewsletterForm from "@/components/NewsletterForm";
import Reveal from "@/components/Reveal";
import SocialIcon from "@/components/SocialIcon";

const socials = [
  { label: "Instagram", href: site.socials.instagram, name: "instagram" as const },
  { label: "Facebook", href: site.socials.facebook, name: "facebook" as const },
  { label: "YouTube", href: site.socials.youtube, name: "youtube" as const },
  { label: "TikTok", href: site.socials.tiktok, name: "tiktok" as const },
];

export default function Footer() {
  return (
    <footer className="footer" id="support">
      <div className="footer__service">
        <div className="container footer__service-grid">
          <Reveal className="service-item" y={16}>
            <span className="service-item__icon">
              <Truck size={19} strokeWidth={1.5} />
            </span>
            <div>
              <h3>Delivery, island-wide</h3>
              <p>Colombo to the hills in 2–4 working days. Free over LKR 25,000.</p>
            </div>
          </Reveal>
          <Reveal className="service-item" delay={70} y={16}>
            <span className="service-item__icon">
              <RotateCcw size={19} strokeWidth={1.5} />
            </span>
            <div>
              <h3>Easy returns</h3>
              <p>Unused gear back within 7 days. Rentals, reschedule any time.</p>
            </div>
          </Reveal>
          <Reveal className="service-item" delay={140} y={16}>
            <span className="service-item__icon">
              <MessageCircle size={19} strokeWidth={1.5} />
            </span>
            <div>
              <h3>Support that answers</h3>
              <p>
                A real guide on WhatsApp, daily from 4 AM to 10 PM.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="container">
        <div className="footer__news">
          <Reveal className="footer__news-copy">
            <span className="eyebrow eyebrow--dot">Postcards, not spam</span>
            <h2>
              Get the
              <span>good weather.</span>
            </h2>
            <p>
              A short letter when the trails are dry, the escapes open and the kit you
              want is back on the shelf.
            </p>
          </Reveal>
          <Reveal className="footer__news-form" delay={100}>
            <NewsletterForm />
          </Reveal>
        </div>

        <div className="footer__main">
          <div className="footer__brand">
            <Logo />
            <p>
              Camping gear, guided escapes and a shop that still knows your name.
              Kahawatta, Sri Lanka — since 2021.
            </p>
            <div className="footer__socials">
              {socials.map(({ label, href, name }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                >
                  <SocialIcon name={name} />
                </a>
              ))}
            </div>
            <a
              className="footer__community"
              href={site.socials.whatsappGroup}
              target="_blank"
              rel="noreferrer"
            >
              Join the community group <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="footer__columns">
            {footerColumns.map((column) => (
              <div className="footer__column" key={column.title}>
                <h3>{column.title}</h3>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="footer__column footer__visit">
              <h3>Visit</h3>
              <address>
                No 34, Kahawatta
                <br />
                Rathnapura 70150
                <br />
                Sri Lanka
              </address>
              <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <p>{site.hours}</p>
              <a className="footer__directions" href={site.maps} target="_blank" rel="noreferrer">
                Get directions <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer__wordmark" aria-hidden="true">
          TRAVELGEARS
        </div>

        <div className="footer__bottom">
          <p>© 2026 Travelgears (Pvt) Ltd. All rights reserved.</p>
          <div>
            <a href={wa("Hi Travelgears! I have a question.")} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href="#support">Privacy</a>
            <a href="#support">Terms</a>
            <a href="#support">Returns</a>
          </div>
          <p className="footer__made">Made for the island. 6.5661° N, 80.5710° E.</p>
        </div>
      </div>
    </footer>
  );
}
