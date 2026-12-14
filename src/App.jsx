import Starfield from "./components/Starfield";
import Hero from "./components/Hero";
import CurrentlyCard from "./components/CurrentlyCard";
import ProjectsCard from "./components/ProjectsCard";
import StacksCard from "./components/StacksCard";
import CertificatesCard from "./components/CertificatesCard";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Starfield />
      <Hero />
      <main className="mx-auto grid max-w-3xl grid-cols-1 gap-4 px-6 pb-12 md:grid-cols-2">
        <ProjectsCard />
        <CurrentlyCard />
        <StacksCard />
        <CertificatesCard />
      </main>
      <Footer />
    </div>
  );
}
