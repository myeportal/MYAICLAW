import { useEffect, useMemo, useState } from 'react'

const navItems = [
  { label: 'Why it wins', href: '#why' },
  { label: 'What you get', href: '#inside' },
  { label: 'Offer', href: '#offer' },
  { label: 'FAQ', href: '#faq' },
]

const workflow = [
  'IDEA',
  'RESEARCH',
  'SCORE',
  'CHALLENGE',
  'SIMULATE',
  'PLAN',
  'BUILD',
  'SECURE',
  'LAUNCH',
  'OPTIMIZE',
  'SCALE',
]

const featureCards = [
  {
    title: 'Founder command center',
    body: 'Turn one founder directive into a structured operating path instead of a pile of disconnected prompts, tabs, and half-finished experiments.',
  },
  {
    title: 'Idea-to-reality scoring',
    body: 'Stress-test the opportunity before you burn time. Score the market, fit, complexity, economics, and execution risk fast.',
  },
  {
    title: 'Built-in Devil\'s Advocate',
    body: 'Kill weak assumptions early. Challenge the idea, expose the blind spots, then decide with more clarity and less founder fog.',
  },
  {
    title: 'Execution packets, not chaos',
    body: 'Convert the vision into a project record, workstream, next owner, verification rule, and release boundary that can actually move.',
  },
  {
    title: 'Security + control posture',
    body: 'Human authority stays intact. Sensitive actions, wallet movement, releases, and risky changes stay gated instead of drifting into AI overreach.',
  },
  {
    title: 'Compounding company memory',
    body: 'Every project can feed reusable assets, cleaner workflows, stronger prompts, and better future execution rather than disappearing into chat history.',
  },
]

const outcomeCards = [
  {
    title: 'From scattered ideas to one controlled system',
    body: 'Give the founder a cleaner way to think, route, build, and launch across multiple ventures or offers.',
  },
  {
    title: 'From one-off prompts to reusable operating leverage',
    body: 'Capture decision logic, execution standards, and launch structure in a system that gets better with repetition.',
  },
  {
    title: 'From AI hype to founder-grade execution',
    body: 'Premium positioning, harder thinking, cleaner control, and an actual path from concept to company.',
  },
]

const offerBullets = [
  'Premium conversion-focused sales page front end',
  'Dark executive command-center visual system',
  'Sales page, thank-you, help, contact, and delivery-center surfaces',
  'YouTube/VSL-ready media section for founder walkthroughs',
  'Buyer journey prepared for Stripe checkout and digital fulfillment',
  'Copy and structure aligned to MY AI CLAW + I2C direction',
]

const faqs = [
  {
    q: 'Is this promising a fully autonomous company with no founder control?',
    a: 'No. The page is positioned around controlled execution, human authority, and stronger systems — not fake autonomous magic.',
  },
  {
    q: 'Can this connect to Stripe later?',
    a: 'Yes. The frontend is structured for Stripe checkout and digital delivery flows, with clear CTA points and thank-you/download surfaces.',
  },
  {
    q: 'Can the sales video be embedded later?',
    a: 'Yes. The page already reserves a premium media block for a YouTube embed or hosted VSL without needing a structural redesign.',
  },
  {
    q: 'Is this the final backend?',
    a: 'No. This build is the premium frontend/sales layer. Checkout, delivery logic, and support workflows can be wired behind it next.',
  },
]

const pages = {
  home: '/',
  thankYou: '/thank-you',
  help: '/help',
  contact: '/contact',
  download: '/download',
}

const checkoutUrl = '/download'
const emailAddress = 'ocmvp@agentmail.to'
const supportWindow = 'Monday–Friday · founder support replies within 1 business day'

