import { useState } from 'react'
import { useLanguage } from '../context/useLanguage'

const fieldStyle = {
  width: '100%',
  padding: '12px 16px',
  borderRadius: '8px',
  border: '1px solid var(--border)',
  background: 'var(--panel-soft)',
  color: 'var(--text)',
  fontSize: '14px',
  marginBottom: '8px',
  outline: 'none',
}

const cardStyle = {
  background: 'var(--panel)',
  border: '1px solid var(--border)',
  borderRadius: '8px',
  padding: '24px',
}

const englishSettings = {
  title: 'Settings',
  subtitle: 'Manage your profile and preferences',
  profileTitle: 'Profile Settings',
  profileDescription: 'Connect additional accounts for more insights',
  stackOverflowId: 'StackOverflow User ID',
  stackOverflowPlaceholder: 'Enter your StackOverflow user ID...',
  stackOverflowHelp: 'Find your ID in your StackOverflow profile URL',
  codeforcesHandle: 'Codeforces Handle',
  codeforcesPlaceholder: 'Enter your Codeforces handle...',
  codeforcesHelp: 'Your Codeforces username for competitive programming stats',
  saveProfile: 'Save Profile',
  saved: 'Saved successfully.',
  appearanceTitle: 'Appearance',
  appearanceDescription: 'Customize the look and feel',
  theme: 'Theme',
  themeHelp: 'Use the theme toggle in the navbar',
  notificationsTitle: 'Notifications',
  notificationsDescription: 'Manage notification preferences',
  emailNotifications: 'Email Notifications',
  emailNotificationsHelp: 'Receive updates about your favorite developers',
  privacyTitle: 'Privacy',
  privacyDescription: 'Manage your data and privacy',
  dataUsage: 'Data Usage',
  dataUsageHelp: 'We only use public GitHub API data. No personal information is stored.',
  favorites: 'Favorites',
  favoritesHelp: 'Your favorite developers are stored locally in your browser.',
}

const arabicSettings = {
  title: 'الإعدادات',
  subtitle: 'إدارة ملفك الشخصي وتفضيلاتك',
  profileTitle: 'إعدادات الملف',
  profileDescription: 'اربط حسابات إضافية للحصول على رؤى أكثر',
  stackOverflowId: 'معرف StackOverflow',
  stackOverflowPlaceholder: 'أدخل معرف StackOverflow...',
  stackOverflowHelp: 'يمكنك العثور على المعرف في رابط ملفك على StackOverflow',
  codeforcesHandle: 'اسم Codeforces',
  codeforcesPlaceholder: 'أدخل اسم Codeforces...',
  codeforcesHelp: 'اسم المستخدم الخاص بك لإحصاءات البرمجة التنافسية',
  saveProfile: 'حفظ الملف',
  saved: 'تم الحفظ بنجاح.',
  appearanceTitle: 'المظهر',
  appearanceDescription: 'تخصيص شكل التطبيق',
  theme: 'الثيم',
  themeHelp: 'استخدم زر الثيم في شريط التنقل',
  notificationsTitle: 'الإشعارات',
  notificationsDescription: 'إدارة تفضيلات الإشعارات',
  emailNotifications: 'إشعارات البريد',
  emailNotificationsHelp: 'استقبل تحديثات عن المطورين المفضلين لديك',
  privacyTitle: 'الخصوصية',
  privacyDescription: 'إدارة بياناتك وخصوصيتك',
  dataUsage: 'استخدام البيانات',
  dataUsageHelp: 'نستخدم بيانات GitHub العامة فقط. لا يتم تخزين معلومات شخصية.',
  favorites: 'المفضلة',
  favoritesHelp: 'يتم تخزين المطورين المفضلين محليا في متصفحك.',
}

