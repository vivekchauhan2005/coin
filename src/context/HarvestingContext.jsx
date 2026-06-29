import { createContext, useContext, useState } from 'react'

const HarvestingContext = createContext(null)

export function HarvestingProvider({ children }) {
  const [holdings, setHoldings] = useState([])
  const [capitalGains, setCapitalGains] = useState(null)
  const [selectedIds, setSelectedIds] = useState([])

  function toggleHolding(id) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  function selectAll(allIds) {
    setSelectedIds(allIds)
  }

  function deselectAll() {
    setSelectedIds([])
  }

  const selectedHoldings = holdings.filter((h) => selectedIds.includes(h.id))

  return (
    <HarvestingContext.Provider
      value={{
        holdings,
        setHoldings,
        capitalGains,
        setCapitalGains,
        selectedIds,
        selectedHoldings,
        toggleHolding,
        selectAll,
        deselectAll,
      }}
    >
      {children}
    </HarvestingContext.Provider>
  )
}

export function useHarvesting() {
  return useContext(HarvestingContext)
}
