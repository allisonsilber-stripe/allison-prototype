import { useState } from 'react'

const mockAccounts = {
  fraud: [
    { id: 'acct_1A2B3C', name: 'Acme Corp', risk: 'High', reason: 'Unusual transaction pattern', created: '2024-02-08', reviewStatus: 'Unassigned', accountStatus: 'Active', assignedTo: null, volume: '$125,430', balance: '$12,543', country: 'US' },
    { id: 'acct_4D5E6F', name: 'Tech Solutions LLC', risk: 'Medium', reason: 'Multiple disputes', created: '2024-02-09', reviewStatus: 'In Review', accountStatus: 'Restricted', assignedTo: 'Sarah Chen', volume: '$89,200', balance: '$8,920', country: 'CA' },
    { id: 'acct_7G8H9I', name: 'Global Services Inc', risk: 'High', reason: 'Suspicious payment activity', created: '2024-02-10', reviewStatus: 'Unassigned', accountStatus: 'Active', assignedTo: null, volume: '$234,890', balance: '$23,489', country: 'GB' },
  ],
  compliance: [
    { id: 'acct_9J0K1L', name: 'Finance Partners', risk: 'High', reason: 'Missing verification documents', created: '2024-02-07', reviewStatus: 'Unassigned', accountStatus: 'Pending', assignedTo: null, volume: '$45,600', balance: '$4,560', country: 'US' },
    { id: 'acct_2M3N4O', name: 'Retail Group', risk: 'Medium', reason: 'Address verification required', created: '2024-02-09', reviewStatus: 'In Review', accountStatus: 'Active', assignedTo: 'Michael Torres', volume: '$156,780', balance: '$15,678', country: 'AU' },
    { id: 'acct_5P6Q7R', name: 'Healthcare Plus', risk: 'Low', reason: 'Annual review due', created: '2024-02-10', reviewStatus: 'Assigned', accountStatus: 'Active', assignedTo: 'Emily Rodriguez', volume: '$67,340', balance: '$6,734', country: 'US' },
  ],
  radar: [
    { id: 'acct_8S9T0U', name: 'E-commerce Hub', risk: 'High', reason: 'Radar rule triggered: velocity_check', created: '2024-02-08', reviewStatus: 'Unassigned', accountStatus: 'Restricted', assignedTo: null, volume: '$342,100', balance: '$34,210', country: 'FR' },
    { id: 'acct_1V2W3X', name: 'Marketplace Co', risk: 'Medium', reason: 'Radar rule triggered: cvc_check_fail', created: '2024-02-09', reviewStatus: 'In Review', accountStatus: 'Active', assignedTo: 'David Kim', volume: '$98,450', balance: '$9,845', country: 'DE' },
    { id: 'acct_4Y5Z6A', name: 'Subscription Services', risk: 'High', reason: 'Radar rule triggered: high_risk_country', created: '2024-02-10', reviewStatus: 'Unassigned', accountStatus: 'Restricted', assignedTo: null, volume: '$189,670', balance: '$18,967', country: 'SG' },
  ]
}

const analysts = [
  { name: 'Sarah Chen', initials: 'SC', color: 'bg-blue-500' },
  { name: 'Michael Torres', initials: 'MT', color: 'bg-green-500' },
  { name: 'Emily Rodriguez', initials: 'ER', color: 'bg-purple-500' },
  { name: 'David Kim', initials: 'DK', color: 'bg-orange-500' }
]

