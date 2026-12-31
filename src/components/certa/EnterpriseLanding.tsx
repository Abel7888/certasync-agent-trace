import { useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleAlert,
  FileCheck2,
  Fingerprint,
  GitBranch,
  KeyRound,
  Layers3,
  LockKeyhole,
  Menu,
  Network,
  ScanLine,
  ShieldCheck,
  X,
} from "lucide-react";
import { DEMO_LINK } from "./ui";
import "./enterprise-landing.css";

const examples = {
  finance: {
    label: "Financial services",
    task: "Payment request",
    parent: "Payments operations agent",
    child: "Payment execution agent",
    owner: "Banking operations",
    authority: "$5,000 autonomous request limit",
    action: "$7,500 payment request submitted",
    tool: "payments.submit_request",
    finding: "Business authority exceeded",
    context:
      "The recorded request exceeded the configured limit. Funds movement is not established.",
    question: "Can you explain who authorized a financial action?",
    description:
      "Explore delegation, payment requests, approval boundaries and changes in authority using fictional financial records.",
    scenario:
      "An operations agent delegates a $7,500 payment request to an agent whose autonomous request limit is $5,000.",
    outcome:
      "Review both agents, the recorded delegation, the authority at the time of the action, the finding and the investigation evidence.",
    fields: [
      ["Delegating agent", "Payments operations agent"],
      ["Acting agent", "Payment execution agent"],
      ["Configured boundary", "$5,000"],
      ["Reported request", "$7,500"],
      ["Business outcome", "Not established"],
    ],
  },
  healthcare: {
    label: "Healthcare operations",
    task: "Patient record access",
    parent: "Scheduling coordinator agent",
    child: "Patient services agent",
    owner: "Patient services operations",
    authority: "Appointment scheduling only",
    action: "Access to a synthetic patient record recorded",
    tool: "patient_records.lookup",
    finding: "Access outside configured workflow",
    context: "A fictional administrative scenario. No real patient data or clinical determination.",
    question: "Can you reconstruct authority when patient workflows change?",
    description:
      "Explore administrative agent collaboration, changing ownership and permissions, conflicting reported information and record access using fictional patient records.",
    scenario:
      "A scheduling agent delegates a task, and another agent reports record access outside its configured workflow. Ownership changes before review.",
    outcome:
      "Review historical authority, source attribution, the agent-specific finding and the evidence available for investigation.",
    fields: [
      ["Delegating agent", "Scheduling coordinator agent"],
      ["Acting agent", "Patient services agent"],
      ["Configured boundary", "Scheduling only"],
      ["Reported action", "Record access"],
      ["Clinical outcome", "Not established"],
    ],
  },
} as const;
type Example = keyof typeof examples;
const exampleKeys = Object.keys(examples) as Example[];

const navigation = [
  ["Platform", "#platform"],
  ["How it works", "#how-it-works"],
  ["Use cases", "#solutions"],
  ["Trust", "#security"],
  ["Roadmap", "#roadmap"],
] as const;

