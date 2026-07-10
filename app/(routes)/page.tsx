import Hero from "@/components/sections/Hero";
import FeaturedMenu from "@/components/sections/FeaturedMenu";
import FeatureGrid from "@/components/sections/FeatureGrid";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedMenu />
      <FeatureGrid />
      {/* Seksi lain akan ditambahkan di sini (About, dll) */}
    </>
  );
}

