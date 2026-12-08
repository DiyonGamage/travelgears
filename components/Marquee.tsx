import { Star } from "lucide-react";
import { marqueeItems } from "@/lib/data";

function Group() {
  return (
    <div className="marquee__group">
      {marqueeItems.map((item) => (
        <span className="marquee__item" key={item}>
          {item}
          <Star size={12} fill="currentColor" strokeWidth={0} />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        <Group />
        <Group />
        <Group />
      </div>
    </div>
  );
}
