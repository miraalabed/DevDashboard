import { useLanguage } from '../context/useLanguage'

function Loader({ label }) {
  const { t } = useLanguage()

  return (
    <div className="loader" role="status">
      <span></span>
      <p>{label || t.common.loading}</p>
    </div>
  )
}

export default Loader
