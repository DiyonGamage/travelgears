import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { campaignCards } from "@/lib/data";
import { asset } from "@/lib/assets";
import Reveal from "@/components/Reveal";

export default function CampaignGrid() {
  return (
    <section className="campaign section" id="rain-week" aria-labelledby="campaign-title">
      <div className="container">
        <div className="campaign-head">
          <Reveal className="campaign-head__main">
            <span className="eyebrow eyebrow--dot">The monsoon edit · 01</span>
            <h2 className="section-title" id="campaign-title">
              Rain week
              <span className="section-title__accent">ready.</span>
            </h2>
          </Reveal>
          <Reveal className="campaign-head__side" delay={100}>
            <p>
              The northeast monsoon doesn&apos;t cancel the plans. It picks the gear. A
              short edit of shells, dry bags and shelters we trust when the clouds sit
              low over the hills.
            </p>
            <a className="text-link" href="#gear">
              Shop the full edit <ArrowUpRight size={14} />
            </a>
          </Reveal>
        </div>

        <div className="campaign-grid">
          {campaignCards.map((card, index) => (
            <Reveal
              className={`campaign-card campaign-card--${index + 1}`}
              key={card.id}
              delay={index * 120}
              y={34}
            >
              <a className="campaign-card__link" href={card.href}>
                <span className="campaign-card__media">
                  <Image
                    src={asset(card.image)}
                    alt={card.title}
                    fill
                    sizes="(max-width: 800px) 92vw, 56vw"
                    style={{ objectPosition: card.position }}
                  />
                  <span className="campaign-card__wash" aria-hidden="true" />
                </span>
                <span className="campaign-card__top">
                  <span>{card.index} / Monsoon field test</span>
                  <span className="campaign-card__arrow">
                    <ArrowUpRight size={18} strokeWidth={1.6} />
                  </span>
                </span>
                <span className="campaign-card__content">
                  <span className="campaign-card__kicker">{card.kicker}</span>
                  <strong className="campaign-card__title">{card.title}</strong>
                  <span className="campaign-card__copy">{card.copy}</span>
                  <span className="campaign-card__cta">
                    {card.cta}
                    <ArrowUpRight size={14} />
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
