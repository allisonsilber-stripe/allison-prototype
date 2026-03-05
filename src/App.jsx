import { Routes, Route } from 'react-router-dom'
import { OnboardingProvider } from './context/OnboardingContext'
import Home from './pages/Home'
import Prototype1 from './pages/Prototype1'
import Prototype2 from './pages/Prototype2'
import ReviewQueue from './pages/ReviewQueue'
import Checkout from './pages/Checkout'
import CountrySelection from './pages/onboarding/CountrySelection'
import BusinessType from './pages/onboarding/BusinessType'
import BusinessDetails from './pages/onboarding/BusinessDetails'
import DocumentUpload from './pages/onboarding/DocumentUpload'
import VerifyDetails from './pages/onboarding/VerifyDetails'
import SSNInput from './pages/onboarding/SSNInput'
import BankAccount from './pages/onboarding/BankAccount'
import Summary from './pages/onboarding/Summary'

function App() {
  return (
    <OnboardingProvider>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/prototype1" element={<Prototype1 />} />
          <Route path="/prototype2" element={<Prototype2 />} />
          <Route path="/review-queue" element={<ReviewQueue />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/onboarding/country" element={<CountrySelection />} />
          <Route path="/onboarding/business-type" element={<BusinessType />} />
          <Route path="/onboarding/business-details" element={<BusinessDetails />} />
          <Route path="/onboarding/document-upload" element={<DocumentUpload />} />
          <Route path="/onboarding/verify-details" element={<VerifyDetails />} />
          <Route path="/onboarding/ssn" element={<SSNInput />} />
          <Route path="/onboarding/bank-account" element={<BankAccount />} />
          <Route path="/onboarding/summary" element={<Summary />} />
        </Routes>
      </div>
    </OnboardingProvider>
  )
}

export default App
