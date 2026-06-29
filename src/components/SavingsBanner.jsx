import { formatINR } from '../utils/calculateHarvest'

function SavingsBanner({ savings }) {
  if (!savings || savings <= 0) return null

  return (
    <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
      <span className="text-2xl flex-shrink-0">🎉</span>
      <div>
        <p className="font-semibold text-green-800">
          You&apos;re going to save ₹{formatINR(savings)}
        </p>
        <p className="text-sm text-green-600 mt-0.5">
          By harvesting losses from selected holdings, you can reduce your tax liability this financial year.
        </p>
      </div>
    </div>
  )
}

export default SavingsBanner
