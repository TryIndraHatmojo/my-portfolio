import Navbar from "./components/navbar"
import Hero from "./components/hero"
import About from "./components/about"
import Portfolio from "./components/portfolio"
import Certifications from "./components/certifications"
import Contact from "./components/contact"
import Footer from "./components/footer"

export default function Page() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Portfolio />
      <Certifications />
      <Contact />
      <Footer />
    </main>
  )
}
