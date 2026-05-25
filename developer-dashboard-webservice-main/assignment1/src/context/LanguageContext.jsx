import { useEffect, useMemo, useState } from 'react'
import { LANGUAGE_STORAGE_KEY, translations } from '../i18n/translations'
import { LanguageContext } from './languageContextObject'

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem(LANGUAGE_STORAGE_KEY) || 'en'
  })

  const direction = language === 'ar' ? 'rtl' : 'ltr'
  const t = translations[language] ?? translations.en

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = direction
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  }, [language, direction])

  const value = useMemo(
    () => ({
      language,
      direction,
      t,
      setLanguage,
      toggleLanguage: () => setLanguage((current) => (current === 'en' ? 'ar' : 'en')),
    }),
    [language, direction, t],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
