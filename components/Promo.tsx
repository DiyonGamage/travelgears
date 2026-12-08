import Image from "next/image";
import { ArrowUpRight, MoonStar, Star } from "lucide-react";
import { escapes, wa } from "@/lib/data";
import { asset } from "@/lib/assets";
import Reveal from "@/components/Reveal";

export default function Promo() {
  return (
    <section className="escapes section" id="escapes" aria-labelledby="escapes-title">
      <div className="container">
        <Reveal className="escape-shell" y={36}>
          <div className="escape-media">
            <Image
              src={asset("/assets/promo-night-camp.jpg")}
              alt="Lantern-lit tents beneath coconut palms and a sky full of stars"
              fill
              sizes="(max-width: 900px) 92vw, 52vw"
            />
            <span className="escape-media__wash" aria-hidden="true" />
            <span className="escape-media__badge">
              <MoonStar size={14} strokeWidth={1.6} />
              Next departure · Dec 26
            </span>
            <div className="escape-media__caption">
              <span>The coast, after dark</span>
              <span>Star field · no filter</span>
            </div>
          </div>

          <div className="escape-panel">
            <div className="escape-panel__top">
              <span className="eyebrow eyebrow--light">Guided escapes · 2026</span>
              <span className="escape-panel__star">
                <Star size={15} fill="currentColor" strokeWidth={0} />
              </span>
            </div>
            <h2 className="escape-title" id="escapes-title">
              The night is
              <span>the point.</span>
            </h2>
            <p className="escape-lead">
              Tents pitched, fire lit, dinner sorted. Our guided overnights take the
              planning off your plate so the only thing left to do is look up.
            </p>

            <div className="escape-list">
              {escapes.map((escape) => (
                <a
                  className="escape-row"
                  key={escape.index}
                  href={wa(escape.message)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="escape-row__index">{escape.index}</span>
                  <span className="escape-row__body">
                    <strong>{escape.title}</strong>
                    <small>{escape.meta}</small>
                  </span>
                  <span className="escape-row__price">
                    <strong>{escape.price}</strong>
                    <small>{escape.note}</small>
                  </span>
                  <ArrowUpRight size={15} strokeWidth={1.6} />
                </a>
              ))}
            </div>

            <div className="escape-actions">
              <a
                className="btn btn--light"
                href={wa("Hi Travelgears! I'd like to join the next guided escape. What's open?")}
                target="_blank"
                rel="noreferrer"
              >
                Reserve your spot <ArrowUpRight size={16} />
              </a>
              <a
                className="text-link text-link--light"
                href={wa("Hi Travelgears! I'd like to plan a private camp for my group.")}
                target="_blank"
                rel="noreferrer"
              >
                Plan a private camp
              </a>
            </div>

            <ul className="escape-includes">
              <li>Tents &amp; camp gear</li>
              <li>All meals</li>
              <li>Guides &amp; safety</li>
              <li>Photos included</li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
