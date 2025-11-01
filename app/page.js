import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Problems from '../components/Problems'
import Solutions from '../components/Solutions'
import AISection from '../components/AISection'
import ForumsSection from '../components/ForumsSection'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Problems />
      <Solutions />
      <AISection />
      <ForumsSection />
      <Footer />
    </>
  )
}
