import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOnboarding } from '../../context/OnboardingContext'

function BankAccount() {
  const navigate = useNavigate()
  const { onboardingData, updateBankAccount } = useOnboarding()
  const [formData, setFormData] = useState(onboardingData.bankAccount)
  const [linkMethod, setLinkMethod] = useState('financial_connections') // 'link' or 'financial_connections'

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleContinue = () => {
    updateBankAccount(formData)
    navigate('/onboarding/summary')
  }

  const isFormValid = formData.routingNumber.length === 9 &&
                       formData.accountNumber.length > 0 &&
                       formData.accountHolderName.length > 0

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          {/* Progress indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>Step 7 of 8</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1">
              <div className="bg-indigo-600 h-1 rounded-full" style={{ width: '87%' }}></div>
            </div>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">
              Connect your bank account
            </h1>
            <p className="text-gray-600">
              Link your bank account to receive payments.
            </p>
          </div>

          {/* Link method selection */}
          <div className="mb-6">
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setLinkMethod('financial_connections')}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  linkMethod === 'financial_connections'
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium text-gray-900 mb-1">Financial Connections</div>
                <div className="text-sm text-gray-600">Connect via Stripe</div>
              </button>
              <button
                onClick={() => setLinkMethod('link')}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  linkMethod === 'link'
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium text-gray-900 mb-1">Link</div>
                <div className="text-sm text-gray-600">Connect with your Link account</div>
              </button>
            </div>
          </div>

          {linkMethod === 'financial_connections' ? (
            /* Stripe Financial Connections */
            <div className="border border-gray-200 rounded-lg p-8 mb-8">
              <div className="flex items-center justify-center mb-6">
                <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                  </svg>
                </div>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 text-center mb-2">
                Connect via Financial Connections
              </h3>
              <p className="text-sm text-gray-600 text-center mb-6">
                Securely link your bank account by logging in to your bank
              </p>

              <button className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors mb-6">
                Connect your bank
              </button>

              <div className="space-y-3 text-xs text-gray-600">
                <div className="flex items-start">
                  <svg className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Instant verification with your bank credentials</span>
                </div>
                <div className="flex items-start">
                  <svg className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Bank-level encryption and security</span>
                </div>
                <div className="flex items-start">
                  <svg className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>We never store your login credentials</span>
                </div>
              </div>
            </div>
          ) : (
            /* Stripe Link integration */
            <div className="border border-gray-200 rounded-lg overflow-hidden mb-8">
              {/* Link Header with gradient background */}
              <div className="bg-gradient-to-br from-emerald-400 to-cyan-500 p-8 text-white">
                <div className="flex items-center justify-center mb-4">
                  {/* Link Logo */}
                  <svg className="h-8" viewBox="0 0 60 24" fill="none">
                    <path d="M9.6 0h4.8v19.2h9.6v4.8H9.6V0zm21.6 0h4.8v9.6h9.6V0h4.8v24h-4.8v-9.6h-9.6V24h-4.8V0z" fill="white"/>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-center mb-2">
                  Pay faster with Link
                </h3>
                <p className="text-sm text-center text-white/90">
                  Securely save your payment details and pay with one click
                </p>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>One-click checkout across millions of sites</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Secure and encrypted payment details</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Free to use, no hidden fees</span>
                  </div>
                </div>

                <button className="w-full px-6 py-3.5 bg-gradient-to-r from-emerald-400 to-cyan-500 text-white rounded-lg font-semibold hover:from-emerald-500 hover:to-cyan-600 transition-all shadow-sm">
                  Continue with Link
                </button>

                <div className="flex items-center justify-center mt-4 text-xs text-gray-500">
                  <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                  Powered by Stripe
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/onboarding/ssn')}
              className="px-6 py-2.5 text-gray-700 hover:text-gray-900 font-medium"
            >
              Back
            </button>
            <button
              onClick={handleContinue}
              className="flex-1 px-6 py-2.5 rounded-lg font-medium transition-colors bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BankAccount
