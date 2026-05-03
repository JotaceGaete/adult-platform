import React from "react";
import "./home.css";

import HomeNavbar from "./components/HomeNavbar";
import HeroSection from "./components/HeroSection";
import CreatorCarousel from "./components/CreatorCarousel";
import BannerBlock from "./components/BannerBlock";
import GallerySection from "./components/GallerySection";
import LiveNowSection from "./components/LiveNowSection";
import EditorialSection from "./components/EditorialSection";
import HomeFooter from "./components/HomeFooter";

export default function HomePage() {
  return (
    <div
      style={{
        background: "#08080f",
        minHeight: "100vh",
        color: "#fff",
        overflowX: "hidden",
      }}
    >
      <HomeNavbar />
      <HeroSection />
      <BannerBlock variant="live" />
      <CreatorCarousel />
      <BannerBlock variant="affiliate" />
      <GallerySection />
      <LiveNowSection />
      <BannerBlock variant="promo" />
      <EditorialSection />
      <HomeFooter />
    </div>
  );
}
