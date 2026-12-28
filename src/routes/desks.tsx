import { Link, createFileRoute } from '@tanstack/react-router'

const DESKS: Array<{
  tag: string
  title: string
  body: string
  points: Array<string>
  cta: string
  to: '/tools' | '/store' | '/records'
}> = [
  {
    tag: '01 · Criminal',
    title: 'Criminal Desk',
    body: 'Charges, court dates, and the paper that decides them. Build the file before you build the argument.',
    points: [
      'Charging instrument and docket first',
      'Discovery, motions, and deadlines in order',
      'Every claim tied to a page in the record',
    ],
    cta: 'Open the tools',
    to: '/tools',
  },
  {
    tag: '02 · Parole',
    title: 'Parole Desk',
    body: 'Conditions, violations, and hearing packets. Know exactly what is alleged, what is proven, and what is missing.',
    points: [
      'Conditions and alleged violations side by side',
      'Hearing packet with a dated chronology',
      'Certificates and proof of compliance filed',
    ],
    cta: 'Open the tools',
    to: '/tools',
  },
  {
    tag: '03 · Civil',
    title: 'Civil Desk',
    body: 'Pleadings, service, and deadlines. A civil case is won on procedure and paper long before it is won on argument.',
    points: [
      'Complaint, answer, and service tracked',
      'Deadline calendar with proof of mailing',
      'Exhibits numbered and cross-referenced',
    ],
    cta: 'Get the workbooks',
    to: '/store',
  },
  {
    tag: '04 · War Room',
    title: 'War Room',
    body: 'When more than one front is moving at once, one chronology and one decision log keep the whole fight coherent.',
    points: [
      'One master chronology across every front',
      'Decision log: who decided, when, and why',
      'Next action, owner, and date — always named',
    ],
    cta: 'Open the tools',
    to: '/tools',
  },
  {
    tag: '05 · Institutional',
    title: 'Institutional Desk',
    body: 'Grievances, classification, and the inside paper trail. If it is not written down, it did not happen.',
    points: [
      'Grievance steps filed and receipts kept',
      'Classification and medical requests logged',
      'Names, dates, and badge numbers recorded',
    ],
    cta: 'Start with Records',
    to: '/records',
  },
  {
    tag: '06 · Money',
    title: 'Money Desk',
    body: 'Fines, fees, restitution, and support. Every dollar in and out gets a line, a date, and a receipt.',
    points: [
      'Court debt and restitution ledger',
      'Commissary and support tracked monthly',
      'Payment proof filed against each balance',
    ],
    cta: 'Browse the store',
    to: '/store',
  },
  {
    tag: '07 · Spine',
    title: 'The Spine',
    body: 'The record spine that holds every desk together: one index, one chronology, one place the truth lives.',
    points: [
      'Master index of every document held',
      'Source, date, and custodian for each item',
      'Nothing cited that cannot be produced',
    ],
    cta: 'Start with Records',
    to: '/records',
  },
]

const GUARDRAILS = [
  {
    tag: 'Quarantine',
    title: 'Quarantine the unverified',
    body: 'Rumors, screenshots without a source, and second-hand claims sit in quarantine until a document proves them. They never enter a filing, a letter, or a public post as fact.',
  },
  {
    tag: 'Guardrail',
    title: 'No filing from memory',
    body: 'Dates, names, and quotes come from the record in front of you — not from recollection. If the page cannot be produced, the claim does not get made.',
  },
  {
    tag: 'Guardrail',
    title: 'Redact before you share',
    body: 'Account numbers, addresses, medical detail, and anything that endangers a person gets redacted before a document leaves the desk. Share the proof, not the exposure.',
  },
]

export const Route = createFileRoute('/desks')({
  head: () => ({
    meta: [
      { title: 'Desks — Never Fold' },
      {
        name: 'description',
        content:
          'Seven Never Fold desks — criminal, parole, civil, war room, institutional, money, and the record spine. Start with the record.',
      },
    ],
  }),
  component: DesksPage,
})

function DesksPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="kick">Never Fold Desks · Seven desks, one record</p>
          <h1>START WITH THE RECORD.</h1>
          <p className="lede">
            Every fight runs through a desk, and every desk runs on paper.
            Pick the desk that matches the front you are on, build the file
            first, and let the record carry the argument.
          </p>
          <div className="hero-ctas">
            <Link className="btn solid" to="/tools">
              Start in Tools
            </Link>
            <Link className="btn ghost" to="/store">
              Browse the Store
            </Link>
          </div>
          <p className="note-strip">
            Guardrail: nothing leaves a desk until it can be tied to a page
            in the record. Unverified material stays in quarantine.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="kick">The desks</p>
              <h2>Seven desks. One spine.</h2>
            </div>
            <p>
              Criminal, parole, civil, war room, institutional, and money —
              all of them bolted to the same record spine, so a fact proven
              at one desk holds at every desk.
            </p>
          </div>
          <div className="grid">
            {DESKS.map((desk) => (
              <article className="card" key={desk.title}>
                <span className="card-tag">{desk.tag}</span>
                <h3>{desk.title}</h3>
                <p>{desk.body}</p>
                <ul>
                  {desk.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <Link className="card-cta" to={desk.to}>
                  {desk.cta} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="kick">Guardrails</p>
              <h2>Quarantine first. Publish last.</h2>
            </div>
            <p>
              The desks move fast because the rules are fixed. These
              guardrails keep a strong record from being poisoned by a weak
              claim.
            </p>
          </div>
          <div className="grid">
            {GUARDRAILS.map((rule) => (
              <article className="card" key={rule.title}>
                <span className="card-tag">{rule.tag}</span>
                <h3>{rule.title}</h3>
                <p>{rule.body}</p>
              </article>
            ))}
          </div>
          <p className="note-strip">
            The desks organize records and preparation. They are not a law
            firm and this page is not legal advice — a licensed attorney
            decides legal strategy.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="kick">Next step</p>
              <h2>Pick a desk. Open the file.</h2>
            </div>
            <p>
              Run the free tools first, then take the workbooks from the
              store when the desk needs deeper paper.
            </p>
          </div>
          <div className="hero-ctas">
            <Link className="btn solid" to="/tools">
              Open Tools
            </Link>
            <Link className="btn ghost" to="/store">
              Open the Store
            </Link>
            <Link className="btn ghost" to="/records">
              Start with Records
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
