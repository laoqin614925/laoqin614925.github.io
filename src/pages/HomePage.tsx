import GhostCursor from "../components/GhostCursor";
import GrainOverlay from "../components/GrainOverlay";
import SideNav from "../components/SideNav";
import TopNav from "../components/TopNav";
import ActLearnSection from "../components/sections/ActLearnSection";
import ActLiveSection from "../components/sections/ActLiveSection";
import ActWorkSection from "../components/sections/ActWorkSection";
import HeroSection from "../components/sections/HeroSection";
import TransitionQuote from "../components/sections/TransitionQuote";

const HomePage = () => (
  <div className="cinematic-page">
    <div className="cinematic-cursor-host">
      <GhostCursor
        color="#B497CF"
        brightness={2}
        edgeIntensity={0}
        trailLength={50}
        inertia={0.5}
        grainIntensity={0.05}
        bloomStrength={0.1}
        bloomRadius={1}
        bloomThreshold={0.025}
        fadeDelayMs={1000}
        fadeDurationMs={1500}
      />
      <GrainOverlay />
      <TopNav />
      <SideNav />
      <main className="snap-container">
        <HeroSection />
        <ActWorkSection />
        <TransitionQuote quote='"Every frame is a decision. Every model is a frame."' />
        <ActLearnSection />
        <TransitionQuote quote='"Tools change. The eye stays the same."' />
        <ActLiveSection />
      </main>
    </div>
  </div>
);

export default HomePage;
