import { useState } from "react";
import "./HeroBanner.css";

const banners = [
  {
    title: "New Year Mega Sale",
    subtitle: "Up to 70% Off on Electronics",
  },
  {
    title: "Fashion Fest",
    subtitle: "Min 50% Off on Clothing",
  },
  {
    title: "Home Essentials",
    subtitle: "Best Deals for Your Home",
  },
];

export default function HeroBanner() {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev + 1) % banners.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <div className="banner-container">
      <button className="nav left" onClick={prev}>‹</button>

      <div className="banner">
        <h1>{banners[index].title}</h1>
        <p>{banners[index].subtitle}</p>
        <button className="shop-btn">Shop Now</button>
      </div>

      <button className="nav right" onClick={next}>›</button>
    </div>
  );
}
