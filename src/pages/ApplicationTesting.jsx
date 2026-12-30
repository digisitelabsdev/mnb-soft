import { testingMeta } from '../data/applicationTesting.js'
import usePageMeta from '../hooks/usePageMeta.js'
import TestingNavbar from '../components/applicationTesting/TestingNavbar.jsx'
import TestingHero from '../components/applicationTesting/TestingHero.jsx'
import TrustStrip from '../components/applicationTesting/TrustStrip.jsx'
import Introduction from '../components/applicationTesting/Introduction.jsx'
import TestingServices from '../components/applicationTesting/TestingServices.jsx'
import TestingProcess from '../components/applicationTesting/TestingProcess.jsx'
import ManualVsAutomation from '../components/applicationTesting/ManualVsAutomation.jsx'
import QualityDimensions from '../components/applicationTesting/QualityDimensions.jsx'
import Platforms from '../components/applicationTesting/Platforms.jsx'
import TestReportPreview from '../components/applicationTesting/TestReportPreview.jsx'
import WhyMNB from '../components/applicationTesting/WhyMNB.jsx'
import Industries from '../components/applicationTesting/Industries.jsx'
import CTASection from '../components/applicationTesting/CTASection.jsx'
import ProjectEnquiry from '../components/applicationTesting/ProjectEnquiry.jsx'
import FAQ from '../components/applicationTesting/FAQ.jsx'
import TestingFooter from '../components/applicationTesting/TestingFooter.jsx'

export default function ApplicationTesting() {
  usePageMeta(testingMeta)

  return (
    <div className="font-body bg-night text-graphite antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <TestingNavbar />

      <main id="main">
        <TestingHero />
        <TrustStrip />
        <Introduction />
        <TestingServices />
        <TestingProcess />
        <ManualVsAutomation />
        <QualityDimensions />
        <Platforms />
        <TestReportPreview />
        <WhyMNB />
        <Industries />
        <CTASection />
        <ProjectEnquiry />
        <FAQ />
      </main>

      <TestingFooter />
    </div>
  )
}
