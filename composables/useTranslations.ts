import { useLanguageStore } from '~/stores/language'

const messages = {
  en: {
    appName: 'SubscriptIQ',
    dashboard: 'Dashboard',
    subscriptions: 'Subscriptions',
    admin: 'Admin',
    welcome: 'Welcome back',
    overview: 'Subscription health at a glance',
    activeMrr: 'Active MRR',
    churn: 'Churn Rate',
    trial: 'Trials',
    growth: 'Growth',
    login: 'Login',
    email: 'Email address',
    password: 'Password',
    signIn: 'Sign in',
    role: 'Role',
    adminPanel: 'Admin Control',
    userPanel: 'User Workspace',
    loading: 'Loading data',
    error: 'Something went wrong',
    addSubscription: 'Add subscription',
    plan: 'Plan',
    status: 'Status',
    amount: 'Amount',
    seats: 'Seats',
    action: 'Action',
    logout: 'Logout',
    language: 'Language',
    analytics: 'Analytics',
    manage: 'Manage',
    accessDenied: 'Access denied',
    tryAgain: 'Try again',
    recentActivity: 'Recent activity'
  },
  ja: {
    appName: 'サブスクリプトIQ',
    dashboard: 'ダッシュボード',
    subscriptions: 'サブスクリプション',
    admin: '管理',
    welcome: 'おかえりなさい',
    overview: 'サブスク状況の概要',
    activeMrr: 'アクティブMRR',
    churn: '解約率',
    trial: 'トライアル',
    growth: '成長率',
    login: 'ログイン',
    email: 'メールアドレス',
    password: 'パスワード',
    signIn: 'サインイン',
    role: '権限',
    adminPanel: '管理コントロール',
    userPanel: 'ユーザーワークスペース',
    loading: '読み込み中',
    error: 'エラーが発生しました',
    addSubscription: 'サブスクリプション追加',
    plan: 'プラン',
    status: 'ステータス',
    amount: '金額',
    seats: '席数',
    action: '操作',
    logout: 'ログアウト',
    language: '言語',
    analytics: '分析',
    manage: '管理',
    accessDenied: 'アクセス拒否',
    tryAgain: '再試行',
    recentActivity: '最近の活動'
  }
} as const

export const useTranslations = () => {
  const language = useLanguageStore()
  const t = (key: keyof typeof messages.en) => messages[language.locale][key] ?? key

  return { t }
}
