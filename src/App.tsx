import Header from "./sections/Header";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Certifications from "./sections/Certifications";
import Education from "./sections/Education";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero /><About /><Skills /><Projects /><Experience /><Certifications /><Education /><Contact />
      </main>
    </>
  );
}
