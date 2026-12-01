import { scaleBand, scaleLinear } from 'd3'
import './App.css'

const width = 500
const BAR_THICKNESS = 10 // fixed bar size (px)
const ROW_HEIGHT = 36 // vertical space per row; raise for more separation
const margin = { top: 20, right: 50, bottom: 40, left: 120 }
const FONT_FAMILY = 'Arial, Helvetica, sans-serif'


export function Barplot({ data }) {
  const values = data.map(({ students }) => students)
  const minValue = Math.min(0, ...values)
  const maxValue = Math.max(0, ...values)
  const xDomain = minValue === maxValue ? [0, 1] : [minValue, maxValue]

  const height = data.length * ROW_HEIGHT + margin.top + margin.bottom

  const yScale = scaleBand()
    .domain(data.map(({ country }) => country))
    .range([margin.top, height - margin.bottom])
    .padding(0.4)

  const xScale = scaleLinear()
    .domain(xDomain)
    .range([margin.left, width - margin.right])

  return (
    <svg
      className="barplot"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ fontFamily: FONT_FAMILY }}
      role="img"
      aria-label="Horizontal bar chart of students by country"
    >
      <line
        x1={xScale(0)}
        x2={xScale(0)}
        y1={margin.top}
        y2={height - margin.bottom}
        stroke="currentColor"
      />
      {data.map(({ country, students }, index) => {
        const barEnd = xScale(students)
        const barStart = xScale(0)
        const barY = yScale(country)

        return (
          <g key={`${country}-${index}`}>
            <text
              x={margin.left - 10}
              y={barY + yScale.bandwidth() / 2}
              textAnchor="end"
              dominantBaseline="middle"
              fontSize={15}
            >
              {country}
            </text>
            <rect
              x={Math.min(barStart, barEnd)}
              y={barY + (yScale.bandwidth() - BAR_THICKNESS) / 2}
              width={Math.abs(barEnd - barStart)}
              height={BAR_THICKNESS}
              rx={6}
              ry={6}
              fill="#b3202a"
            />
            <text
              x={barEnd + (students >= 0 ? 6 : -6)}
              y={barY + yScale.bandwidth() / 2}
              textAnchor={students >= 0 ? 'start' : 'end'}
              dominantBaseline="middle"
            >
              {students}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

function App() {
  const data = [
  { country: "United States", students: 68 },
  { country: "France", students: 21 },
  { country: "United Kingdom", students: 21 },
  { country: "Germany", students: 20 },
  { country: "Switzerland", students: 13 },
  { country: "Spain", students: 10 },
  { country: "Netherlands", students: 9 },
  { country: "India", students: 9 },
  { country: "Singapore", students: 8 },
  { country: "Ireland", students: 8 },
  { country: "Sweden", students: 7 },
  { country: "Australia", students: 7 },
  { country: "Canada", students: 6 },
  { country: "Finland", students: 5 },
  { country: "Mexico", students: 4 },
  { country: "Brazil", students: 4 },
  { country: "Saudi Arabia", students: 3 },
  { country: "Romania", students: 3 },
  { country: "Philippines", students: 3 },
  { country: "New Zealand", students: 3 },
];

  return (
    <main className="chart-page" style={{ fontFamily: FONT_FAMILY }}>
      <h1>Students by country</h1>
      <Barplot data={data} />
    </main>
  )
}

export default App
