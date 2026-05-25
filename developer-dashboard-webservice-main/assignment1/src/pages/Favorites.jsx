import PagePlaceholder from './PagePlaceholder'
import { useLanguage } from '../context/useLanguage'

function Favorites() {
  const { t } = useLanguage()

  return <PagePlaceholder title={t.nav.activity} />
}

export default Favorites
