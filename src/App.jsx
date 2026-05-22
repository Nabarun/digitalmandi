import './App.css'

const phases = [
  { name: 'Society acquisition', progress: 84, status: 'Pilot-ready' },
  { name: 'Farmer onboarding', progress: 61, status: 'In progress' },
  { name: 'Ops + fulfillment', progress: 73, status: 'Structured' },
  { name: 'Customer CRM', progress: 46, status: 'Needs workflows' },
]

const agents = [
  {
    name: 'Product Strategist Agent',
    role: 'Core leadership',
    progress: 92,
    state: 'Done',
    summary: 'PRD, phase rules, and product principles established.',
  },
  {
    name: 'Growth & GTM Agent',
    role: 'Core leadership',
    progress: 74,
    state: 'Active',
    summary: 'Society-first acquisition plan and messaging themes defined.',
  },
  {
    name: 'UX Engineer Agent',
    role: 'Product and build',
    progress: 58,
    state: 'Active',
    summary: 'Resident, farmer, and society flows mapped for a lightweight MVP.',
  },
  {
    name: 'Frontend / App Engineer Agent',
    role: 'Product and build',
    progress: 28,
    state: 'Building',
    summary: 'Fresh DigitalMandi dashboard scaffold started from the validated concept.',
  },
  {
    name: 'Backend Engineer Agent',
    role: 'Product and build',
    progress: 18,
    state: 'Queued',
    summary: 'Deferred until manual ops pain proves what must be automated.',
  },
  {
    name: 'Operations & Fulfillment Agent',
    role: 'Operations',
    progress: 67,
    state: 'Active',
    summary: 'Batching, pooled deliveries, and society-day logic defined.',
  },
  {
    name: 'Farmer Ops Agent',
    role: 'Operations',
    progress: 63,
    state: 'Active',
    summary: 'Morning harvest intake and listing reliability workflow designed.',
  },
  {
    name: 'Customer Support & CRM Agent',
    role: 'Operations',
    progress: 41,
    state: 'Needs setup',
    summary: 'Repeat order nudges and complaint loops are outlined but not implemented.',
  },
  {
    name: 'Finance & Payments Ops Agent',
    role: 'Operations',
    progress: 33,
    state: 'Needs setup',
    summary: 'UPI-first reconciliation and payout controls identified, not built.',
  },
  {
    name: 'Analytics & BI Agent',
    role: 'Growth support',
    progress: 54,
    state: 'Active',
    summary: 'North-star metrics and Phase 1 scorecard are defined.',
  },
  {
    name: 'Content & Storytelling Agent',
    role: 'Growth support',
    progress: 49,
    state: 'Active',
    summary: 'Farmer stories and freshness trust assets planned for society channels.',
  },
  {
    name: 'Partnerships & Integrations Agent',
    role: 'Growth support',
    progress: 52,
    state: 'Active',
    summary: 'MyGate / NoBrokerHood style integration direction documented.',
  },
  {
    name: 'Pricing & Basket Design Agent',
    role: 'Growth support',
    progress: 57,
    state: 'Active',
    summary: '₹199–₹299 weekly basket hypothesis and limited-choice logic set.',
  },
  {
    name: 'Demand Forecasting Agent',
    role: 'Later intelligence',
    progress: 6,
    state: 'Not started',
    summary: 'Explicitly postponed until clean historical demand data exists.',
  },
]

const societyPipeline = [
  { society: 'Green Heights', residents: 240, status: 'Pilot target', channel: 'RWA + WhatsApp' },
  { society: 'Palm Residency', residents: 180, status: 'Warm intro', channel: 'Society admin' },
  { society: 'Lakeview Towers', residents: 320, status: 'Future batch', channel: 'Champion-led' },
]

const baskets = [
  { name: 'Weekly Essentials', price: '₹249', mix: 'Tomato, onion, coriander, spinach, seasonal item' },
  { name: 'Family Fresh Box', price: '₹299', mix: '6–7 items, apartment-friendly recurring basket' },
  { name: 'Fruit Flash Drop', price: 'Pre-order', mix: 'Mangoes / strawberries / seasonal limited drops' },
]

function StatCard({ label, value, hint }) {
  return (
    <div className="stat-card">
      <span className="stat-label">{label}</span>
      <strong>{value}</strong>
      <span className="stat-hint">{hint}</span>
    </div>
  )
}

