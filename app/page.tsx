import Navbar from "./Components/Navbar";
import Hero from "./Sections/Hero";
import Services from "./Sections/Services";
import Projects from "./Sections/Projects";
import Contact from "./Sections/Contact";
import Footer from "./Components/Footer";
import Layout from "./Components/Layout";

export default function Home() {
  return (
    <Layout>
      <Navbar />
      <Hero />
      <Services />
      <Projects />
      <Contact />
      <Footer />
    </Layout>
  );
}