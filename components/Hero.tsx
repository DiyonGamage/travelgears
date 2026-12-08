"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { asset } from "@/lib/assets";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const typeRef = useRef<HTMLHeadingElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y > window.innerHeight * 1.4) return;
        if (typeRef.current) {
          typeRef.current.style.transform = `translate3d(0, ${y * 0.075}px, 0)`;
        }
        if (bannerRef.current) {
          bannerRef.current.style.transform = `translate3d(0, ${y * 0.025}px, 0)`;
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="hero" ref={sectionRef} aria-labelledby="hero-title">
      <div className="hero__wash" aria-hidden="true" />

      <div className="container hero__inner">
        <p className="hero__kicker">
          <span className="hero__kicker-dot" aria-hidden="true" />
          <span className="hero__kicker-long">Sri Lanka · Gear, rentals &amp; guided escapes</span>
          <span className="hero__kicker-short">Sri Lanka · Gear &amp; escapes</span>
        </p>

        <h1 className="hero__title" id="hero-title" ref={typeRef}>
          <span className="hero__word">Just</span>{" "}
          <span className="hero__word">Feel</span>{" "}
          <span className="hero__word">It</span>
        </h1>

        <div className="hero__banner" ref={bannerRef}>
          <Image
            src={asset("/assets/hero-sri-lanka.jpg")}
            alt="Tea-country mountains rising over the misty green highlands of Sri Lanka"
            fill
            priority
            sizes="(max-width: 760px) 94vw, (max-width: 1180px) 86vw, 880px"
            className="hero__banner-img"
          />
          <span className="hero__place">
            <MapPin size={10} strokeWidth={2.2} aria-hidden="true" />
            Hill country · Sri Lanka
          </span>
        </div>

        <div className="hero__hiker">
          <Image
            src={asset("/assets/hero-hiker-trail.webp")}
            alt="Sri Lankan hiker in an olive shell jacket and black pack, ready for the trail"
            width={1079}
            height={1312}
            priority
            sizes="(max-width: 760px) 132vw, 640px"
            className="hero__hiker-img"
          />
        </div>

        <div className="hero__actions">
          <a className="hero__cta" href="#gear">
            <span>Shop camp &amp; hike</span>
          </a>
          <span className="hero__actions-div" aria-hidden="true" />
          <a className="hero__cta-alt" href="#escapes">
            Plan an escape
            <span className="hero__cta-arrow" aria-hidden="true">
              <ArrowUpRight size={10} strokeWidth={2} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
