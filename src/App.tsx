import { useMemo, useState } from 'react'
import './App.css'

type FuelType = 'petrol' | 'diesel' | 'custom'
type RoundMode = 'none' | '1' | '5' | '10'

type SplitResult = {
  total: number
  each: number
  payerCount: number
}

const DEFAULT_PRICES: Record<Exclude<FuelType, 'custom'>, number> = {
  petrol: 105,
  diesel: 95,
}

function roundAmount(value: number, mode: RoundMode): number {
  if (mode === 'none') return value
  const step = Number(mode)
  return Math.round(value / step) * step
}

function formatMoney(value: number): string {
  if (!Number.isFinite(value)) return '0'
  if (Math.abs(value - Math.round(value)) < 0.01) return Math.round(value).toString()
  return value.toFixed(2)
}

function computeSplit(params: {
  distance: number
  mileage: number
  fuelPrice: number
  peopleCount: number
  includeOwner: boolean
  roundMode: RoundMode
}): SplitResult {
  const { distance, mileage, fuelPrice, peopleCount, includeOwner, roundMode } = params
  const safeDistance = Math.max(distance, 0)
  const safeMileage = Math.max(mileage, 0.01)
  const safeFuelPrice = Math.max(fuelPrice, 0)
  const safePeople = Math.max(peopleCount, 1)

  const fuelConsumed = safeDistance / safeMileage
  const rawTotal = fuelConsumed * safeFuelPrice
  const payerCount = includeOwner ? safePeople : Math.max(safePeople - 1, 1)
  const roundedTotal = roundAmount(rawTotal, roundMode)
  const roundedEach = roundAmount(roundedTotal / payerCount, roundMode)

  return { total: roundedTotal, each: roundedEach, payerCount }
}

function buildSummary(params: {
  result: SplitResult
  distance: number
  mileage: number
  fuelPrice: number
  peopleCount: number
  includeOwner: boolean
}): string {
  const { result, distance, mileage, fuelPrice, peopleCount, includeOwner } = params

  return [
    'TRIP COST SPLIT',
    '------------------',
    `Total cost: Rs ${formatMoney(result.total)}`,
    `Distance: ${formatMoney(distance)} km`,
    `Mileage: ${formatMoney(mileage)} km/l`,
    `Fuel Price: Rs ${formatMoney(fuelPrice)}/l`,
    `People: ${peopleCount}`,
    '',
    'SPLIT:',
    `Each person pays: Rs ${formatMoney(result.each)}`,
    `(${result.payerCount} people paying${includeOwner ? ' including owner' : ' owner excluded'})`,
  ].join('\n')
}

