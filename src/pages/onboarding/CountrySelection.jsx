import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOnboarding } from '../../context/OnboardingContext'

const countries = [
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'FR', name: 'France', flag: '🇫🇷' }
]

function CountrySelection() {
  const navigate = useNavigate()
  const { onboardingData, updateOnboardingData } = useOnboarding()
  const [selectedCountry, setSelectedCountry] = useState(onboardingData.country)

  const handleContinue = () => {
    if (selectedCountry) {
      updateOnboardingData('country', selectedCountry)
      navigate('/onboarding/business-type')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          {/* Progress indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>Step 1 of 7</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1">
              <div className="bg-indigo-600 h-1 rounded-full" style={{ width: '14%' }}></div>
            </div>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">
              Where is your bank account located?
            </h1>
            <p className="text-gray-600">
              Select the country where you'll be receiving payments.
            </p>
          </div>

          {/* Country selection */}
          <div className="space-y-3 mb-8">
            {countries.map((country) => (
              <button
                key={country.code}
                onClick={() => setSelectedCountry(country.code)}
                className={`w-full flex items-center p-4 rounded-lg border-2 transition-all ${
                  selectedCountry === country.code
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <span className="text-2xl mr-3">{country.flag}</span>
                <span className="text-left font-medium text-gray-900">{country.name}</span>
                {selectedCountry === country.code && (
                  <svg className="ml-auto w-5 h-5 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/')}
              className="px-6 py-2.5 text-gray-700 hover:text-gray-900 font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleContinue}
              disabled={!selectedCountry}
              className={`flex-1 px-6 py-2.5 rounded-lg font-medium transition-colors ${
                selectedCountry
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

export default CountrySelection