function usePathname() {
  const [pathname, setPathname] = useState(window.location.pathname)

  useEffect(() => {
    const onPop = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = (to) => {
    if (to.startsWith('#')) {
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', '/')
        setPathname('/')
        requestAnimationFrame(() => {
          document.querySelector(to)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        })
        return
      }

      document.querySelector(to)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }

    if (to !== window.location.pathname) {
      window.history.pushState({}, '', to)
      setPathname(to)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return { pathname, navigate }
}

function App() {
  const { pathname, navigate } = usePathname()

  const page = useMemo(() => {
    switch (pathname) {
      case pages.thankYou:
        return <ThankYouPage navigate={navigate} />
      case pages.help:
        return <HelpPage navigate={navigate} />
      case pages.contact:
        return <ContactPage navigate={navigate} />
      case pages.download:
        return <DownloadPage navigate={navigate} />
      default:
        return <HomePage navigate={navigate} />
    }
  }, [navigate, pathname])

  return <Shell navigate={navigate}>{page}</Shell>
}

function Shell({ children, navigate }) {
  return (
    <div className="min-h-screen bg-hero-shell text-ink">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
        <div className="mx-auto flex w-[min(1180px,calc(100%-32px))] items-center justify-between gap-4 py-4 max-lg:flex-col max-lg:items-start">
          <button className="flex flex-col gap-1 text-left" onClick={() => navigate('/')}>
            <strong className="text-sm font-black uppercase tracking-[0.22em] text-gold">A Friendly Agent Spawn</strong>
            <span className="text-xs uppercase tracking-[0.18em] text-muted">MY AI CLAW × Idea2Creation</span>
          </button>

          <nav className="flex flex-wrap items-center gap-3 text-sm text-muted max-lg:gap-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 transition hover:border-gold/50 hover:text-white"
                onClick={() => navigate(item.href)}
              >
                {item.label}
              </button>
            ))}
            <button
              className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-gradient-to-r from-gold to-brand2 px-5 font-bold text-slate-950 shadow-glow"
              onClick={() => navigate('/download')}
            >
              Get Access
            </button>
          </nav>
        </div>
      </header>

      {children}

      <footer className="border-t border-white/10 bg-slate-950/65 py-10">
        <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-6 md:grid-cols-[1.4fr_.6fr]">
          <div>
            <div className="text-sm font-black uppercase tracking-[0.2em] text-gold">Your idea. Your agent. Your execution.</div>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
              Premium founder-facing sales frontend for MY AI CLAW — built to sell controlled execution, not empty automation hype.
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.16em] text-muted">Support window: {supportWindow}</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-muted" onClick={() => navigate('/help')}>Help</button>
            <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-muted" onClick={() => navigate('/contact')}>Contact</button>
            <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-muted" onClick={() => navigate('/thank-you')}>Thank You</button>
          </div>
        </div>
      </footer>
    </div>
  )
}

