import { Link } from 'react-router-dom'

const prototypes = [
  {
    id: 1,
    name: 'Stripe Connected Account Onboarding',
    description: 'Complete 8-step onboarding flow with country selection, business type, ID upload with OCR, contact details, SSN verification, bank account linking, and summary',
    path: '/onboarding/country',
    status: 'Active'
  },
  {
    id: 2,
    name: 'Review Queue',
    description: 'Risk management review queue with fraud, compliance, and radar tabs. Supports assignment, notes, queue construction, automation, and bulk communications',
    path: '/review-queue',
    status: 'Active'
  },
  {
    id: 3,
    name: 'Prototype 1',
    description: 'A simple card-based layout demo',
    path: '/prototype1',
    status: 'Active'
  },
  {
    id: 4,
    name: 'Prototype 2',
    description: 'A form and input elements demo',
    path: '/prototype2',
    status: 'Active'
  },
  {
    id: 5,
    name: 'Stripe Checkout',
    description: 'Two-column checkout page with Stripe Elements — order summary, billing address, card input, promo codes, and simulated payment flow',
    path: '/checkout',
    status: 'Active'
  }
]

function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Design Prototypes</h1>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Description
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {prototypes.map((prototype) => (
              <tr key={prototype.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {prototype.name}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-500">
                    {prototype.description}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    {prototype.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <Link
                    to={prototype.path}
                    className="text-indigo-600 hover:text-indigo-900"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Home
