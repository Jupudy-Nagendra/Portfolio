import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0a]">
      {/* 
        The ScrollyCanvas and Overlay components work together in a relative container.
        ScrollyCanvas implements a 500vh scrollable height.
        Overlay provides corresponding parallax text animations anchored to the scroll progress.
      */}
      <div className="relative w-full">
        <ScrollyCanvas />
        <Overlay />
      </div>

      {/* 
        Projects grid section follows directly after the scrolly section.
      */}
      <Projects />
    </main>
  );
}
