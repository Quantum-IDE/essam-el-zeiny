'use client'

import {
  ArrowLeft,
  ArrowRight,
  CircleAlert,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Phone,
  UserRound,
  Users,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState, useTransition } from 'react'
import { startDemoSession } from '@/app/actions'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import { Wordmark } from '@/components/layout/wordmark'
import { Reveal } from '@/components/motion/reveal'
import { Button } from '@/components/ui/button'
import { assetPath } from '@/lib/asset'
import { nav, siteName } from '@/lib/copy'
import { cn } from '@/lib/utils'

type Mode = 'login' | 'register'
type Gender = 'male' | 'female' | ''
type Errors = Record<string, string>

const OPENING_MS = 450
const EGYPT_PHONE_RE = /^01[0125][0-9]{8}$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function normalizeDigits(value: string) {
  return value.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/\s+/g, '')
}

export function LoginForm() {
  const router = useRouter()
  const [mode, setMode] = useState<Mode>('login')
  const [step, setStep] = useState<1 | 2>(1)
  const [open, setOpen] = useState(false)
  const [pending, startTransition] = useTransition()
  const [errors, setErrors] = useState<Errors>({})

  // Login state
  const [loginId, setLoginId] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [showLoginPass, setShowLoginPass] = useState(false)

  // Register state
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [gender, setGender] = useState<Gender>('')
  const [studentPhone, setStudentPhone] = useState('')
  const [parentPhone, setParentPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPass, setShowPass] = useState(false)

  useEffect(() => {
    if (!open) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = setTimeout(() => router.push(nav.home.href), reduced ? 0 : OPENING_MS)
    return () => clearTimeout(timer)
  }, [open, router])

  const switchMode = (next: Mode) => {
    setMode(next)
    setStep(1)
    setErrors({})
  }

  const clearError = (key: string) => {
    if (!errors[key]) return
    setErrors((prev) => {
      const copy = { ...prev }
      delete copy[key]
      return copy
    })
  }

  const enterPlatform = (identifier: string) => {
    startTransition(async () => {
      try {
        const { ok } = await startDemoSession(identifier)
        if (ok) {
          setOpen(true)
        } else {
          setErrors({ form: 'تعذّر تسجيل الدخول. راجع البيانات وحاول مرة أخرى.' })
        }
      } catch {
        setErrors({ form: 'تعذّر الاتصال. تحقق من الإنترنت ثم حاول مرة أخرى.' })
      }
    })
  }

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault()
    const next: Errors = {}
    if (!loginId.trim()) next.loginId = 'اكتب البريد الإلكتروني أو اسم المستخدم.'
    if (!loginPassword) next.loginPassword = 'اكتب كلمة المرور.'
    setErrors(next)
    if (Object.keys(next).length) return
    enterPlatform(loginId.trim())
  }

  const validateStep1 = () => {
    const next: Errors = {}
    const words = fullName.trim().split(/\s+/).filter(Boolean)
    if (words.length < 2) next.fullName = 'اكتب اسمك الثنائي أو الثلاثي على الأقل.'
    if (!EMAIL_RE.test(email.trim())) next.email = 'اكتب بريدًا إلكترونيًا صحيحًا.'
    if (!gender) next.gender = 'اختر النوع.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleNextStep = () => {
    if (validateStep1()) setStep(2)
  }

  const handleRegister = (event: React.FormEvent) => {
    event.preventDefault()
    if (step === 1) {
      handleNextStep()
      return
    }
    const next: Errors = {}
    const sPhone = normalizeDigits(studentPhone)
    const pPhone = normalizeDigits(parentPhone)

    if (!EGYPT_PHONE_RE.test(sPhone)) next.studentPhone = 'اكتب رقم هاتف مصري صحيح يبدأ بـ 01.'
    if (!EGYPT_PHONE_RE.test(pPhone)) {
      next.parentPhone = 'اكتب رقم هاتف ولي الأمر صحيحًا يبدأ بـ 01.'
    } else if (sPhone && sPhone === pPhone) {
      next.parentPhone = 'رقم ولي الأمر يجب أن يكون مختلفًا عن رقم الطالب.'
    }
    if (password.length < 6) next.password = 'كلمة المرور يجب ألا تقل عن 6 أحرف أو أرقام.'
    if (confirmPassword !== password) next.confirmPassword = 'كلمتا المرور غير متطابقتين.'

    setErrors(next)
    if (Object.keys(next).length) return
    enterPlatform(email.trim() || fullName.trim())
  }

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-glass lg:grid lg:grid-cols-12">
      <main className="order-2 flex min-h-0 flex-1 flex-col justify-between overflow-hidden px-4 py-3 sm:px-8 sm:py-4 lg:order-1 lg:col-span-6 lg:h-dvh lg:px-14 lg:py-6">
        <div className="flex shrink-0 items-center justify-between gap-3">
          <Wordmark href="/" />
          <ThemeToggle />
        </div>

        <Reveal className="my-auto w-full max-w-[450px] py-2 lg:mx-auto">
          <div className="bio-card p-4 sm:p-6">
            {/* Mode Switcher */}
            <div
              role="tablist"
              aria-label="نوع العملية"
              className="grid grid-cols-2 gap-1 rounded-xl bg-glass p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => switchMode('login')}
                className={cn(
                  'min-h-10 rounded-lg text-sm font-bold transition-all duration-200',
                  mode === 'login' ? 'bg-lit text-ink shadow-xs' : 'text-ink-soft hover:text-ink',
                )}
              >
                تسجيل الدخول
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                onClick={() => switchMode('register')}
                className={cn(
                  'min-h-10 rounded-lg text-sm font-bold transition-all duration-200',
                  mode === 'register' ? 'bg-lit text-ink shadow-xs' : 'text-ink-soft hover:text-ink',
                )}
              >
                إنشاء حساب جديد
              </button>
            </div>

            {errors.form && (
              <p
                role="alert"
                className="mt-4 flex items-center gap-2 rounded-xl bg-carmine-soft px-3.5 py-2.5 text-xs font-semibold text-carmine"
              >
                <CircleAlert aria-hidden size={16} className="shrink-0" />
                {errors.form}
              </p>
            )}

            {/* ── LOGIN FORM ── */}
            {mode === 'login' ? (
              <form onSubmit={handleLogin} noValidate className="mt-4 flex flex-col gap-3.5 sm:mt-5 sm:gap-4">
                <div>
                  <h1 className="type-section text-ink">أهلًا بعودتك</h1>
                  <p className="mt-1 text-sm text-ink-soft">أدخل بريدك الإلكتروني وكلمة المرور للدخول مباشرة.</p>
                </div>

                <Field id="login-id" label="البريد الإلكتروني أو اسم المستخدم" error={errors.loginId}>
                  <Mail aria-hidden size={17} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-ink-muted" />
                  <input
                    id="login-id"
                    type="text"
                    dir="ltr"
                    autoComplete="username"
                    placeholder="student@example.com"
                    value={loginId}
                    onChange={(e) => {
                      setLoginId(e.target.value)
                      clearError('loginId')
                    }}
                    className={inputClass(Boolean(errors.loginId), 'ps-10')}
                  />
                </Field>

                <Field id="login-password" label="كلمة المرور" error={errors.loginPassword}>
                  <LockKeyhole aria-hidden size={17} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-ink-muted" />
                  <input
                    id="login-password"
                    type={showLoginPass ? 'text' : 'password'}
                    dir="ltr"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={(e) => {
                      setLoginPassword(e.target.value)
                      clearError('loginPassword')
                    }}
                    className={inputClass(Boolean(errors.loginPassword), 'ps-10 pe-12')}
                  />
                  <button
                    type="button"
                    aria-label={showLoginPass ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                    onClick={() => setShowLoginPass(!showLoginPass)}
                    className="absolute end-1 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-lg text-ink-soft hover:bg-glass hover:text-ink"
                  >
                    {showLoginPass ? <EyeOff aria-hidden size={17} /> : <Eye aria-hidden size={17} />}
                  </button>
                </Field>

                <Button type="submit" disabled={pending || open} className="mt-1 w-full">
                  <span aria-live="polite" className="inline-flex items-center gap-2">
                    {pending || open ? 'جارٍ الدخول…' : 'دخول إلى المنصة'}
                    {!(pending || open) && <ArrowLeft aria-hidden size={17} />}
                  </span>
                </Button>

                <p className="text-center text-xs text-ink-soft">
                  ليس لديك حساب بعد؟{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('register')}
                    className="font-bold text-carmine underline"
                  >
                    أنشئ حساب طالب الآن
                  </button>
                </p>
              </form>
            ) : (
              /* ── 2-STEP REGISTER FORM ── */
              <form onSubmit={handleRegister} noValidate className="mt-4 flex flex-col gap-3.5 sm:mt-5 sm:gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h1 className="type-section text-ink">حساب طالب جديد</h1>
                    <p className="mt-1 text-xs text-ink-soft">
                      {step === 1 ? 'الخطوة ١ من ٢: بياناتك الشخصية' : 'الخطوة ٢ من ٢: أرقام التواصل وكلمة المرور'}
                    </p>
                  </div>
                  <div aria-hidden className="flex items-center gap-1.5 pt-2">
                    <span className={cn('h-1.5 w-6 rounded-full transition-colors', step === 1 ? 'bg-carmine' : 'bg-surface-dark')} />
                    <span className={cn('h-1.5 w-6 rounded-full transition-colors', step === 2 ? 'bg-carmine' : 'bg-line')} />
                  </div>
                </div>

                {step === 1 ? (
                  <>
                    <Field id="full-name" label="الاسم الكامل" error={errors.fullName}>
                      <UserRound aria-hidden size={17} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-ink-muted" />
                      <input
                        id="full-name"
                        type="text"
                        autoComplete="name"
                        placeholder="مثال: أحمد محمد علي"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value)
                          clearError('fullName')
                        }}
                        className={inputClass(Boolean(errors.fullName), 'ps-10')}
                      />
                    </Field>

                    <Field id="reg-email" label="البريد الإلكتروني" error={errors.email}>
                      <Mail aria-hidden size={17} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-ink-muted" />
                      <input
                        id="reg-email"
                        type="email"
                        dir="ltr"
                        autoComplete="email"
                        placeholder="ahmed@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value)
                          clearError('email')
                        }}
                        className={inputClass(Boolean(errors.email), 'ps-10')}
                      />
                    </Field>

                    <fieldset>
                      <legend className="mb-2 text-xs font-bold text-ink">النوع</legend>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setGender('male')
                            clearError('gender')
                          }}
                          aria-pressed={gender === 'male'}
                          className={cn(
                            'pressable flex h-12 items-center justify-center rounded-xl border-2 text-sm font-bold transition-all',
                            gender === 'male'
                              ? 'border-[#a3e635] bg-[#12332a] text-[#a3e635] shadow-sm ring-2 ring-[#a3e635]/30'
                              : 'border-line bg-glass/60 text-ink-soft hover:border-ink hover:text-ink',
                          )}
                        >
                          ذكر
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setGender('female')
                            clearError('gender')
                          }}
                          aria-pressed={gender === 'female'}
                          className={cn(
                            'pressable flex h-12 items-center justify-center rounded-xl border-2 text-sm font-bold transition-all',
                            gender === 'female'
                              ? 'border-carmine bg-[#9B1C2E] text-white shadow-sm ring-2 ring-carmine/30'
                              : 'border-line bg-glass/60 text-ink-soft hover:border-ink hover:text-ink',
                          )}
                        >
                          أنثى
                        </button>
                      </div>
                      {errors.gender && (
                        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-carmine">
                          <CircleAlert aria-hidden size={14} className="shrink-0" />
                          {errors.gender}
                        </p>
                      )}
                    </fieldset>

                    <Button type="button" onClick={handleNextStep} className="mt-1 w-full">
                      التالي: أرقام الهاتف وكلمة المرور
                      <ArrowLeft aria-hidden size={17} />
                    </Button>
                  </>
                ) : (
                  <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field id="student-phone" label="رقم هاتف الطالب" error={errors.studentPhone}>
                        <Phone aria-hidden size={16} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                        <input
                          id="student-phone"
                          type="tel"
                          inputMode="tel"
                          dir="ltr"
                          placeholder="01012345678"
                          value={studentPhone}
                          onChange={(e) => {
                            setStudentPhone(e.target.value)
                            clearError('studentPhone')
                          }}
                          className={inputClass(Boolean(errors.studentPhone), 'ps-9 text-sm')}
                        />
                      </Field>

                      <Field id="parent-phone" label="رقم ولي الأمر" error={errors.parentPhone}>
                        <Users aria-hidden size={16} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                        <input
                          id="parent-phone"
                          type="tel"
                          inputMode="tel"
                          dir="ltr"
                          placeholder="01112345678"
                          value={parentPhone}
                          onChange={(e) => {
                            setParentPhone(e.target.value)
                            clearError('parentPhone')
                          }}
                          className={inputClass(Boolean(errors.parentPhone), 'ps-9 text-sm')}
                        />
                      </Field>
                    </div>

                    <Field id="reg-password" label="كلمة المرور" error={errors.password}>
                      <LockKeyhole aria-hidden size={17} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-ink-muted" />
                      <input
                        id="reg-password"
                        type={showPass ? 'text' : 'password'}
                        dir="ltr"
                        autoComplete="new-password"
                        placeholder="6 أحرف أو أرقام على الأقل"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value)
                          clearError('password')
                        }}
                        className={inputClass(Boolean(errors.password), 'ps-10 pe-12')}
                      />
                      <button
                        type="button"
                        aria-label={showPass ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                        onClick={() => setShowPass(!showPass)}
                        className="absolute end-1 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-lg text-ink-soft hover:bg-glass hover:text-ink"
                      >
                        {showPass ? <EyeOff aria-hidden size={17} /> : <Eye aria-hidden size={17} />}
                      </button>
                    </Field>

                    <Field id="confirm-password" label="تأكيد كلمة المرور" error={errors.confirmPassword}>
                      <LockKeyhole aria-hidden size={17} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-ink-muted" />
                      <input
                        id="confirm-password"
                        type={showPass ? 'text' : 'password'}
                        dir="ltr"
                        autoComplete="new-password"
                        placeholder="أعد كتابة كلمة المرور"
                        value={confirmPassword}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value)
                          clearError('confirmPassword')
                        }}
                        className={inputClass(Boolean(errors.confirmPassword), 'ps-10')}
                      />
                    </Field>

                    <div className="mt-1 flex gap-3">
                      <Button type="button" variant="outline" onClick={() => setStep(1)} className="px-4">
                        <ArrowRight aria-hidden size={17} />
                        السابق
                      </Button>
                      <Button type="submit" disabled={pending || open} className="flex-1">
                        <span aria-live="polite" className="inline-flex items-center gap-2">
                          {pending || open ? 'جارٍ إنشاء الحساب…' : 'إنشاء الحساب'}
                          {!(pending || open) && <ArrowLeft aria-hidden size={17} />}
                        </span>
                      </Button>
                    </div>
                  </>
                )}

                <p className="text-center text-xs text-ink-soft">
                  لديك حساب بالفعل؟{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="font-bold text-carmine underline"
                  >
                    سجّل الدخول
                  </button>
                </p>
              </form>
            )}

            <p className="mt-3.5 border-t border-line/60 pt-3 text-center text-[11px] text-ink-muted sm:mt-4 sm:pt-3.5 sm:text-[11.5px]">
              نسخة عرض تجريبية — لا تستخدم كلمة مرور حقيقية.
            </p>
          </div>
        </Reveal>

        <p className="shrink-0 text-center text-[11px] text-ink-muted sm:text-xs lg:text-start">
          منصة الأستاذ {siteName} للأحياء · الصف الثالث الثانوي
        </p>
      </main>

      <div className="relative order-1 h-[24vh] shrink-0 overflow-hidden bg-[#06110e] sm:h-[26vh] lg:order-2 lg:col-span-6 lg:h-dvh">
        <img
          src={assetPath('/brand/teacher-login.jpg')}
          alt={`الأستاذ ${siteName} أستاذ مادة الأحياء`}
          className={cn(
            'absolute inset-0 size-full object-cover object-[50%_16%] transition-transform duration-700 ease-out',
            open ? 'scale-106 brightness-108' : 'scale-100',
          )}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06110e]/85 via-transparent to-[#06110e]/25 lg:bg-gradient-to-l lg:from-[#06110e]/45 lg:via-transparent lg:to-transparent"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden p-8 lg:block">
          <p className="inline-block rounded-full border border-[#a3e635]/40 bg-[#091714]/80 px-3.5 py-1 text-xs font-bold text-[#a3e635] backdrop-blur-sm">
            منصة الأحياء · الصف الثالث الثانوي
          </p>
          <p className="font-display mt-2.5 text-2xl font-extrabold text-white drop-shadow">
            الأستاذ {siteName}
          </p>
        </div>
      </div>
    </div>
  )
}

function inputClass(hasError: boolean, extra?: string) {
  return cn(
    'type-ui h-11 w-full rounded-xl border bg-lit px-3.5 outline-none transition-colors placeholder:text-ink-muted/70',
    hasError
      ? 'border-2 border-carmine focus:border-carmine'
      : 'border-line hover:border-ink/50 focus:border-surface-dark focus:ring-3 focus:ring-surface-dark/10',
    extra,
  )
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold text-ink">
        {label}
      </label>
      <div className="relative">{children}</div>
      {error && (
        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-carmine">
          <CircleAlert aria-hidden size={14} className="shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}
