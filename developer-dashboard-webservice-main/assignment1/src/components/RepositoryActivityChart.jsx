import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts'

import Card from './Card'
import { useLanguage } from '../context/useLanguage'

function RepositoryActivityChart({ activityData }) {
  const { t, language } = useLanguage()

  return (
    <Card
      className={`activity-card ${
        language === 'ar' ? 'rtl-chart' : ''
      }`}
    >
      <h3>{t.dashboard.repositoryActivity}</h3>

      <ResponsiveContainer width="100%" height={180}>

        <BarChart data={activityData}>

          <XAxis
            dataKey="name"
            reversed={language === 'ar'}
            tick={{
              fill: '#9aa0ad',
              fontSize: 11,
            }}
          />

          <YAxis
            tick={{
              fill: '#9aa0ad',
              fontSize: 11,
            }}
          />

          <Tooltip
            contentStyle={{
              background: '#10111b',
              border: '1px solid #252839',
              borderRadius: 8,
              direction: language === 'ar' ? 'rtl' : 'ltr',
            }}
            labelStyle={{
              color: '#f6f7fb',
            }}
          />

          <Bar
            dataKey="stars"
            fill="#7c74ff"
            radius={[4, 4, 0, 0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </Card>
  )
}

export default RepositoryActivityChart