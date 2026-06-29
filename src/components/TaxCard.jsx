import { calcNet, formatINR } from '../utils/calculateHarvest'

function TaxRow({ label, gains, losses }) {
  const net = calcNet(gains, losses)
  const isPositive = net >= 0

  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
      <span className="text-sm text-gray-600 flex-shrink-0">{label}</span>
      <div className="flex items-center gap-4 ml-4">
        <div className="text-right">
          <p className="text-xs text-gray-400">Gains</p>
          <p className="text-sm font-medium text-success">₹{formatINR(gains)}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400">Losses</p>
          <p className="text-sm font-medium text-danger">₹{formatINR(losses)}</p>
        </div>
        <div className="text-right min-w-[75px]">
          <p className="text-xs text-gray-400">Net</p>
          <p className={`text-sm font-semibold ${isPositive ? 'text-success' : 'text-danger'}`}>
            {isPositive ? '+' : '-'}₹{formatINR(Math.abs(net))}
          </p>
        </div>
      </div>
    </div>
  )
}

function TaxCard({ title, data, taxAmount, highlight }) {
  if (!data) return null

  return (
    <div className={`flex-1 bg-white rounded-xl p-5 border ${highlight ? 'border-primary shadow-sm' : 'border-gray-200'}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-800">{title}</h3>
        {highlight && (
          <span className="text-xs bg-blue-50 text-primary font-medium px-2.5 py-1 rounded-full">
            After Harvesting
          </span>
        )}
      </div>

      <TaxRow label="Short Term (STCG)" gains={data.stcg.gain} losses={data.stcg.loss} />
      <TaxRow label="Long Term (LTCG)" gains={data.ltcg.gain} losses={data.ltcg.loss} />

      <div className="mt-4 bg-gray-50 rounded-lg p-3 flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700">Estimated Tax</span>
        <span className="text-lg font-bold text-gray-900">₹{formatINR(taxAmount)}</span>
      </div>
    </div>
  )
}

export default TaxCard
