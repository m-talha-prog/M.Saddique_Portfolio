import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AuthorityStats from "./components/AuthorityStats";
import Expertise from "./components/Expertise";
import PerformanceFormula from "./components/PerformanceFormula";
import Approach from "./components/Approach";
import CareerTimeline from "./components/CareerTimeline";
import Credentials from "./components/Credentials";
import About from "./components/About";
import DataApproach from "./components/DataApproach";
import Languages from "./components/Languages";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AuthorityStats />
        <Expertise />
        <PerformanceFormula />
        <Approach />
        <CareerTimeline />
        <Credentials />
        <About />
        <DataApproach />
        <Languages />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