function App() {
  const [distance, setDistance] = useState<number>(120)
  const [mileage, setMileage] = useState<number>(40)
  const [fuelType, setFuelType] = useState<FuelType>('petrol')
  const [fuelPrice, setFuelPrice] = useState<number>(DEFAULT_PRICES.petrol)
  const [peopleCount, setPeopleCount] = useState<number>(3)
  const [includeOwner, setIncludeOwner] = useState<boolean>(true)
  const [roundMode, setRoundMode] = useState<RoundMode>('1')
  const [copied, setCopied] = useState<boolean>(false)

  const [result, setResult] = useState<SplitResult>(() =>
    computeSplit({
      distance: 120,
      mileage: 40,
      fuelPrice: DEFAULT_PRICES.petrol,
      peopleCount: 3,
      includeOwner: true,
      roundMode: '1',
    }),
  )

  const summaryText = useMemo(
    () =>
      buildSummary({
        result,
        distance,
        mileage,
        fuelPrice,
        peopleCount,
        includeOwner,
      }),
    [distance, fuelPrice, includeOwner, mileage, peopleCount, result],
  )

  function applyFuelType(nextType: FuelType) {
    setFuelType(nextType)
    if (nextType === 'petrol' || nextType === 'diesel') {
      setFuelPrice(DEFAULT_PRICES[nextType])
    }
  }

  function calculateSplit() {
    setResult(
      computeSplit({
        distance,
        mileage,
        fuelPrice,
        peopleCount,
        includeOwner,
        roundMode,
      }),
    )
    setCopied(false)
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summaryText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1400)
    } catch {
      setCopied(false)
    }
  }

  function resetAll() {
    const defaults = {
      distance: 120,
      mileage: 40,
      fuelPrice: DEFAULT_PRICES.petrol,
      peopleCount: 3,
      includeOwner: true,
      roundMode: '1' as RoundMode,
    }

    setDistance(defaults.distance)
    setMileage(defaults.mileage)
    setFuelType('petrol')
    setFuelPrice(defaults.fuelPrice)
    setPeopleCount(defaults.peopleCount)
    setIncludeOwner(defaults.includeOwner)
    setRoundMode(defaults.roundMode)
    setResult(computeSplit(defaults))
    setCopied(false)
  }

  return (
    <main className="page">
      <section className="intro">
        <p className="brand">SPLITTER</p>
        <h1>TRIP FUEL SPLIT CALCULATOR</h1>
        <p className="tagline">SPLIT FUEL FAIRLY</p>

        <div className="divider" />

        <p className="how">HOW IT WORKS</p>
        <ul className="steps">
          <li>
            <span className="step-index">01</span>
            <div>
              <h2>ENTER TRIP DETAILS</h2>
              <p>DISTANCE, MILEAGE, PRICE &amp; PEOPLE</p>
            </div>
          </li>
          <li>
            <span className="step-index">02</span>
            <div>
              <h2>SET RULES</h2>
              <p>INCLUDE VEHICLE OWNER OR SPLIT EQUALLY</p>
            </div>
          </li>
          <li>
            <span className="step-index">03</span>
            <div>
              <h2>SHARE COST</h2>
              <p>COPY THE SUMMARY TO YOUR GROUP CHAT</p>
            </div>
          </li>
        </ul>
      </section>

      <section className="calculator" aria-label="trip cost splitter calculator">
        <div className="block-title">TRIP DETAILS</div>

        <div className="grid two-col">
          <label>
            DISTANCE (KM)
            <input type="number" min="0" value={distance} onChange={(event) => setDistance(Number(event.target.value))} />
          </label>
          <label>
            MILEAGE (KM/L)
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={mileage}
              onChange={(event) => setMileage(Number(event.target.value))}
            />
          </label>
        </div>

        <div className="grid two-col fuel-row">
          <label>
            FUEL PRICE
            <div className="fuel-selector">
              <button type="button" className={fuelType === 'petrol' ? 'active' : ''} onClick={() => applyFuelType('petrol')}>
                PETROL
              </button>
              <button type="button" className={fuelType === 'diesel' ? 'active' : ''} onClick={() => applyFuelType('diesel')}>
                DIESEL
              </button>
              <button type="button" className={fuelType === 'custom' ? 'active' : ''} onClick={() => applyFuelType('custom')}>
                CUSTOM
              </button>
            </div>
            <input
              type="number"
              min="0"
              step="0.01"
              value={fuelPrice}
              onChange={(event) => setFuelPrice(Number(event.target.value))}
              aria-label="fuel price per liter"
            />
          </label>

          <label>
            PEOPLE IN VEHICLE
            <input
              type="number"
              min="1"
              step="1"
              value={peopleCount}
              onChange={(event) => setPeopleCount(Number(event.target.value))}
            />
          </label>
        </div>

        <div className="block-title">CONFIGURATION</div>

        <div className="config-row">
          <label className="checkbox">
            <input type="checkbox" checked={includeOwner} onChange={(event) => setIncludeOwner(event.target.checked)} />
            <span>INCLUDE OWNER</span>
          </label>

          <label className="rounding">
            <span className="sr-only">Rounding option</span>
            <select value={roundMode} onChange={(event) => setRoundMode(event.target.value as RoundMode)}>
              <option value="none">No rounding</option>
              <option value="1">Round to Rs 1</option>
              <option value="5">Round to Rs 5</option>
              <option value="10">Round to Rs 10</option>
            </select>
          </label>
        </div>

        <button type="button" className="calculate-btn" onClick={calculateSplit}>
          CALCULATE SPLIT
        </button>

        <button type="button" className="reset-btn" onClick={resetAll}>
          RESET
        </button>

        <div className="result">
          <div>
            <p className="result-label">TOTAL FUEL COST</p>
            <p className="result-total">Rs {formatMoney(result.total)}</p>
          </div>
          <div>
            <p className="result-label">EACH PERSON PAYS</p>
            <p className="result-each">Rs {formatMoney(result.each)}</p>
          </div>
        </div>

        <div className="summary-box" aria-label="calculation summary">
          <p>Distance: {formatMoney(distance)} km</p>
          <p>Mileage: {formatMoney(mileage)} km/l</p>
          <p>Fuel: Rs {formatMoney(fuelPrice)}/l</p>
          <p>People: {peopleCount}</p>
          <p className="summary-note">
            {result.payerCount} people splitting ({includeOwner ? 'owner included' : 'owner excluded'})
          </p>
        </div>

        <button type="button" className="copy-btn" onClick={copySummary}>
          {copied ? 'COPIED' : 'COPY SUMMARY'}
        </button>
      </section>
    </main>
  )
}

export default App
