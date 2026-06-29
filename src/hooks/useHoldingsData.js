import { useState, useEffect } from 'react'
import { fetchHoldings, fetchCapitalGains } from '../services/api'
import { useHarvesting } from '../context/HarvestingContext'

function useHoldingsData() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { setHoldings, setCapitalGains } = useHarvesting()

  async function loadData() {
    try {
      setLoading(true)
      setError(null)

      const [holdingsData, capitalGainsData] = await Promise.all([
        fetchHoldings(),
        fetchCapitalGains(),
      ])

      setHoldings(holdingsData)
      setCapitalGains(capitalGainsData)
    } catch (err) {
      setError('Failed to load data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, []) // empty array = run once on mount only

  return { loading, error, retry: loadData }
}

export default useHoldingsData
