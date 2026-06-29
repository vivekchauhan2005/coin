import { formatINR, calcNet } from '../utils/calculateHarvest'

function GainLossCell({ gain, loss }) {
  const net = calcNet(gain, loss)
  const positive = net >= 0
  return (
    <span className={`text-sm font-medium ${positive ? 'text-success' : 'text-danger'}`}>
      {positive ? '+' : '-'}₹{formatINR(Math.abs(net))}
    </span>
  )
}

function HoldingRow({ holding, isSelected, onToggle }) {
  const currentValue = holding.currentPrice * holding.totalHolding
  const avgValue = holding.avgBuyPrice * holding.totalHolding
  const pnl = currentValue - avgValue
  const pnlPositive = pnl >= 0

  return (
    <tr
      onClick={() => onToggle(holding.id)}
      className={`border-b border-gray-100 cursor-pointer transition-colors ${
        isSelected ? 'bg-blue-50' : 'hover:bg-gray-50'
      }`}
    >
      <td className="py-3 pl-4 pr-3">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggle(holding.id)}
          onClick={(e) => e.stopPropagation()}
          className="w-4 h-4 cursor-pointer accent-primary"
        />
      </td>

      <td className="py-3 px-3">
        <div className="flex items-center gap-2.5">
          <img
            src={holding.coinIcon}
            alt={holding.coin}
            className="w-7 h-7 rounded-full"
            onError={(e) => {
              e.currentTarget.src = `https://placehold.co/28x28/1A56DB/FFFFFF?text=${holding.symbol[0]}`
            }}
          />
          <div>
            <p className="text-sm font-medium text-gray-900">{holding.coin}</p>
            <p className="text-xs text-gray-400">{holding.symbol}</p>
          </div>
        </div>
      </td>

      <td className="py-3 px-3 text-right">
        <p className="text-sm font-medium text-gray-800">
          {holding.totalHolding.toLocaleString()} {holding.symbol}
        </p>
        <p className="text-xs text-gray-400">₹{formatINR(currentValue)}</p>
      </td>

      <td className="py-3 px-3 text-right">
        <p className="text-sm text-gray-700">₹{formatINR(holding.currentPrice)}</p>
      </td>

      <td className="py-3 px-3 text-right">
        <span className={`text-sm font-medium ${pnlPositive ? 'text-success' : 'text-danger'}`}>
          {pnlPositive ? '+' : '-'}₹{formatINR(Math.abs(pnl))}
        </span>
      </td>

      <td className="py-3 px-3 text-right">
        <GainLossCell gain={holding.stcg.gain} loss={holding.stcg.loss} />
      </td>

      <td className="py-3 px-3 text-right">
        <GainLossCell gain={holding.ltcg.gain} loss={holding.ltcg.loss} />
      </td>

      <td className="py-3 px-3 text-right">
        {isSelected ? (
          <div>
            <p className="text-sm font-semibold text-primary">₹{formatINR(currentValue)}</p>
            <p className="text-xs text-gray-400">
              {holding.totalHolding.toLocaleString()} {holding.symbol}
            </p>
          </div>
        ) : (
          <span className="text-gray-300 text-sm">—</span>
        )}
      </td>
    </tr>
  )
}

export default HoldingRow