function ReviewQueue() {
  const [activeTab, setActiveTab] = useState('fraud')
  const [selectedAccounts, setSelectedAccounts] = useState([])
  const [showAssignModal, setShowAssignModal] = useState(false)
  const [showNoteModal, setShowNoteModal] = useState(false)
  const [showCommunicationModal, setShowCommunicationModal] = useState(false)
  const [showRequestInfoModal, setShowRequestInfoModal] = useState(false)
  const [showRejectModal, setShowRejectModal] = useState(false)
  const [selectedAccountForAction, setSelectedAccountForAction] = useState(null)
  const [filterRisk, setFilterRisk] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [naturalLanguageQuery, setNaturalLanguageQuery] = useState('')

  // Get accounts based on active tab
  const accounts = activeTab === 'assigned_to_me'
    ? Object.values(mockAccounts).flat().filter(account => account.assignedTo !== null)
    : mockAccounts[activeTab]

  const filteredAccounts = accounts.filter(account => {
    const riskMatch = filterRisk === 'all' || account.risk === filterRisk
    const statusMatch = filterStatus === 'all' || account.reviewStatus === filterStatus
    return riskMatch && statusMatch
  })

  const toggleSelectAccount = (id) => {
    setSelectedAccounts(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    )
  }

  const selectAll = () => {
    if (selectedAccounts.length === filteredAccounts.length) {
      setSelectedAccounts([])
    } else {
      setSelectedAccounts(filteredAccounts.map(a => a.id))
    }
  }

  const getRiskColor = (risk) => {
    switch(risk) {
      case 'High': return 'bg-red-100 text-red-800'
      case 'Medium': return 'bg-yellow-100 text-yellow-800'
      case 'Low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getReviewStatusColor = (status) => {
    switch(status) {
      case 'Unassigned': return 'bg-gray-100 text-gray-800'
      case 'In Review': return 'bg-blue-100 text-blue-800'
      case 'Assigned': return 'bg-indigo-100 text-indigo-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getAccountStatusColor = (status) => {
    switch(status) {
      case 'Active': return 'bg-green-100 text-green-800'
      case 'Restricted': return 'bg-red-100 text-red-800'
      case 'Pending': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getAnalystInfo = (analystName) => {
    return analysts.find(a => a.name === analystName)
  }

  const handleApprove = (accountId) => {
    alert(`Account ${accountId} approved!`)
    // In a real app, update the account status
  }

  const handleReject = (account) => {
    setSelectedAccountForAction(account)
    setShowRejectModal(true)
  }

  const handleRequestInfo = (account) => {
    setSelectedAccountForAction(account)
    setShowRequestInfoModal(true)
  }

  const handleSkip = (accountId) => {
    alert(`Account ${accountId} skipped for now`)
    // In a real app, move to end of queue or mark as snoozed
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-[#0a2540] text-white flex-shrink-0 relative flex flex-col h-screen">
        <div className="p-6 flex-1 overflow-auto">
          {/* Stripe Logo */}
          <div className="flex items-center mb-8">
            <svg className="w-16 h-7" viewBox="0 0 60 25" fill="white">
              <path d="M59.64 14.28h-8.06c.19 1.93 1.6 2.55 3.2 2.55 1.64 0 2.96-.37 4.05-.95v3.32a8.33 8.33 0 0 1-4.56 1.1c-4.01 0-6.83-2.5-6.83-7.48 0-4.19 2.39-7.52 6.3-7.52 3.92 0 5.96 3.28 5.96 7.5 0 .4-.04 1.26-.06 1.48zm-5.92-5.62c-1.03 0-2.17.73-2.17 2.58h4.25c0-1.85-1.07-2.58-2.08-2.58zM40.95 20.3c-1.44 0-2.32-.6-2.9-1.04l-.02 4.63-4.12.87V5.57h3.76l.08 1.02a4.7 4.7 0 0 1 3.23-1.29c2.9 0 5.62 2.6 5.62 7.4 0 5.23-2.7 7.6-5.65 7.6zM40 8.95c-.95 0-1.54.34-1.97.81l.02 6.12c.4.44.98.78 1.95.78 1.52 0 2.54-1.65 2.54-3.87 0-2.15-1.04-3.84-2.54-3.84zM28.24 5.57h4.13v14.44h-4.13V5.57zm0-4.7L32.37 0v3.36l-4.13.88V.88zm-4.32 9.35v9.79H19.8V5.57h3.7l.12 1.22c1-1.77 3.07-1.41 3.62-1.22v3.79c-.52-.17-2.29-.43-3.32.86zm-8.55 4.72c0 2.43 2.6 1.68 3.12 1.46v3.36c-.55.3-1.54.54-2.89.54a4.15 4.15 0 0 1-4.27-4.24l.01-13.17 4.02-.86v3.54h3.14V9.1h-3.13v5.85zm-4.91.7c0 2.97-2.31 4.66-5.73 4.66a11.2 11.2 0 0 1-4.46-.93v-3.93c1.38.75 3.1 1.31 4.46 1.31.92 0 1.53-.24 1.53-1C6.26 13.77 0 14.51 0 9.95 0 7.04 2.28 5.3 5.62 5.3c1.36 0 2.72.2 4.09.75v3.88a9.23 9.23 0 0 0-4.1-1.06c-.86 0-1.44.25-1.44.9 0 1.85 6.29.97 6.29 5.88z" fillRule="evenodd"></path>
            </svg>
          </div>

          {/* Navigation */}
          <nav className="space-y-1">
            <a href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded hover:bg-white/10">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Home
            </a>
            <a href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded hover:bg-white/10">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Payments
            </a>
            <a href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded hover:bg-white/10">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              Customers
            </a>
            <a href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded bg-white/10">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Review Queue
            </a>
            <a href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded hover:bg-white/10">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Reports
            </a>
            <a href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded hover:bg-white/10">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Settings
            </a>
          </nav>

          <div className="mt-8 pt-8 border-t border-white/10">
            <div className="text-xs font-medium text-gray-400 mb-3">CONNECT</div>
            <a href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded hover:bg-white/10">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Accounts
            </a>
          </div>
        </div>

        {/* Bottom section */}
        <div className="p-6 border-t border-white/10">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-xs font-medium">
              SC
            </div>
            <div className="ml-3">
              <div className="text-sm font-medium">Sarah Chen</div>
              <div className="text-xs text-gray-400">sarah@company.com</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="px-8 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Review Queue</h1>
              <p className="text-sm text-gray-600 mt-1">Manage fraud, compliance, and radar reviews</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-auto">
          <div className="px-8 py-6">
            {/* Natural Language Query */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <label htmlFor="nlQuery" className="block text-sm font-medium text-gray-700 mb-3">
            What accounts are you looking for?
          </label>
          <div className="relative">
            <input
              type="text"
              id="nlQuery"
              value={naturalLanguageQuery}
              onChange={(e) => setNaturalLanguageQuery(e.target.value)}
              placeholder="e.g., Show me high-risk restricted accounts from the last week"
              className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-600 hover:text-indigo-700">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            Ask for specific accounts in plain language. Examples: "unassigned fraud cases", "accounts pending verification", "high risk radar alerts"
          </p>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8">
            {/* Queue Tabs */}
            {['fraud', 'compliance', 'radar'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                  activeTab === tab
                    ? 'border-[#635bff] text-[#635bff]'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab}
                <span className="ml-2 py-0.5 px-2 rounded-full text-xs bg-gray-100">
                  {mockAccounts[tab].length}
                </span>
              </button>
            ))}

            {/* Assigned to Me Tab */}
            <button
              onClick={() => setActiveTab('assigned_to_me')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'assigned_to_me'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Assigned to me
              <span className="ml-2 py-0.5 px-2 rounded-full text-xs bg-gray-100">
                {Object.values(mockAccounts).flat().filter(a => a.assignedTo !== null).length}
              </span>
            </button>
          </nav>
        </div>

        {/* Actions Bar */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Filters */}
              <select
                value={filterRisk}
                onChange={(e) => setFilterRisk(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="all">All Risk Levels</option>
                <option value="High">High Risk</option>
                <option value="Medium">Medium Risk</option>
                <option value="Low">Low Risk</option>
              </select>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="all">All Review Statuses</option>
                <option value="Unassigned">Unassigned</option>
                <option value="In Review">In Review</option>
                <option value="Assigned">Assigned</option>
              </select>
            </div>

            {/* Bulk Actions */}
            {selectedAccounts.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">{selectedAccounts.length} selected</span>
                <button
                  onClick={() => setShowAssignModal(true)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Assign
                </button>
                <button
                  onClick={() => setShowNoteModal(true)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Add Note
                </button>
                <button
                  onClick={() => setShowCommunicationModal(true)}
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700"
                >
                  Send Communication
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left w-12">
                  <input
                    type="checkbox"
                    checked={selectedAccounts.length === filteredAccounts.length && filteredAccounts.length > 0}
                    onChange={selectAll}
                    className="w-4 h-4 text-[#635bff] border-gray-300 rounded focus:ring-[#635bff]"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Account
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Country
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Volume
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Balance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Account Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Risk Level
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Reason
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Review Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assigned To
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAccounts.map((account) => (
                <tr key={account.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedAccounts.includes(account.id)}
                      onChange={() => toggleSelectAccount(account.id)}
                      className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{account.name}</div>
                    <div className="text-sm text-gray-500">{account.id}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {account.country}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {account.volume}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {account.balance}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getAccountStatusColor(account.accountStatus)}`}>
                      {account.accountStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getRiskColor(account.risk)}`}>
                      {account.risk}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">
                    {account.reason}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {account.created}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getReviewStatusColor(account.reviewStatus)}`}>
                      {account.reviewStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {account.assignedTo ? (
                      <div className="flex items-center">
                        <div className={`w-8 h-8 rounded-full ${getAnalystInfo(account.assignedTo)?.color} flex items-center justify-center text-white text-xs font-medium`}>
                          {getAnalystInfo(account.assignedTo)?.initials}
                        </div>
                        <span className="ml-2 text-sm text-gray-900">{account.assignedTo}</span>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleApprove(account.id)}
                        className="px-3 py-1.5 text-xs font-medium text-green-700 bg-green-50 border border-green-200 rounded hover:bg-green-100"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(account)}
                        className="px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded hover:bg-red-100"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => handleRequestInfo(account)}
                        className="px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded hover:bg-blue-100"
                      >
                        Request Info
                      </button>
                      <button
                        onClick={() => handleSkip(account.id)}
                        className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded hover:bg-gray-100"
                      >
                        Skip
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Automation Panel */}
        <div className="mt-6 bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Queue Automation</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Auto-assign</h4>
              <p className="text-xs text-gray-600 mb-3">Automatically assign high-risk cases to analysts</p>
              <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">Configure</button>
            </div>
            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Escalation Rules</h4>
              <p className="text-xs text-gray-600 mb-3">Set up automatic escalation for urgent cases</p>
              <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">Configure</button>
            </div>
            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Auto-communication</h4>
              <p className="text-xs text-gray-600 mb-3">Send automated messages based on review status</p>
              <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">Configure</button>
            </div>
          </div>
        </div>
      </div>

      {/* Assign Modal */}
      {showAssignModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Assign Reviews</h3>
            <p className="text-sm text-gray-600 mb-4">Assign {selectedAccounts.length} selected account(s) to:</p>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4">
              <option value="">Select analyst</option>
              {analysts.map(analyst => (
                <option key={analyst.name} value={analyst.name}>{analyst.name}</option>
              ))}
            </select>
            <div className="flex gap-3">
              <button
                onClick={() => setShowAssignModal(false)}
                className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowAssignModal(false)}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Assign
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Note Modal */}
      {showNoteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Add Note</h3>
            <p className="text-sm text-gray-600 mb-4">Add a note to {selectedAccounts.length} selected account(s):</p>
            <textarea
              className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4"
              rows="4"
              placeholder="Enter note..."
            ></textarea>
            <div className="flex gap-3">
              <button
                onClick={() => setShowNoteModal(false)}
                className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowNoteModal(false)}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Save Note
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Communication Modal */}
      {showCommunicationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Send Communication</h3>
            <p className="text-sm text-gray-600 mb-4">Send message to {selectedAccounts.length} selected account(s):</p>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4">
              <option value="">Select template</option>
              <option value="info">Request Additional Information</option>
              <option value="under_review">Account Under Review</option>
              <option value="resolved">Review Complete</option>
              <option value="custom">Custom Message</option>
            </select>
            <textarea
              className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4"
              rows="6"
              placeholder="Message content..."
            ></textarea>
            <div className="flex gap-3">
              <button
                onClick={() => setShowCommunicationModal(false)}
                className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowCommunicationModal(false)}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Request Info Modal */}
      {showRequestInfoModal && selectedAccountForAction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Request Additional Information</h3>
            <p className="text-sm text-gray-600 mb-4">
              Request information from <strong>{selectedAccountForAction.name}</strong>
            </p>
            <label className="block text-sm font-medium text-gray-700 mb-2">What information do you need?</label>
            <div className="space-y-2 mb-4">
              <label className="flex items-center">
                <input type="checkbox" className="w-4 h-4 text-indigo-600 border-gray-300 rounded" />
                <span className="ml-2 text-sm text-gray-700">Additional identification documents</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="w-4 h-4 text-indigo-600 border-gray-300 rounded" />
                <span className="ml-2 text-sm text-gray-700">Business registration documents</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="w-4 h-4 text-indigo-600 border-gray-300 rounded" />
                <span className="ml-2 text-sm text-gray-700">Proof of address</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="w-4 h-4 text-indigo-600 border-gray-300 rounded" />
                <span className="ml-2 text-sm text-gray-700">Bank account verification</span>
              </label>
            </div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Additional notes (optional)</label>
            <textarea
              className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4"
              rows="3"
              placeholder="Add any specific details..."
            ></textarea>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowRequestInfoModal(false)
                  setSelectedAccountForAction(null)
                }}
                className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert(`Information requested from ${selectedAccountForAction.name}`)
                  setShowRequestInfoModal(false)
                  setSelectedAccountForAction(null)
                }}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {showRejectModal && selectedAccountForAction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Reject Account</h3>
            <p className="text-sm text-gray-600 mb-4">
              You are about to reject <strong>{selectedAccountForAction.name}</strong>
            </p>
            <label className="block text-sm font-medium text-gray-700 mb-2">Rejection reason</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4">
              <option value="">Select a reason</option>
              <option value="fraud">Suspected fraudulent activity</option>
              <option value="high_risk">High-risk business model</option>
              <option value="incomplete">Incomplete or inaccurate information</option>
              <option value="prohibited">Prohibited business type</option>
              <option value="sanctions">Sanctions or compliance concerns</option>
              <option value="other">Other</option>
            </select>
            <label className="block text-sm font-medium text-gray-700 mb-2">Additional details</label>
            <textarea
              className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4"
              rows="4"
              placeholder="Provide specific details about the rejection..."
            ></textarea>
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
              <p className="text-sm text-red-800">
                <strong>Warning:</strong> This action will permanently reject the account and notify the account holder.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowRejectModal(false)
                  setSelectedAccountForAction(null)
                }}
                className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert(`Account ${selectedAccountForAction.name} rejected`)
                  setShowRejectModal(false)
                  setSelectedAccountForAction(null)
                }}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Reject Account
              </button>
            </div>
          </div>
        </div>
      )}
        </div>
      </div>
    </div>
  )
}

export default ReviewQueue