function Settings() {
  const { t, language } = useLanguage()
  const labels = t.settings ?? (language === 'ar' ? arabicSettings : englishSettings)
  const [emailNotif, setEmailNotif] = useState(true)
  const [saved, setSaved] = useState(false)
  const [soUserId, setSoUserId] = useState(localStorage.getItem('so-user-id') || '')
  const [cfHandle, setCfHandle] = useState(localStorage.getItem('cf-handle') || '')

  function handleSaveProfile() {
    localStorage.setItem('so-user-id', soUserId.trim())
    localStorage.setItem('cf-handle', cfHandle.trim())
    setSaved(true)
  }

  return (
    <div style={{ padding: '40px', color: 'var(--text)' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>
        {labels.title}
      </h1>
      <p style={{ color: 'var(--muted)', marginBottom: '32px' }}>
        {labels.subtitle}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '24px' }}>
        <section style={cardStyle}>
          <Header label="ID" title={labels.profileTitle} description={labels.profileDescription} />

          <label>
            <strong style={{ display: 'block', marginBottom: '8px' }}>{labels.stackOverflowId}</strong>
            <input
              type="text"
              placeholder={labels.stackOverflowPlaceholder}
              value={soUserId}
              onChange={(e) => {
                setSoUserId(e.target.value)
                setSaved(false)
              }}
              style={fieldStyle}
            />
          </label>
          <p style={{ color: 'var(--muted)', fontSize: '12px', marginBottom: '20px' }}>
            {labels.stackOverflowHelp}
          </p>

          <label>
            <strong style={{ display: 'block', marginBottom: '8px' }}>{labels.codeforcesHandle}</strong>
            <input
              type="text"
              placeholder={labels.codeforcesPlaceholder}
              value={cfHandle}
              onChange={(e) => {
                setCfHandle(e.target.value)
                setSaved(false)
              }}
              style={fieldStyle}
            />
          </label>
          <p style={{ color: 'var(--muted)', fontSize: '12px', marginBottom: '24px' }}>
            {labels.codeforcesHelp}
          </p>

          <button
            type="button"
            onClick={handleSaveProfile}
            style={{
              width: '100%',
              padding: '14px',
              borderRadius: '8px',
              border: 'none',
              background: 'var(--accent)',
              color: '#fff',
              fontSize: '16px',
              fontWeight: 'bold',
            }}
          >
            {labels.saveProfile}
          </button>
          {saved && (
            <p style={{ color: 'var(--green)', fontSize: '13px', marginTop: '12px' }}>
              {labels.saved}
            </p>
          )}
        </section>

        <section style={cardStyle}>
          <Header label="UI" title={labels.appearanceTitle} description={labels.appearanceDescription} />
          <strong style={{ display: 'block', marginBottom: '12px' }}>
            {labels.theme}
          </strong>
          <p style={{ color: 'var(--muted)', fontSize: '13px' }}>
            {labels.themeHelp}
          </p>
        </section>

        <section style={cardStyle}>
          <Header label="ON" title={labels.notificationsTitle} description={labels.notificationsDescription} />
          <div style={{
            background: 'var(--panel-soft)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            padding: '16px 20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
          }}>
            <div>
              <strong style={{ display: 'block', marginBottom: '4px' }}>
                {labels.emailNotifications}
              </strong>
              <p style={{ fontSize: '13px', color: 'var(--muted)', margin: 0 }}>
                {labels.emailNotificationsHelp}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEmailNotif((current) => !current)}
              aria-pressed={emailNotif}
              aria-label={labels.emailNotifications}
              style={{
                width: '48px',
                height: '26px',
                borderRadius: '13px',
                border: 'none',
                background: emailNotif ? 'var(--accent)' : 'var(--muted)',
                cursor: 'pointer',
                position: 'relative',
                transition: 'background 0.3s',
                flex: '0 0 auto',
              }}
            >
              <span style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                background: '#fff',
                position: 'absolute',
                top: '3px',
                left: emailNotif ? '25px' : '3px',
                transition: 'left 0.3s',
              }} />
            </button>
          </div>
        </section>

        <section style={cardStyle}>
          <Header label="SEC" title={labels.privacyTitle} description={labels.privacyDescription} />
          <InfoBlock title={labels.dataUsage} text={labels.dataUsageHelp} />
          <InfoBlock title={labels.favorites} text={labels.favoritesHelp} />
        </section>
      </div>
    </div>
  )
}

function Header({ label, title, description }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '24px' }}>
      <span style={{
        minWidth: '36px',
        height: '36px',
        borderRadius: '8px',
        display: 'grid',
        placeItems: 'center',
        background: 'var(--panel-soft)',
        color: 'var(--accent-strong)',
        fontSize: '12px',
        fontWeight: 'bold',
      }}>
        {label}
      </span>
      <div>
        <h2 style={{ fontWeight: 'bold', fontSize: '18px', margin: 0 }}>
          {title}
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '13px', margin: '6px 0 0' }}>
          {description}
        </p>
      </div>
    </div>
  )
}

function InfoBlock({ title, text }) {
  return (
    <div style={{
      background: 'var(--panel-soft)',
      border: '1px solid var(--border)',
      borderRadius: '8px',
      padding: '16px 20px',
      marginBottom: '12px',
    }}>
      <strong style={{ display: 'block', marginBottom: '6px' }}>
        {title}
      </strong>
      <p style={{ fontSize: '13px', color: 'var(--muted)', margin: 0 }}>
        {text}
      </p>
    </div>
  )
}

export default Settings
