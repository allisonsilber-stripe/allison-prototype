import { useNavigate } from 'react-router-dom'
import { useOnboarding } from '../../context/OnboardingContext'

function Summary() {
  const navigate = useNavigate()
  const { onboardingData } = useOnboarding()

  const handleSubmit = () => {
    // In a real app, this would submit to backend
    console.log('Submitting onboarding data:', onboardingData)
    alert('Onboarding complete! Check console for submitted data.')
    navigate('/')
  }

  const getCountryName = (code) => {
    const countries = {
      'US': 'United States',
      'CA': 'Canada',
      'GB': 'United Kingdom',
      'AU': 'Australia',
      'DE': 'Germany',
      'FR': 'France'
    }
    return countries[code] || code
  }

  const getBusinessTypeName = (type) => {
    const types = {
      'individual': 'Individual',
      'company': 'Company',
      'non_profit': 'Non-profit'
    }
    return types[type] || type
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          {/* Progress indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>Step 8 of 8</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1">
              <div className="bg-indigo-600 h-1 rounded-full" style={{ width: '100%' }}></div>
            </div>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">
              Review and submit
            </h1>
            <p className="text-gray-600">
              Please review your information before submitting. You can edit any section by going back.
            </p>
          </div>

          {/* Summary sections */}
          <div className="space-y-6 mb-8">
            {/* Country & Business Type */}
            <div className="border border-gray-200 rounded-lg p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-900">Business information</h3>
                <button
                  onClick={() => navigate('/onboarding/business-type')}
                  className="text-sm text-indigo-600 hover:text-indigo-700"
                >
                  Edit
                </button>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Country</span>
                  <span className="text-gray-900 font-medium">{getCountryName(onboardingData.country)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Business type</span>
                  <span className="text-gray-900 font-medium">{getBusinessTypeName(onboardingData.businessType)}</span>
                </div>
                {onboardingData.industry && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Industry</span>
                    <span className="text-gray-900 font-medium">{onboardingData.industry}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Contact details */}
            {(onboardingData.website || onboardingData.email || onboardingData.phone) && (
              <div className="border border-gray-200 rounded-lg p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-gray-900">Contact details</h3>
                  <button
                    onClick={() => navigate('/onboarding/business-details')}
                    className="text-sm text-indigo-600 hover:text-indigo-700"
                  >
                    Edit
                  </button>
                </div>
                <div className="space-y-2 text-sm">
                  {onboardingData.website && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Website</span>
                      <span className="text-gray-900 font-medium">{onboardingData.website}</span>
                    </div>
                  )}
                  {onboardingData.email && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Email</span>
                      <span className="text-gray-900 font-medium">{onboardingData.email}</span>
                    </div>
                  )}
                  {onboardingData.phone && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Phone</span>
                      <span className="text-gray-900 font-medium">{onboardingData.phone}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Personal Details */}
            <div className="border border-gray-200 rounded-lg p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-900">Personal details</h3>
                <button
                  onClick={() => navigate('/onboarding/verify-details')}
                  className="text-sm text-indigo-600 hover:text-indigo-700"
                >
                  Edit
                </button>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Name</span>
                  <span className="text-gray-900 font-medium">
                    {onboardingData.ocrData.firstName} {onboardingData.ocrData.lastName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date of birth</span>
                  <span className="text-gray-900 font-medium">{onboardingData.ocrData.dateOfBirth}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Address</span>
                  <span className="text-gray-900 font-medium text-right max-w-xs">{onboardingData.ocrData.address}</span>
                </div>
                {onboardingData.ssnLast4 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">SSN</span>
                    <span className="text-gray-900 font-medium">•••• {onboardingData.ssnLast4}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Bank Account */}
            <div className="border border-gray-200 rounded-lg p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-900">Bank account</h3>
                <button
                  onClick={() => navigate('/onboarding/bank-account')}
                  className="text-sm text-indigo-600 hover:text-indigo-700"
                >
                  Edit
                </button>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Account holder</span>
                  <span className="text-gray-900 font-medium">{onboardingData.bankAccount.accountHolderName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Routing number</span>
                  <span className="text-gray-900 font-medium">{onboardingData.bankAccount.routingNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Account number</span>
                  <span className="text-gray-900 font-medium">
                    ••••{onboardingData.bankAccount.accountNumber.slice(-4)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Terms and conditions */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-8">
            <label className="flex items-start cursor-pointer">
              <input
                type="checkbox"
                required
                className="mt-1 w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
              <span className="ml-3 text-sm text-gray-700">
                I agree to Stripe's <a href="#" className="text-indigo-600 hover:text-indigo-700">Terms of Service</a> and <a href="#" className="text-indigo-600 hover:text-indigo-700">Connected Account Agreement</a>. I understand that Stripe will verify the information provided.
              </span>
            </label>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/onboarding/bank-account')}
              className="px-6 py-2.5 text-gray-700 hover:text-gray-900 font-medium"
            >
              Back
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 px-6 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors"
            >
              Submit application
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Summary
