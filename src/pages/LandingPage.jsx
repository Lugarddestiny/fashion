import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Collections from "../components/Collection";
import ProductsListing from "../components/ProductsListing";
import TrustSignals from "../components/TrustSignal";
import BrandStory from "../components/BrandStorry";
import StyleInspiration from "../components/StyleInspiration";
import NewArrivals from "../components/NewArrival";
import Footer from "../components/Footer";
import Newsletter from "../components/Newsletter";
import FashionBanner from "../components/Banner";
import FreeDeliveryCard from "../components/FreeDeliveryCard";
const LandingPage = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <TrustSignals />
      <Collections />
      <ProductsListing />
      <StyleInspiration />
      <NewArrivals />
      <BrandStory />
      <FreeDeliveryCard />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default LandingPage;
