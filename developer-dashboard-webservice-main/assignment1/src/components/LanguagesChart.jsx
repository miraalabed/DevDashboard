import { PieChart, Pie, Cell, Tooltip } from 'recharts'
import { useLanguage } from '../context/useLanguage'

const COLORS = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#eadd32',
  'C++': '#f34b7d',
  Go: '#00ADD8',
  Rust: '#dea584',
  HTML: '#e34c26',
  PHP: '#0e293a',
  CSS: '#563d7c',
  Shell: '#89e051',
  C: '#555555',
  OpenSCAD: '#6c9f6c',
  Other: '#8b8b8b',
}

function LanguagesChart({ languages }) {
  const { t } = useLanguage()

  const total = Object.values(languages).reduce(
    (sum, count) => sum + count,
    0,
  )

  if (total === 0) {
    return (
      <section className="languages-chart">
        <h3>{t.common.languages}</h3>
        <p>{t.errors.noLanguageData}</p>
      </section>
    )
  }

  const chartData = Object.entries(languages)
    .map(([name, count]) => ({
      name,
      value: count,
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 7)

  return (
    <section className="languages-chart">

      <h3>{t.common.languages}</h3>

      <div className="languages-chart-container">

        <div className="chart-wrapper">

          <PieChart width={180} height={180}>

            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
            >
              {chartData.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[entry.name] || COLORS.Other}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value, name) => [
                `${value} repos`,
                name,
              ]}
              contentStyle={{
                background: '#1e1f2c',
                borderColor: '#2a2c3a',
              }}
            />

          </PieChart>

        </div>

        <div className="languages-stats">

          {chartData.map(({ name, percentage }) => (
            <div key={name} className="stat-row">

              <span className="stat-label">

                <span
                  className="color-dot"
                  style={{
                    backgroundColor:
                      COLORS[name] || COLORS.Other,
                  }}
                />

                {name}

              </span>

              <span className="stat-percentage">
                {percentage}%
              </span>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default LanguagesChart