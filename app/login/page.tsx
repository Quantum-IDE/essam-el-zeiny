import type { Metadata } from 'next'
import { LoginForm } from '@/components/forms/login-form'
import { nav } from '@/lib/copy'

export const metadata: Metadata = { title: nav.login.label, description: 'سجّل الدخول إلى منصة الأستاذ عصام الزيني للأحياء.' }

export default function LoginPage() {
  return <LoginForm />
}
