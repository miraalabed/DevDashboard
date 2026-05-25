export const LANGUAGE_STORAGE_KEY = 'dev-dashboard-language';

export const translations = {
  en: {
    appName: 'DevDashboard',

    common: {
      builtLater: 'We will build this page later.',
      loading: 'Loading...',
      theme: 'Theme',
      language: 'Language',
      languages: 'Languages',
      error: 'Something went wrong. Please try again.',
      optional: 'Optional',
    },

    nav: {
      home: 'Home',
      about: 'About',
      compare: 'Compare',
      contact: 'Contact',
      dashboard: 'Dashboard',
      repositories: 'Repositories',
      activity: 'Activity',
      settings: 'Settings',
      news: 'News',
    },

    auth: {
      signIn: 'Sign in',
      register: 'Register',
      signOut: 'Sign out',
      loginTitle: 'Sign in',
      registerTitle: 'Create account',
      email: 'Email',
      password: 'Password',
      name: 'Name',
    },

    pages: {
      landing: 'Landing',
      dashboard: 'Dashboard',
      repositories: 'Repositories',
      repositoryDetails: 'Repository Details',
      compare: 'Compare Developers',
      login: 'Login',
      register: 'Register',
      notFound: 'Page not found',
    },

    activity: {
      title: 'Activity',
      empty: 'No activity found',
      error: 'Unable to load activity right now.',
      actorAlt: 'GitHub user',
      unknownRepo: 'Unknown repository',
    },

    settings: {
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
    },



    dashboard: {
      title: 'Dashboard',
      developerScore: 'Developer Score',
      scoreDescription: 'Based on repositories, followers, and total stars',
      recentRepositories: 'Recent Repositories',
      repositoryActivity: 'Repository Activity',
      quickActions: 'Quick Actions',
      viewOnGitHub: 'View on GitHub',
      allRepositories: 'All Repositories',
      compareWithOthers: 'Compare with Others',
      stars: 'Stars',
      updated: 'Updated',
    },

    stats: {
      repositories: 'Repositories',
      followers: 'Followers',
      following: 'Following',
      totalStars: 'Total Stars',
    },

    profile: {
      joined: 'Joined',
      location: 'Location',
    },

    time: {
      today: 'today',
      yesterday: 'yesterday',
      daysAgo: 'days ago',
      weeksAgo: 'weeks ago',
      monthsAgo: 'months ago',
      yearsAgo: 'years ago',
    },

    errors: {
      developerNotFound: 'Developer not found',
      failedToFetch: 'Failed to fetch data',
      noLanguageData: 'No language data available',
    },

    actions: {
      export: 'Export',
      print: 'Print',
      exportPDF: 'Export as PDF',
    },

    insights: {
      title: 'Smart Insights',
      topLanguage: 'Your top language is {{language}}',
      highStars: 'You have {{count}} total stars! Great job!',
      lowFollowers: 'Your follower count could grow. Engage more!',
      recentActivity: 'Most active recently in {{repo}}',
    },

    aboutPage: {
      title: 'DevDashboard',
      subtitle: 'A smart developer profile analyzer using public APIs',
      featuresTitle: 'Features',
      feature1Title: 'Developer Analytics',
      feature1Desc:
        "Get detailed insights about any developer's GitHub activity, including repositories, stars, and contribution history.",
      feature2Title: 'Multi-Platform Support',
      feature2Desc:
        'Integrate data from GitHub, StackOverflow, and Codeforces for a complete developer profile.',
      feature3Title: 'StackExchange Integration',
      feature3Desc: 'Reputation, questions, answers, and badges.',
      feature4Title: 'Real-time Data',
      feature4Desc:
        'All data is fetched in real-time from official APIs ensuring you always see the latest information.',

      apisTitle: 'APIs Used',
      githubApi: 'GitHub API',
      githubDesc: 'User profiles, repositories, activity, and contributions',
      stackApi: 'StackExchange API',
      stackDesc: 'Reputation, questions, answers, and badges',
      codeforcesApi: 'Codeforces API',
      codeforcesDesc: 'Rating, rank, and contest history',

      teamTitle: 'Project Team',
      person1: 'Landing Page, Search, GitHub Integration',
      person2: 'Dashboard, Charts, UI/UX Design',
      person3: 'Compare, Repository Details, API Integration',

      ctaTitle: 'Ready to explore?',
      ctaDesc: 'Start analyzing any developer profile from GitHub',
      getStarted: 'Get Started',
      viewDocs: 'View Documentation',
      logout: 'Logout',
    },

    news: {
      title: 'Tech News',
      featured: 'FEATURED',
      latest: 'Latest Stories',
      searchPlaceholder: 'Search news...',
      loading: 'Loading news...',
      loadingMore: 'Loading more...',
      end: "You've reached the end",
    },

    repositoryDetails: {
      breadcrumb: 'Repositories / Details',
      descriptionFallback: 'No description provided.',
      stars: 'Stars',
      forks: 'Forks',
      issues: 'Issues',
      watchers: 'Watchers',
      contributors: 'Contributors',
      language: 'Language',
      license: 'License',
      updated: 'Last update',
      openGithub: 'Open in GitHub',
      showDetails: 'Show details',
      backToRepositories: 'Back to repositories',
      readme: 'Repository summary',
    },

    compare: {
      subtitle:
        'Compare GitHub developers and include optional StackOverflow and Codeforces stats.',
      developerOne: 'Developer 1',
      developerTwo: 'Developer 2',
      githubUsername: 'GitHub username',
      stackOverflowId: 'StackOverflow user ID',
      codeforcesHandle: 'Codeforces handle',
      compareButton: 'Compare',
      statistics: 'Statistics Comparison',
      activity: 'Activity Comparison',
      extraApis: 'Extra API Signals',
      winner: 'Winner',
      winnerText: 'has the stronger overall developer score',
      repositories: 'Repositories',
      followers: 'Followers',
      following: 'Following',
      publicGists: 'Public gists',
      totalStars: 'Total stars',
      reputation: 'StackOverflow reputation',
      questions: 'Questions',
      answers: 'Answers',
      rating: 'Codeforces rating',
      rank: 'Codeforces rank',
    },
  },

  ar: {
    appName: 'DevDashboard',

    common: {
      builtLater: 'حنبني هذه الصفحة لقدام.',
      loading: 'جاري التحميل...',
      theme: 'الثيم',
      language: 'اللغة',
      languages: 'اللغات',
      error: 'صار خطأ. جرّب مرة ثانية.',
      optional: 'اختياري',
    },

    nav: {
      home: 'الرئيسية',
      about: 'عن المشروع',
      compare: 'المقارنة',
      contact: 'تواصل',
      dashboard: 'لوحة التحكم',
      repositories: 'المستودعات',
      activity: 'النشاط',
      settings: 'الإعدادات',
      news: 'الأخبار',
    },

    auth: {
      signIn: 'تسجيل الدخول',
      register: 'إنشاء حساب',
      signOut: 'تسجيل الخروج',
      loginTitle: 'تسجيل الدخول',
      registerTitle: 'إنشاء حساب',
      email: 'البريد الإلكتروني',
      password: 'كلمة المرور',
      name: 'الاسم',
    },

    pages: {
      landing: 'الصفحة الرئيسية',
      dashboard: 'لوحة التحكم',
      repositories: 'المستودعات',
      repositoryDetails: 'تفاصيل المستودع',
      compare: 'مقارنة المطورين',
      login: 'تسجيل الدخول',
      register: 'إنشاء حساب',
      notFound: 'الصفحة غير موجودة',
    },

  

    dashboard: {
      title: 'لوحة التحكم',
      developerScore: 'نقاط المطور',
      scoreDescription: 'بناءً على المستودعات والمتابعين والنجوم',
      recentRepositories: 'أحدث المستودعات',
      repositoryActivity: 'نشاط المستودعات',
      quickActions: 'إجراءات سريعة',
      viewOnGitHub: 'عرض على GitHub',
      allRepositories: 'جميع المستودعات',
      compareWithOthers: 'مقارنة مع آخرين',
      stars: 'النجوم',
      updated: 'آخر تحديث',
    },

    stats: {
      repositories: 'المستودعات',
      followers: 'المتابعون',
      following: 'يتابع',
      totalStars: 'إجمالي النجوم',
    },

    profile: {
      joined: 'انضم في',
      location: 'الموقع',
    },

    time: {
      today: 'اليوم',
      yesterday: 'أمس',
      daysAgo: 'أيام مضت',
      weeksAgo: 'أسابيع مضت',
      monthsAgo: 'أشهر مضت',
      yearsAgo: 'سنوات مضت',
    },

    errors: {
      developerNotFound: 'المطور غير موجود',
      failedToFetch: 'فشل في جلب البيانات',
      noLanguageData: 'لا توجد بيانات لغوية متاحة',
    },

    actions: {
      export: 'تصدير',
      print: 'طباعة',
      exportPDF: 'تصدير PDF',
    },

    insights: {
      title: 'رؤى ذكية',
      topLanguage: 'أكثر لغة تستخدمها هي {{language}}',
      highStars: 'لديك {{count}} نجمة! عمل رائع!',
      lowFollowers: 'عدد متابعيك يمكن أن ينمو. تفاعل أكثر!',
      recentActivity: 'الأكثر نشاطاً مؤخراً في {{repo}}',
    },

    aboutPage: {
      title: 'ديف داشبورد',
      subtitle: 'محلل ذكي لملفات تعريف المطورين باستخدام واجهات برمجة التطبيقات العامة',
      featuresTitle: 'الميزات',
      feature1Title: 'تحليلات المطورين',
      feature1Desc:
        'احصل على رؤى مفصلة حول نشاط أي مطور على GitHub، بما في ذلك المستودعات والنجوم وتاريخ المساهمات.',
      feature2Title: 'دعم متعدد المنصات',
      feature2Desc:
        'دمج البيانات من GitHub وStackOverflow وCodeforces للحصول على ملف تعريف كامل للمطور.',
      feature3Title: 'تكامل StackExchange',
      feature3Desc: 'السمعة، الأسئلة، الإجابات، والشارات.',
      feature4Title: 'بيانات فورية',
      feature4Desc:
        'يتم جلب جميع البيانات في الوقت الفعلي من واجهات برمجة التطبيقات الرسمية.',

      apisTitle: 'واجهات برمجة التطبيقات المستخدمة',
      githubApi: 'GitHub API',
      githubDesc: 'الملفات الشخصية، المستودعات، النشاط',
      stackApi: 'StackExchange API',
      stackDesc: 'السمعة، الأسئلة، الإجابات',
      codeforcesApi: 'Codeforces API',
      codeforcesDesc: 'التقييم، الترتيب، تاريخ المسابقات',

      teamTitle: 'فريق المشروع',
      person1: 'الصفحة الرئيسية، البحث، تكامل GitHub',
      person2: 'لوحة التحكم، الرسوم البيانية، التصميم',
      person3: 'المقارنة، تفاصيل المستودع، API',

      ctaTitle: 'هل أنت مستعد؟',
      ctaDesc: 'ابدأ تحليل أي مطور من GitHub',
      getStarted: 'ابدأ الآن',
      viewDocs: 'عرض التوثيق',
      logout: 'تسجيل الخروج',
    },

    news: {
      title: 'أخبار التقنية',
      featured: 'مميز',
      latest: 'آخر الأخبار',
      searchPlaceholder: 'ابحث في الأخبار...',
      loading: 'جاري تحميل الأخبار...',
      loadingMore: 'جاري تحميل المزيد...',
      end: 'وصلت لنهاية الأخبار',
    },

    repositoryDetails: {
      breadcrumb: 'المستودعات / التفاصيل',
      descriptionFallback: 'لا يوجد وصف للمستودع.',
      stars: 'النجوم',
      forks: 'الفروع',
      issues: 'المشاكل',
      watchers: 'المتابعون',
      contributors: 'المساهمون',
      language: 'اللغة',
      license: 'الرخصة',
      updated: 'آخر تحديث',
      openGithub: 'فتح في GitHub',
      showDetails: 'عرض التفاصيل',
      backToRepositories: 'الرجوع للمستودعات',
      readme: 'ملخص المستودع',
    },

    compare: {
      subtitle:
        'قارن بين مطورين على GitHub وأضف بيانات اختيارية من StackOverflow وCodeforces.',
      developerOne: 'المطور الأول',
      developerTwo: 'المطور الثاني',
      githubUsername: 'اسم GitHub',
      stackOverflowId: 'رقم StackOverflow',
      codeforcesHandle: 'اسم Codeforces',
      compareButton: 'قارن',
      statistics: 'مقارنة الإحصائيات',
      activity: 'مقارنة النشاط',
      extraApis: 'مؤشرات إضافية',
      winner: 'الفائز',
      winnerText: 'يمتلك نتيجة أعلى بشكل عام',
      repositories: 'المستودعات',
      followers: 'المتابعون',
      following: 'يتابع',
      publicGists: 'Public gists',
      totalStars: 'مجموع النجوم',
      reputation: 'سمعة StackOverflow',
      questions: 'الأسئلة',
      answers: 'الإجابات',
      rating: 'تقييم Codeforces',
      rank: 'رتبة Codeforces',
    },
  },
};
