"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { categories, wa, type Activity } from "@/lib/data";
import { asset } from "@/lib/assets";
import Reveal from "@/components/Reveal";

function filterTo(activity: Activity) {
  window.dispatchEvent(new CustomEvent("tg:filter", { detail: { value: activity } }));
}

export default function Categories() {
  return (
    <section className="categories section" id="categories" aria-labelledby="categories-title">
      <div className="container">
        <div className="categories-head">
          <Reveal>
            <span className="eyebrow eyebrow--dot">Find your outside</span>
            <h2 className="section-title" id="categories-title">
              Six ways
              <span className="section-title__accent">in.</span>
            </h2>
          </Reveal>
          <Reveal className="categories-head__side" delay={90}>
            <p>
              A first tent, a summit sunrise, a waterfall you can hear from the sleeping
              bag. Start with the feeling — we&apos;ll match the kit.
            </p>
            <a
              className="text-link"
              href={wa("Hi Travelgears! I'm not sure where to start — can you help me pick gear?")}
              target="_blank"
              rel="noreferrer"
            >
              Not sure? Ask a guide <ArrowUpRight size={14} />
            </a>
          </Reveal>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => (
            <Reveal
              className={`category-card category-card--${index + 1}`}
              key={category.id}
              delay={(index % 3) * 70}
              y={26}
            >
              <a
                className="category-card__link"
                href="#gear"
                onClick={() => filterTo(category.activity)}
                aria-label={`Shop ${category.title}`}
              >
                <span className="category-card__media">
                  <Image
                    src={asset(category.image)}
                    alt={category.title}
                    fill
                    sizes={
                      index === 0 || index === 5
                        ? "(max-width: 700px) 92vw, 52vw"
                        : "(max-width: 700px) 92vw, 30vw"
                    }
                  />
                  <span className="category-card__wash" aria-hidden="true" />
                </span>
                <span className="category-card__top">
                  <span>{category.index}</span>
                  <span>{category.count}</span>
                </span>
                <span className="category-card__bottom">
                  <span>
                    <strong>{category.title}</strong>
                    <small>{category.line}</small>
                  </span>
                  <span className="category-card__arrow">
                    <ArrowUpRight size={17} strokeWidth={1.6} />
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
