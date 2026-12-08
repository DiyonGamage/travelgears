import Image from "next/image";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { asset } from "@/lib/assets";
import Reveal from "@/components/Reveal";

const stats = [
  { value: "2021", label: "Founded in Kahawatta" },
  { value: "81K", label: "In the Travelgears community" },
  { value: "142", label: "Facebook recommendations" },
  { value: "225", label: "Films from the field" },
];

function Seal() {
  return (
    <div className="story-seal" aria-hidden="true">
      <svg viewBox="0 0 160 160">
        <defs>
          <path id="sealPath" d="M80,80 m-59,0 a59,59 0 1,1 118,0 a59,59 0 1,1 -118,0" />
        </defs>
        <text>
          <textPath href="#sealPath" startOffset="0">
            TRAIL-TESTED · ISLAND-WIDE · SINCE 2021 ·
          </textPath>
        </text>
      </svg>
      <span>
        <Star size={18} fill="currentColor" strokeWidth={0} />
      </span>
    </div>
  );
}

export default function SeasonalIntro() {
  return (
    <section className="story section" id="story" aria-labelledby="story-title">
      <div className="container">
        <div className="story-grid">
          <Reveal className="story-copy">
            <span className="eyebrow eyebrow--dot">The season, re-read · 2026</span>
            <h2 className="section-title story-title" id="story-title">
              <span>The island doesn&apos;t</span>
              <span>close for rain.</span>
            </h2>
            <p className="story-lead">
              Sri Lanka&apos;s wild side gets better when the clouds drop low. For five
              years we&apos;ve been packing the right kit, finding the quiet trails and
              pitching camps in the weather everyone else waits out.
            </p>
            <p className="story-body">
              We started in a small shop in Kahawatta with a tent, a stove and a
              stubborn idea: that the outdoors should feel close enough to say yes to.
              Today it is the island&apos;s rental shelf and a community of 81,000 —
              still answering the phone ourselves.
            </p>
            <a className="text-link text-link--large" href="#escapes">
              Come outside with us
              <span className="text-link__circle">
                <ArrowUpRight size={15} />
              </span>
            </a>
          </Reveal>

          <Reveal className="story-visual" delay={120}>
            <div className="story-image">
              <Image
                src={asset("/assets/intro-ella-road.jpg")}
                alt="Travellers and a bus on the winding road through Ella's tea country"
                fill
                sizes="(max-width: 900px) 92vw, 44vw"
              />
              <span className="story-image__tag">
                <span>Ella, on a Tuesday</span>
                <span>06.8667° N</span>
              </span>
            </div>

            <div className="story-note">
              <span className="story-note__index">Field note 05</span>
              <strong>What five wet seasons taught us.</strong>
              <p>Our short list of shells, dry bags and tents that still earn the space.</p>
              <a href="#rain-week">
                Read the edit <ArrowRight size={13} />
              </a>
            </div>

            <Seal />
          </Reveal>
        </div>

        <Reveal className="story-stats" delay={100}>
          {stats.map((stat) => (
            <div className="story-stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