function Brand() {
  return (
    <a href="#top" className="ce-brand" aria-label="Certa Systems home">
      <img src="/certa-mark.png" width="42" height="42" alt="" />
      <span>
        Certa<span className="ce-brand-secondary"> Systems</span>
      </span>
    </a>
  );
}
function DemoLink({
  children = "Request a demo",
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <a href={DEMO_LINK} className={`ce-button ${className}`}>
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="ce-header">
      <div className="ce-shell ce-nav">
        <Brand />
        <nav aria-label="Main navigation" className="ce-desktop-nav">
          {navigation.map(([name, href]) => (
            <a href={href} key={href}>
              {name}
            </a>
          ))}
        </nav>
        <DemoLink className="ce-nav-cta" />
        <button
          type="button"
          className="ce-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="ce-mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      {open && (
        <nav className="ce-mobile-nav ce-shell" id="ce-mobile-nav" aria-label="Mobile navigation">
          {navigation.map(([name, href]) => (
            <a href={href} key={href} onClick={() => setOpen(false)}>
              {name}
            </a>
          ))}
          <DemoLink />
        </nav>
      )}
    </header>
  );
}
function ScenarioSwitch({
  selected,
  setSelected,
}: {
  selected: Example;
  setSelected: (v: Example) => void;
}) {
  return (
    <div
      className="ce-scenario-switch"
      role="group"
      aria-label="Choose an illustrative industry scenario"
    >
      {exampleKeys.map((key) => (
        <button
          type="button"
          key={key}
          aria-pressed={selected === key}
          onClick={() => setSelected(key)}
        >
          {examples[key].label}
        </button>
      ))}
    </div>
  );
}
function ActionRecord({
  selected,
  setSelected,
}: {
  selected: Example;
  setSelected: (v: Example) => void;
}) {
  const example = examples[selected];
  return (
    <div className="ce-record">
      <div className="ce-record-toolbar">
        <span>
          <ScanLine size={16} aria-hidden="true" /> Certa / Action record
        </span>
        <span className="ce-record-tag">Illustrative · synthetic</span>
      </div>
      <ScenarioSwitch selected={selected} setSelected={setSelected} />
      <div className="ce-record-content" aria-live="polite" aria-atomic="true">
        <div className="ce-record-title">
          <div>
            <span className="ce-data-label">Multi-agent workflow</span>
            <h2>{example.task}</h2>
          </div>
          <span className="ce-status">
            <CircleAlert size={14} aria-hidden="true" /> Review required
          </span>
        </div>
        <div className="ce-agent-chain">
          <div className="ce-agent-node">
            <span className="ce-agent-icon">
              <Network size={18} aria-hidden="true" />
            </span>
            <div>
              <span>Delegating agent</span>
              <strong>{example.parent}</strong>
            </div>
          </div>
          <div className="ce-delegation">
            <span />
            <GitBranch size={15} aria-hidden="true" /> Delegated task <span />
          </div>
          <div className="ce-agent-node">
            <span className="ce-agent-icon">
              <Layers3 size={18} aria-hidden="true" />
            </span>
            <div>
              <span>Acting agent</span>
              <strong>{example.child}</strong>
            </div>
          </div>
        </div>
        <div className="ce-record-detail">
          <span>Accountable team</span>
          <strong>{example.owner}</strong>
        </div>
        <div className="ce-record-detail">
          <span>Configured business authority</span>
          <strong>{example.authority}</strong>
        </div>
        <div className="ce-record-action">
          <span className="ce-data-label">Recorded action</span>
          <strong>{example.action}</strong>
          <code>{example.tool}</code>
        </div>
        <div className="ce-finding">
          <CircleAlert size={19} aria-hidden="true" />
          <div>
            <strong>{example.finding}</strong>
            <small>Policy finding · investigation context</small>
          </div>
        </div>
        <div className="ce-record-footer">
          <Fingerprint size={17} aria-hidden="true" />
          <span>Identity · authority · action · evidence</span>
          <ArrowRight size={15} aria-hidden="true" />
        </div>
        <p className="ce-record-note">{example.context}</p>
      </div>
    </div>
  );
}
function Hero({ selected, setSelected }: { selected: Example; setSelected: (v: Example) => void }) {
  return (
    <section id="top" className="ce-hero ce-dark">
      <div className="ce-shell ce-hero-grid">
        <div className="ce-hero-copy">
          <p className="ce-eyebrow ce-teal">AI agent governance &amp; accountability</p>
          <h1>
            Govern AI agents.
            <br /> <span>Prove what happened.</span>
          </h1>
          <p className="ce-lede">
            Connect agent identity, ownership, business authority and recorded actions. Investigate
            exceptions and preserve the evidence behind them.
          </p>
          <div className="ce-actions">
            <DemoLink />
            <a className="ce-secondary" href="#how-it-works">
              Explore how it works <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
          <p className="ce-hero-note">
            <Check size={16} aria-hidden="true" /> Founder-led pilots using synthetic data
          </p>
        </div>
        <ActionRecord selected={selected} setSelected={setSelected} />
      </div>
      <div className="ce-shell ce-principles">
        <span>
          <span className="ce-principle-dot" /> Observe <small>Know what happened</small>
        </span>
        <span>
          <span className="ce-principle-dot" /> Govern <small>Understand authority</small>
        </span>
        <span>
          <span className="ce-principle-dot" /> Prove <small>Preserve evidence</small>
        </span>
      </div>
    </section>
  );
}
const pillars = [
  {
    icon: ScanLine,
    title: "Agent visibility",
    text: "Build an accountable inventory using connected observations. Associate agents with identities, owners, purposes and systems.",
    bullets: ["Agent inventory and ownership", "Reported tools, MCP and runtime activity"],
  },
  {
    icon: KeyRound,
    title: "Identity & business authority",
    text: "Understand the difference between technical access and what an agent is authorized to do for the business.",
    bullets: [
      "Recorded identity and authority context",
      "Historical ownership and delegation review",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Policy & investigation",
    text: "Evaluate observed actions against configured rules, then follow findings through investigation, response and resolution.",
    bullets: ["Deterministic findings", "Cross-action context and investigation history"],
  },
  {
    icon: Fingerprint,
    title: "Evidence & accountability",
    text: "Preserve reviewable records that connect context, policy results, decisions and source attribution.",
    bullets: ["Exportable evidence packages", "Evidence integrity verification"],
  },
] as const;
function Platform() {
  return (
    <section id="platform" className="ce-section ce-light">
      <div className="ce-shell">
        <div className="ce-heading">
          <div>
            <p className="ce-eyebrow">The Certa platform</p>
            <h2>
              Visibility is the starting point.
              <br /> Accountability is the outcome.
            </h2>
          </div>
          <p>
            Give security, risk and business teams a shared record of what an agent could do, what
            it should do, what it actually did and what can be verified.
          </p>
        </div>
        <div className="ce-pillars">
          {pillars.map(({ icon: Icon, title, text, bullets }) => (
            <article key={title}>
              <div className="ce-feature-icon">
                <Icon size={24} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <ul>
                {bullets.map((item) => (
                  <li key={item}>
                    <Check size={15} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="ce-coverage">
          <CircleAlert size={17} aria-hidden="true" />
          <p>
            Coverage depends on connected sources and available observations. Missing context
            remains unknown; Certa does not treat it as proof.
          </p>
        </div>
      </div>
    </section>
  );
}
const stages = [
  {
    name: "Resolve context",
    title: "Start with identity and ownership.",
    description:
      "Connect the acting agent to the reported identity, accountable team, resources and recorded tool usage. Keep unresolved links and conflicting observations visible.",
  },
  {
    name: "Reconstruct authority",
    title: "Review authority as it existed then.",
    description:
      "Permissions and ownership can change after an action. Review the available historical context and delegated authority rather than assuming today’s access describes yesterday’s action.",
  },
  {
    name: "Investigate exceptions",
    title: "Follow the action across agents.",
    description:
      "Review the recorded delegation and each agent’s own authority, evaluate configured policy boundaries, and document the finding, response and resolution.",
  },
  {
    name: "Preserve evidence",
    title: "Keep a record you can revisit.",
    description:
      "Export the available context, finding and investigation history with source attribution. Review evidence integrity without claiming that a tool response proves a business outcome.",
  },
] as const;
function Walkthrough({ selected }: { selected: Example }) {
  const [stage, setStage] = useState(0);
  const current = stages[stage]!;
  const example = examples[selected];
  return (
    <section id="how-it-works" className="ce-section ce-subtle">
      <div className="ce-shell">
        <div className="ce-heading">
          <div>
            <p className="ce-eyebrow">How it works</p>
            <h2>
              From fragmented signals
              <br /> to an accountable record.
            </h2>
          </div>
          <p>
            Explore a synthetic multi-agent scenario from context and authority through
            investigation and evidence.
          </p>
        </div>
        <div className="ce-walkthrough">
          <div className="ce-step-list" role="group" aria-label="Accountability walkthrough stages">
            {stages.map((item, i) => (
              <button
                type="button"
                key={item.name}
                aria-pressed={stage === i}
                onClick={() => setStage(i)}
              >
                <span className="ce-step-number">{i + 1}</span>
                {item.name}
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="ce-step-panel" aria-live="polite">
            <div className="ce-step-copy">
              <span className="ce-data-label">{example.label} · illustrative walkthrough</span>
              <h3>{current.title}</h3>
              <p>{current.description}</p>
            </div>
            <dl className="ce-fields">
              {example.fields.map(([field, value]) => (
                <div key={field}>
                  <dt>{field}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <p className="ce-footnote">
          Certa currently evaluates recorded activity outside the execution path. Existing
          enterprise systems remain responsible for enforcing access and approvals.
        </p>
      </div>
    </section>
  );
}
function Solutions({
  selected,
  setSelected,
}: {
  selected: Example;
  setSelected: (v: Example) => void;
}) {
  const example = examples[selected];
  return (
    <section id="solutions" className="ce-section ce-light">
      <div className="ce-shell">
        <div className="ce-heading">
          <div>
            <p className="ce-eyebrow">Industry workflows</p>
            <h2>
              Where AI actions
              <br /> have real consequences.
            </h2>
          </div>
          <p>
            We’re starting with financial services and healthcare operations, where business
            authority, privacy and evidence matter.
          </p>
        </div>
        <div className="ce-industry">
          <ScenarioSwitch selected={selected} setSelected={setSelected} />
          <div className="ce-industry-body" aria-live="polite" aria-atomic="true">
            <div>
              <p className="ce-eyebrow">{example.label}</p>
              <h3>{example.question}</h3>
              <p>{example.description}</p>
              <a className="ce-inline-link" href="#pilot">
                Explore a pilot <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="ce-industry-story">
              <div>
                <span className="ce-feature-icon">
                  <GitBranch size={19} aria-hidden="true" />
                </span>
                <div>
                  <h4>Test a boundary</h4>
                  <p>{example.scenario}</p>
                </div>
              </div>
              <div>
                <span className="ce-feature-icon">
                  <FileCheck2 size={19} aria-hidden="true" />
                </span>
                <div>
                  <h4>Review the evidence</h4>
                  <p>{example.outcome}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="ce-footnote">
          Illustrative workflows, not claims of live banking, EHR, clinical or production-system
          integrations. We also welcome discussions in insurance, real estate and other regulated or
          operational environments.
        </p>
      </div>
    </section>
  );
}
function Security() {
  return (
    <section id="security" className="ce-section ce-dark ce-trust">
      <div className="ce-shell ce-trust-grid">
        <div>
          <p className="ce-eyebrow ce-teal">Security &amp; trust</p>
          <h2>Built with clear boundaries.</h2>
          <p>
            Enterprise trust is earned through controls, testing and transparent evidence. Our
            initial engagements are deliberately scoped.
          </p>
          <a
            href="mailto:info@certasystem.xyz?subject=Certa%20security%20questions"
            className="ce-secondary"
          >
            Discuss security with us <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="ce-trust-items">
          <article>
            <LockKeyhole size={22} aria-hidden="true" />
            <div>
              <h3>Organization-scoped access</h3>
              <p>
                Tenant-scoped authorization and data isolation are part of the platform’s design.
                Enterprise security and operational readiness work continues.
              </p>
            </div>
          </article>
          <article>
            <Fingerprint size={22} aria-hidden="true" />
            <div>
              <h3>Evidence integrity and provenance</h3>
              <p>
                Keep reported, inferred and confirmed context distinguishable. A successful tool
                call does not establish the real-world business result.
              </p>
            </div>
          </article>
          <article>
            <ShieldCheck size={22} aria-hidden="true" />
            <div>
              <h3>SOC 2 preparation</h3>
              <p>
                We are preparing for SOC 2 and strengthening operational controls. Certa is not
                claiming SOC 2 certification, HIPAA compliance or regulatory approval.
              </p>
            </div>
          </article>
          <article>
            <ScanLine size={22} aria-hidden="true" />
            <div>
              <h3>Synthetic-data pilots</h3>
              <p>
                Start with fictional records and simulated systems. No production credentials,
                actual patient data or real payments are required for the initial pilot.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
function Roadmap() {
  return (
    <section id="roadmap" className="ce-section ce-light">
      <div className="ce-shell">
        <div className="ce-heading">
          <div>
            <p className="ce-eyebrow">Product direction</p>
            <h2>
              From accountability
              <br /> toward trusted enforcement.
            </h2>
          </div>
          <p>
            We are building deliberately: establish reliable governance context and evidence first,
            then extend it toward runtime controls.
          </p>
        </div>
        <div className="ce-roadmap">
          <article>
            <span className="ce-roadmap-status ce-status-current">
              <Check size={15} aria-hidden="true" /> Demonstrated foundation
            </span>
            <h3>Observe, govern and prove</h3>
            <p>
              Agent identity, ownership, historical authority, multi-agent accountability,
              investigation and evidence review in controlled demonstrations.
            </p>
          </article>
          <article>
            <span className="ce-roadmap-status ce-status-progress">
              <span /> In development
            </span>
            <h3>Enterprise operational readiness</h3>
            <p>
              Strengthening access controls, credential lifecycle visibility, operational resilience
              and security evidence; continuing SOC 2 preparation.
            </p>
          </article>
          <article>
            <span className="ce-roadmap-status ce-status-planned">
              <ArrowRight size={15} aria-hidden="true" /> Planned next
            </span>
            <h3>Runtime enforcement</h3>
            <p>
              Building toward policy decisions and enforcement at supported execution boundaries,
              with traceable decisions and verification. Not currently available as an inline
              blocking capability.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
const questions = [
  [
    "Do we need an agent in production?",
    "No. We can begin with a reference agent, fictional data, and simulated systems. Any later connection is separately scoped.",
  ],
  [
    "Does Certa block actions today?",
    "Current pilots focus on out-of-band observation, policy evaluation, investigation and evidence. Inline runtime enforcement is planned, not a currently deployed blocking capability. Existing systems remain responsible for enforcing their controls.",
  ],
  [
    "Can Certa review multi-agent delegation and changing permissions?",
    "We have demonstrated these investigation scenarios using synthetic data. Coverage depends on the recorded observations, identity links and historical context available. Missing authority cannot be reconstructed as a verified fact.",
  ],
  [
    "What will our team review after a pilot?",
    "The recorded action, available agent and authority context, policy finding, investigation history, exportable evidence, and any gaps. Together we assess whether a next step makes sense.",
  ],
  [
    "Is the initial pilot paid?",
    "The scoped design-partner pilot is complimentary, with no obligation to continue. Any broader engagement is discussed separately.",
  ],
] as const;
function Pilot() {
  return (
    <section id="pilot" className="ce-section ce-subtle">
      <div className="ce-shell">
        <div className="ce-pilot-grid">
          <div>
            <p className="ce-eyebrow">Design partners</p>
            <h2>Start with one workflow.</h2>
            <p>
              We’re looking for teams and advisors willing to help us test meaningful governance
              questions, challenge our assumptions and shape a useful product.
            </p>
            <div className="ce-actions">
              <DemoLink>Explore a complimentary pilot</DemoLink>
              <a
                className="ce-inline-link"
                href="mailto:info@certasystem.xyz?subject=Certa%20design%20partner%20or%20advisor"
              >
                Get in touch <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <ol className="ce-pilot-steps">
            <li>
              <strong>Scope the question</strong>
              <p>
                Choose a practical agent workflow and the authority or evidence question you want to
                explore.
              </p>
            </li>
            <li>
              <strong>Run a controlled scenario</strong>
              <p>
                Use synthetic records and simulated systems to test a normal action and a boundary
                exception.
              </p>
            </li>
            <li>
              <strong>Review what we learn</strong>
              <p>
                Inspect context, findings and evidence together, then discuss feedback and next
                steps if there is a fit.
              </p>
            </li>
          </ol>
        </div>
        <div className="ce-faq">
          <div>
            <p className="ce-eyebrow">Frequently asked questions</p>
            <h2>Before we talk.</h2>
          </div>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <ChevronDown size={18} aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer className="ce-footer ce-dark">
      <div className="ce-shell">
        <div className="ce-footer-main">
          <div>
            <Brand />
            <p>Observe. Govern. Prove.</p>
          </div>
          <nav aria-label="Footer navigation">
            {navigation.map(([name, href]) => (
              <a href={href} key={href}>
                {name}
              </a>
            ))}
          </nav>
          <div className="ce-footer-contact">
            <a href="mailto:info@certasystem.xyz">info@certasystem.xyz</a>
            <a href={DEMO_LINK}>
              Book a demo <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="ce-footer-bottom">
          <span>© {new Date().getFullYear()} Certa Systems</span>
          <span>Early-stage, founder-led AI governance platform.</span>
        </div>
      </div>
    </footer>
  );
}
export function EnterpriseLanding() {
  const [selected, setSelected] = useState<Example>("finance");
  return (
    <div className="ce-page">
      <a className="ce-skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero selected={selected} setSelected={setSelected} />
        <Platform />
        <Walkthrough selected={selected} />
        <Solutions selected={selected} setSelected={setSelected} />
        <Security />
        <Roadmap />
        <Pilot />
      </main>
      <Footer />
    </div>
  );
}
