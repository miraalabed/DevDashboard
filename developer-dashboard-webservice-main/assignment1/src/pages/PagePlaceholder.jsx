import Card from '../components/Card'
import { useLanguage } from '../context/useLanguage'

function PagePlaceholder({ title }) {
  const { t } = useLanguage()

  return (
    <section className="page-placeholder">
      <Card>
        <p className="eyebrow">DevDashboard</p>
        <h1>{title}</h1>
        <p>{t.common.builtLater}</p>
      </Card>
    </section>
  )
}

export default PagePlaceholder