function ProgressBar({ value }) {
  return (
    <div className="progress-track" aria-hidden="true">
      <div className="progress-fill" style={{ width: `${value}%` }} />
    </div>
  )
}

function App() {
  const avgProgress = Math.round(
    agents.reduce((sum, agent) => sum + agent.progress, 0) / agents.length,
  )
  const doneCount = agents.filter((agent) => agent.state === 'Done').length
  const notStartedCount = agents.filter((agent) => agent.progress < 10).length
  const roleGroups = new Set(agents.map((agent) => agent.role)).size

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <div>
          <span className="eyebrow">DigitalMandi operating dashboard</span>
          <h1>DigitalMandi society commerce control surface</h1>
          <p className="hero-copy">
            A working v1 dashboard for the India-first society commerce model:
            demand aggregation first, lightweight software second, intelligence later.
          </p>
        </div>
        <div className="hero-note">
          <span className="note-label">Current stance</span>
          <strong>Phase 1 validated in docs, DigitalMandi app rebuild now underway</strong>
          <p>
            Manual WhatsApp + forms operations remain the source-of-truth model.
            This dashboard turns that strategy into something visible and extensible.
          </p>
        </div>
      </section>

      <section className="stats-grid">
        <StatCard label="Agents" value={agents.length} hint="Cross-functional operating model" />
        <StatCard label="Avg progress" value={`${avgProgress}%`} hint="Concept → runnable product transition" />
        <StatCard label="Done" value={doneCount} hint="Foundational strategy work complete" />
        <StatCard label="Not started" value={notStartedCount} hint="Intentionally deferred capability" />
        <StatCard label="Role groups" value={roleGroups} hint="Leadership, build, ops, growth, intelligence" />
      </section>

      <section className="content-grid">
        <div className="panel panel-large">
          <div className="panel-header">
            <div>
              <span className="panel-kicker">Execution map</span>
              <h2>Agent progress overview</h2>
            </div>
            <span className="badge">Reconstructed from workspace docs</span>
          </div>
          <div className="agent-list">
            {agents.map((agent) => (
              <article key={agent.name} className="agent-card">
                <div className="agent-topline">
                  <div>
                    <h3>{agent.name}</h3>
                    <p>{agent.role}</p>
                  </div>
                  <span className={`state-pill state-${agent.state.toLowerCase().replace(/\s+/g, '-')}`}>
                    {agent.state}
                  </span>
                </div>
                <ProgressBar value={agent.progress} />
                <div className="agent-meta">
                  <strong>{agent.progress}%</strong>
                  <span>{agent.summary}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="stack">
          <section className="panel">
            <div className="panel-header compact">
              <div>
                <span className="panel-kicker">Phase checkpoints</span>
                <h2>What is moving</h2>
              </div>
            </div>
            <div className="mini-list">
              {phases.map((phase) => (
                <div key={phase.name} className="mini-item">
                  <div className="mini-head">
                    <strong>{phase.name}</strong>
                    <span>{phase.status}</span>
                  </div>
                  <ProgressBar value={phase.progress} />
                </div>
              ))}
            </div>
          </section>

          <section className="panel">
            <div className="panel-header compact">
              <div>
                <span className="panel-kicker">Society pipeline</span>
                <h2>Hyperlocal rollout</h2>
              </div>
            </div>
            <div className="table-like">
              {societyPipeline.map((row) => (
                <div key={row.society} className="table-row">
                  <div>
                    <strong>{row.society}</strong>
                    <span>{row.channel}</span>
                  </div>
                  <div>
                    <strong>{row.residents}</strong>
                    <span>Residents</span>
                  </div>
                  <div>
                    <strong>{row.status}</strong>
                    <span>Status</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="panel">
            <div className="panel-header compact">
              <div>
                <span className="panel-kicker">Basket strategy</span>
                <h2>Monetization tests</h2>
              </div>
            </div>
            <div className="basket-list">
              {baskets.map((basket) => (
                <article key={basket.name} className="basket-card">
                  <div className="basket-topline">
                    <strong>{basket.name}</strong>
                    <span>{basket.price}</span>
                  </div>
                  <p>{basket.mix}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  )
}

export default App
