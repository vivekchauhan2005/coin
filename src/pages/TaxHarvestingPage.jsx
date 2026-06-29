import { useHarvesting } from '../context/HarvestingContext'
import useHoldingsData from '../hooks/useHoldingsData'
import { buildHarvestSummary } from '../utils/calculateHarvest'
import TaxCard from '../components/TaxCard'
import SavingsBanner from '../components/SavingsBanner'
import HoldingsTable from '../components/HoldingsTable'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorState from '../components/ErrorState'

function TaxHarvestingPage() {
  const { loading, error, retry } = useHoldingsData()
  const { capitalGains, selectedHoldings } = useHarvesting()

  if (loading) {
    return <LoadingSpinner />
  }

  if (error) {
    return <ErrorState message={error} onRetry={retry} />
  }

  if (!capitalGains) {
    return <LoadingSpinner />
  }

  const summary = buildHarvestSummary(capitalGains, selectedHoldings)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Tax Loss Harvesting</h1>
        <p className="text-gray-500 text-sm mt-1">
          Select holdings below to see how realising gains/losses affects your tax for FY 2024-25.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-stretch">
        <TaxCard
          title="Pre-Harvesting"
          data={summary.preData}
          taxAmount={summary.preTax}
        />
        <div className="hidden md:flex items-center justify-center text-gray-300 text-3xl font-light px-2">
          →
        </div>
        <TaxCard
          title="After-Harvesting"
          data={summary.afterData}
          taxAmount={summary.afterTax}
          highlight
        />
      </div>

      <SavingsBanner savings={summary.savings} />

      <HoldingsTable />
    </div>
  )
}

export default TaxHarvestingPage
