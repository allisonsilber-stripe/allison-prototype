import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOnboarding } from '../../context/OnboardingContext'

const businessTypes = [
  {
    value: 'individual',
    title: 'Individual',
    description: 'Sole proprietor or single person business'
  },
  {
    value: 'company',
    title: 'Company',
    description: 'LLC, Corporation, Partnership'
  },
  {
    value: 'non_profit',
    title: 'Non-profit',
    description: 'Charitable organization or NGO'
  }
]

function BusinessType() {
  const navigate = useNavigate()
  const { onboardingData, updateOnboardingData } = useOnboarding()
  const [selectedType, setSelectedType] = useState(onboardingData.businessType)

  const handleContinue = () => {
    if (selectedType) {
      updateOnboardingData('businessType', selectedType)
      navigate('/onboarding/document-upload')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          {/* Progress indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>Step 2 of 7</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1">
              <div className="bg-indigo-600 h-1 rounded-full" style={{ width: '28%' }}></div>
            </div>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">
              What type of business are you?
            </h1>
            <p className="text-gray-600">
              This helps us determine the information we need to verify your account.
            </p>
          </div>

          {/* Business type selection */}
          <div className="space-y-3 mb-8">
            {businessTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => setSelectedType(type.value)}
                className={`w-full flex flex-col items-start p-4 rounded-lg border-2 transition-all ${
                  selectedType === type.value
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="text-left">
                    <div className="font-medium text-gray-900 mb-1">{type.title}</div>
                    <div className="text-sm text-gray-600">{type.description}</div>
                  </div>
                  {selectedType === type.value && (
                    <svg className="w-5 h-5 text-indigo-600 flex-shrink-0 ml-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/onboarding/country')}
              className="px-6 py-2.5 text-gray-700 hover:text-gray-900 font-medium"
            >
              Back
            </button>
            <button
              onClick={handleContinue}
              disabled={!selectedType}
              className={`flex-1 px-6 py-2.5 rounded-lg font-medium transition-colors ${
                selectedType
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

export default BusinessType
