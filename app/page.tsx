import { ArrowLeft, BookOpen, CirclePlay, Dna, ListChecks, Microscope, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import { SkipLink } from '@/components/layout/skip-link'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import { Wordmark } from '@/components/layout/wordmark'
import { Reveal } from '@/components/motion/reveal'
import { BioHeroCanvas } from '@/components/plates/bio-hero-canvas'
import { LeafStrip } from '@/components/plates/leaf-strip'
import { PlateFigure } from '@/components/pointer/plate-figure'
import { buttonClass } from '@/components/ui/button'
import { assetPath } from '@/lib/asset'
import { nav, siteName, upcomingLabel } from '@/lib/copy'
import { plates } from '@/lib/data/plates'

const syllabusUnits = [
  { num: '01', title: 'الدعامة والحركة', meta: 'الهيكل والعضلات', href: nav.explain.href },
  { num: '02', title: 'التنسيق الهرموني', meta: 'الغدد والهرمونات', href: nav.explain.href },
  { num: '03', title: 'التكاثر في الكائنات', meta: 'النبات والإنسان', href: nav.explain.href },
  { num: '04', title: 'المناعة في الإنسان', meta: 'تفاعل 3D بالرسم', href: nav.immune.href },
  { num: '05', title: 'DNA وتخليق البروتين', meta: 'البيولوجيا الجزيئية', href: nav.explain.href },
]

export default function PublicHome() {
  return (
    <div className="min-h-dvh overflow-x-clip text-ink">
      <SkipLink />

      {/* ── Crisp Sticky Header ── */}
      <header className="glass-bar sticky top-0 z-40">
        <div className="page-width flex h-16 items-center justify-between gap-2 sm:h-17 sm:gap-4">
          <Wordmark href="/" />
          <nav aria-label="أقسام الصفحة" className="hidden items-center gap-7 text-sm font-semibold text-ink-soft md:flex">
            <a href="#cards" className="transition-colors hover:text-ink">الأقسام</a>
            <a href="#method" className="transition-colors hover:text-ink">طريقة الشرح</a>
            <a href="#library" className="transition-colors hover:text-ink">المكتبة</a>
            <a href="#immune" className="transition-colors hover:text-ink">المناعة 3D</a>
          </nav>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <ThemeToggle />
            <Link
              href={nav.login.href}
              className="pressable hidden min-h-10 items-center rounded-full border border-line bg-lit px-5 text-sm font-bold text-ink hover:border-ink sm:inline-flex"
            >
              يلا ادخل
            </Link>
            <Link
              href={nav.login.href}
              className={buttonClass('primary', 'min-h-10 rounded-full px-4 text-xs sm:px-5 sm:text-sm whitespace-nowrap')}
            >
              اعمل حساب
            </Link>
          </div>
        </div>
      </header>

      <main id="main">
        {/* ── Full-Bleed Immersive Bio-Lab Hero with Custom 3D Backdrop ── */}
        <section className="bio-hex-bg relative overflow-hidden pt-9 pb-20 text-white sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-32">
          <img
            src={assetPath('/brand/hero-bio-lab.jpg')}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 size-full object-cover opacity-35"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#091714]/92 via-[#091714]/65 to-[#091714]/88"
          />
          <BioHeroCanvas />

          <div className="page-width relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-xs font-bold text-white/90 backdrop-blur-sm">
                <span className="size-2 rounded-full bg-[#a3e635]" />
                أ. {siteName} · أحياء الثانوية العامة
              </div>

              <h1 className="font-display mt-5 text-[clamp(32px,8.2vw,76px)] leading-[1.38] font-extrabold text-white sm:mt-6 sm:leading-[1.32]">
                طريقك الأسهل
                <br />
                لإتقان{' '}
                <span className="text-[#a3e635]">الأحياء</span>
                <br />
                والتقفيل بالرسم
              </h1>

              <p className="mt-5 max-w-[30em] text-base leading-[1.85] text-white/80 lg:text-lg">
                حرّك الماوس وتفاعل مع الخريطة الخلوية، وادخل منصة تجمعلك فيديوهات الشرح على الرسومات، وحلول التمارين، والكتب في مكان واحد.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href={nav.login.href}
                  className="pressable inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#a3e635] px-8 text-[15px] font-extrabold text-[#091714] shadow-float hover:-translate-y-0.5 hover:bg-[#bef264] sm:w-auto"
                >
                  ابدأ رحلتك الآن
                  <ArrowLeft aria-hidden size={18} strokeWidth={2.3} />
                </Link>
                <a
                  href="#cards"
                  className="pressable inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 text-[15px] font-bold text-white backdrop-blur-sm hover:bg-white/18 sm:w-auto"
                >
                  <Microscope aria-hidden size={17} strokeWidth={2} />
                  استكشف المنصة
                </a>
              </div>

              <p className="mt-4 text-xs text-white/60">
                حرّك الماوس على الخلفية وشاهد الشبكة الخلوية تتفاعل معك مباشرة.
              </p>
            </Reveal>

            <Reveal className="lg:col-span-6" delay={90}>
              <div className="relative mx-auto max-w-[560px]">
                <span
                  aria-hidden
                  className="animate-float-tag absolute -top-4 start-2 z-20 hidden rounded-xl border border-[#a3e635]/40 bg-[#0d221d]/90 px-3.5 py-1.5 text-xs font-bold text-[#a3e635] shadow-float backdrop-blur-md sm:inline-flex"
                  dir="ltr"
                >
                  DNA → mRNA
                </span>
                <span
                  aria-hidden
                  className="animate-float-tag absolute top-1/3 -end-5 z-20 hidden items-center gap-1.5 rounded-xl border border-white/20 bg-[#0d221d]/90 px-3.5 py-1.5 text-xs font-bold text-white shadow-float backdrop-blur-md sm:inline-flex"
                  style={{ animationDelay: '1.2s' }}
                >
                  <Dna size={14} className="text-[#a3e635]" />
                  المناعة المكتسبة
                </span>
                <span
                  aria-hidden
                  className="animate-float-tag absolute -bottom-4 start-8 z-20 hidden items-center gap-1.5 rounded-xl border border-carmine/60 bg-carmine px-4 py-1.5 text-xs font-bold text-white shadow-float sm:inline-flex"
                  style={{ animationDelay: '0.6s' }}
                >
                  <ShieldCheck size={14} />
                  الدرجة النهائية
                </span>

                <div className="overflow-hidden rounded-[26px] border border-white/15 bg-lit p-4 text-ink shadow-float sm:p-5">
                  <div className="mb-3 flex items-center justify-between border-b border-line/70 pb-2.5 text-xs font-bold">
                    <span className="flex items-center gap-2 text-ink">
                      <Microscope aria-hidden size={15} className="text-carmine" />
                      العقدة الليمفاوية — لوحة تفاعلية
                    </span>
                    <span className="rounded-full bg-carmine-soft px-2.5 py-0.5 text-carmine">اضغط أي رقم</span>
                  </div>
                  <div className="plate-surface rounded-2xl bg-glass p-2 sm:p-3">
                    <PlateFigure
                      plate="lymph-node"
                      pointers={plates['lymph-node'].structures.map(({ id }) => ({ id, state: 'silent' }))}
                      layout="single"
                      mode="write"
                      reveal
                      preload
                      caption="اضغط رقمًا لتعرف اسمه"
                      className="mx-auto w-full"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Original Syllabus Index Deck (clean seam bridge, zero marquee copy) ── */}
        <section aria-label="فهرس وحدات المنهج" className="page-width relative z-20 -mt-5 lg:-mt-9">
          <div className="grid grid-cols-2 overflow-hidden rounded-[20px] border border-line bg-lit shadow-float sm:grid-cols-3 lg:grid-cols-5">
            {syllabusUnits.map((unit, i) => (
              <Link
                key={unit.num}
                href={unit.href}
                className={[
                  'group flex flex-col justify-between gap-2 px-5 py-4 transition-colors hover:bg-forest hover:text-white',
                  i !== 0 ? 'border-t border-line lg:border-t-0 lg:border-s' : '',
                  i === 4 ? 'col-span-2 sm:col-span-1' : '',
                ].join(' ')}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold tracking-wider text-carmine transition-colors group-hover:text-[#a3e635]">
                    {unit.num}
                  </span>
                  <ArrowLeft
                    aria-hidden
                    size={14}
                    className="text-ink-soft/60 transition-transform duration-200 group-hover:-translate-x-1 group-hover:text-[#a3e635]"
                  />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-ink transition-colors group-hover:text-white">
                    {unit.title}
                  </div>
                  <div className="mt-0.5 text-xs text-ink-soft transition-colors group-hover:text-white/75">
                    {unit.meta}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Distinct Solid-Color-Blocked Cards with Custom Studio Photography ── */}
        <section id="cards" aria-labelledby="cards-heading" className="page-width pt-14 pb-12 lg:pt-20 lg:pb-20">
          <Reveal className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold text-carmine">هيكل المنصة</p>
              <h2 id="cards-heading" className="type-page mt-1 text-ink">أربعة مسارات، لكل مسار شخصيته</h2>
            </div>
            <p className="max-w-[30em] text-sm text-ink-soft">
              كل قسم بهوية لونية وصورة أصلية مصممة خصيصًا للمنصة.
            </p>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-12">
            {/* Explain Card with custom Microscope Studio Visual */}
            <Reveal className="md:col-span-7">
              <Link
                href={nav.explain.href}
                className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[22px] bg-[#0c1a17] p-7 text-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-float lg:p-8"
              >
                <img
                  src={assetPath('/brand/explain-studio.jpg')}
                  alt=""
                  aria-hidden
                  className="pointer-events-none absolute inset-0 size-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091714]/95 via-[#091714]/55 to-[#091714]/35"
                />
                <div className="relative flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-[#a3e635] text-[#091714]">
                    <CirclePlay aria-hidden size={23} strokeWidth={2} />
                  </span>
                  <span className="font-display text-3xl font-extrabold text-white/35 tabular-nums">٠١</span>
                </div>
                <div className="relative mt-16 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="type-section text-white">فيديوهات الشرح</h3>
                    <p className="mt-2 max-w-[34em] text-sm leading-relaxed text-white/80">
                      الرسم وعليه بياناته تُكتب أمامك خطوة بخطوة مع معاينة فورية للوحة العلمية بجانب القائمة.
                    </p>
                  </div>
                  <ArrowLeft aria-hidden size={20} className="shrink-0 text-[#a3e635] transition-transform group-hover:-translate-x-1" />
                </div>
              </Link>
            </Reveal>

            {/* Solve Card with Custom Notebook & Brass Dividers Visual */}
            <Reveal className="md:col-span-5" delay={60}>
              <Link
                href={nav.solve.href}
                className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[22px] bg-[#091714] p-7 text-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-float lg:p-8"
              >
                <img
                  src={assetPath('/brand/solve-quiz-hero.jpg')}
                  alt=""
                  aria-hidden
                  className="pointer-events-none absolute inset-0 size-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091714]/95 via-[#091714]/55 to-[#091714]/35"
                />
                <div className="relative flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-picric text-obsidian">
                    <ListChecks aria-hidden size={23} strokeWidth={2.1} />
                  </span>
                  <span className="font-display text-3xl font-extrabold text-white/35 tabular-nums">٠٢</span>
                </div>
                <div className="relative mt-10 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="type-section text-white">فيديوهات الحل</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">
                      جدول تمارين وحلول مرتب بالوحدة والمدة، ومربوط مباشرة بدرس الشرح.
                    </p>
                  </div>
                  <ArrowLeft aria-hidden size={20} className="shrink-0 text-[#a3e635] transition-transform group-hover:-translate-x-1" />
                </div>
              </Link>
            </Reveal>

            {/* Library Card with Custom Atlas Books Visual */}
            <Reveal className="md:col-span-5" delay={100}>
              <Link
                href={nav.library.href}
                className="group relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-[22px] bg-[#240a0f] p-7 text-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-float lg:p-8"
              >
                <img
                  src={assetPath('/brand/library-banner.jpg')}
                  alt=""
                  aria-hidden
                  className="pointer-events-none absolute inset-0 size-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3a0d16]/95 via-[#3a0d16]/55 to-[#1d070b]/40"
                />
                <div className="relative flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-white text-carmine">
                    <BookOpen aria-hidden size={23} strokeWidth={1.9} />
                  </span>
                  <span className="font-display text-3xl font-extrabold text-white/35 tabular-nums">٠٣</span>
                </div>
                <div className="relative mt-10 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="type-section text-white">المكتبة الرقمية</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">
                      كتب ومذكرات PDF مصنفة في مكان واحد تفتحها وتقرأ منها مباشرة.
                    </p>
                  </div>
                  <ArrowLeft aria-hidden size={20} className="shrink-0 text-white transition-transform group-hover:-translate-x-1" />
                </div>
              </Link>
            </Reveal>

            {/* Immune 3D Card — Custom Antibody 3D Render */}
            <Reveal className="md:col-span-7" delay={140}>
              <Link
                href={nav.immune.href}
                className="group relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-[22px] bg-[#091714] p-7 text-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-float lg:p-8"
              >
                <img
                  src={assetPath('/brand/immune-3d-hero.jpg')}
                  alt=""
                  aria-hidden
                  className="pointer-events-none absolute inset-0 size-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091714]/95 via-[#091714]/55 to-[#091714]/30"
                />
                <div className="relative flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-carmine text-white">
                    <Dna aria-hidden size={23} strokeWidth={1.9} />
                  </span>
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                    {upcomingLabel}
                  </span>
                </div>
                <div className="relative mt-10 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="type-section text-white">الجهاز المناعي ثلاثي الأبعاد</h3>
                    <p className="mt-2 max-w-[34em] text-sm leading-relaxed text-white/80">
                      نموذج تفاعلي للأجسام المضادة والخلايا الليمفاوية يُجهّز للإطلاق داخل المنصة.
                    </p>
                  </div>
                  <ArrowLeft aria-hidden size={20} className="shrink-0 text-[#a3e635] transition-transform group-hover:-translate-x-1" />
                </div>
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ── Teacher Spotlight Section with Custom Studio Portrait ── */}
        <section id="teacher" aria-labelledby="teacher-heading" className="page-width pt-4 pb-10 lg:pb-16">
          <Reveal className="bio-hex-bg overflow-hidden rounded-[26px] border border-[#a3e635]/20 p-5 text-white shadow-float sm:p-10 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-12">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[22px] border border-[#a3e635]/35 bg-[#091714] shadow-float">
                <img
                  src={assetPath('/brand/teacher-hero.jpg')}
                  alt={`الأستاذ ${siteName} أستاذ مادة الأحياء`}
                  className="aspect-[4/3] w-full object-cover object-[50%_18%]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091714]/90 via-[#091714]/40 to-transparent px-4 py-3">
                  <p className="text-xs font-bold text-[#a3e635]">الأستاذ {siteName}</p>
                  <p className="text-[11px] text-white/80">أحياء الثانوية العامة</p>
                </div>
              </div>
            </div>

            <div className="mt-7 lg:col-span-7 lg:mt-0">
              <span className="inline-block rounded-full border border-[#a3e635]/40 bg-[#0d221d]/85 px-3.5 py-1 text-xs font-bold text-[#a3e635]">
                مدرس المادة
              </span>
              <h2 id="teacher-heading" className="type-page mt-3 text-white">
                الأستاذ {siteName}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#a3e635]">
                أستاذ الأحياء وعلوم الأرض — الصف الثالث الثانوي
              </p>
              <p className="mt-4 max-w-[38em] text-sm leading-relaxed text-white/80 sm:text-base">
                منهج الأحياء بيتفهم بالرسم والمشاهدة قبل الحفظ. هنا كل درس متقسم بوضوح: تفهم الفكرة على اللوحة العلمية الأول، وبعدين تحل على نفس الرسم بالأرقام لحد ما تضمن الدرجة النهائية.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <span className="block text-xs font-bold text-[#a3e635]">٠١</span>
                  <span className="mt-0.5 block text-sm font-bold text-white">شرح بالرسم</span>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <span className="block text-xs font-bold text-[#a3e635]">٠٢</span>
                  <span className="mt-0.5 block text-sm font-bold text-white">حل وتدريب منظم</span>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <span className="block text-xs font-bold text-[#a3e635]">٠٣</span>
                  <span className="mt-0.5 block text-sm font-bold text-white">متابعة للمستوى</span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href={nav.login.href}
                  className="pressable inline-flex min-h-11 items-center gap-2 rounded-full bg-[#a3e635] px-7 text-sm font-extrabold text-[#091714] shadow-float hover:bg-[#bef264]"
                >
                  ابدأ مع المستر
                  <ArrowLeft aria-hidden size={16} strokeWidth={2.3} />
                </Link>
                <a
                  href="#method"
                  className="pressable inline-flex min-h-11 items-center rounded-full border border-white/25 bg-white/5 px-6 text-sm font-bold text-white hover:bg-white/10"
                >
                  شاهد طريقة الشرح
                </a>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Comparison Section: Explain vs Solve ── */}
        <section id="method" aria-labelledby="pair" className="page-width py-12 lg:py-20">
          <Reveal className="bio-card overflow-hidden p-6 sm:p-10 lg:p-12">
            <div className="grid gap-8 md:grid-cols-12 md:items-end">
              <div className="md:col-span-5">
                <p className="text-xs font-bold text-carmine">أسلوب الفهم</p>
                <h2 id="pair" className="type-page mt-1 text-ink">الشرح والحل على نفس الرسم</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 md:col-span-7">
                <div className="rounded-xl bg-glass p-4">
                  <p className="text-xs font-bold text-ink">٠١ — {nav.explain.label}</p>
                  <p className="mt-1 text-sm text-ink-soft">الرسم وعليه جميع بياناته العلمية واضحة.</p>
                </div>
                <div className="rounded-xl bg-carmine-soft p-4">
                  <p className="text-xs font-bold text-carmine">٠٢ — {nav.solve.label}</p>
                  <p className="mt-1 text-sm text-ink-soft">الرسم نفسه بالأرقام فقط، ثم تراجع إجابتك.</p>
                </div>
              </div>
            </div>

            <div className="plate-surface mt-8 rounded-2xl bg-glass p-4 sm:p-6">
              <div className="mx-auto max-w-[740px]">
                <PlateFigure
                  plate="lymph-node"
                  pointers={[
                    { id: 'capsule', state: 'labelled' },
                    { id: 'follicle', state: 'labelled' },
                    { id: 'germinal', state: 'labelled', anchor: 1 },
                    { id: 'capsule', state: 'silent', anchor: 1 },
                    { id: 'follicle', state: 'silent', anchor: 1 },
                    { id: 'germinal', state: 'silent', anchor: 2 },
                  ]}
                  layout="top"
                />
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Library Showcase ── */}
        <section id="library" aria-labelledby="library-heading" className="page-width py-12 lg:py-20">
          <Reveal className="bio-card overflow-hidden">
            <div className="flex flex-wrap items-end justify-between gap-4 p-6 sm:p-10">
              <div>
                <p className="text-xs font-bold text-carmine">مكتبة المنصة</p>
                <h2 id="library-heading" className="type-page mt-1 text-ink">{nav.library.label}</h2>
              </div>
              <p className="max-w-[30em] text-sm text-ink-soft">
                الكتب وملفات PDF مرتبة في مكان واحد، تفتحها وتقرأ منها مباشرة.
              </p>
            </div>
            <div className="plate-surface border-t border-line/60 bg-glass p-2 sm:p-4">
              <LeafStrip />
            </div>
          </Reveal>
        </section>

        {/* ── Immune 3D Dark Lab Stage ── */}
        <section id="immune" aria-labelledby="immune-heading" className="page-width pt-4 pb-16 lg:pb-24">
          <Reveal className="bio-hex-bg overflow-hidden rounded-[24px] p-8 text-white shadow-float md:grid md:grid-cols-12 md:items-center md:gap-10 lg:p-14">
            <div className="md:col-span-6">
              <span className="inline-block rounded-full bg-carmine px-3.5 py-1 text-xs font-bold text-white">
                {upcomingLabel}
              </span>
              <h2 id="immune-heading" className="type-page mt-4 text-white">
                الجهاز المناعي ثلاثي الأبعاد
              </h2>
              <p className="mt-4 max-w-[32em] text-base leading-relaxed text-white/80">
                تجربة بصرية تفاعلية لاستكشاف الأجسام المضادة والخلايا المناعية وتفاصيل ارتباطها من كل زاوية.
              </p>
              <Link
                href={nav.login.href}
                className="pressable mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#a3e635] px-8 text-[15px] font-extrabold text-[#091714] hover:bg-[#bef264]"
              >
                سجّل دخولك الآن
                <ArrowLeft aria-hidden size={17} strokeWidth={2.2} />
              </Link>
            </div>
            <div className="mt-8 md:col-span-6 md:mt-0">
              <div className="overflow-hidden rounded-2xl ring-1 ring-white/20 shadow-float">
                <img
                  src={assetPath('/brand/immune-3d-hero.jpg')}
                  alt="رسم ثلاثي الأبعاد للأجسام المضادة أثناء ارتباطها بالميكروبات"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-line bg-lit/80">
        <div className="page-width flex flex-wrap items-center justify-between gap-4 py-8">
          <Wordmark href="/" />
          <p className="text-xs text-ink-soft">منصة الأستاذ {siteName} للأحياء — الصف الثالث الثانوي</p>
          <Link href={nav.login.href} className={buttonClass('outline', 'min-h-10 rounded-full px-5 text-sm')}>
            {nav.login.label}
          </Link>
        </div>
      </footer>
    </div>
  )
}
