import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOnboarding } from '../../context/OnboardingContext'

const industries = [
  'E-commerce',
  'Software & SaaS',
  'Professional Services',
  'Food & Beverage',
  'Retail',
  'Health & Wellness',
  'Education',
  'Entertainment & Media',
  'Travel & Hospitality',
  'Real Estate',
  'Financial Services',
  'Non-profit',
  'Manufacturing',
  'Consulting',
  'Other'
]

function BusinessDetails() {
  const navigate = useNavigate()
  const { onboardingData, updateOnboardingData } = useOnboarding()
  const [industry, setIndustry] = useState(onboardingData.industry)
  const [website, setWebsite] = useState(onboardingData.website)
  const [email, setEmail] = useState(onboardingData.email)
  const [phone, setPhone] = useState(onboardingData.phone)
  const [isSupportNumber, setIsSupportNumber] = useState(onboardingData.isSupportNumber || false)

  const handleContinue = () => {
    updateOnboardingData('industry', industry)
    updateOnboardingData('website', website)
    updateOnboardingData('email', email)
    updateOnboardingData('phone', phone)
    updateOnboardingData('isSupportNumber', isSupportNumber)
    navigate('/onboarding/ssn')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          {/* Progress indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>Step 5 of 8</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1">
              <div className="bg-indigo-600 h-1 rounded-full" style={{ width: '62%' }}></div>
            </div>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">
              Business details
            </h1>
            <p className="text-gray-600">
              Help us learn more about your business. All fields are optional.
            </p>
          </div>

          {/* Form fields */}
          <div className="space-y-5 mb-8">
            <div>
              <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-2">
                Industry
              </label>
              <select
                id="industry"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
              >
                <option value="">Select an industry</option>
                {industries.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-2">
                Website
              </label>
              <input
                type="url"
                id="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="https://example.com"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
              <p className="mt-1 text-xs text-gray-500">
                Where customers can learn about your products or services
              </p>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hello@example.com"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                Phone
              </label>
              <input
                type="tel"
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 123-4567"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
              <label className="flex items-center mt-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isSupportNumber}
                  onChange={(e) => setIsSupportNumber(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                />
                <span className="ml-2 text-sm text-gray-700">
                  This is the best number for customer support calls
                </span>
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/onboarding/verify-details')}
              className="px-6 py-2.5 text-gray-700 hover:text-gray-900 font-medium"
            >
              Back
            </button>
            <button
              onClick={handleContinue}
              className="flex-1 px-6 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BusinessDetails
