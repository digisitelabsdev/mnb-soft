import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop.jsx'
import Home from './pages/Home.jsx'
import ApplicationTesting from './pages/ApplicationTesting.jsx'

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<ApplicationTesting />} />
        <Route path="/application-testing" element={<ApplicationTesting />} />
        <Route path="/home" element={<Home />} />
        <Route path="*" element={<ApplicationTesting />} />
      </Routes>
    </BrowserRouter>
  )
}
