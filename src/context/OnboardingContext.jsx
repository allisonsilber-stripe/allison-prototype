import { createContext, useContext, useState } from 'react'

const OnboardingContext = createContext()

export function OnboardingProvider({ children }) {
  const [onboardingData, setOnboardingData] = useState({
    country: '',
    businessType: '',
    industry: '',
    website: '',
    email: '',
    phone: '',
    isSupportNumber: false,
    documentFile: null,
    ocrData: {
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      address: '',
      idNumber: ''
    },
    ssnLast4: '',
    bankAccount: {
      routingNumber: '',
      accountNumber: '',
      accountHolderName: ''
    }
  })

  const updateOnboardingData = (field, value) => {
    setOnboardingData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const updateOcrData = (data) => {
    setOnboardingData(prev => ({
      ...prev,
      ocrData: { ...prev.ocrData, ...data }
    }))
  }

  const updateBankAccount = (data) => {
    setOnboardingData(prev => ({
      ...prev,
      bankAccount: { ...prev.bankAccount, ...data }
    }))
  }

  return (
    <OnboardingContext.Provider value={{
      onboardingData,
      updateOnboardingData,
      updateOcrData,
      updateBankAccount
    }}>
      {children}
    </OnboardingContext.Provider>
  )
}

export function useOnboarding() {
  const context = useContext(OnboardingContext)
  if (!context) {
    throw new Error('useOnboarding must be used within OnboardingProvider')
  }
  return context
}
