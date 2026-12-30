import usePageMeta from '../hooks/usePageMeta.js'
import AnnouncementBar from '../components/AnnouncementBar.jsx'
import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import ProductStrip from '../components/ProductStrip.jsx'
import About from '../components/About.jsx'
import ProductEcosystem from '../components/ProductEcosystem.jsx'
import Solutions from '../components/Solutions.jsx'
import Industries from '../components/Industries.jsx'
import WhyMNB from '../components/WhyMNB.jsx'
import Recognition from '../components/Recognition.jsx'
import CaseStudies from '../components/CaseStudies.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Careers from '../components/Careers.jsx'
import CTA from '../components/CTA.jsx'
import Contact from '../components/Contact.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  usePageMeta({
    title: 'MNB Soft Solution | Digital Business Ecosystem & Software Products',
    description:
      'MNB Soft Solution Private Limited builds software products and technology solutions: TaskFlier, MParchi, Host Guardians and MNB Mart. Business automation, SaaS, cloud and industry IT solutions. Technology @ Work.',
    canonical: 'https://mnbsoft.com/home',
    ogImage: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&h=630&q=80',
    ogImageAlt: 'MNB Soft Solution digital business ecosystem',
  })

  return (
    <div className="min-h-screen bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-midnight"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50">
        <AnnouncementBar />
        <Navbar />
      </header>

      <main id="main">
        <Hero />
        <ProductStrip />
        <About />
        <ProductEcosystem />
        <Solutions />
        <Industries />
        <WhyMNB />
        <Recognition />
        <CaseStudies />
        <Testimonials />
        <Careers />
        <CTA />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
