"use client";

import PhoneFrame from "@/components/PhoneFrame";
import SiteNav from "@/components/SiteNav";
import Hero from "@/components/sections/Hero";
import Manifesto from "@/components/sections/Manifesto";
import InsideDropdown from "@/components/sections/InsideDropdown";
import Products from "@/components/sections/Products";
import WhyDropdown from "@/components/sections/WhyDropdown";
import Footer from "@/components/sections/Footer";
import { useEffect, useState, type ReactNode } from "react";
import { pageview } from "@/lib/analytics";

/** `latestPosts` comes ready-made from the server, so the text of the posts stays out of the browser bundle. */
export default function Home({ latestPosts }: { latestPosts: ReactNode }) {
  // The hero's only button opens the list below, so the list is the one place products are chosen.
  const [insideOpen, setInsideOpen] = useState(false);

  useEffect(() => {
    pageview(window.location.pathname);
  }, []);

  return (
    <PhoneFrame>
      <SiteNav className="absolute inset-x-0 top-0 z-20" />
      <Hero onExplore={() => setInsideOpen(true)} />
      <Manifesto />
      <InsideDropdown isOpen={insideOpen} setIsOpen={setInsideOpen} />
      <Products />
      {latestPosts}
      <WhyDropdown />
      <Footer />
    </PhoneFrame>
  );
}
