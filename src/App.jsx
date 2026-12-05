import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";


function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2374a1] via-[#12496b] to-[#082438] text-white pt-4 lg:pt-6">
      <NavBar />
      <HeroSection />
    </div>
  );
}

export default App;
