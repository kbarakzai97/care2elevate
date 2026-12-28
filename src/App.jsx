import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import './App.css'
import Navbar from './components/navbar'
import Footer from './components/Footer'
import WhatsAppFAB from './components/WhatsAppFAB'
import RouteAnnouncer from './components/RouteAnnouncer'

// Home page components — loaded eagerly (always needed on first visit)
import HeroSection from './components/HeroSection'
import OpportunitySection from './components/OpportunitySection'
import StorySection from './components/StorySection'
import ServicesSection from './components/ServicesSection'
import WhyChooseUsSection from './components/WhyChooseUsSection'
import ProblemStatement from './components/ProblemStatement'
import ValuesSection from './components/ValuesSection'
import TestimonialsSection from './components/TestimonialsSection'
import QuoteBanner from './components/QuoteBanner'
import ContactCtaSection from './components/ContactCtaSection'
import { CONTACT_PATH, DONATE_URL } from './constants/links'
import VideoSection from './components/VideoSection'

// Inner pages — loaded only when the user navigates to them
const ContactUs = lazy(() => import('./components/ContactUs'))
const NewBeginningPage = lazy(() => import('./components/NewBeginningPage'))
const OurStorySection = lazy(() => import('./components/OurStorySection'))
const MissionGoalsPage = lazy(() => import('./components/MissionGoalsPage'))
const OurPeoplePage = lazy(() => import('./components/OurPeoplePage'))
const ResourcesSection = lazy(() => import('./components/ResourcesSection'))
const ActivitiesSection = lazy(() => import('./components/ActivitiesSection'))
const QuranStudiesPage = lazy(() => import('./components/QuranStudiesPage'))

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    if (!els.length) return
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); observer.unobserve(e.target) } }),
      { threshold: 0.12 }
    )
    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  })
}

function HomePage() {
  useScrollReveal()
  return (
    <main className="home-page">
      <HeroSection />
      <StorySection />
      <OpportunitySection />
      <ProblemStatement />
      <QuoteBanner />
      <VideoSection />
      <ValuesSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <ContactCtaSection
        tone="teal"
        description="Stories like these are why we do this work. Have a question or want to learn more about our programs? We'd love to hear from you, or you can help more sisters find support."
        actions={[
          { label: 'Contact Us', to: CONTACT_PATH },
          { label: 'Support Our Mission', to: DONATE_URL, variant: 'outline' }
        ]}
      />
    </main>
  )
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <RouteAnnouncer />
      <Navbar />
      <Suspense fallback={<div style={{display:'flex',justifyContent:'center',alignItems:'center',minHeight:'60vh'}}><div style={{width:36,height:36,border:'4px solid #f3e8e2',borderTop:'4px solid #f0564b',borderRadius:'50%',animation:'spin 0.7s linear infinite'}} /><style>{'@keyframes spin{to{transform:rotate(360deg)}}'}</style></div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/resources" element={<ResourcesSection />} />
          <Route path="/our-story" element={<OurStorySection />} />
          {/* About Us: Our Story, Mission & Goals, Our People */}
          <Route path="/mission" element={<MissionGoalsPage />} />
          <Route path="/our-people" element={<OurPeoplePage />} />
          {/* Old About Us pages now live inside the merged pages */}
          <Route path="/goals" element={<Navigate to="/mission#goals" replace />} />
          <Route path="/who-we-are" element={<Navigate to="/our-people" replace />} />
          <Route path="/board" element={<Navigate to="/our-people" replace />} />
          <Route path="/volunteers" element={<Navigate to="/our-people#volunteers" replace />} />
          <Route path="/activities" element={<ActivitiesSection />} />
          <Route path="/quran-studies" element={<QuranStudiesPage />} />
          <Route path="/new-beginning" element={<NewBeginningPage />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
        {/* Inside Suspense so the footer appears with the page, not under the loading spinner (avoids layout shift) */}
        <Footer />
      </Suspense>
      <WhatsAppFAB />
    </BrowserRouter>
  )
}

export default App
