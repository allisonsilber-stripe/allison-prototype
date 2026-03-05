import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOnboarding } from '../../context/OnboardingContext'

function SSNInput() {
  const navigate = useNavigate()
  const { onboardingData, updateOnboardingData } = useOnboarding()
  const [ssnLast4, setSsnLast4] = useState(onboardingData.ssnLast4)

  const handleChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 4)
    setSsnLast4(value)
  }

  const handleContinue = () => {
    updateOnboardingData('ssnLast4', ssnLast4)
    navigate('/onboarding/bank-account')
  }

  const handleSkip = () => {
    updateOnboardingData('ssnLast4', '')
    navigate('/onboarding/bank-account')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          {/* Progress indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>Step 6 of 8</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1">
              <div className="bg-indigo-600 h-1 rounded-full" style={{ width: '75%' }}></div>
            </div>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">
              Additional verification
            </h1>
            <p className="text-gray-600">
              To complete your identity verification, please provide the last 4 digits of your Social Security Number.
            </p>
          </div>

          {/* SSN Input */}
          <div className="mb-8">
            <label htmlFor="ssnLast4" className="block text-sm font-medium text-gray-700 mb-2">
              Last 4 digits of SSN
            </label>
            <input
              type="text"
              id="ssnLast4"
              value={ssnLast4}
              onChange={handleChange}
              placeholder="••••"
              maxLength="4"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-lg tracking-widest"
            />
          </div>

          {/* Info box */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
            <div className="flex">
              <svg className="h-5 w-5 text-blue-600 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <div className="text-sm text-blue-800">
                <p className="font-medium mb-1">Why do we need this?</p>
                <p className="text-blue-700">
                  Federal regulations require us to verify your identity. We use this information to verify your identity with credit bureaus. Your SSN is encrypted and stored securely in compliance with industry standards.
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/onboarding/business-details')}
              className="px-6 py-2.5 text-gray-700 hover:text-gray-900 font-medium"
            >
              Back
            </button>
            <button
              onClick={handleContinue}
              disabled={ssnLast4.length !== 4}
              className={`flex-1 px-6 py-2.5 rounded-lg font-medium transition-colors ${
                ssnLast4.length === 4
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SSNInput
