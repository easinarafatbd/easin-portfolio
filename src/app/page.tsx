import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { Server } from "@/components/Server";
import { Experience } from "@/components/Experience";
import { Teaching } from "@/components/Teaching";
import { Journey } from "@/components/Journey";
import { Gallery } from "@/components/Gallery";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Server />
        <Experience />
        <Teaching />
        <Journey />
        <Gallery />
        <Education />
        <Contact />
      </main>
    </>
  );
}
