import { Clock3, Compass, Repeat2, ShieldCheck, Truck } from "lucide-react";
import { benefits } from "@/lib/data";
import Reveal from "@/components/Reveal";

const icons = {
  truck: Truck,
  repeat: Repeat2,
  shield: ShieldCheck,
  compass: Compass,
  clock: Clock3,
};

export default function Benefits() {
  return (
    <section className="benefits" aria-label="Why Travelgears">
      <div className="container">
        <div className="benefit-grid">
          {benefits.map((benefit, index) => {
            const Icon = icons[benefit.icon as keyof typeof icons] ?? Compass;
            return (
              <Reveal
                className="benefit"
                key={benefit.title}
                delay={index * 70}
                y={18}
              >
                <span className="benefit__icon">
                  <Icon size={19} strokeWidth={1.45} />
                </span>
                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.copy}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
