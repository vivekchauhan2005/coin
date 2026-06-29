export function calcNet(gain, loss) {
  return gain - loss
}

export function calcTax(stcgNet, ltcgNet) {
  const stcgTax = stcgNet > 0 ? stcgNet * 0.15 : 0
  const ltcgTax = ltcgNet > 0 ? ltcgNet * 0.10 : 0
  return stcgTax + ltcgTax
}

export function formatINR(num) {
  return Math.abs(num).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export function buildHarvestSummary(capitalGains, selectedHoldings) {
  if (!capitalGains) return null

  // Pre-harvesting: just the capital gains data as-is
  const preStcgNet = calcNet(capitalGains.stcg.gain, capitalGains.stcg.loss)
  const preLtcgNet = calcNet(capitalGains.ltcg.gain, capitalGains.ltcg.loss)
  const preTax = calcTax(preStcgNet, preLtcgNet)

  // After-harvesting: add selected holdings' gains/losses on top
  let stcgGain = capitalGains.stcg.gain
  let stcgLoss = capitalGains.stcg.loss
  let ltcgGain = capitalGains.ltcg.gain
  let ltcgLoss = capitalGains.ltcg.loss

  selectedHoldings.forEach((h) => {
    stcgGain += h.stcg.gain
    stcgLoss += h.stcg.loss
    ltcgGain += h.ltcg.gain
    ltcgLoss += h.ltcg.loss
  })

  const afterData = {
    stcg: { gain: stcgGain, loss: stcgLoss },
    ltcg: { gain: ltcgGain, loss: ltcgLoss },
  }

  const afterStcgNet = calcNet(afterData.stcg.gain, afterData.stcg.loss)
  const afterLtcgNet = calcNet(afterData.ltcg.gain, afterData.ltcg.loss)
  const afterTax = calcTax(afterStcgNet, afterLtcgNet)

  return {
    preData: capitalGains,
    preTax,
    afterData,
    afterTax,
    savings: preTax - afterTax,
  }
}
