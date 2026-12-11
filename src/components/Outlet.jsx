import Hero from "./Hero"
import Skills from "./Skills"
import About from "./About"
import Projects from "./Projects"
import Footer from "./Footer"
import ImmersiveBackground from "./ImmersiveBackground"
import useScrollReveal from "../hooks/useScrollReveal"

function Outlet({ onChangeMode }) {
  useScrollReveal()

  return (
    <>
      <ImmersiveBackground />
      <Hero onChangeMode={onChangeMode} />
      <Skills />
      <About />
      <Projects />
      <Footer />
    </>
  )
}

export default Outlet
