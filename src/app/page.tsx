import AboutSection from "./components/about";
import ContactSection from "./components/contact";
import HomeSection from "./components/home";
import Navbar from "./components/navbar";
import WorksSection from "./components/works";


export default function HomePage() {
  return (
    <div>
      <Navbar />
      <main className="scroll-smooth">
        <section id="home"><HomeSection /></section>
        <section id="about"><AboutSection /></section>
        <section id="works"><WorksSection /></section>
        <section id="contact"><ContactSection /></section>
      </main>
    </div>
  )
}
