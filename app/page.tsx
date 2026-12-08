import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import SeasonalIntro from "@/components/SeasonalIntro";
import Benefits from "@/components/Benefits";
import CampaignGrid from "@/components/CampaignGrid";
import Categories from "@/components/Categories";
import ProductGrid from "@/components/ProductGrid";
import Promo from "@/components/Promo";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Marquee />
      <SeasonalIntro />
      <Benefits />
      <CampaignGrid />
      <Categories />
      <ProductGrid />
      <Promo />
    </main>
  );
}
