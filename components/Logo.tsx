import Image from "next/image";
import { asset } from "@/lib/assets";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand${light ? " brand--light" : ""}`} href="#top" aria-label="Travelgears — home">
      <span className="brand__mark" aria-hidden="true">
        <Image
          src={asset("/assets/travelgears-mark.png")}
          alt=""
          width={44}
          height={44}
          sizes="44px"
          priority
        />
      </span>
      <span className="brand__type">
        <strong>TRAVELGEARS</strong>
        <small>Sri Lanka · Est. 2021</small>
      </span>
    </a>
  );
}