function HomePage({ navigate }) {
  return (
    <main>
      <section className="relative overflow-hidden py-24 max-md:py-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(240,201,106,.12),transparent_20%),radial-gradient(circle_at_80%_0%,rgba(37,99,235,.20),transparent_24%)]" />
        <div className="relative mx-auto grid w-[min(1180px,calc(100%-32px))] grid-cols-[1.05fr_.95fr] items-center gap-10 max-xl:grid-cols-1">
          <div>
            <span className="inline-flex rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-gold">
              Founder-grade AI operating system
            </span>
            <h1 className="mt-6 max-w-[13ch] text-6xl font-black leading-[0.95] tracking-[-0.06em] max-md:text-4xl">
              Turn one founder idea into a controlled execution empire.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted max-md:text-base max-md:leading-7">
              A Friendly Agent Spawn gives you the premium command-center layer for MY AI CLAW: idea triage, execution flow, challenge, scoring, launch structure, and a cleaner path from concept to company.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 max-md:flex-col">
              <button className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-gradient-to-r from-gold to-brand2 px-6 font-bold text-slate-950 shadow-glow" onClick={() => navigate('/download')}>
                Get access now
              </button>
              <button className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 font-bold text-ink" onClick={() => navigate('#offer')}>
                See the offer
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-muted">
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Founder authority stays intact</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Buyer journey mapped end-to-end</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">YouTube/VSL block ready</span>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(17,24,39,.86),rgba(10,14,22,.92))] p-4 shadow-glow">
            <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/30">
              <img src="/assets/friendly-agent-spawn-hero.png" alt="A Friendly Agent Spawn command center" className="h-auto w-full object-cover" />
            </div>
            <div className="grid gap-3 p-5 sm:grid-cols-3">
              {['Idea → company flow', 'Scoring + challenge', 'Security-aware execution'].map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-muted">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-8">
        <div className="mx-auto w-[min(1180px,calc(100%-32px))] rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow">
          <div className="flex flex-wrap gap-3">
            {workflow.map((step) => (
              <span key={step} className="rounded-full border border-white/10 bg-slate-950/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-muted">
                {step}
              </span>
            ))}
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-4">
            {[
              'Controlled founder command layer',
              'Idea scoring before wasteful execution',
              'Security and release boundaries built in',
              'Ready to connect to checkout and fulfillment',
            ].map((item) => (
              <div key={item} className="rounded-3xl border border-white/10 bg-slate-950/55 px-4 py-4 text-sm text-muted">{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="py-20 max-md:py-14">
        <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
          <div className="max-w-3xl">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-gold">Why this angle works</span>
            <h2 className="mt-3 text-4xl font-black tracking-[-0.04em] max-md:text-3xl">Sell control, leverage, and execution clarity — not AI magic tricks.</h2>
            <p className="mt-4 text-lg leading-8 text-muted max-md:text-base max-md:leading-7">
              The strongest pitch here is not “look how futuristic this is.” It is “stop running your company through chaos, context loss, and weak decisions.” This page frames MY AI CLAW as a premium execution system for serious founders.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {outcomeCards.map((card) => (
              <article key={card.title} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow">
                <h3 className="text-xl font-bold">{card.title}</h3>
                <p className="mt-3 leading-7 text-muted">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="inside" className="py-20 max-md:py-14">
        <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
          <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start">
            <div className="max-w-3xl">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-gold">What\'s inside the spawn</span>
              <h2 className="mt-3 text-4xl font-black tracking-[-0.04em] max-md:text-3xl">This is where founder intent becomes an execution engine.</h2>
            </div>
            <div className="max-w-xl text-sm leading-7 text-muted">
              Built for MY AI CLAW and I2C: score the idea, challenge the plan, map the work, define the owner, and move without losing control.
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featureCards.map((card) => (
              <article key={card.title} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow">
                <div className="inline-flex rounded-full border border-gold/30 bg-gold/10 px-3 py-2 text-[11px] font-black uppercase tracking-[0.18em] text-gold">
                  Core system
                </div>
                <h3 className="mt-4 text-xl font-bold">{card.title}</h3>
                <p className="mt-3 leading-7 text-muted">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 max-md:py-14">
        <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-8 xl:grid-cols-[.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-gold">Sales walkthrough block</span>
            <h3 className="mt-3 text-3xl font-black tracking-[-0.04em] max-md:text-2xl">Use this slot for the founder walkthrough, VSL, or product demo.</h3>
            <p className="mt-4 text-muted leading-7">The layout is already shaped for the trust-building media moment that explains the system, shows the flow, and makes the offer easier to buy.</p>
            <div className="mt-6 flex min-h-[320px] items-center justify-center rounded-[1.5rem] border border-dashed border-white/15 bg-slate-950/70 p-6 text-center text-sm text-muted">
              YouTube / hosted video embed area
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(240,201,106,.10),rgba(13,18,30,.86))] p-6 shadow-glow">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-gold">Why buyers will lean in</span>
            <h3 className="mt-3 text-3xl font-black tracking-[-0.04em] max-md:text-2xl">It feels like a premium system, not another random prompt bundle.</h3>
            <div className="mt-6 grid gap-4">
              {[
                'Executive command-center visual identity',
                'Strong founder-first authority language',
                'Security and approval boundaries baked into the positioning',
                'A clear promise: idea to execution without losing control',
              ].map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-slate-950/55 px-4 py-4 text-sm text-muted">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="offer" className="py-20 max-md:py-14">
        <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-8 xl:grid-cols-[.86fr_1.14fr]">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.2em] text-gold">Offer stack</span>
            <h2 className="mt-3 text-4xl font-black tracking-[-0.04em] max-md:text-3xl">A premium front end built to sell the MY AI CLAW vision cleanly.</h2>
            <p className="mt-4 text-lg leading-8 text-muted max-md:text-base max-md:leading-7">
              This example build gives the founder a quality sales experience first: premium shell, strong structure, believable copy, Stripe-ready CTA paths, and support pages that keep the offer feeling real.
            </p>
          </div>

          <div className="rounded-[2rem] border border-gold/25 bg-[linear-gradient(180deg,rgba(255,255,255,.08),rgba(255,255,255,.03))] p-7 shadow-glow">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-black uppercase tracking-[0.2em] text-gold">Example flagship page</div>
                <h3 className="mt-2 text-3xl font-black tracking-[-0.04em]">A Friendly Agent Spawn</h3>
              </div>
              <div className="rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-sm font-bold text-gold">Frontend ready</div>
            </div>

            <div className="mt-6 grid gap-3">
              {offerBullets.map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-slate-950/65 px-4 py-4 text-sm text-muted">{item}</div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3 max-md:flex-col">
              <button className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-gradient-to-r from-gold to-brand2 px-6 font-bold text-slate-950 shadow-glow" onClick={() => navigate(checkoutUrl)}>
                Get access to the delivery flow
              </button>
              <button className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 font-bold text-ink" onClick={() => navigate('/thank-you')}>
                Preview thank-you flow
              </button>
            </div>
            <p className="mt-4 text-sm text-muted">This flow is structured for Stripe and delivery wiring next, without pretending payments or fulfillment are live before they are.</p>
          </div>
        </div>
      </section>

      <section id="faq" className="py-20 max-md:py-14">
        <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
          <div className="max-w-3xl">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-gold">FAQ</span>
            <h2 className="mt-3 text-4xl font-black tracking-[-0.04em] max-md:text-3xl">Practical answers for a serious founder offer.</h2>
          </div>
          <div className="mt-8 grid gap-4">
            {faqs.map((item) => (
              <article key={item.q} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow">
                <h3 className="text-lg font-bold">{item.q}</h3>
                <p className="mt-3 leading-7 text-muted">{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 max-md:pb-16">
        <div className="mx-auto w-[min(1180px,calc(100%-32px))] rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(37,99,235,.18),rgba(8,17,31,.92))] p-8 shadow-glow max-md:p-6">
          <span className="text-xs font-black uppercase tracking-[0.2em] text-gold">Final close</span>
          <h2 className="mt-3 max-w-3xl text-4xl font-black tracking-[-0.04em] max-md:text-3xl">If the founder already has the vision, this page helps sell the system that turns it into movement.</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted max-md:text-base max-md:leading-7">
            Premium front end first. Stripe delivery and support routes next. Then the deeper MY AI CLAW automation can keep expanding behind a page that already looks like a serious offer.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 max-md:flex-col">
            <button className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-gradient-to-r from-gold to-brand2 px-6 font-bold text-slate-950 shadow-glow" onClick={() => navigate('/download')}>
              View download page
            </button>
            <button className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 font-bold text-ink" onClick={() => navigate('/contact')}>
              Open contact page
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}

function UtilityPage({ eyebrow, title, body, children, navigate }) {
  return (
    <main className="py-20 max-md:py-14">
      <div className="mx-auto w-[min(920px,calc(100%-32px))] rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow max-md:p-6">
        <span className="text-xs font-black uppercase tracking-[0.2em] text-gold">{eyebrow}</span>
        <h1 className="mt-3 text-4xl font-black tracking-[-0.04em] max-md:text-3xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-muted max-md:text-base max-md:leading-7">{body}</p>
        <div className="mt-8">{children}</div>
        <div className="mt-8 flex flex-wrap gap-3">
          <button className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 font-bold text-ink" onClick={() => navigate('/')}>
            Back to sales page
          </button>
          <button className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 font-bold text-ink" onClick={() => navigate('/download')}>
            Open download page
          </button>
        </div>
      </div>
    </main>
  )
}

function ThankYouPage({ navigate }) {
  return (
    <UtilityPage
      eyebrow="Thank you"
      title="Your purchase flow is ready for the next backend step."
      body="Use this as the thank-you destination after Stripe checkout. It can confirm the order, explain the next step, and route the buyer into delivery, onboarding, or support."
      navigate={navigate}
    >
      <div className="grid gap-4 md:grid-cols-3">
        {['Confirm payment', 'Route to download', 'Set support expectation'].map((item) => (
          <div key={item} className="rounded-3xl border border-white/10 bg-slate-950/65 p-5 text-sm text-muted">{item}</div>
        ))}
      </div>
    </UtilityPage>
  )
}

function DownloadPage({ navigate }) {
  return (
    <UtilityPage
      eyebrow="Download"
      title="Digital delivery center for the Stripe handoff."
      body="This page can hold the protected file delivery, onboarding link, vault access, or product instructions once the checkout and fulfillment layer is connected."
      navigate={navigate}
    >
      <div className="rounded-[1.5rem] border border-dashed border-gold/30 bg-gold/10 p-6 text-sm leading-7 text-muted">
        Delivery-center placeholder: replace this with the actual secure download link, member access path, license instructions, or onboarding checklist after Stripe fulfillment is wired.
      </div>
    </UtilityPage>
  )
}

function HelpPage({ navigate }) {
  return (
    <UtilityPage
      eyebrow="Help"
      title="Give buyers a calm support path instead of post-purchase confusion."
      body="Use this space for quick answers, onboarding help, access issues, and next steps. A serious offer feels more trustworthy when help is visible before people need it."
      navigate={navigate}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {['Access and login help', 'Billing and order questions', 'Implementation support', 'Founder contact path'].map((item) => (
          <div key={item} className="rounded-3xl border border-white/10 bg-slate-950/65 p-5 text-sm text-muted">{item}</div>
        ))}
      </div>
    </UtilityPage>
  )
}

function ContactPage({ navigate }) {
  return (
    <UtilityPage
      eyebrow="Contact"
      title="Contact page ready for founder support or sales follow-up."
      body="Keep the contact path simple and premium. This page currently uses the configured operational mailbox until the final branded support inbox is finalized."
      navigate={navigate}
    >
      <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/65 p-6">
        <div className="text-sm uppercase tracking-[0.2em] text-muted">Current contact placeholder</div>
        <a className="mt-2 inline-block text-xl font-bold text-gold" href={`mailto:${emailAddress}`}>
          {emailAddress}
        </a>
        <p className="mt-3 text-sm leading-7 text-muted">
          Planned upgrade: swap this for the final branded support/contact address once the project moves from example frontend into live customer routing.
        </p>
      </div>
    </UtilityPage>
  )
}

export default App
