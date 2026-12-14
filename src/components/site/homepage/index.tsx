import { Inter } from "next/font/google";

import { Header } from "./Header";
import { Hero } from "./Hero";
import { Problems } from "./Problems";
import { Features } from "./Features";
import { Ontology } from "./Ontology";
import { Solutions } from "./Solutions";
import { CtaBand } from "./CtaBand";
import { WhyPulse } from "./WhyPulse";
import { Integrations } from "./Integrations";
import { Security } from "./Security";
import { FinalCta } from "./FinalCta";
import { Footer } from "./Footer";
import s from "./Homepage.module.css";

const inter = Inter({ subsets: ["latin"], variable: "--hp-font-inter", display: "swap" });

/** Homepage, from Figma "Website · Draft 3 / Pulse Green". */
export function HomePage() {
  return (
    <div className={`page home-v3 on hp ${inter.variable} ${s.root}`}>
      <Header />
      <Hero />
      <Problems />
      <Features />
      <Ontology />
      <Solutions />
      <CtaBand />
      <WhyPulse />
      <Integrations />
      <Security />
      <FinalCta />
      <Footer />
    </div>
  );
}
