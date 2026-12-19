import { useState } from "react";
import HeroSection from "./HeroSection";
import ProductSection from "./ProductSection";
import PromotionalBanner from "./PromotionalBanner";

const Home = () => {
  const [category, setCategory] = useState("All");

  return (
    <main>
      <HeroSection />
      <ProductSection category={category} setCategory={setCategory} />
      <PromotionalBanner />
    </main>
  );
};

export default Home;
