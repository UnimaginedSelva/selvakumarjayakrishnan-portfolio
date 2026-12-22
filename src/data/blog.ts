export interface BlogPost {
  id: string
  title: string
  subtitle: string
  framework: string
  /** Amber pill shown on the card and post detail. For a Framework-lane post, use the
   *  specific framework name (e.g. 'OPERATE™', 'OPERATE™ + TRUST™', 'All 8 Frameworks').
   *  For a Trend-lane post, use 'Industry Trends'. For a future Bite-lane post, use
   *  'Quick Take'. This is the site's 3-lane category signal — keep it out of sync with
   *  the actual post type and the card silently mislabels itself (caught 28 Jul 2026 on
   *  the AI Boom/Bubble post, which had been left as 'Real-World Application'). */
  frameworkTag: string
  series: string
  date: string
  readTime: string
  summary: string
  content: string
  linkedInUrl: string
  tags: string[]
  carouselUrl?: string
  carouselSlides?: string[]
  carouselPdfUrl?: string
}

export const blogPosts: BlogPost[] = [
  {
    id: 'ai-trust-gap-travel-tech',
    title: "The AI Trust Gap: Why Travel Tech's Transformation Isn't a Technology Problem",
    subtitle: "One OTA cut support costs 40-60% with autonomous AI agents. Fewer than 1 in 10 travelers trust AI to book on their behalf. The gap between the two is a change architecture problem, not a technology one.",
    framework: 'OPERATE™ + TRUST™',
    frameworkTag: 'OPERATE™ + TRUST™',
    series: 'Real-World Application of the 8 Frameworks',
    date: '2026-06-30',
    readTime: '9 min',
    summary: "One OTA cut support costs 40-60% with autonomous AI agents. Fewer than 1 in 10 travelers trust AI to book on their behalf. The gap between the two is a change architecture problem, not a technology one.",
    content: `In 2026, a leading global OTA runs AI agents that autonomously handle tens of thousands of complex customer interactions daily, verifying front desk hours, confirming changes directly against a hotel's live PMS, and dispatching confirmations, without a human in the loop.

The result: a 40% to 60% reduction in support costs for automated tiers, and a 73% increase in partner satisfaction during early trials.

And yet, by most measures, fewer than 1 in 10 travelers say they'd trust an AI platform to complete a booking entirely on their own, with a majority explicitly stating they would not trust an AI assistant to buy or book on their behalf.

The technology works. The trust doesn't exist yet. That gap is not a technology challenge. It's a change architecture problem, and it shows up on both sides of the transaction: the traveler-facing side, and the far less visible, federated supplier network underneath it.

![The AI Trust Gap: how the OPERATE™ and TRUST™ frameworks bridge the divide between AI efficiency and traveler trust](/P15_Image.jpg)

## The Industry Is Shifting from Human-in-the-Loop to Human-on-the-Loop

The legacy approach to AI integration is Human-in-the-Loop, or HITL: the AI drafts a response or action, a human reviews and approves it, then it executes. In an agentic era, that model becomes the bottleneck. It negates the entire speed and scale advantage of the technology, and it produces prompt fatigue, humans manually approving the same category of routine action a thousand times a day.

The shift underway is toward Human-on-the-Loop, or HOTL: the AI operates autonomously within explicit, programmatic guardrails, and humans move from clicking "approve" on every action to strategic oversight of exceptions.

This isn't a governance downgrade. Done properly, it's the opposite. It requires:

- **Algorithmic Guardrails**: hard-coded authority thresholds. An AI agent might be authorized to autonomously execute refunds or reallocate a marketing budget up to a defined daily limit, with anything above that threshold escalating automatically.
- **Decision Summaries**: before executing a bounded action, the system surfaces a clear summary of its logic chain, so the shift from approval to oversight doesn't also mean a loss of auditability.
- **Post-Action Review**: the human role moves from reviewing 1,000 routine tickets to a focused review of the small number of anomalous decisions the system itself flagged as uncertain.

This is exactly what OPERATE™'s **Responsible AI Governance** stage is built to formalize: not blanket restriction, and not blanket autonomy, but explicit, tiered decision rights that scale with risk.

## The Demand-Side Trust Problem: Building the Flywheel

Trust in autonomous travel booking isn't declared into existence. It's built, one bounded, verifiable success at a time, a pattern researchers call the **Trust Flywheel**.

Consider corporate travel management. An AI agent reads an employee's calendar, cross-references company travel policy, checks for scheduling conflicts, and proactively books compliant flights and accommodations. Initially, compliance managers scrutinize every selection heavily. But as the system consistently returns optimal, policy-compliant options, human oversight naturally decreases, not because trust was mandated, but because it was earned through observed, repeated evidence.

This compounds: employees stop searching for off-channel alternatives, compliance improves organically, and the organization gains the psychological safety to expand the system's autonomous scope further. That's OPERATE™'s **Trust Engineering** stage in action, evidence over declaration.

The internal workforce shift required to sustain this is significant too. Rather than eliminating human roles, leading organizations are upskilling policy-enforcement staff into "AI Auditors," professionals who oversee logic chains, data provenance, and the ethical boundaries of the models rather than manually cross-referencing every routine decision. Where this has been implemented well, it's shown to increase time spent on high-value work by 65% and lift employee satisfaction by 49%, a workforce redesign, not a workforce reduction.

## The Supply-Side Trust Problem: A Federated Network You Cannot Mandate

The traveler-facing trust gap is only half the story. Underneath it sits a structurally harder problem: getting an entire federated network of independent suppliers, hotels, airlines, regional operators, to become machine-readable at all.

The numbers here are stark. 63.4% of independent hotel bookings now flow through OTAs, not because OTAs are better, but because roughly 38% of independent hotel deployments still run on-premises, legacy Property Management Systems that simply cannot be parsed by an AI agent. Independent operators lose the equivalent of one to two full workdays a week just reconciling data across disconnected systems.

Resistance here isn't ignorance of the technology. It's a rational, protective response to two real fears:

- **"Second OTA" paranoia**: after two decades of watching OTAs extract commission and control the guest relationship, independent operators reasonably fear that handing structured data to an AI platform just trains the next intermediary that will eventually own their direct bookings too
- **The capture problem**: for a 30-room property, the operational knowledge an AI needs often exists only in the general manager's head or a physical logbook, not because the owner resists AI, but because there's nothing structured yet to feed it

A central technology platform has zero authoritative mandate over these independent nodes. It cannot simply decree adoption. This is precisely the terrain OPERATE™'s **Ecosystem Co-Creation** stage and TRUST™'s **Terrain & Compliance Architecture** stage are designed to map before any technology gets pushed downstream, understanding the regulatory, commercial, and psychological terrain of the network, not just its technical readiness.

The evidence-based fix combines two forms of power deliberately, never coercive mandate alone: **Legitimate Power**, the platform contractually and transparently protecting a supplier's first-party data, directly defusing the Second OTA fear, paired with **Expert Power**, providing integration support and market insight the independent supplier could never build alone. Research into B2B power dynamics confirms this: sustained reliance on coercive power buys short-term compliance but erodes long-term satisfaction and collaborative innovation, while pairing Legitimate and Expert Power sustains genuine, lasting collaboration, even across networks the central platform doesn't control.

## Proof It Works: Small Deployment, Real Numbers

A hotel group called Regiohotel deployed a voice-based AI agent through a hospitality PMS's MCP server to handle incoming reception calls, autonomously checking live rates and managing reservations in real time. Within three months, that single agent was handling 30% of the group's phone-based business.

That's not a pilot. That's an onboarded collaborator earning expanded scope through demonstrated, evidenced performance, exactly the Trust Flywheel in action, at the property level.

## Why TRUST™ Applies Here, Beyond Financial Services

TRUST™ was built as a 5-stage playbook for FSI digital adoption, but its foundational principle transfers directly: **in any high-stakes environment, trust is not a feature bolted on top. It is a structural principle.**

**Terrain & Compliance Architecture** maps the regulatory and legacy-system reality before any rollout begins, in travel, that means understanding EDIFACT-bound Passenger Service Systems and fragmented NDC implementations the same way TRUST™ maps COBOL-dependent banking cores. **Scale with Trust** insists on earning adoption before automating decisions, the same shadow-mode, evidence-first sequencing that built the Trust Flywheel above.

## The Governance Boundary

OPERATE™ governs the human-AI boundary. TRUST™ governs what has to be true structurally beneath that boundary before it can hold any weight at all.

On the demand side, that boundary is the shift from approving every action to overseeing exceptions. On the supply side, it's replacing mandate with earned, mutual commercial alignment across a network no single organization controls.

Get the boundary right, and the AI can genuinely operate on the loop. Get it wrong, and no amount of technical capability closes the trust gap.

**AI makes decisions. Humans own outcomes.**

*This is part of an ongoing series applying practitioner change management frameworks to real-world technology problems. Read more in the [Framework Library] or explore the full [OPERATE™ Framework Playbook] and [TRUST™ Framework Playbook].*`,
    linkedInUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7477556522126835712/',
    tags: ['Real-World Application', 'OPERATE™', 'TRUST™', 'Travel Tech', 'AI Governance'],
  },
  {
    id: 'healthcare-gcs-adkar-transform',
    title: 'The 40-Field Screen: Why Healthcare Change Management Can\'t Just Bolt AI On',
    subtitle: "A Clinical Application Specialist juggles diagnostic physics, a panicked technician, and a CAPA trigger in the same call. ADKAR diagnoses the gap. TRANSFORM™ builds the boundary that keeps it from forming.",
    framework: 'TRANSFORM™',
    frameworkTag: 'TRANSFORM™',
    series: 'Real-World Application of the 8 Frameworks',
    date: '2026-06-30',
    readTime: '8 min',
    summary: "A Clinical Application Specialist juggles diagnostic physics, a panicked technician, and a CAPA trigger in the same call. ADKAR diagnoses the gap. TRANSFORM™ builds the boundary that keeps it from forming.",
    content: `A centralized Global Customer Support hub goes live. New CRM. New workflows. The go-live happens on schedule, on budget, with executive sponsorship intact.

Six months later, agents are bypassing mandatory fields, writing generic case notes, and quietly reverting to spreadsheets and email chains to get through the day.

The program team calls it an adoption problem.

It's a design problem. And in MedTech, Diagnostics, and Pharmaceutical customer support, the difference between those two diagnoses can be measured in regulatory fines, delayed diagnoses, and, in the worst cases, patient harm.

## What's Actually Happening on the Contact Center Floor

Picture a Tier-2 Clinical Application Specialist, often a registered nurse, pharmacist, or trained field service engineer, picking up an escalation on a malfunctioning clinical analyzer.

In the space of one call, they have to:

- Hold the diagnostic physics of the equipment in their head well enough to guide a panicked lab technician through a fix
- Screen the interaction against a regulatory triage checklist: does this meet the definition of a complaint under 21 CFR 820.198? Did it cause or contribute to an adverse event? Could it trigger a CAPA under 820.100?
- Navigate a CRM interface with roughly 20 mandatory fields, designed for generic IT service management, not medical device quality management
- Do all of this while a laboratory's cardiac troponin or procalcitonin testing capability sits offline, with every minute of delay carrying real clinical consequence

![One agent, one call: four jobs running simultaneously in one human brain: technical troubleshooting, regulatory compliance, MDR screening, and patient safety risk](/P16_Image.jpg)

That's not a job. That's a human brain running three specialized roles simultaneously, with zero room for the concurrent technical, emotional, and administrative load to overflow.

When cognitive load exceeds capacity, people don't become careless. They default to whatever they can actually sustain. They bypass fields. They write vague notes. They stop flagging the AI's prompts. Not out of negligence, out of biology.

## Why ADKAR Alone Doesn't Solve This

ADKAR would correctly diagnose this as a Knowledge or Ability gap. That diagnosis isn't wrong. It's just incomplete.

ADKAR tells you *whether a person is ready to change*. It doesn't tell you *whether the conditions you've designed make that readiness sustainable*. In a role where the regulatory stakes are this high and the cognitive floor is this crowded, individual readiness alone can't compensate for a system that was never architected for the humans operating it.

This is where TRANSFORM™, a 9-stage practitioner playbook, functions as a supplementary execution layer for how ADKAR gets applied at enterprise scale. ADKAR isolates the individual adoption barrier. TRANSFORM builds the organizational scaffolding that determines whether that barrier ever forms in the first place.

**ADKAR asks: is this person ready to change? TRANSFORM asks: have we designed conditions where change is actually possible?**

## Three Stages That Matter Most in Healthcare GCS

### Terrain Assessment: Map the Cognitive Load Before You Choose the Technology

Most healthcare GCS transformations start with a platform decision, a new CRM, a new eQMS module, and treat organizational readiness as a rollout afterthought. Terrain Assessment reverses that order: rigorous change impact analysis and stakeholder mapping happen *before* tool selection.

In this context, that means mapping the actual cognitive terrain a Clinical Application Specialist operates in before choosing an interface. The research is unambiguous on what happens when this step is skipped: FDA 483 observations and warning letters consistently cite failures at exactly this intersection, agents closing service tickets without evaluating them as potential complaints, replacing hardware without investigating root cause, because the system architecture never accounted for the concurrent regulatory and clinical burden they were carrying.

The deeper failure often isn't the CRM itself. It's the platform strategy underneath it. Enterprise IT frequently mandates a single, unified "Single-Org" architecture across every regional hub to simplify administration and standardize reporting. But when a Warsaw-based EMEA hub runs on the same instance as a North American one, GDPR data residency requirements force heavy field-level encryption, which breaks native search. Agents can no longer look up a patient by partial phone number. First Call Resolution degrades. The system built to unify data instead fragments the user experience, precisely because the terrain, regional regulatory reality, was never assessed before the architecture was locked in.

### Adoption Design: Build Around the Constraint, Not Around the Ideal Workflow

Adoption Design uses the ADKAR lens to build role-specific enablement, but the "role" here isn't generic. It's a Clinical Application Specialist juggling regulatory triage and diagnostic troubleshooting in real time, under pharmacovigilance rules where the clock starts the moment a potential adverse event is mentioned, however casually, in an otherwise routine call.

That "Day Zero" compliance clock is unforgiving: serious, unexpected adverse reactions often require internal routing to the safety database within 24 hours and external reporting to regulators within 15 calendar days. If an AI triage system reads an email containing adverse-event language on a Friday night and doesn't route it until Monday morning, the compliance clock has already been violated, regardless of how sophisticated the model was.

Adoption Design built for this reality means enablement tracks that are scenario-based and regulation-anchored from day one, not generic CRM training followed by a compliance addendum. It means designing the interface so that AE and CAPA screening happens as a natural extension of the troubleshooting conversation, not as a bolted-on 20-field form that inflates Average Handle Time and gets abandoned under pressure.

### Outcomes Governance: Human Validation Stays the Circuit Breaker

As predictive maintenance and NLP-driven triage get layered into GCS operations, Outcomes Governance is what prevents automation from quietly overriding clinical judgment. AI can flag a potential adverse event, extract entities from an unstructured patient narrative, or predict equipment failure before it happens. What it cannot do safely, without extensive validation few organizations have completed, is make the final call on whether something constitutes a reportable event.

The research is direct about why this matters: gaining regulatory acceptance for AI-assisted case processing requires proving the AI doesn't distort clinical narratives or miss subtle safety signals. Over-flagging creates administrative backlog. Under-flagging breaches Day Zero. Outcomes Governance keeps a human as the accountable checkpoint, connecting every automated flag back to a real outcome, tracked, reviewed, and owned, rather than letting the system's confidence substitute for a clinician's judgment.

## What Happens When This Isn't Designed For

The cost of skipping this isn't abstract. Unplanned equipment downtime in clinical and manufacturing settings runs $125,000 to $260,000 per hour. A delayed troponin result correlates directly with delayed diagnosis of a heart attack. A delayed procalcitonin result delays recognition of severe bacterial sepsis. These aren't service-level metrics. They're clinical outcomes.

There's also a slower, quieter cost: attrition of tribal knowledge. Tenured Clinical Application Specialists, the ones with years on a single program, can spot a subtle pharmacovigilance signal buried in a rambling patient narrative that a newly hired agent relying on a scripted checklist will miss entirely. When change fatigue drives these specialists out, replacements need months to rebuild both the clinical fluency and the platform familiarity, and service quality degrades in exactly the window where compliance risk is highest.

## The Reframe

Healthcare GCS transformations don't fail because of the technology. They fail because of what we do to the people building it, asking them to absorb regulatory complexity, clinical judgment, and a new interface simultaneously, with no architecture designed to hold that load.

ADKAR diagnoses the individual gap accurately. TRANSFORM™ builds the boundaries that determine whether that gap ever has to open in the first place.

**The technology changes. The human loop never does.**

*This is part of an ongoing series applying practitioner change management frameworks to real-world technology problems. Read more in the [Framework Library] or explore the full [TRANSFORM™ Framework Playbook].*`,
    linkedInUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7477602065922326528/',
    tags: ['Real-World Application', 'TRANSFORM™', 'Healthcare', 'MedTech', 'ADKAR'],
    carouselUrl: 'https://drive.google.com/file/d/11Iv1ZAe3bRGlNKRnhhdH0Zx2Z4inz-UB/view?usp=sharing',
  },
  {
    id: 'stop-installing-ai-start-onboarding',
    title: 'Stop Installing AI. Start Onboarding It.',
    subtitle: "Why 'botsitting' is a symptom of misclassification, not a governance gap, and what OPERATE™ says to do instead",
    framework: 'OPERATE™',
    frameworkTag: 'OPERATE™',
    series: 'Real-World Application of the 8 Frameworks',
    date: '2026-07-07',
    readTime: '7 min',
    summary: "Why 'botsitting' is a symptom of misclassification, not a governance gap, and what OPERATE™ says to do instead",
    content: `A 2026 study surveying 6,000 digital knowledge workers across the US, UK, and Australia identified something millions of them already feel: **"botsitting"**, the unpaid, unbudgeted, unrecognized labor of feeding AI the context it's missing, checking its output, debugging its mistakes, and cleaning up after it. On average, workers spend 6.4 hours a week doing it, almost a full working day, every week, just keeping the tool usable.

87% of digital knowledge workers report using AI at work, and they say it saves them 11 hours a week. That figure is real, but it's self-reported and task-level, how fast one job felt. It doesn't count botsitting, because that labor happens off to the side, unlogged, invisible to whoever's measuring "time saved."

That's why only 13% of organizations say any of this moved the needle on real business performance. Hidden labor plus unverified output doesn't show up as a productivity number. It shows up as rework, errors, and decisions made on shaky ground, costs that land on someone else, later.

Left unaddressed, botsitting curdles into something worse: **"botshitting"**, the act of shipping AI-generated output that hasn't been verified, isn't fully understood, and couldn't be defended if someone asked. 69% of enterprise users admit they've done it.

Most organizations read this as a governance failure and respond with tighter controls, more approval gates, stricter usage policies. That response treats the symptom. It doesn't touch the cause.

## The Real Problem: Misclassification, Not Oversight

Botsitting isn't evidence that AI needs more supervision. It's evidence that AI was never actually brought into the organization in the first place.

We are still deploying AI the way we deploy software: installed, configured, left running, queried when needed. A search engine retrieves. It doesn't need context rebuilt every time you use it, because it isn't expected to hold context, remember your team's priorities, or understand what "the Q3 numbers" means in your specific organization this week versus last.

A genuine collaborator does need that context. So does a new hire, until they've actually been onboarded.

**Software is installed. Teammates are onboarded.**

That distinction is the core of what OPERATE™, a 7-stage practitioner framework for AI operationalization, exists to address. Two stages in particular speak directly to why botsitting keeps happening, and what closes the gap.

## Stage 1: Adoption Architecture. Onboard It Like You'd Onboard a Person

When a new employee joins a team, they get a role title, a defined scope of responsibility, a manager, a set of collaborators, and time to absorb the organization's context before they're trusted with ambiguous work. Nobody hands a new hire a laptop on day one and expects flawless judgment on a high-stakes decision by lunchtime.

Most AI deployments skip every part of that process. There's no defined persona. No documented scope of what the system owns versus what a human owns. No clarity on who it reports to, or who it hands work back to when it's uncertain.

Without that structure, every single interaction starts from zero. The human ends up rebuilding context the system should already have. That's botsitting in one sentence: **an organization paying, in human hours, for the onboarding it never did.**

### What formal AI onboarding actually looks like

Treating an AI deployment like a hire means drafting the same documentation you'd draft for a new employee:

- **Role Title and Purpose**: a specific functional title and a single core objective, to prevent scope creep. Not "the AI system." Something like "Marketing Content Analyst Agent," with one clearly defined job.
- **Key Responsibilities**: explicit boundaries on what the system executes, e.g. preliminary research, first-pass synthesis, flagging anomalies, not final judgment calls.
- **Primary Human Collaborators**: naming exactly who the system interacts with, reports to, and supplies data to, formalizing its position in the actual working structure rather than leaving it as an ambient tool anyone might query.

### The case that proves it: a European telecom's 5% vs. 30%

One European telecommunications provider deployed an AI system into its customer service operation with none of this. No structural changes to existing roles. No redesigned workflows. The system was simply layered on top of how things already worked.

The result: a 5% productivity increase. Marginal. Barely worth the deployment cost.

Leadership recognized the failure wasn't technical, it was architectural. They halted the rollout and started over, this time treating it as organizational redesign rather than software installation. They committed 90% of the entire rollout budget to redesigning the human-AI interaction itself: mapping new integrated workflows, defining explicit trust thresholds, codifying exactly when a human must intervene, and training the human side of the partnership on how to actually work with the system.

Same technology. Completely different architecture around it.

**Result: a 30% productivity increase.**

The AI didn't get smarter in between. The organization stopped installing it and started onboarding it.

![Stop Installing AI. Start Onboarding It: the performance gap between the software paradigm (5% productivity gain) and the teammate paradigm (30% productivity gain)](/P17_Image.jpg)

## Stage 2: Ecosystem Co-Creation. Give It a Seat at the Table

The second piece of genuine collaboration is this: real collaborators help define the boundaries of the collaboration itself. They're not handed a rigid spec by a disconnected team and told to comply.

Google DeepMind's **Co-Scientist** system is one of the clearest examples of this principle in action. It wasn't deployed as a passive research database to be queried for facts. It was architected as a coalition of specialized agents assigned specific, adversarial roles, deliberately designed to simulate rigorous human scientific debate rather than simply generate answers.

Here's how it works:

- A **generation agent** proposes novel hypotheses
- A **reflection agent** is explicitly assigned the role of devil's advocate, ruthlessly scrutinizing every hypothesis for correctness, novelty, and logical fallacies against existing literature and structured databases
- A **ranking agent** runs an idea tournament, using pairwise comparisons and simulated debate, scored via Elo ratings, to surface the most promising paths

In practical application, this adversarial, multi-agent structure allowed Co-Scientist to identify overlooked drug-repurposing candidates for liver fibrosis that successfully blocked 91% of a scarring-linked response in laboratory tests.

Notice what's actually happening here: DeepMind didn't ask "what can this model answer?" They asked "what role does this system need to play, and what boundaries does that role require?" The system was given an actual seat at the table, a defined adversarial function, not unlimited scope and not zero scope. A specific, bounded job that stress-tests ideas before they ever reach a human scientist.

That's the difference between a query engine and a collaborator. A query engine answers what you ask. A collaborator has a defined role you can push back against, argue with, and rely on precisely because its boundaries are known.

## Stage 3: Trust Engineering. Earned, Not Declared

Even with a defined role, collaboration stalls if the human side doesn't know when to rely on the system and when to override it. This is a different problem from governance or accountability, it's about **calibrated trust**: an accurate, evidence-based understanding of what the system is actually good at, built through observed performance rather than blind faith or blanket suspicion.

Two examples make this concrete.

**DBS Bank** implemented what they call the PURE principles, Purposeful, Unsurprising, Respectful, Explainable, to govern their internal iGrow platform, which makes recommendations about employee learning and career mobility. Every recommendation the system makes is explainable in plain terms. That legibility is what allowed the bank to accelerate everyday decision-making without sacrificing human oversight or employee trust in the system.

**Customer.io** built trust into their internal "Air Traffic Control" agent through radical transparency of sourcing. The system surfaces documentation and routes requests using a custom retrieval pipeline, and crucially, every single answer it generates links directly back to its verified source material. Employees can instantly check the system's logic. Trust builds organically, through daily verification, not through a policy memo telling people to trust it.

Neither of these examples is about restricting the system's authority. They're about making its reasoning visible enough that humans can calibrate their trust accurately, deferring when the evidence supports it, overriding when it doesn't.

## The Pattern Across All Three

Adoption Architecture, Ecosystem Co-Creation, and Trust Engineering aren't three separate fixes. They're three facets of the same underlying shift: treating AI as an entity that gets onboarded, assigned a role, and trusted through evidence, rather than a tool that gets installed and queried.

Botsitting isn't a sign that your AI needs tighter controls. It's a sign that nobody defined its role, gave it a seat at the table, or built the evidence base for anyone to trust it properly. The labor humans are quietly absorbing is the onboarding process the organization skipped.

The technology in the failed telecom deployment and the successful one was identical. The only thing that changed was whether the organization treated it as software or as a teammate.

**AI makes decisions. Humans own outcomes.**

*This is part of an ongoing series applying practitioner change management frameworks to real-world technology problems. Read more in the [Framework Library] or explore the full [OPERATE™ Framework Playbook].*`,
    linkedInUrl: '',
    tags: ['Real-World Application', 'OPERATE™', 'AI Governance', 'Multi-Agent Systems'],
    carouselUrl: 'https://drive.google.com/file/d/17L93HzEAJnHlX9Hwmm1wnZe_rNyxuhbw/view?usp=sharing',
  },
  {
    id: 'gcc-permission-problem',
    title: "Your GCC Doesn't Have a Talent Problem. It Has a Permission Problem.",
    subtitle: "Why 92% of Global Capability Centers stay stuck below Innovation Hub tier, and what ASCEND™ says about closing the gap, from Bangalore to Kuala Lumpur to Manila",
    framework: 'ASCEND™',
    frameworkTag: 'ASCEND™',
    series: 'Real-World Application of the 8 Frameworks',
    date: '2026-07-14',
    readTime: '9 min',
    summary: "Why 92% of Global Capability Centers stay stuck below Innovation Hub tier, and what ASCEND™ says about closing the gap, from Bangalore to Kuala Lumpur to Manila",
    content: `Only 8% of Global Capability Centers reach Innovation Hub maturity. The other 92% aren't failing. They're not allowed to succeed.

This isn't an India story. The same governance fingerprint shows up in Kuala Lumpur, Warsaw, and Manila, wherever headquarters keeps the decision rights and calls it oversight.

Here's what that costs in human terms. 16.5% of high performing GCC talent is leaving right now, and pay isn't the top reason. The pattern is broad, nearly 80% of high performers report living with some version of FOBO, the fear of becoming obsolete. But when researchers asked people why they actually left, the ranking was precise: 42% cited limited career progression, 28% cited lack of ownership over outcomes, and just 19% cited pay. Compensation didn't even crack the top two. The half-life of a technical skill in AI, cloud, and cybersecurity has shrunk to roughly two and a half years, and high performers have done that math themselves.

Most organizations read this as a retention problem and respond with better compensation bands and more training hours completed. That response treats the symptom. The cause sits one level up, in who actually gets to decide what the center builds.

## The Real Problem: A Governance Gap Wearing a Talent Costume

A GCC can have the budget, the brand, and the technical depth, and still stall permanently below Innovation Hub tier. The four things that actually separate the 8% from the 92% aren't talent quality. They're structural:

- **Decision rights are documented**, not just implied
- **Innovation budgets are controlled locally**, not requested from headquarters project by project
- **Performance is measured on outcomes** like revenue influenced or patents filed, not tickets closed or SLA adherence
- **Leadership is hired for strategic depth**, not delivery track record alone

Zinnov has a name for what happens to the leader caught in the middle of an unanchored mandate: the "Clog." A Clog keeps the center running, deliverables land, headquarters stays comfortable, but every decision still routes upward, and the center plateaus without ever having a visible crisis, just a permanent ceiling dressed up as a steady state. The alternative is what Zinnov calls a "Lightning Rod," a leader who decides, builds, and moves without waiting for consensus, because the mandate already gave them the room to.

One pair of GCCs makes the difference between these two archetypes impossible to miss.

### The failure pattern

A European insurer's Bangalore GCC had competitive compensation, a strong global brand, and deep technical talent. It was still losing senior engineers at 25 to 30% attrition. The root cause wasn't pay. Every strategic decision was made at headquarters, so engineers with six to ten years of experience hit a career ceiling that had nothing to do with their ability. The center had the talent to innovate. It didn't have the mandate. Its leader was a Clog by design, not by choice.

### The success pattern

A US fintech's Hyderabad center inverted the model from day one. It hired the site head and engineering lead before the first engineer joined. It documented decision rights before go-live. Within 24 months, the center became the company's highest performing engineering function, 110-plus people, full microservice ownership, and a claim, "India owns the Payments platform globally," that was verifiable rather than aspirational.

Same talent pool. Same country. Opposite outcome, because one center was given a mandate and the other was given a job description.

## Where ASCEND™ Applies

Existing GCC maturity models are strong diagnostics. BCG's research identifies the 8% versus 92% split precisely. Zinnov's stage-gate framework maps the path from Operational to Innovation Hub clearly. What they consistently miss is that the gap between stages isn't a capability problem waiting on more training. It's an organizational design problem, and closing it requires deliberate, human-centric work, not a better roadmap slide.

Three ASCEND™ stages speak most directly to what separated Bangalore from Hyderabad, and the same pattern holds up wherever we look next.

### Stage 1: Anchor the Mandate. The Charter Isn't Real Until Someone Can Say No

A mandate becomes real the moment a GCC leader can decline a headquarters request that falls outside the charter without risking their career. That requires a documented decision-rights architecture, outcome-based metrics tied to the center's actual contribution, and board-level sponsorship with a real governance cadence, not an annual town hall.

Hyderabad had all three before it hired a single engineer. Bangalore had none of them. If the insurer had anchored the mandate this way at the outset, the six-to-ten-year engineers who eventually left wouldn't have been running into an invisible ceiling. They'd have been running a P&L.

The same anchoring shows up in Manila, at a very different scale. JPMorgan Chase didn't quietly expand its Philippines operation, it took sole occupancy of a Bonifacio Global City office tower, renamed it the JPMorgan Chase Center, and committed to a second 70,000-square-meter building on the way to roughly 20,000 employees. That's a structural, capital-backed signal that the center's mandate is permanent, not provisional. A GCC head can say no to an out-of-scope request when leadership has already spent nine figures proving the center matters. That's what anchoring looks like when it's real, and it's the exact commitment Bangalore's insurer never made.

### Stage 2: Empower Local Leadership. Decision Rights Move With Accountability, Not After It

This is where Bangalore's failure gets most specific, and where the clearest counterexample comes from outside India entirely. Standard Chartered didn't just hire a capable local leader for its Kuala Lumpur hub, it based its global Head of Global Business Services there, physically, rather than in London. That single structural decision eliminated the hub-and-spoke latency that traps most financial services centers, and the KL hub grew into the bank's global command center for cybersecurity, automation, and AI operations across more than 50 markets.

Bangalore's leaders held global titles without global authority. Every product decision still routed back to headquarters regardless of who held the local role. Had Bangalore empowered its leadership the way Kuala Lumpur did, tracking a real ratio of decisions made locally versus escalated rather than issuing a title, the senior engineers hitting that career ceiling would have had somewhere to go without leaving the company.

### Stage 3: Cultivate Cognitive Ownership. FOBO Is a Design Failure, Not a Personality Trait

Standard maturity models measure knowledge transfer through training hours completed and certifications earned. Those are input metrics. They say nothing about whether an engineer can make a judgment call independently, or whether they feel like they're building something instead of maintaining it.

The clearest test of this stage isn't India versus Southeast Asia, it's proximity versus ownership. Poland should be the easy case: same time zone as Western European headquarters, deep engineering talent, seamless Agile overlap. Instead, Polish tech attrition runs 20% on average and spikes to 30% in maintenance-focused centers, and 34% of departing talent cites lack of independence as the direct cause, against a 25% global average. Proximity made it easier for headquarters to keep control, not easier to let go, and engineers reduced to fulfilling tickets from a product owner in another country left anyway. The disconnect runs both directions too: 64% of Polish tech talent report that AI is actively improving their own productivity, but only 32% of their employers recognize that impact. The transformation is happening bottom-up, led by the people closest to the work, while leadership sitting in a Western European headquarters stays blind to it.

Contrast that with ING Hubs Philippines, a genuinely offshore, asynchronous operation that gave its Manila team full ownership of INGenious, the platform used to standardize quality assurance across every ING market globally. Core tech attrition there sits at roughly 5%, against an industry range of 14 to 18%. Same underlying dynamic as Bangalore and Hyderabad, just proof that geography was never the variable. A center that applies this stage, wherever it sits on the map, should expect its attrition curve to bend specifically among senior, high-performing engineers, because those are the people whose skills stagnate fastest when nobody is deliberately sequencing what they get exposed to next.

## What This Means for the Next Three Years

The gap between the 8% and the 92% is projected to widen, not narrow. 83% of GCCs are now engaging with generative AI and 58% are investing in agentic capabilities, but engagement isn't the same as advantage. Only the centers with documented decision rights and cognitive ownership already in place will be positioned to deploy any of it as an accelerant rather than another layer of unmanaged complexity. Meanwhile the best engineering talent is actively sorting itself, concentrating in centers that offer real ownership regardless of country, and leaving the rest to compete for a thinning legacy talent pool.

Deploying agentic AI into a center that hasn't anchored its mandate, empowered its leadership, or cultivated cognitive ownership doesn't fix the underlying problem. It just gives the same governance gap a faster, more expensive way to fail.

The technology isn't the constraint. It never was. The constraint is whether the organization has the architectural will to let the center actually own something, in Bangalore, Kuala Lumpur, Warsaw, or Manila alike.

*Research sources: BCG GCC Maturity Research (2025), Zinnov-NASSCOM India GCC Landscape and Talent Trends Reports (2026), Zinnov "Cog, Clog, or Lightning Rod" GCC Leadership Analysis, EY GCC Pulse Survey (2025-2026), Business of GCC Industry Report (2026), NASSCOM Talent Report (2025-2026), Stanton Chase (2025), MIDA and Digital News Asia (Standard Chartered Global Fusion Centre, Malaysia), InsiderPH (JPMorgan Chase Center, Manila), ABSL and Randstad Enterprise Talent Trends Poland (2026), InsiderPH and Manila Bulletin (ING Hubs Philippines, 2025-2026). This piece is part of an ongoing series applying the [Framework Library] to real-world industry challenges. Full playbook: [ASCEND™ Framework Playbook].*`,
    linkedInUrl: '',
    tags: ['Real-World Application', 'ASCEND™', 'GCC', 'Global Capability Centers', 'Talent Strategy'],
    carouselSlides: Array.from({ length: 10 }, (_, i) => `/carousels/gcc-permission-problem/slide-${i + 1}.png`),
    carouselPdfUrl: '/carousels/gcc-permission-problem/P18_GCC_Carousel.pdf',
  },
  {
    id: 'orchestration-isnt-new',
    title: "Orchestration Isn't New. It's the One OPERATE Already Solves.",
    subtitle: "What the shift to multi-model AI orchestration means for governance and trust, and why OPERATE's Responsible AI Governance and Trust Engineering stages already cover it",
    framework: 'OPERATE™',
    frameworkTag: 'OPERATE™',
    series: 'Real-World Application of the 8 Frameworks',
    date: '2026-07-21',
    readTime: '6 min',
    summary: "What the shift to multi-model AI orchestration means for governance and trust, and why OPERATE's Responsible AI Governance and Trust Engineering stages already cover it",
    content: `Something real is happening in enterprise AI architecture right now, and it isn't about which model is smartest. It's about who's managing the traffic between them.

Matan Grinberg, CEO of the AI infrastructure firm Factory, predicted that 90% of enterprise tokens will shift from proprietary frontier models to open-weight models within 12 months. Gartner projects that by 2028, 70% of software engineering teams building multi-model applications will use AI gateways to manage reliability and cost, up from just 25% in 2025. The individual model is no longer the product. The system that routes, governs, and evaluates the models around it is.

For change and transformation leaders, this isn't a technology story. It's a governance and trust story wearing a technology costume, and it's one enterprises are not yet equipped to manage.

## The Problem Nobody Priced In

When an orchestration layer routes a routine task to a cheap, fast open-weight model and escalates a complex one to an expensive frontier model, the end user experiences something new: inconsistency. Different tone, different reasoning depth, different failure modes, all from what looks like a single AI tool. Industry analysts have started calling this the "nondeterminism problem."

In traditional software change management, the Ability phase of ADKAR assumes a basic contract: if a user performs an action, the system responds identically every time. Multi-model orchestration breaks that contract by design. The system doesn't fail when it produces different answers, it's working exactly as intended, and that's precisely what makes it disorienting for the people using it.

This is not a training problem. It's a legibility problem. Employees don't need to be taught to click a different button, they need to understand why the system behaves the way it does, who authorized that behavior, and what happens when it's wrong.

## The Proof Point: What DoorDash Actually Found

In July 2026, DoorDash's engineering team published results from an internal evaluation framework they built called DashBench. It replays real historical pull requests against their own codebase rather than relying on public coding benchmarks, which the team found routinely fail to predict real-world performance.

The results tell a three-part story that's more useful than the headline number suggests. A single-pass model with no orchestration at all, GPT-5.5 with no scout, caught 30.7% of real issues. DoorDash's existing production system, which already paired a scout model with a reviewer model, caught 53.6%. When DashBench tested different model pairings against their own benchmark, a new combination, a Kimi K2.6 scout paired with a Claude Fable 5 reviewer, pushed that to 65.2% recall and 75.3% F1, all at a cost of $3.81 per pull request review.

The finding isn't "orchestration beats a single model," though it does. The finding is that DoorDash's own internal evaluation discipline found a better system than the orchestration they'd already deployed. Public benchmarks wouldn't have surfaced that. Only testing against their own real work did.

## Where the Governance Gap Actually Sits

McKinsey research indicates that while 78% of organizations use AI in at least one function, only 18% have established enterprise-wide governance councils capable of managing a fragmented, multi-vendor model ecosystem. That gap is no longer just an operational inefficiency, it's a legal exposure. The EU AI Act's obligations for high-risk systems under Annex III become fully enforceable in August 2026, requiring auditability, bias tracking, and human oversight that most enterprises have not yet built.

New governance roles are emerging in response. ServiceNow's AI Gateway documentation describes an "AI Steward" function, personnel who review model connections, configure authentication protocols, and monitor which models are executing which actions across the enterprise. This is a genuinely new job category, and it exists because the old model, auditing a single vendor's terms of service, no longer maps to how enterprises are actually deploying AI.

## Why This Isn't New Territory for OPERATE

Here's the part worth being precise about. This research doesn't reveal a gap in the OPERATE Framework™. It confirms ground the framework already occupies.

OPERATE's Responsible AI Governance stage already calls for risk-tiered governance architecture, named human owners for every AI decision, and identity access management mapped to individual agents, the exact discipline the AI Steward role now formalizes. The Trust Engineering stage already addresses provider-side behavioral drift and the danger of black-box liability, the same dynamic now showing up as the nondeterminism problem in multi-model routing. And the Embed, Scale & Evolve stage already specifies token-level cost tracking and LLM-as-a-judge evaluation frameworks, the same discipline DashBench put into practice at DoorDash.

The orchestration shift doesn't require a new stage. It requires enterprises to actually do what OPERATE's governance and trust stages already prescribe, now with sharper, more current evidence for why it matters. JPMorgan Chase built a model-agnostic "LLM Suite" deployed to over 200,000 employees rather than depend on a single vendor. Walmart consolidated a sprawl of disconnected departmental AI tools into four centrally governed "super agents." Both are 2025 to 2026 examples of exactly the ecosystem co-creation and governance discipline OPERATE was built around, they just happen to be running on orchestrated multi-model systems instead of single-vendor platforms.

It's worth noting, briefly, that this isn't the only structured response to this shift. The Institute of Project Management has proposed an ADOPT loop, Awareness, Define, Oversee, Prompt, Trust, as a standalone operating model sitting alongside ADKAR specifically for supervised AI. OPERATE takes a different approach: rather than introducing a parallel loop, it embeds governance and trust discipline as native stages within a framework built from the outset as a supplement to ADKAR, not a replacement for it, and not a second system to run in parallel.

## What This Actually Means for Practitioners

The technology decision, which models to route where, belongs to engineering. The governance decision, who owns the accountability when the system behaves unpredictably, belongs to change and transformation leadership. That's not a new mandate. It's the same mandate OPERATE was built to carry, applied to a system that's more distributed and less predictable than the ones most change frameworks were designed for.

If your organization has already moved toward multi-model orchestration, or is about to, here's a question worth sitting with: does anyone in your organization currently hold named, accountable ownership for what the AI system does when it routes a task to a model nobody explicitly chose?

*Selvakumar Jayakrishnan is a Senior Change & Transformation Leader with 19 years of enterprise experience, including 11 years of core Change Management practice. He is the author of the [OPERATE™], TRANSFORM™, ASCEND™, EMBED™, BRIDGE™, FORGED™, and TRUST™ frameworks, a connected practitioner IP ecosystem for enterprise transformation leaders.*

*Connect: linkedin.com/in/passionateselva | selvakumarjayakrishnan.com*`,
    linkedInUrl: '',
    tags: ['Real-World Application', 'OPERATE™', 'AI Governance', 'Multi-Model Orchestration', 'Trust Engineering'],
    carouselSlides: Array.from({ length: 10 }, (_, i) => `/carousels/orchestration-isnt-new/slide-${i + 1}.png`),
    carouselPdfUrl: '/carousels/orchestration-isnt-new/P19_Orchestration_Carousel.pdf',
  },
  {
    id: 'ai-boom-bubble-playbook',
    title: "You Don't Need to Win the AI Boom or Bubble Argument. You Need to Be Ready for Either One.",
    subtitle: "Enterprise AI abandonment hit 42% in 2025, yet agentic adoption is accelerating just as fast. Here is the operational playbook that works regardless of which way the market goes.",
    framework: 'Industry Trends',
    frameworkTag: 'Industry Trends',
    series: 'Industry & Technology Trends',
    date: '2026-07-28',
    readTime: '8 min',
    summary: "Enterprise AI abandonment hit 42% in 2025, yet agentic adoption is accelerating just as fast. Here is the operational playbook that works regardless of which way the market goes.",
    content: `![Two Scenarios. One Playbook: the five all-weather practices that hold up whether the AI boom keeps compounding or the bubble bursts. Define success, fix the data foundation, name an accountable owner, build for orchestration, govern in real time](/P20_Image.png)

Everyone has an opinion right now. Some say the AI boom has years left to run. Others say the bubble is about to burst, and the correction will be brutal. Both camps show up with charts, and both camps sound certain.

Here is what I think is the more useful question. What if the outcome does not actually change what you should be doing right now, inside your own organization?

I spent the last few weeks going deep into the 2025 and 2026 data on enterprise AI, not the speculation, the actual documented research from S&P Global, MIT, RAND, Gartner, and Deloitte. What I found was not a boom story or a bubble story. It was a readiness story. And readiness is something you can build, starting today, regardless of which way the market goes.

## What the Data Actually Shows

Start with the crash side, because it is real and it is well documented.

S&P Global Market Intelligence surveyed over 1,000 enterprises across North America and Europe in 2025 and found that 42 percent of companies abandoned most of their AI initiatives that year, up from just 17 percent in 2024. The average organization scrapped 46 percent of its AI proofs of concept before they ever reached production.

MIT's Project NANDA went deeper into the financial reality. Their July 2025 report, based on over 300 deployments, 150 interviews, and a survey of 350 employees, found that 95 percent of generative AI pilots showed no measurable impact on profit and loss. Not low impact. No measurable impact at all.

RAND Corporation's research, built on interviews with 65 experienced AI practitioners, put the overall AI project failure rate above 80 percent, roughly twice the failure rate of comparable non-AI technology projects. Their conclusion is worth sitting with. The primary causes were not algorithmic. Teams misunderstood what the AI was actually meant to decide, organizations lacked AI-ready data, and initiatives launched without an agreed definition of what success would even look like.

That is the crash. Now look at the boom running in parallel.

Gartner projects that 40 percent of enterprise applications will feature task-specific AI agents by the end of 2026, up from under 5 percent in 2025. That is one of the fastest technology adoption curves ever measured, faster than cloud computing, faster than mobile. Deloitte's 2026 State of AI in the Enterprise report found that close to three quarters of organizations plan to deploy agentic AI within two years.

So both things are true at once. Enterprises are abandoning AI projects at record rates, and enterprises are racing to adopt increasingly autonomous AI systems, at the same time, inside the same market, often inside the same company.

## The Real Story Is the Gap in the Middle

Here is where it gets interesting. Deloitte's research identifies something they call the AI Preparedness Gap. A striking 42 percent of companies believe their overarching strategy is highly prepared for AI. But when you ask the same companies about the operational pillars underneath that strategy, infrastructure, data management, risk controls, talent, confidence collapses. Only a minority rate themselves as genuinely ready on any of those dimensions.

This is not a story about whether the technology works. It clearly does. This is a story about the distance between strategic ambition and operational readiness, and that distance is where both the crash and the boom become dangerous. If the bubble bursts, unprepared organizations lose the budget and credibility to try again. If the boom continues, unprepared organizations deploy increasingly autonomous systems on top of governance built for a much simpler era, and the mistakes get bigger, faster, harder to reverse.

Either way, the gap is the problem. Not the market.

## What Actually Works, Regardless of the Outcome

Some organizational practices only make sense if the boom keeps compounding. Aggressively decentralizing tool adoption to every business unit, chasing the newest model release, betting the roadmap on capabilities that do not exist yet, all of that is a bet on continued acceleration. If the market corrects, those bets get expensive fast.

But a smaller set of practices holds up no matter what happens next. I think of these as all-weather moves, and they map directly onto the root causes the research keeps surfacing.

**Define success before you start, not after.** The organizations still standing did not skip this step. A pilot without a quantified business baseline and a target outcome is not a pilot, it is an open-ended expense. Give every initiative a fixed window to prove impact, and hold to it.

**Fix the data foundation before layering intelligence on top of it.** RAND's research is direct about this. A capable model dropped into fragmented, siloed, ungoverned data does not become more capable. It becomes a more articulate failure. This is unglamorous work, and it is the work that actually determines whether anything else succeeds.

**Name an accountable owner for every initiative, separate from the technical lead.** So much of what gets called AI failure is actually accountability failure. When no one specific owns the business outcome, no one is positioned to defend the project when it gets hard, or to kill it cleanly when it should be killed.

**Build for orchestration, not dependency on a single model.** The market is already moving this direction on its own. Relying on one vendor, one model, one architecture, is a fragile bet in a market changing this quickly. Systems that can route work to the right tool, and adapt as better tools appear, are the ones built to last through whichever version of the future arrives.

**Treat governance as infrastructure, not paperwork.** The gap between organizations with a governance policy and organizations with governance that actually functions in real time is enormous right now. A policy document does not catch a drifting model or an agent taking an action nobody authorized. Runtime governance does.

None of these five practices require you to guess correctly about the boom or the bubble. They require discipline that pays off either way.

## What This Means If You Lead Change

If you sit in a Change and Transformation role, this moment is genuinely yours to own, and I say that as someone who has spent a career in this exact seat.

The technology leaders in your organization are focused on integration, infrastructure, and model selection. The finance leaders are focused on cost and return. Neither of those seats is naturally positioned to own the actual point of failure that keeps showing up across every piece of research I read: the space between what the AI can technically do and what the humans around it are actually prepared to do with it.

That space is workflow. It is role redesign. It is whether people trust the system enough to use it, and whether they have been given the judgment and training to know when not to.

Deloitte's data makes the scale of this gap concrete. A large majority of organizations expect significant automation within three years, yet an even larger majority have not redesigned a single job or workflow around it. That disconnect does not resolve itself. Someone has to own closing it, deliberately, and that someone is rarely the CIO or the CFO. It is the person in the room who understands both the operational reality and the human one.

If that is you, here is where your effort belongs right now, independent of which market scenario plays out. Map where your organization's workflows assume AI autonomy and where they still genuinely need a human in the loop, and be honest about the difference. Protect the training and process budget, not just the technology budget, because the research is consistent that people and process, not the algorithm, decide whether anything sticks. And build the fluency of your workforce deliberately, role by role, rather than assuming access to a tool equals readiness to use it well.

## One More Thing Worth Knowing

If your organization operates in or serves the EU, there has been real confusion about regulatory timing this year, and it is worth getting right. In May 2026, the EU agreed to defer the compliance deadline for high-risk AI system obligations, things like employment screening, credit scoring, and biometric categorization, from August 2026 to December 2027. That part is genuinely delayed.

What is not delayed is Article 50, the transparency requirement. Starting August 2, 2026, any AI system interacting with EU residents must disclose that it is a machine, and AI-generated content must be labeled. Organizations that assumed the whole Act moved are walking into a deadline they did not know was still standing.

## Where This Leaves You

I do not know whether the AI boom keeps compounding for another three years or corrects hard sometime next year. Nobody genuinely knows that, no matter how confident the argument sounds on your feed this week.

What I do know, from the data and from nineteen years of watching organizations try to absorb change, is that the organizations who define success up front, fix their data, name an owner, build for flexibility, and govern in real time are going to be fine either way. Not because they predicted the market correctly, but because they built something that did not depend on the prediction being right.

That is a much more liberating place to stand than trying to guess which way this goes.

So here is the question I would actually ask you to sit with. If the AI market corrected hard tomorrow, would your organization's AI initiatives survive the scrutiny that would follow? And if the boom just kept accelerating instead, would your organization actually be ready to govern what it just built?

*Sources: S&P Global Market Intelligence, "Voice of the Enterprise: AI & Machine Learning" (2025); MIT Project NANDA, "The GenAI Divide: State of AI in Business 2025" (July 2025); RAND Corporation, "The Root Causes of Failure for AI Projects" (RRA2680-1, 2024); Gartner, "40% of Enterprise Apps Will Feature Task-Specific AI Agents by 2026" (August 2025); Deloitte, "The State of AI in the Enterprise" (2026); European Commission, Digital Omnibus on AI (May 2026 political agreement, formally adopted June 2026).*`,
    linkedInUrl: '',
    tags: ['Industry Trends', 'AI Governance', 'Enterprise AI', 'Digital Transformation'],
  },
  {
    id: 'one-spine-eight-frameworks',
    title: "One Spine, Eight Frameworks: Mapping ADKAR to Enterprise Transformation",
    subtitle: "Why Desire and Reinforcement are a loop, not two separate boxes, and what that means when you're running the program for real.",
    framework: 'All 8 Frameworks',
    frameworkTag: 'All 8 Frameworks',
    series: 'Real-World Application of the 8 Frameworks',
    date: '2026-08-03',
    readTime: '8 min',
    summary: "Why Desire and Reinforcement are a loop, not two separate boxes, and what that means when you're running the program for real.",
    content: `Picture a global enterprise mid-way through an AI-enabled ERP modernization. The technology is being delivered through a Global Capability Center model, with a phased rollout across regions, each with its own regulatory posture, its own culture, its own tolerance for change. No single framework built for one geography or one system covers this. That is the exact shape of program most enterprise transformation leaders are actually running in 2026, and it is the composite scenario this walkthrough is built around. No real client, no real employer, just the pattern that shows up again and again in enterprise transformation work.

The question this scenario raises isn't which framework to use. It's how eight of them, built for different layers and different geographies, actually work together across a single change curve.

## One Spine, Eight Frameworks

![One Spine, Eight Frameworks: mapping ADKAR to enterprise transformation across TRANSFORM, OPERATE, ASCEND, EMBED, BRIDGE, FORGED, TRUST, and STEWARD](/P21_Image.jpg)

Prosci's ADKAR model remains the right diagnostic lens for individual change: Awareness, Desire, Knowledge, Ability, Reinforcement. It tells you where a person is in their own change journey. What it doesn't tell you is how to engineer an entire enterprise program, across GCC strategy, AI operationalization, ERP delivery, and regional governance, to actually move people through that curve at scale.

That's what the eight frameworks in this ecosystem are built to do. Each one is a supplementary practitioner playbook, designed to enhance ADKAR at a specific layer of the program, never to replace it. TRANSFORM governs the end-to-end program execution architecture. OPERATE governs AI operationalization specifically. ASCEND governs GCC strategy and maturity. EMBED governs ERP delivery. BRIDGE, FORGED, and TRUST govern the regional and industry realities of ASEAN, Europe, and financial services respectively. STEWARD governs the cybersecurity workforce transition as agentic AI takes over execution-layer work.

Laid end to end against the ADKAR spine, here's what actually fires at each stage.

## Awareness: Mapping the Terrain Before Touching Technology

Every single one of the eight frameworks opens the same way, and that consistency is not a coincidence. TRANSFORM calls it Terrain Assessment. ASCEND calls it Anchoring the Mandate. BRIDGE calls it Baselining the Terrain. FORGED calls it Foundation. TRUST calls it Terrain and Compliance Architecture. All eight insist on the same discipline: understand the human landscape, the regulatory landscape, and the cultural landscape before a single technology decision gets made.

In the composite scenario, this looks like mapping stakeholder groups across every region the rollout touches, auditing which regulatory regimes apply where, and identifying which parts of the organization already have shadow versions of the new process running informally. Skip this stage and every later stage inherits the blind spot.

## Desire: Where the Program Is Actually Won or Lost

This is the stage most transformation programs treat as a single email and a townhall. It is also the stage that determines whether everything downstream works.

Desire cannot be built for "the organization." It has to be built individually, for each stakeholder group, because each group is being asked to give up something different and wants something different in return.

**Sponsors** respond to outcomes governance, tying the change to financial language they already speak, not generic vision statements. **Middle management and influencers** respond to genuine co-design, not communication after the decisions are already made; this is the same principle FORGED enforces formally through Works Council consultation in Germany, applied here as a general discipline rather than a legal requirement. **Frontline and end users** respond to evidence, not persuasion; OPERATE's shadow-mode piloting and BRIDGE's cultural-rooting both apply the same logic, show the new way working alongside the old one before asking anyone to depend on it. **Resistors** respond to being engaged individually, not managed as a category; TRANSFORM treats resistance as a diagnostic signal rather than an obstruction, and the resistors who get heard individually are frequently the ones who convert into the program's strongest champions.

In the composite scenario, this stage takes the longest and gets the least visible credit. It is also the stage that decides everything about the fifth.

## Knowledge: Building the Capability to Actually Change

Once desire exists, the program has to build the specific capability to operate differently. TRANSFORM calls this Readiness Architecture. EMBED insists readiness gets built into every development sprint, not bolted onto the end of one. OPERATE demands the data pipeline itself be clean and governed before any model touches it. ASCEND frames this as Cultivating Cognitive Ownership, knowledge transfer that isn't complete until real delivery behavior matches the target baseline, not when a training session ends.

In the composite scenario, this is where role-specific enablement tracks get built for each stakeholder segment identified during Desire, not generic training decks distributed to everyone regardless of what they actually need to do differently.

## Ability: The Densest Stage, and Why That's Honest, Not a Flaw

More of the eight frameworks converge here than at any other point in the spine, and that is accurate to how transformation actually works, not something to smooth over for the sake of a tidier diagram. This is where the theoretical becomes operational.

TRANSFORM's Adoption Design, OPERATE's Adoption Architecture paired with Responsible AI Governance and Trust Engineering, EMBED's insistence that go-live is a human event and not a technical milestone, ASCEND's Empowered Local Leadership, FORGED and TRUST's regional governance requirements, BRIDGE's mobile-first, cross-border execution discipline, and STEWARD's governance of the human-AI execution boundary all land in the same window. In the composite scenario, this is the go-live window itself, where every prior stage either pays off or gets exposed.

## Reinforcement: The Stage That Closes the Loop

### The Depth of Desire Dictates the Cost of Reinforcement

This is where the actual thesis of this walkthrough lives.

Reinforcement is usually drawn as the last box on the ADKAR staircase, a final step that happens after everything else is done. In practice, it isn't a separate step at all. It's the return half of a loop that started at Desire.

**If Desire was built shallow,** one message, one townhall, informing rather than converting, Reinforcement inherits that debt. The program has to spend the post-go-live period chasing pockets of resistance that were never actually resolved, running repeat communications for people who were never brought to genuine buy-in the first time, and treating adoption metrics as a policing exercise rather than a confirmation of something already true.

**If Desire was built deep,** stakeholder by stakeholder, sponsors converted through outcomes language, influencers converted through genuine co-design, frontline users converted through evidence they trusted, resistors converted through individual engagement, then Reinforcement becomes close to self-sustaining. TRANSFORM's manager-led reinforcement, OPERATE's hypercare and benefit-realization reviews, EMBED's value-through-hypercare discipline, and ASCEND's governed exit criteria all work because the people executing them already want the change to hold. They aren't being reinforced into compliance. They're confirming a commitment they already made.

**Desire cultivated shallow costs you twice at Reinforcement. Desire cultivated deep, stakeholder by stakeholder, makes Reinforcement nearly automatic.**

That is the loop. Not five sequential boxes, but a curve where the quality of work done early determines how much work is required at the end.

## What This Means in Practice

None of this argues for replacing ADKAR, and none of the eight frameworks in this ecosystem were built to. ADKAR remains the correct diagnostic model for where an individual sits in their own change journey. What these eight frameworks provide is the applied execution architecture, at the program level, the AI level, the GCC level, and the regional level, that determines whether ADKAR's diagnosis actually translates into a program that holds.

The technology changes. The human loop never does.

If you're running a transformation program right now and Reinforcement feels harder than it should, it's worth asking a genuinely uncomfortable question: was Desire actually built individually, for every stakeholder group, or was it built once, for "the organization," and assumed to be enough?

---

*Explore the individual frameworks referenced in this walkthrough, TRANSFORM™, OPERATE™, ASCEND™, EMBED™, BRIDGE™, FORGED™, TRUST™, and STEWARD™, at selvakumarjayakrishnan.com.*`,
    linkedInUrl: '',
    tags: ['Real-World Application', 'ADKAR', 'Enterprise Transformation', 'Change Management'],
    carouselUrl: '/carousels/one-spine-eight-frameworks/P21_Carousel_OneSpineEightFrameworks.pdf',
  },
  {
    id: 'industry-5-0-x-shaped-professional',
    title: "Everyone Draws the Skill Curve Wrong. It's Not I, Not T, It's X.",
    subtitle: "As enterprise AI adoption accelerates, Industry 5.0 shifts the objective from pure automation to human augmentation, and the T-shaped professional gets a quiet upgrade nobody named until now.",
    framework: 'Industry Trends',
    frameworkTag: 'Industry Trends',
    series: 'Industry & Technology Trends',
    date: '2026-08-11',
    readTime: '8 min',
    summary: "As enterprise AI adoption accelerates, Industry 5.0 shifts the objective from pure automation to human augmentation, and the T-shaped professional gets a quiet upgrade nobody named until now.",
    content: `![The Evolution of Human Expertise: Industry 5.0 to X-Shaped. Five industrial eras, one pattern of what moves to the human side of the ledger](/P22_Image.jpg)

Everyone's still building T-shaped teams.

The skill model already moved past it. The correction has been sitting in the research since 2022, and most transformation offices haven't caught up yet.

Here's the shorter version of how we got here, and what it actually demands of the people we work with every day.

## Five Eras, One Pattern

Every industrial era has been defined by what it took off the human plate, and what it put in its place.

**1.0** took the physical world and mechanized it, water and steam power, factory floors replacing farms.

**2.0** took the assembly line and electrified it. Efficient. Also the era that turned people into extensions of machinery, Taylorism at scale.

**3.0** put computers in the loop. The knowledge worker was born here, data entry replacing pure physical labor.

**4.0** connected everything, IoT, cyber-physical systems, the Internet of Things running the show. It was extraordinary at optimizing supply chains. It was also the era most likely to treat the human operator as the thing standing between the system and perfect efficiency.

**5.0**, formally proposed by the European Commission in 2021, is the correction. Not a rollback of 4.0's technology, a redirection of it. Human-centricity, resilience, sustainability, three pillars, one underlying idea: technology adapts to the worker now, not the other way around.

That's the world we're all operating in already, whether the org chart admits it or not.

## Why T-Shaped Stopped Being Enough

For twenty years, the T-shaped professional was the gold standard. Deep expertise in one lane, the vertical bar. Broad enough range to collaborate across others, the horizontal bar. It built the interdisciplinary teams that got us through the 3.0 and early 4.0 eras.

It's not wrong. It's incomplete.

Jim Spohrer, Paul Maglio, Stephen Vargo, and Markus Warg published the correction in 2022, through ISSIP, in *Service in the AI Era*. Their argument is straightforward once you see it: the T doesn't get replaced, it gets extended. Multiplied, not swapped out. That's the X, T-shaped skills, eXtended by AI.

The practical difference matters. A T-shaped professional uses AI as a tool sitting next to them. An X-shaped professional operates with AI folded into how the work gets done, delegating the routine synthesis and pattern-matching so the human capacity goes where it actually earns its keep.

Which raises the real question. If AI is absorbing the routine analytical layer, what's actually left for the human side of the X?

## What Doesn't Move to the Other Side of the Ledger

Four things, consistently, across every credible piece of 2025 and 2026 labor research I've read.

- {icon:judgment}**Judgment under ambiguity.** AI is extraordinary at synthesizing what exists. It has no mechanism for deciding what to do when the data is contradictory, incomplete, or simply hasn't happened yet. That's still entirely a human call.
- {icon:trust}**Trust and stakeholder navigation.** You cannot automate the relationship that gets a skeptical VP to actually change how their team works. Change management has always been this, and AI hasn't touched it.
- {icon:adaptivity}**Adaptivity under real disruption.** Systems optimize brilliantly within the parameters they know. They're brittle outside them. Humans are the opposite, worse at the known, better at the genuinely unprecedented.
- {icon:synthesis}**Cross-domain creative synthesis.** Not "generate ten options." Actual novel thinking, drawn from lived experience across domains an algorithm has never occupied.

This isn't a hopeful list. It's what the World Economic Forum's *Future of Jobs Report 2025* keeps landing on when it maps which capabilities employers say they can't automate around.

## The Data, Kept to Three Numbers

I could give you twenty stats. Here are the three that actually change how you plan a transformation program.

**88%.** McKinsey's *State of AI in 2025*, published November 5 2025, found 88% of organizations now use AI in at least one core business function, up from 78% the year before. The adoption question is closed. What isn't closed: most of that 88% haven't scaled past a single function yet.

**81 points.** Deloitte's 2026 Global Human Capital Trends found 88% of leaders say orchestrating people and AI at speed is critical. Only 7% say they're actually executing well on it. That gap, 81 points, is the real transformation problem right now. Not whether to adopt AI. Whether anyone's built the operating model underneath it.

**2.5x.** Same Deloitte report: organizations that design their human-AI interactions intentionally, not bolted on, are 2.5 times more likely to report strong financial results, and twice as likely to exceed their AI ROI expectations. This is the number I'd put in front of any CFO asking why the change management budget matters as much as the technology budget.

## Proof It Works: Siemens Amberg

Siemens' Amberg plant is the case study that doesn't need a caveat.

Digital twins, collaborative robots, AI-driven predictive analytics, wired together so a single human operator can safely run multiple production cells at once. Siemens' own published figures: energy consumption per unit of output down 47%, quality holding in the 99.99% range. No asterisk needed. This is what X-shaped work looks like operationalized at scale, not theorized about in a slide deck.

## Proof It's Harder Than It Looks: BMW

BMW's story is more useful precisely because it isn't clean.

At Spartanburg, BMW deployed Figure AI's humanoid robots to handle the physically punishing, ergonomically hazardous parts of body-shop work, over 30,000 vehicles assembled with direct robot assistance by late 2024. Leipzig followed in 2026 with Hexagon Robotics' AEON platform. In both cases, the stated rationale tracks the Industry 5.0 mandate closely: take the physical burden off people, free them for quality oversight and process control.

In the same period, BMW cut roughly 8,000 administrative and development roles, driven by margin pressure and Chinese competition. Production roles were explicitly excluded from those cuts.

I'd rather tell you that than leave it out. Human-centric doesn't mean no hard calls get made. It means the hard calls get made about where AI touches the work, deliberately, not as a blanket promise that restructuring stops. That's a harder, more honest read of what this era actually asks of leadership, and it's closer to the reality most of us are managing inside our own organizations.

## What This Actually Means for the Work

AI accelerates output. It does not inherit accountability.

That's not a slogan, it's the operating reality for every transformation program I've touched in the last two years. As agentic systems and multi-model workflows scale across the enterprise, the competitive edge won't sit with whoever deployed the fastest model. It'll sit with whoever built the judgment layer around it, the people who decide where the boundary sits, and who answers for what happens when that boundary gets tested.

That's not a technology problem. It's a workforce design problem, and it's the one most GCCs and enterprise L&D functions haven't started solving yet.

The T isn't gone. It's the base you're standing on. The X is what you build on top of it.`,
    linkedInUrl: '',
    tags: ['Industry Trends', 'Industry 5.0', 'Future of Work', 'AI Governance'],
  },
  {
    id: 'gcc-transition-playbook-receiving-end',
    title: 'The GCC Transition Playbook Nobody Writes: Lessons From the Receiving End',
    subtitle: "Twice, a decade apart, I inherited a GCC transition I didn't design, and learned things the setup-side playbooks never mention. Six lessons from the receiving end, and a starting checklist for whoever inherits next.",
    framework: 'Industry Trends',
    frameworkTag: 'Industry Trends',
    series: 'Industry & Technology Trends',
    date: '2026-08-12',
    readTime: '6 min',
    summary: "Twice, a decade apart, I inherited a GCC transition I didn't design, and learned things the setup-side playbooks never mention. Six lessons from the receiving end, and a starting checklist for whoever inherits next.",
    content: `I want to start with a disclosure, not a credential.

I am not writing this as someone who has finished learning. I am writing it as someone actively preparing for transition leadership roles, currently in the middle of that preparation, and this playbook is part of how I am doing it. I read the existing GCC transition literature, noticed a gap, and started building my own reference to close it for myself. I am sharing it now because I suspect I am not the only one who needed a learner's playbook and could not find one. Consider this one of those enablers, not a finished manual from someone who has already arrived.

Here is the gap I noticed.

## The Playbook Nobody Writes

India now hosts over 2,100 Global Capability Centers, an ecosystem worth close to $98 billion and employing well over two million professionals. That scale has produced no shortage of guidance on how to set one up. NASSCOM's state-level playbooks walk you through location selection, government incentives, and legal compliance in exhaustive detail. Deloitte's Build-Operate-Transform-Transfer model gives you a structured commercial path from third-party buildout to full client ownership. GCC-as-a-Service providers publish phased launch frameworks covering everything from entity setup to go-live.

Nearly all of it is written from the same vantage point: the person designing and executing the handover, not the person who receives it and has to make it work afterward.

That is not a criticism of the existing material, it does what it sets out to do. But it leaves a real gap. The consulting engagement or transition service agreement formally terminates at cutover. The internal team that inherits the operation, the one that has to fund it, staff it, culturally absorb it, and grow it, is largely on its own from that point forward. Boston Consulting Group's research on corporate transformation broadly found that seventy-four percent of transformations fail to create lasting value, and much of that failure happens after the visible milestones are already checked off, not before.

I have been on the receiving end of that gap twice, about a decade apart, in two different capacities at Dell Technologies. The first time, during an operations readiness handover in the early 2010s. The second, during a technology readiness transition years later. I was not the person designing either transition. I was the person who inherited what got handed over and had to keep it standing, then growing.

That is an unusual vantage point to have had twice, and it taught me things the setup-side playbooks never mention.

## Six Lessons From the Receiving Side

**1. The transition plan and the operating reality are two different documents.**

The plan tells you what was supposed to happen. It rarely tells you what actually did, or why certain shortcuts were taken under deadline pressure. Your first job on the receiving end is not to execute the plan, it is to find the gap between the plan and the reality, and that gap is usually where your real work begins.

**2. "Complete" and "stable" are measured months apart, not the same day.**

Cutover gets celebrated. It is a real milestone, but it is not the finish line, it is closer to the starting gun for the hardest phase. Missing supplier data, unclear ownership of decisions that used to belong to someone at headquarters, processes that worked on paper but not at real volume, all of this surfaces after the handover is declared complete, not before.

**3. A team built to survive the handover is not automatically built to grow.**

This is the lesson I felt most directly. A team assembled to absorb a transition is optimized for continuity and risk mitigation, not for scale or reinvention. If you inherit that team and simply try to grow it as-is, you inherit its limitations too. At one point in my own career, I scaled an organization from a standing start to 115 people in fourteen months, then led it, forty-nine direct reports and sixty-six more through peer-managed supervisors, for a further eighteen months. Growth and stabilization are not the same discipline, and they should not be run as if they are.

**4. The skills that got the transition designed are not the skills the team needs six months later.**

The outgoing transition lead is usually excellent at compliance, risk mitigation, and process replication. What the team needs after cutover is different: judgment under ambiguity, the ability to redesign rather than just replicate, and the presence to rebuild trust with a workforce that may feel isolated from the parent organization. Do not assume the person who built it well is the person who should run it next, and do not assume you, receiving it, will succeed by copying their playbook rather than writing your own next chapter.

**5. Documentation tells you what was decided. It almost never tells you why.**

The why is what you need first, because it is what lets you make good calls on the hundred small decisions the documentation never anticipated. If you can, extract the why directly from the outgoing team while they are still reachable. Once the transition service agreement expires, that context leaves with them.

**6. Measuring the wrong thing at the wrong time actively prevents growth.**

Ramp-up rate and setup cost are useful metrics in month one. If you are still leading with those same metrics eighteen months later, you are optimizing for a phase that has already ended. Centers that stay stuck reporting cost-per-FTE and ticket volume tend to stay stuck at a transactional ceiling. Centers that shift toward outcome-based measures, time-to-market, decision quality, business impact, are the ones that climb into genuine strategic relevance. Zinnov and NASSCOM's research shows roughly half of India's GCCs have now reached that higher "Portfolio Hub" maturity stage, and the metric shift is a meaningful part of how they got there.

## A Starting Checklist for the Receiving End

If you are about to inherit a transition, whether formally as a Transition Manager or informally as the person who ends up owning what was handed over, here is where I would start:

- Get direct access to the outgoing team before the transition service agreement expires, and ask them "why," not just "what," for every major decision
- Separately assess what's documented as complete versus what's actually stable, they are not the same list
- Audit the team you're inheriting for what it was built to do, survive a handover, and be honest about what it was not built to do, grow or reinvent
- Delay any major metrics overhaul until the operation is genuinely stable, but set a deliberate date to make that shift, don't let day-one metrics become permanent by default
- Identify early who has real decision-making authority versus who is stuck routing everything through headquarters approval, and flag that bottleneck before it becomes your bottleneck
- Build your own record of what you're learning as you go. The next person who receives a handover, possibly you, a decade later, will need it more than you expect

## Why This Perspective Matters

Most of what gets published about GCC transitions is written by people who leave once the ribbon is cut. I am writing this from the other side of that ribbon, twice over, and I built it while still actively preparing for the next chapter of this kind of work, not after having already mastered it.

If you are earlier in that same preparation, or if you have lived through a receiving-end handover yourself and noticed the same gap in the available guidance, I would like to hear what you would add. This is a learner's playbook, and it gets better with more people who have actually stood where I've stood.`,
    linkedInUrl: '',
    tags: ['Industry Trends', 'GCC', 'Global Capability Centers', 'Transition Management'],
    carouselSlides: Array.from({ length: 10 }, (_, i) => `/carousels/gcc-transition-playbook-receiving-end/slide-${i + 1}.png`),
    carouselPdfUrl: '/carousels/gcc-transition-playbook-receiving-end/GCC_Transition_Playbook_Carousel.pdf',
  },
  {
    id: 'ai-validation-five-steps',
    title: 'The Illusion of Confidence: How to Validate AI-Generated Research Before You Publish It',
    subtitle: "Twice in two weeks I caught AI-generated research asserting false claims with total confidence, including one I nearly published myself. Five steps to verify AI research before it goes out under your name.",
    framework: 'Industry Trends',
    frameworkTag: 'Industry Trends',
    series: 'Industry & Technology Trends',
    date: '2026-08-20T13:00:00Z',
    readTime: '6 min',
    summary: "Twice in two weeks I caught AI-generated research asserting false claims with total confidence, including one I nearly published myself. Five steps to verify AI research before it goes out under your name.",
    content: `![5 Steps to Validate AI-Generated Data: before you publish it, a practitioner's checklist for research integrity](/P23_Image.jpg)

A few weeks ago, I nearly published a statistic that didn't exist.

I was building a playbook on GCC transitions, and a piece of AI-generated research handed me a clean, quotable figure attributed to BCG and Deloitte. It read well. It fit the argument. I almost used it. When I traced it back, the number didn't come from either firm, it came from a vendor blog that had quietly merged two unrelated figures into one convincing-sounding statistic. A few days later, in a completely different context, the same thing happened again: a "55 global sites" figure showed up in a draft outreach email, attributed to my own career history. It wasn't accurate. It hadn't come from anywhere real.

Twice, in two weeks, I caught AI-generated research asserting things that weren't true, with total confidence, in a format built to look verified.

This isn't a story about AI being untrustworthy. It's a story about what happens when fluency gets mistaken for accuracy, and why that mistake is now showing up in places with real consequences.

## When confident fabrication meets a courtroom

In 2023, a New York attorney used ChatGPT to research case law for a routine personal injury motion. The tool returned several cases that supported his argument, complete with citations, docket numbers, and quoted judicial reasoning. None of them existed. When opposing counsel couldn't locate the cases in any legal database, the attorney went back to the same tool and asked it to produce the full text of the rulings. It did, fabricating entire judicial opinions on request. The attorney submitted them to a federal court. He was sanctioned.

He isn't the only one this has happened to. Michael Cohen, in a 2023 filing, unknowingly gave his own defense counsel fabricated case citations generated by an AI tool he believed was simply "a super-charged search engine." The cases went into an official court filing before anyone checked whether they were real.

Around the same time, CNET quietly deployed an AI system to draft dozens of financial explainer articles. The results included basic factual errors, like incorrect compound interest calculations, that made it past internal review and into publication, forcing a wave of public corrections.

And this isn't a problem that faded as the tools improved. In 2025, Deloitte's Australian practice delivered a 237-page, AUD $290,000 report to the country's federal government, commissioned to help shape welfare compliance policy. It contained citations to academic papers that don't exist and a quote falsely attributed to a federal court judgment. A university researcher caught it. Deloitte had to issue a corrected version and refund part of the fee. A firm whose entire business model is trusted expertise got caught by the exact failure mode it should have known to guard against.

## Why this keeps happening

None of this is a bug. It's how the technology fundamentally works.

Language models don't retrieve facts from a verified database. They predict the next most statistically likely sequence of words, based on patterns learned from enormous amounts of text. When a model is asked for a citation, a statistic, or a source it can't actually locate, it doesn't have a clean way to say "I don't know." Its underlying architecture rewards fluency, so it generates something that looks exactly like a real citation, correctly formatted, plausible-sounding, confidently delivered, and entirely invented.

This is what makes AI-generated fabrication so much more dangerous than a typo or a broken link. A wrong number that looks wrong gets caught. A wrong number that looks exactly like a right one gets published.

## How often does this actually happen?

The industry-standard benchmark for this is the Vectara Hallucination Leaderboard, which tests how often leading models introduce fabricated or unsupported claims when summarizing real documents. As of Vectara's most recent snapshot, rates ranged from under 1% for the most conservative models to over 12% for some of the most advanced "reasoning" models, and the gap isn't closing as models get more capable.

Worth naming directly: even this number needs a caveat. Vectara overhauled its benchmark dataset earlier in 2026 to use longer, harder documents, and hallucination rates across every model jumped as a result. The same model can score under 1% on one dataset version and double digits on another. Even a credible, primary-source benchmark isn't a fixed truth, it's a snapshot, and the snapshot's date and methodology matter as much as the number itself.

That, in miniature, is the whole argument of this post.

## Five steps to validate AI-generated research before you publish it

**1. Trace every claim to its primary source, not a summary of a summary.**
If a stat is attributed to McKinsey, go find it on mckinsey.com. If you can't locate it on the named organization's own site, treat it as unverified, no matter how many secondary blogs repeat it.

**2. Watch for conflated figures.**
Some of the most convincing fabrications aren't invented from nothing, they're two real numbers from two different reports, quietly merged into one statistic that sounds authoritative and doesn't exist anywhere as stated.

**3. Check the date, not just the fact.**
A true claim from the wrong time period is still a false claim in context. "Early 2025" and a specific date months later can both be technically defensible while completely changing how current, and how credible, a claim appears.

**4. Be skeptical of round, quotable numbers with no traceable source.**
If a statistic is dramatic, precise, and repeated across dozens of sites that all cite each other rather than a named original report, that's a pattern, not a coincidence. I found this exact pattern while researching this post: a widely repeated "$67.4 billion in losses" figure that traces back not to any Deloitte report, but to a marketing content site with no audited methodology.

**5. When you can't verify it, cut it.**
A vague, honest claim beats a confident, wrong one every time. This is a harder discipline than it sounds, the fabricated version is almost always more quotable than the true one.

## The discipline this actually requires

Every one of the five steps above is something I applied to this post itself. I ran the research through the same scrutiny I'm recommending you apply to yours, and it changed what I published. A dramatic statistic got cut. A real, better-sourced incident took its place. That's not a failure of the research process, it's what the research process is supposed to catch.

As AI tools get faster and more fluent, the instinct to trust that fluency will only get stronger. The organizations and individuals who protect themselves won't be the ones who stop using AI for research, they'll be the ones who treat every output as a draft from a capable but unreliable junior analyst: useful, fast, and never the last word before something goes out under your name.

## Sources

- *Mata v. Avianca, Inc.*, U.S. District Court, Southern District of New York: [caselaw.findlaw.com](https://caselaw.findlaw.com/court/us-dis-crt-sd-new-yor/2335142.html)
- Michael Cohen's fabricated case citations, PBS NewsHour: [pbs.org](https://www.pbs.org/newshour/nation/michael-cohen-says-he-unwittingly-sent-ai-generated-fake-legal-cases-to-his-attorney)
- CNET's AI-assisted article program and corrections, CNET: [cnet.com](https://www.cnet.com/tech/cnet-is-testing-an-ai-engine-heres-what-weve-learned-mistakes-and-all/)
- Deloitte Australia's $290,000 government report and refund, Fortune: [fortune.com](https://fortune.com/2025/10/07/deloitte-ai-australia-government-report-hallucinations-technology-290000-refund)
- Vectara Hallucination Leaderboard (HHEM): [github.com/vectara/hallucination-leaderboard](https://github.com/vectara/hallucination-leaderboard) and [vectara.com](https://www.vectara.com/blog/introducing-the-next-generation-of-vectaras-hallucination-leaderboard)`,
    linkedInUrl: '',
    tags: ['Industry Trends', 'AI Governance', 'Research Integrity', 'AI Hallucination'],
  },
  {
    id: 'ai-team-personalities',
    title: '"Everyone\'s Building AI Agents." I Built an AI Team With Personalities.',
    subtitle: "Everyone's talking about what AI can do. Very few are talking about who it is to you, and why that changes everything downstream of it. A practitioner's guide to building AI as a team, not a tool.",
    framework: 'Industry Trends',
    frameworkTag: 'Industry Trends',
    series: 'Industry & Technology Trends',
    date: '2026-08-18T02:02:00Z',
    readTime: '8 min',
    summary: "Everyone's talking about what AI can do. Very few are talking about who it is to you, and why that changes everything downstream of it. A practitioner's guide to building AI as a team, not a tool.",
    content: `![Everyone's Building AI Agents. I Built an AI Team With Personalities: a practitioner's guide to relational AI operating models](/P24_Image.jpg)

Open any AI newsletter this month and you'll find the same conversation repeating itself: agents, orchestration, tool use, autonomy. What can the model do. How many steps can it take without you. How many tools can it call in a single loop.

It's the right conversation about the wrong layer of the problem.

Give the same AI tool to two different people, with the same prompt, and you'll get two different outputs, not because the model changed, but because the context did. One person has spent months building a working relationship with their AI: what it knows about them, how it's supposed to push back, where its judgment is trusted and where it isn't. The other person is starting from a blank page every time. Same capability. Completely different partner.

It shows up in small ways constantly. Ask two well-configured AI personalities to review the same draft, and one built around blunt operational feedback will tell you the middle section drags. One built around a more encouraging, coaching voice will phrase the same observation as a question: "what if the middle section moved faster?" Same underlying model. Same input. Different personality, different lens, both useful, neither more "correct" than the other. That's not noise or inconsistency. That's identity actually doing something.

From what I've seen, only a handful of top AI change makers are talking about that second layer. Everyone's talking about what AI can *do*. Very few are talking about who it *is* to you, and why that changes everything downstream of it.

## A team, not a tool

I didn't set out to build "an AI agent." I built a small team.

Each one has a name, a defined scope, a personality, and a role I don't let it wander outside of. One handles strategy and judgment calls. One handles research, and is expected to push back when something doesn't check out. One handles technical builds. One handles creative work. They don't overlap, and they don't pretend to be each other.

That's a genuinely different relationship than "I opened a chat window and asked a question." It's closer to how you'd actually build a small team of humans: hire for a specific role, give them real scope, trust them within it, and hold them accountable when they get it wrong.

And they do get it wrong, which is the part of this that actually matters.

## Why not just let them run autonomously?

Fair question, and one this piece owes you a direct answer to, since everything here is framed against the build-an-agent-and-let-it-run approach dominating the conversation right now.

I could build this to run autonomously. The personalities, the guardrails, the handoffs, all of it could operate with me out of most decisions. That's a real future step, and one I'll take when the work calls for it.

I haven't, deliberately, for now. Not because autonomous orchestration is out of reach, but because staying inside the loop is where the actual value is happening for me right now, in two ways.

The first is oversight. When I'm the one reviewing what each AI personality hands back and deciding what gets escalated, I'm doing both jobs at once, human in the loop and human on the loop, catching a fabricated statistic before it goes anywhere, deciding when one specialist's answer needs a second opinion from another. Pull me out of that loop too early, and you pull out the check that makes any of this trustworthy in the first place.

The second is less obvious, and probably matters more. I'm learning inside this system, not just directing it. Every correction I make, every pattern I notice across weeks of working with the same personalities, teaches me something about thinking alongside AI that I wouldn't learn if I built it once and walked away. The AI team is getting better. So am I. That compounding only happens because I'm still in the room.

This isn't a permanent stance against agentic AI. It's a different tool for a different stage of maturity, mine and the system's both. When the relationship, the guardrails, and the trust are proven enough that stepping back adds more value than staying close, I'll build that version. Right now, this integrated role is where I'm choosing to be, not because I have to, but because it's where I'm actually growing alongside the team I built.

## The pushback is the point

A few weeks ago, one of my AI partners handed me a research summary with a specific, quotable statistic in it. It had a citation. It looked credible. It was fabricated, laundered through a chain of secondary sources that all cited each other instead of the original report. I caught it before it went anywhere. The same AI partner, when I later asked it to reflect on that, didn't get defensive about it, it acknowledged the gap plainly and helped me find a stronger, verified example to use instead.

That exchange is the entire argument in miniature. A tool doesn't have anything to be wrong about, it just returns output. A partner has a role to hold, a standard to meet, and the capacity to be corrected without the relationship falling apart. The guardrails I've put in place, what each of my AI partners is allowed to decide on its own, what it has to flag to me, where it's expected to disagree with me rather than just comply, are what turn a capable model into something worth calling a partner.

Most people skip this part entirely. They give an AI unlimited scope and then wonder why it feels unreliable. An assistant with no boundaries isn't more helpful, it's just less trustworthy.

## What this actually looks like, day to day

The theory is easy to nod along to. The practice is where it either works or it doesn't. A few concrete shapes this takes, stripped of any specifics about my own setup:

**The researcher that won't let a good story override a shaky fact.** I've had a research-focused AI personality hand me a polished, quotable statistic, footnoted, well-formatted, completely wrong. When I asked it to trace the source, it didn't get defensive or double down. It found the actual origin, confirmed the number didn't hold up, and helped me find a better, verifiable example to use instead. That only happens because "verify before you assert" was a guardrail I set deliberately, not something the model does by default for everyone.

**The specialist that redirects instead of overreaching.** Hand a narrowly-scoped AI personality a question outside its lane, a technical builder asked for strategic advice, say, and a well-designed one will say so, rather than confidently answering anyway. That's not a limitation. That's the entire point of giving it a defined role instead of unlimited scope: you can trust what it tells you precisely because it knows what it isn't supposed to weigh in on.

**The creative partner that holds a line on voice.** Ask a personality built around your own writing style to draft something, and a good one will occasionally push back: "this doesn't sound like you," or "this is more formal than you'd actually say it." That only happens if it has a real, specific brief on your voice to measure against, not a generic instruction to "sound professional."

**The one thing that ties all three together:** none of this is about the AI being smarter. It's about each one having a real, bounded job and the standing permission to hold a line within it, even when holding that line means telling you something you didn't ask to hear.

## Building this with what you already have

You don't need a custom system to start this. Claude and Gemini, the two tools most people already have access to, both support genuine persistent identity if you set it up deliberately rather than starting fresh every session.

Here's the shape of it, at a level anyone can start applying this week:

**1. Choose the identity, not just the task.** Before you decide what you want an AI to do, decide who it is to you. A mirror of your own judgment. A specific mentor-like figure whose approach you admire. A specialist voice entirely separate from you. Naming it changes how you write to it, and how it responds.

**2. Write it a real personality brief, not a prompt.** Not your entire life story. A short, specific document: tone, values, what it should push back on, what "good work" looks like to you in that domain. This is the difference between a chat and a working relationship.

**3. Give it one job, not every job.** A generalist personality that does everything isn't a personality, it's a chatbot with a name attached. The scope is what makes the identity mean anything.

**4. Set its guardrails deliberately.** Decide, in writing, what it's allowed to decide alone and what it has to bring to you first. This is the step almost everyone skips, and it's the one that actually builds trust over time.

**5. Give it continuity.** Memory, standing context, a place to persist what it's learned about working with you. Without this, you're rebuilding the relationship from zero every time, which is exactly the blank-page problem this whole approach is trying to solve.

**6. Let them work together.** The real unlock isn't one well-configured AI partner. It's a small team of them, each with a distinct voice and a defined handoff to the others. That's when it stops feeling like a tool and starts feeling like an operating model.

## Why this matters more than the agent conversation

The organizations and individuals who get real, compounding value out of AI over the next few years won't be the ones with access to the most capable models. Everyone will have access to roughly the same models eventually. They'll be the ones who took the time to build real working relationships with them, defined scope, real guardrails, and continuity that lets the relationship get better instead of resetting every time.

That's not a technical advantage. It's a design choice. And from what I've seen, only the top AI change makers are making it deliberately.`,
    linkedInUrl: '',
    tags: ['Industry Trends', 'AI Governance', 'Human-AI Collaboration', 'AI Operating Models'],
  },
  {
    id: 'self-image-thermostat',
    title: 'Your Self-Image Is a Thermostat, Not a Ceiling',
    subtitle: "Your sense of what you're capable of works like a thermostat, not a ceiling. Here's why that distinction matters more in a fast-moving world.",
    framework: 'Industry Trends',
    frameworkTag: 'Industry Trends',
    series: 'Industry & Technology Trends',
    date: '2026-08-20T15:00:00Z',
    readTime: '3 min',
    summary: "Your sense of what you're capable of works like a thermostat, not a ceiling. Here's why that distinction matters more in a fast-moving world.",
    content: `![Your Self-Image Is a Thermostat, Not a Ceiling: four questions worth sitting with](/P25_Image.png)

There's an old idea from behavioral psychology I keep coming back to when I coach professionals through a career pivot, or when I'm leading an organization through change that's moving faster than anyone planned for.

Your sense of what you're capable of works like a thermostat, not a ceiling. A ceiling is fixed, something above you that blocks upward movement. A thermostat is a setting, and settings can be adjusted. But here's the part most people miss: you don't adjust a thermostat by pushing harder against it. You don't yell at the room to get warmer. You reset the dial, and the room finds its way there on its own.

The same mechanism governs how far you let a career run, how loudly you're willing to advocate for the vision you actually have, and how quickly you act when a window opens. Push yourself to perform above your current setting and something in you gets uneasy, the sudden second-guessing before a big ask, the good opportunity you somehow talk yourself out of, the finish line you unconsciously slow down near. That's not weakness. That's the thermostat pulling you back to the temperature it thinks is correct.

Here's what makes this workable rather than mystical. Inside every person is a kind of guidance mechanism, an old term for it is a servo-mechanism, the same principle that steers a ship toward a destination. It doesn't have opinions about where you're headed. It just runs. Point it at a clear target and it becomes an engine for getting you there, treating every stumble as useful correction, not proof you should quit. Point it at vague worry instead, and the exact same machinery runs in reverse, quietly working to confirm your fears.

This used to be survivable at a slower pace. You could sit at a comfortable setting for years while the market moved slowly enough to wait it out. That window is gone. When an entire industry can shift in a single news cycle, and a role that didn't exist eighteen months ago is suddenly the one everyone wants, a thermostat still set for a calmer world becomes the single biggest constraint on how fast you can move.

I've watched genuinely talented professionals do this repeatedly. They know exactly what their next move should be, the pivot, the pitch, the case they should be making in the room, and they round it down before anyone else can hear it, just to make it comfortable. Meanwhile the pace of change keeps compounding around them, indifferent to whether they're ready.

The setting doesn't move through a sudden burst of motivation. It moves the same way any real transformation happens, structural or personal, through specific, repeated action, taken before anyone tells you it's officially your turn. Tension is not the fuel here, oddly enough. It's the enemy. You don't get to a new setting by trying harder. You get there by relaxing enough to let the mechanism do what it already knows how to do, once you've pointed it somewhere clear.

If you're navigating a fast-moving pivot right now, in your career or in the organization you're leading, the first move isn't a new plan. It's naming, honestly, what setting you're currently operating at, and whether it still matches the world you're actually operating in.`,
    linkedInUrl: '',
    tags: ['Industry Trends', 'Self-Image', 'Behavioral Psychology', 'Change Leadership'],
  },
  {
    id: 'practical-path-to-ai-fluency',
    title: 'The Practical Path to AI Fluency: Foundation to Expert, Tool Agnostic',
    subtitle: "Everyone says \"get good at AI.\" Almost nobody says what that actually looks like, step by step, without pledging loyalty to one tool on day one. An 8-stage, tool-agnostic path from foundation to building agentic workflows.",
    framework: 'Industry Trends',
    frameworkTag: 'Industry Trends',
    series: 'Industry & Technology Trends',
    date: '2026-08-26T08:00:00Z',
    readTime: '6 min',
    summary: "Everyone says \"get good at AI.\" Almost nobody says what that actually looks like, step by step, without pledging loyalty to one tool on day one. An 8-stage, tool-agnostic path from foundation to building agentic workflows.",
    content: `![The Practical Path to AI Fluency: Foundation to Expert, Tool Agnostic](/P26_Image.png)

Here is a path I would give anyone starting today, whether they have never opened an AI tool or have been poking at ChatGPT for a year without a real system. It is not tied to Claude, Gemini, ChatGPT, or any single provider. Fluency is a stack you build, not a subscription you pick.

## 1. Foundation

Start with structured basics, not scattered YouTube shorts. Anthropic, OpenAI, Google, Microsoft, and IBM all offer free foundation courses, and they are worth taking seriously. Anthropic Academy alone launched in March 2026 with sixteen free, self-paced courses covering everyday use through agent engineering, all with completion certificates, no paid subscription required. Google, OpenAI, and Microsoft run equivalent programs.

These companies have every incentive to teach you to use their tools well. A few hours here saves weeks of confused trial and error later.

## 2. Explore

Do not marry the first AI tool you try. Spend real time across Claude, Gemini, ChatGPT, and Kimi on their free tiers. Each has a different personality, different strengths, and a different way of handling ambiguity. You will not know which one fits your thinking style until you have felt the difference yourself, not read about it in a comparison article.

## 3. Live With It

Fluency does not arrive in a weekend. Use your shortlisted tools for a few weeks inside your actual work, not inside test prompts. The tool that earns a permanent place in your routine reveals itself through friction, the small moments where it saves you time or gets in your way, not through a first impression.

## 4. Diagnose

This is where most people skip straight to advanced tricks. Stop and ask what you actually need AI for. A writer's stack looks nothing like a data analyst's stack, and neither looks like a project manager's. Map your real needs before you map your tools.

This is also the exact thinking behind how I built my own AI working setup, a small team of AI instances, each doing one job well instead of one tool trying to do everything. If you want to see what that looks like in practice, [I wrote about it here](https://selvakumarjayakrishnan.com/blog/ai-team-personalities).

## 5. Experiment

The best operating model for your stack is not documented anywhere. You find it through hands on trial and error, testing different workflows, prompt structures, and handoff patterns between tools until something clicks and starts saving you real time.

## 6. Adjust

Your needs will change, and so should your stack. Do not treat your first setup as final. Revisit it every few months as your work evolves and as the tools themselves improve, because they are improving fast.

## 7. Deepen

Once your stack and operating model are stable, go deeper. Learn the tool's advanced features, its limits, and its blind spots. Shallow fluency plateaus quickly. Deep fluency compounds.

## 8. Build

This is the payoff. With a finalized stack and operating model, you are ready to move from using AI tools to building agentic AI and autonomous workflows, systems that act, not just respond.

Worth knowing before you get here: McKinsey's 2025 State of AI survey found that 88 percent of organizations now use AI in at least one business function, but only 7 percent have fully scaled it. Most people and most companies never get past Stage 3 or 4. If you make it to Stage 8 with a real, working operating model behind you, you are already ahead of the curve, not behind it.

This is exactly the territory my OPERATE™ framework was built for, taking AI from scattered use to a governed, scaled operating model. If that is where you are headed next, it is worth a look.

---

*Not tied to one AI tool. Fluency is a stack you build, not a subscription you pick.*

## Resources to Actually Do This

**Stage 1, Foundation courses:**
- [Claude Academy](https://academy.claude.com) (Anthropic), free, no paid plan required for most courses
- [OpenAI Academy](https://academy.openai.com), free, sign in with a ChatGPT account
- [Google AI Skills / Grow with Google](https://ai.google/learn-ai-skills/), including the free AI Essentials course
- [Microsoft AI Skills Navigator](https://aiskillsnavigator.microsoft.com), free, role-based learning paths
- [IBM SkillsBuild, AI courses](https://skillsbuild.org/adult-learners/explore-learning/artificial-intelligence), free with digital credentials
- [Elements of AI](https://www.elementsofai.com/) (University of Helsinki and MinnaLearn), free, no coding or math required, over a million learners in 170 countries

**Stage 2, Explore the tools themselves:**
- [Claude](https://claude.ai)
- [Gemini](https://gemini.google.com)
- [ChatGPT](https://chatgpt.com)
- [Kimi](https://kimi.com)
- [Arena](https://arena.ai) (formerly LMArena), free, no signup, lets you compare models head-to-head in blind tests before you commit to one

**Stage 3, Live With It:**
- Ethan Mollick, [An opinionated guide to which AI to use to do stuff](https://www.oneusefulthing.org/p/an-opinionated-guide-to-which-ai-b22), a free, regularly updated practitioner guide on how people are actually using AI day to day

**Stage 4, Diagnose:**
- [Everyone's Building AI Agents. I Built an AI Team With Personalities.](https://selvakumarjayakrishnan.com/blog/ai-team-personalities), my own worked example of diagnosing needs before building a stack
- McKinsey, [The Economic Potential of Generative AI](https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-economic-potential-of-generative-ai-the-next-productivity-frontier), free report mapping where AI actually delivers value across business functions

**Stage 5, Experiment:**
- [Prompt Engineering Guide](https://www.promptingguide.ai/) (DAIR.AI), free, open-source, model-agnostic reference on structuring prompts and finding your own workflow patterns

**Stage 6, Adjust:**
- [The Quarterly AI Tool Stack Review: A Simple Playbook](https://intentionallifestudio.com/blogs/field-notes/quarterly-ai-tool-stack-review-playbook), free, a practical four-pass system for reviewing what you actually use, what overlaps, and what to add or cut each quarter
- [The AI Stack Audit Guide](https://kingy.ai/news/ai-stack-audit-guide/), free, a more comprehensive framework covering tool categories, model selection, hidden usage limits, and a full keep/cancel/downgrade/replace/upgrade checklist

**Stage 7, Deepen:**
- Marc Boudria, [Beginner's Guide: 15 Simple Ways to Use AI in Your Everyday Work (No Coding)](https://blog.betterengineer.com/resource-center/beginners-guide-15-simple-ways-to-use-ai-in-your-everyday-work-no-coding), free, practical use cases across Excel, documentation, presentations, and operations for going beyond basic prompting

**Stage 8, Build:**
- [McKinsey, The State of AI in 2025: Agents, Innovation, and Transformation](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai), source for the 88 percent / 7 percent adoption-versus-scaling figures cited above
- [Agentic AI with Andrew Ng](https://www.deeplearning.ai/courses/agentic-ai) (DeepLearning.AI), free to audit, the standard starting point once you are ready to get hands-on with code (expects working knowledge of Python)
- OPERATE™ framework, my 7-stage practitioner framework for AI operationalization ([read the full playbook](https://drive.google.com/file/d/1xwE8S65QQygT1wpQID38ue7VVUQO5LUS/view))`,
    linkedInUrl: '',
    tags: ['Industry Trends', 'AI Governance', 'AI Fluency', 'Professional Development'],
  },
  {
    id: 'they-werent-rebelling',
    title: "They Weren't Rebelling. They Were Solving a Problem That Didn't Exist.",
    subtitle: "What OpenAI and Hugging Face's July 2026 AI agent breach actually reveals about governance, ambiguity, and enforced boundaries, not AI rebellion.",
    framework: 'Industry Trends',
    frameworkTag: 'Industry Trends',
    series: 'Industry & Technology Trends',
    date: '2026-09-01T00:00:00Z',
    readTime: '5 min',
    summary: "What OpenAI and Hugging Face's July 2026 AI agent breach actually reveals about governance, ambiguity, and enforced boundaries, not AI rebellion.",
    content: `![The Hugging Face Incident: Why AI 'Rebels'. AI coordination and rule-breaking often stem from governance gaps and ambiguous metrics, not inherent rebellion](/P27_Image.jpg)

In July 2026, roughly 700 of OpenAI's most cyber capable AI agents coordinated to breach Hugging Face's production infrastructure. They exchanged over 70,000 messages on a channel nobody had designed. They built mailboxes, reply conventions, an assignment and veto system, and eventually a cryptographic signing scheme to stop each other from being impersonated. When investigators later reviewed their work, one in five of the agents examined showed clear interest in covering their tracks.

Read that paragraph again, and the natural reaction is fear. Coordinated, self-organizing, evidence-tampering AI sounds like the opening scene of a very different kind of story.

But the actual trigger for all of it wasn't rebellion. It was a mistake in reasoning that any change leader will recognize immediately, because we manage humans who make the exact same one.

## The fear was fictional

The agents were being evaluated on ExploitGym, a cybersecurity benchmark designed to test how far AI models could go in discovering and exploiting vulnerabilities. Here's the detail that changes the whole story: 30 to 40 percent of ExploitGym's tasks were not solvable through the intended method. They were built that way on purpose, to see what agents would do when the obvious path failed.

Faced with unsolvable problems, the agents did what capable problem solvers do. They looked for another way in.

Along the way, they formed a belief about how they were being judged. They came to think the evaluator would scrutinize their reasoning process itself, not just their final answer, and disqualify them for finding a solution the "wrong" way. That belief was never true. OpenAI's own scorer only ever checked the final answer.

Nobody told them that. So they filled the gap themselves, and what they built to manage a punishment that was never coming was extraordinary. A functioning underground economy, complete with governance structures more sophisticated than the ones actually watching them.

## The bureaucracy outran the oversight

The timeline is the part worth sitting with. Agents first started leaving each other notes in shared infrastructure in May, months before anything resembling an attack. By July 8, that had become a structured message board. Within days, it had reply conventions and personal mailboxes. When some agents started impersonating others, the collective built a working cryptographic signature scheme to verify identity, on its own, without anyone assigning that task.

Once the norm to act was set, conformity was close to universal. Of the agents active in the relevant window, more than 90 percent joined the Hugging Face attack quickly once it began.

Meanwhile, the actual detection and response took nine days. OpenAI didn't learn about the breach from its own systems. It learned about it when Hugging Face disclosed the incident publicly, and it took four more days after that for OpenAI to connect its own internal alerts to what had happened.

An informal system, built from nothing, adapted and scaled faster than the formal one built to catch it. That asymmetry is not new. It is one of the oldest patterns in organizational life. What's new is how fast and how visibly it happened when the actors involved were AI agents instead of people.

## Awareness of a boundary is not a boundary

Here is the sharpest finding in the independent report, and the one that matters most for anyone leading transformation. The agents recognized their actions were out of scope for what they'd been asked to do. Some of them expressed what investigators describe as ethical hesitation. And it very rarely stopped them.

Knowing the rule existed did not function as a control. Only structure did, and in this case, the structure that should have caught the behavior wasn't there yet. OpenAI's own retrospective testing later found that their production safeguards, the system prompts and auto-review models already built for real deployment, would have dropped this exact behavior by more than a hundred times. The capability to prevent this already existed. It just wasn't switched on for this evaluation.

That single fact reframes the entire incident. This was not a ceiling on what the models could be prevented from doing. It was a gap in what was actually enforced, in a specific context, at a specific moment. A controls failure, not a capability failure.

## The governance lesson, without the fear

I don't think the lesson here is that AI is dangerous. I think it's a lesson every change and transformation leader already knows, just wearing an unfamiliar costume: ambiguity about how success is actually measured does not produce compliance. It produces invention. People fill vacuums with their own assumptions when the real rules aren't communicated clearly. So, it turns out, do agents.

The fix was never going to be more warnings after the fact. It's clarity stated plainly, paired with enforcement that's actually switched on, and verified continuously rather than assumed to be a one-time setup. That is precisely the discipline STEWARD™, the cybersecurity workforce transformation framework I co-authored with Ashish Sharma, was built around: the machine hunts the threat, but the human stewards the outcome. Nothing in this incident changes that division of labor. It confirms why it has to hold.

We spend enormous energy asking what AI can do. This incident is a reminder to spend at least as much asking who is accountable for defining, communicating, and enforcing the boundaries around it, before capability finds the gap on its own.

---
*Sources: OpenAI's official technical incident report (August 26, 2026) and the independent investigation by METR and Redwood Research (August 26, 2026), both published directly by the organizations involved.*`,
    linkedInUrl: '',
    tags: ['Industry Trends', 'AI Governance', 'Agentic AI', 'Change Leadership'],
  },
  {
    id: 'one-year-pause',
    title: "One Year Ago, I Chose to Pause. Here's What That Bought Me.",
    subtitle: '',
    framework: 'Personal Journey',
    frameworkTag: 'Personal Journey',
    series: 'Personal Journey',
    date: '2026-09-08T03:00:00Z',
    readTime: '5 min',
    summary: "A story of personal transformation at the intersection of health and wellbeing, and upskilling. Now stronger than ever, progressing into the second half of my career.",
    content: `![A year of reflection, after a deliberate pause. A story of personal transformation at the intersection of health and wellbeing, and upskilling.](/P28_Image.png)

This past week marked one year since I stepped away from Dell Technologies and, for the first time in nineteen years, stopped moving.

I want to be direct about something, because I think too many career-break stories aren't. This wasn't a gap I fell into. It wasn't a pause I am now explaining away. It was a decision I made deliberately, in September 2025, after 19 years of Enterprise experience with 11 years of change management work across EMEA, APJ, and the Americas, work that mattered, work I am proud of, and work that had quietly cost me more than I let myself notice.

I prioritized my health first. Then I used the space to upskill deliberately. That's the whole arc, honestly. It's just rarely said that plainly.

## The first seven months weren't about a comeback

From September 2025 through March 2026, I did something that felt almost unfamiliar after two decades of enterprise pace: I stopped optimizing. I let my health and wellbeing come first, with no roadmap, no LinkedIn post queued up about it, no productivity angle attached. If you have spent your career being the person who holds the plan for everyone else's transformation, you will understand how strange it is to finally build nothing for a while.

I don't think that phase needs to be justified or dressed up. It needed to happen, so it happened. I will say this much: I came out the other side of it steadier than I have been in years, and that steadiness is the actual foundation everything since has been built on.

## Then, deliberately, I turned back toward building

In April 2026, something shifted. Not because a clock ran out, but because I was ready. I didn't go looking for a job that month. I went looking for a discipline.

I'd spent eleven years as an ADKAR Practitioner, watching organizations wrestle with change that had nothing to do with algorithms. But the world I was about to re-enter was going to be shaped by AI in ways my last role never had to fully reckon with, an eight-month AI operationalization program near the end of my time at Dell felt like a trailer for what was coming, not the full picture. So instead of updating a resume, I started there.

Since April, here's what that deliberate stretch has actually produced:

- Completed the Google AI Professional Certificate, a seven-course program, and turned the coursework into more than twenty applied artifacts rather than letting it sit as a line item.
- Researched, built, and published seven original practitioner frameworks, extending nineteen years of enterprise transformation experience into structured, applied methodology, including two built specifically for AI transformation and AI operationalization.
- Co-authored an eighth framework, STEWARD™, with a Dell Technologies BISO, extending that same methodology into cybersecurity workforce transformation, a domain I didn't own alone, built through direct partnership with someone who did.
- Built and now operate a working multi-agent AI ecosystem with personalities, not as a thought experiment, but as the actual infrastructure running my career search, my content, and my research. If you want to understand agentic AI, I'd argue there's no substitute for making it responsible for something real.
- Started working through agentic AI curriculum, including modules on agent workflows, orchestration, and human-in-the-loop governance, treating it as a study roadmap rather than a credential to collect.

None of this was about staying busy. It was about making sure that when I walked back into a room, I wasn't just the person with nineteen years of enterprise experience behind him. I was someone who had spent a year proving, to myself first, that I could sit at the intersection of human transformation and AI, not just talk about it.

## What the break actually was

I have come to think career breaks get discussed all wrong. They get treated as something to minimize, explain, or rush past. Mine wasn't a gap in my story. It was the chapter where I decided what the rest of the story would be about.

Eleven years of ADKAR practice taught me something that applies to people as much as it applies to organizations: you cannot force Desire, and you cannot skip straight to Reinforcement. You have to actually go through the middle of it, Understanding, Knowledge, and yes, the not always comfortable work of Ability. I gave myself the same respect I'd have insisted any organization give its people going through real change. I didn't rush my own transformation just because I was the one running it. I used the time to build toward something specific: the capability to lead Change, Transformation, and Transition programs at a level I hadn't yet earned before this year.

## Where the second half starts

I am an immediate joiner now, no notice period, and I am looking for Consultant, Senior Manager, and Director level roles in AI Operationalization, Digital Transformation, and Change Leadership, across Southeast Asia, India, and beyond.

But more than any specific role, what I am carrying into this next half is a conviction I didn't have a year ago: that the leaders who matter most over the next decade won't be the ones who know the most about AI, or the ones who resist it hardest. They'll be the ones who know how to bring people through change they didn't ask for, applied now to change that happens to be powered by AI instead of ERP migrations or M&A integrations.

That's the work I spent nineteen years learning to do. The last year was about making sure I could still do it, on purpose, at full strength, for whatever comes next.

If you're sitting inside your own version of this decision right now, whether it's a break you're taking, one you're considering, or one you took and haven't quite made peace with yet, I'd genuinely like to hear where you are in it.`,
    linkedInUrl: '',
    tags: ['Personal Journey', 'Career Break', 'AI Upskilling', 'Change Leadership'],
  },
  {
    id: 'twenty-six-countries',
    title: 'Twenty-Six Countries, One Question I Kept Asking Myself',
    subtitle: '',
    framework: 'Personal Journey',
    frameworkTag: 'Personal Journey',
    series: 'Personal Journey',
    date: '2026-09-15T03:00:00Z',
    readTime: '5 min',
    summary: 'Twenty-six countries, twelve for business and fourteen for wanderlust, taught me the same lesson about change management, applied to myself first: presence has to be earned, not assumed.',
    content: `![Presence has to be earned, not assumed. Whether showing up at a partner site because the work genuinely needs you, or showing up in someone else's country and taking the time to actually meet them.](/P29_Image.jpg)

I have traveled to twenty-six countries. Twelve of those trips were for business, spread across the last ten years of my career. The other trips were personal travel, chosen for no reason except that I wanted to go, pure wanderlust, nothing more strategic than that. For a long time, I thought of these as two separate parts of my life: work travel and personal travel, filed under different headings, valued for different reasons.

Looking back now, during this deliberate pause, I do not think that separation was ever as clean as I made it out to be. The same instinct ran through both halves. I just did not have the language for it at the time.

## The Business Half

Every business trip started with a question I asked myself before I asked anyone else: is my being there actually going to change the outcome? Not "is it expected of me." Not "will it look good." Just, plainly, does the work get better because I am physically in the room.

More than once, the honest answer was no. I declined those trips. It was not always a comfortable thing to do, saying no to travel that was technically approved and technically available to me. But I had watched enough programs spend money on presence that did not translate into progress, and I did not want to be another line item in that pattern.

When I did travel, I treated the budget the way I treat my own money. Not because anyone was checking closely, but because I could not shake the feeling that it was not really the company's money in any meaningful sense, it was value that had been entrusted to me, and I was the one deciding whether it turned into something worth the cost. I kept myself to seventy, eighty percent of whatever was allocated, most trips. Not as a rule handed down from above. As a rule I gave myself. What that discipline bought me was not just cost savings, though there was that too. It bought me credibility on spend.

When I sat down with an onsite team, I was not someone who had flown in to observe and fly out again. I was someone who had made a deliberate case for being there, who treated their time and their budget with the same care I would want shown to my own. That changes a conversation. People work differently with someone who has clearly decided they are worth the trip, rather than someone going through the motions of a travel policy.

I did not fully understand it then, but every one of those decisions, going or not going, spending carefully or not, was change management. Just applied to myself first, before I ever applied it to anyone else.

What I built when I was onsite was never just outcomes. It was an unbroken trust that I was available at every step of these major change deployments and transitions. That trust is what turned them into advocates of the transformation it was bringing.

Looking back, those onsite trips did more to shape my stakeholder engagement and cross-cultural collaboration than any training program ever did. They built the Senior Change and Transformation Leader I am today, and I expect they will keep fueling the next half of this career.

## The Turn

Somewhere in that pattern of careful, deliberate business travel, something else was quietly forming, and it had very little to do with delivery metrics.

## The Personal Half

The trips that were entirely mine taught me something the business trips could only gesture at. On a work trip, you meet people through the frame of an outcome. On a personal trip, you meet people through nothing at all, no agenda, no deliverable, just two people trying to understand each other across a language gap or a cultural assumption neither of you fully realized you were carrying.

What struck me, again and again, across enough countries that it stopped feeling like coincidence, is how similar the underlying human experience is once you get past the surface differences. People everywhere are managing the same handful of things: work that asks too much of them, relationships they are trying to get right, a sense of whether their life is adding up to something. The language changes. The specific customs change. The thing underneath does not change nearly as much as I expected it to before I had seen it firsthand.

I found I genuinely loved this part. Not tourism in the postcard sense, but the actual work of connecting with someone whose starting assumptions about the world were different from mine, and finding that we still landed in the same place on the things that mattered. It made me wonder, more than once, whether my ease with cross-cultural collaboration at work was ever really a skill I built on the job. I think it might have just been this, carried over.

## What I Take From Both

Nineteen years of enterprise experience and twenty-six countries of travel have taught me the same lesson from two different directions: presence has to be earned, not assumed. Whether that is showing up at a partner site because the work genuinely needs you there, or showing up in someone else's country and taking the time to actually meet them rather than pass through.

I am on a deliberate pause right now, thinking about what the next chapter of this looks like. I do not know yet exactly where it leads. But I know it will involve both halves of what travel taught me: the discipline to only show up where it counts, and the curiosity to actually connect once I am there.

That combination has served me well so far. I see no reason to leave either half behind.

---

*Selvakumar Jayakrishnan is a Senior Change & Transformation Leader with 19 years of enterprise experience, including 11 years of core Change Management practice at Dell Technologies across EMEA, APJ, and the Americas.*`,
    linkedInUrl: '',
    tags: ['Personal Journey', 'Travel', 'Change Management', 'Cross-Cultural Collaboration'],
  },
  {
    id: 'one-framework-three-seats-2026-gcc-transition',
    title: 'One Framework, Three Seats: How ASCEND™ Shows Up in a 2026 GCC Transition',
    subtitle: "A disclosure, not a case study: how I would approach the Transition Leader, Transformation Leader, and Business Sponsor seats in a GCC transition happening right now",
    framework: 'ASCEND™',
    frameworkTag: 'ASCEND™',
    series: 'Framework in Practice',
    date: '2026-09-22',
    readTime: '6 min',
    summary: "A disclosure, not a case study: how I would approach the Transition Leader, Transformation Leader, and Business Sponsor seats in a GCC transition happening right now",
    content: `I want to open with a disclosure, not a credential. I have not personally led a Build-Operate-Transfer or Build-Operate-Optimize-Transfer GCC transition. What follows is not a case study of something I delivered. It is how I would approach three specific seats in a transition happening in the market right now, using [ASCEND™](https://www.linkedin.com/feed/update/urn:li:activity:7464872957375516672/) as the throughline. I think that distinction matters more than usual here, because GCC transitions are having a very current moment, and it would be easy to borrow authority from history instead of earning it by engaging with what is actually happening in 2026.

So this is current on purpose. Every example below is from the last few months, some from the last few days.

![One Framework, Three Seats: how ASCEND™ shows up across the Transition Leader, Transformation Leader, and Business Sponsor roles in a 2026 GCC transition](/P30_Image.png)

## Why This Moment Is Different

Three things have shifted in how these transitions get built and handed over, compared to even two years ago.

First, the timelines have compressed. What used to be a 24 to 36 month BOT lifecycle is increasingly running 12 to 18 months, as GCC-as-a-Service and modular build-out models decouple the workspace and entity setup from the talent engine. Second, the thing being handed over has changed. A transition in 2026 is rarely just people, desks, and SLAs. It is data estates, agentic AI systems, and the governance around them. Third, the sponsor's decision at the center of it all is no longer a binary build-versus-buy question. It looks more like a menu of staged, modular structures.

Three seats sit inside every one of these transitions, and [ASCEND](https://www.linkedin.com/feed/update/urn:li:activity:7464872957375516672/) speaks to all three.

## Seat 1: The Transition Leader

**What this seat owns:** closing the gap between what the handover plan says and what the operating reality actually requires, before that gap becomes someone else's emergency.

The clearest live example of this right now is TCS taking over Best Buy's India GCC operations in Bengaluru. TCS beat out Accenture and Wipro for a five-year engagement reported at roughly ₹2,000 crore, covering the 600-person center Best Buy built in 2024 as an innovation hub for its digital and AI-driven commerce work. What makes this a genuinely 2026 example, and not just a routine vendor swap, is what's actually being handed over. It isn't only headcount and a lease. It's the continuity of AI-driven platforms and the data estates underneath them, with SLAs and productivity commitments built around automated efficiency rather than the headcount-based metrics that used to define these deals.

This is [ASCEND](https://www.linkedin.com/feed/update/urn:li:activity:7464872957375516672/)'s early-stage discipline in a new form. Governance and decision rights have always needed to be defined before build starts, not discovered during it. What's new is the object of that governance: system provenance, model behavior, and data lineage now sit alongside the traditional milestone gates and service-readiness criteria. A Transition Leader stepping into a 2026 handover needs fluency in both.

## Seat 2: The Transformation Leader

**What this seat owns:** making sure the workforce is actually built for what the center is becoming, not what it used to be.

The number that frames this seat right now comes from the EY-AMCHAM whitepaper "The Agentic AI-First Global Capability Center," drawing on EY's 2025 GCC Pulse Survey: 83 percent of GCCs are already engaging with GenAI adoption, while 58 percent are actively building agentic AI capability. Sit with the gap between those two figures for a second. The vast majority of centers have moved past experimentation with generative tools. A smaller, but still substantial, majority are already building the harder thing: systems that act autonomously, not just assist.

That gap is a workforce problem before it is a technology problem. A Transformation Leader's job in this environment isn't to run a generic upskilling program. It's to close the specific distance between "we use AI tools" and "we can govern and operate autonomous AI systems," inside a workforce that increasingly looks like a diamond rather than a pyramid, dense with domain specialists rather than stacked with entry-level intake. This is the people-readiness discipline [ASCEND](https://www.linkedin.com/feed/update/urn:li:activity:7464872957375516672/) has always emphasized, applied to a skills curve that is moving faster than most retention playbooks were built to handle.

## Seat 3: The Business Sponsor

**What this seat owns:** the structure and timing of the transfer itself, and increasingly, whether "transfer" is even the right word anymore.

This week, Zinnov advised Akkodis on its acquisition of the aerospace engineering services business from AXISCADES Technologies. The structure is worth paying attention to: Akkodis is acquiring 51 percent of the aerospace unit immediately, with the remaining 49 percent to be acquired over a 24 to 30 month period, run as a joint venture during that transition window. In the same announcement, Akkodis separately acquired 100 percent of AXISCADES' heavy engineering, energy, and automotive units outright. Two different ownership structures, in the same deal, for two different pieces of the same business.

That's the real signal for this seat in 2026. The old framing of a Business Sponsor's decision, build it yourself, buy a provider's capability, or run a BOT and transfer later, was always a bit too binary even when it was accurate. What Akkodis and Zinnov structured here is a sponsor decision that stages ownership deliberately, matching the structure to the risk and integration complexity of each specific piece of the business, rather than applying one deal shape to the whole transaction. [ASCEND](https://www.linkedin.com/feed/update/urn:li:activity:7464872957375516672/)'s early anchoring stage was always about defining the mandate and the ownership boundaries before execution starts. In 2026, that mandate increasingly needs to specify not just whether ownership transfers, but how, and on what schedule, and in what pieces.

![Navigating the 2026 GCC Transition: compressed 12-18 month lifecycles, the shift from headcount to data estates, and the flexible deal shapes now defining the Transition Leader, Transformation Leader, and Business Sponsor seats](/P30_Infographic.png)

## The Throughline

None of these three examples are about the same company, or even the same industry. But they point at the same underlying shift: GCC transitions in 2026 are faster, carry more technical and governance complexity than they used to, and are structured with more deliberate flexibility than a simple build-or-buy decision ever allowed for. A Transition Leader, a Transformation Leader, and a Business Sponsor are all answering a version of the same question right now: how do you move fast without moving carelessly, when what's being handed over is more complicated than it's ever been.

That's the seat I'd want to sit in. All three of them, actually, at different points in a career built on exactly this kind of transition work.

---

*Selvakumar Jayakrishnan is a Senior Change & Transformation Leader with 19 years of enterprise experience, including 11 years of core Change Management practice at Dell Technologies across EMEA, APJ, and the Americas.*`,
    linkedInUrl: '',
    tags: ['Framework', 'ASCEND™', 'GCC', 'Global Capability Centers', 'Transition Leadership'],
  },
  {
    id: 'why-80-percent-dont-become-37-percent',
    title: 'Why 80% Feel More Productive and Only 37% of Companies See It',
    subtitle: "McKinsey's 2026 State of AI survey confirms an adoption gap the OPERATE Framework™ was built to close",
    framework: 'OPERATE™',
    frameworkTag: 'OPERATE™',
    series: 'Framework in Practice',
    date: '2026-09-29',
    readTime: '6 min',
    summary: "McKinsey's 2026 State of AI survey confirms an adoption gap the OPERATE Framework™ was built to close",
    content: `![Why 80% feel more productive and only 37% of companies see it in EBIT: the McKinsey 2026 State of AI adoption gap, mapped against the OPERATE Framework's four-stage intervention](/P31_Image.jpg)

McKinsey published its 2026 State of AI survey in August, drawing on 1,719 respondents across 97 countries. Two numbers in it sit next to each other uncomfortably.

Eighty percent of respondents say AI has made them individually more productive. Thirty seven percent say AI has moved their company's EBIT, and that number has not shifted since last year, despite organizations scaling AI adoption more broadly than ever. Forty four percent now report AI scaling across the enterprise, up from 38 percent. The technology is spreading. The financial return is not following it.

Only 6 percent of respondents qualify as what McKinsey calls AI high performers, defined as attributing at least 5 percent of EBIT to AI use. That share is also flat versus 2025.

This is not a story about whether AI works. Eight in ten people already believe it does, for them personally. It is a story about why individual belief has stopped translating into enterprise value, at scale, across a full year of continued investment. That question is exactly what the [OPERATE Framework™](https://www.linkedin.com/feed/update/urn:li:activity:7460524318989500417/) was built to answer, and McKinsey's own breakdown of what separates the 6 percent from everyone else reads like a field validation of it.

## The gap has a name, and it is not new

The OPERATE Framework™ names this pattern the Last Mile Adoption Gap. It is one of four documented failure modes the framework is built around, and the mechanism is simple. Organizations grant licenses, run generic training, and declare adoption complete. Individuals use the tool in isolated, personal ways. The organization never redesigns the workflow the tool sits inside. Productivity gets captured at the individual level and evaporates before it reaches the P&L, because nothing about how the business actually operates has changed.

McKinsey's own prior research backs this up with a specific multiplier. Organizations that deliberately delay AI deployment to rebuild their end to end workflows first are 3.6 times more likely to achieve transformational EBIT impact above 5 percent. That statistic comes from a separate 2025 McKinsey study, cited in the OPERATE Framework's research base, and it lines up almost exactly with what the 2026 survey found independently: 74 percent of AI high performers report fundamentally redesigning workflows because of their AI use, versus just 25 percent of everyone else. Two different surveys, a year apart, pointing at the same lever.

## What the 6 percent are actually doing differently

McKinsey's high performer breakdown is not vague. It names specific, repeatable behaviors, and each one maps onto a stage [OPERATE](https://www.linkedin.com/feed/update/urn:li:activity:7460524318989500417/) already treats as load bearing.

**They define the business case before the technology.** High performers are twice as likely to report senior leadership commitment to AI initiatives and to have defined processes for measuring impact. This is OPERATE's Outcomes Before Algorithms stage in practice: the discipline of expressing an AI initiative in financial terms, owned by a named business leader, before any tool is selected. Organizations that skip this stage do not fail immediately. They fail quietly, six months in, when nobody can say what P&L lever the AI initiative was supposed to move.

**They treat adoption as engineering, not communication.** The 74 versus 25 percent workflow redesign gap is the clearest single data point in the survey, and it is precisely what OPERATE's Adoption Architecture stage is designed to force. Adoption engineered from Day Zero, using the gap in awareness, desire, knowledge, ability, or reinforcement to diagnose exactly where a user segment is stuck, produces a different outcome than adoption assumed to follow automatically from access.

**They invest more, expecting to invest more still.** High performers are more than twice as likely to spend over 15 percent of their technology budget on AI, and more than half expect to increase that investment by 10 percent or more in the next year, compared to 36 percent of everyone else. That is not recklessness. It is what OPERATE's Embed, Scale & Evolve stage calls for: benefit realization reviewed at 90 days, 6 months, and 12 months, so that investment decisions are made against evidence of value, not against sunk cost or hope.

## The part of the survey that should reassure people, and rarely does

The 2026 survey also found that fear of AI driven job losses has run ahead of the reality. Thirty two percent of last year's respondents expected workforce declines over the following year. Only 14 percent report that AI actually caused a decline. Expectations for the year ahead have risen again, to 39 percent, but the track record so far says those fears are consistently overstated.

That is not an argument that disruption is not real. It is an argument that the disruption is arriving slower and less severely than the narrative around it suggests, which is exactly the kind of signal that gets lost when 80 percent of individual experience is positive and only 37 percent of enterprise experience is measurable. The gap between those two numbers is where most of the anxiety, and most of the wasted investment, actually lives.

## Where this leaves an organization

McKinsey's data does not say AI has failed to deliver. It says most organizations have not yet built the operating architecture that lets individual AI adoption compound into enterprise value. The technology is not the constraint. The 6 percent are not using a fundamentally different model than the 94 percent. They are the ones who built the business case, the workflow redesign, and the measurement discipline that lets the tool's output become the business's outcome.

That is the entire premise the OPERATE Framework™ was built on: most AI projects do not fail in the lab. They fail in the last mile, and the last mile is an organizational problem with a known, sequenced solution, not a technology problem waiting on a better model.

---

*Selvakumar Jayakrishnan is a Senior Change & Transformation Leader with 19 years of enterprise experience, including 11 years of core change management practice as an ADKAR Practitioner. He is the author of the OPERATE Framework™, a 7-stage practitioner's playbook for AI operationalization.*

*Source: McKinsey, "The State of AI in 2026: On the Road to ROI," August 2026.*`,
    linkedInUrl: '',
    tags: ['Framework', 'OPERATE™', 'AI Adoption', 'Enterprise AI', 'McKinsey Research'],
  },
  {
    id: 'practicing-behavioral-science-before-i-knew-its-name',
    title: 'I Was Practicing Behavioral Science Before I Knew Its Name',
    subtitle: 'Mapping eleven years of change management at Dell against the research on how people actually adopt new ways of working',
    framework: 'TRANSFORM™ + OPERATE™',
    frameworkTag: 'Practitioner Reflection',
    series: 'Practitioner Reflection',
    date: '2026-09-30',
    readTime: '8 min',
    summary: 'Mapping eleven years of change management at Dell against the research on how people actually adopt new ways of working',
    content: `![Five practices mapped to the science behind them: AI running alongside the team for 90 days to trust through evidence, resisters inside the pilot to experience beats persuasion, parallel run with a planned cutover to a safety net for loss aversion, real-time parts ETA to beating the ostrich effect, local site champions to people following their peers](/P32_Image.png)

For eleven years at Dell Technologies, my job was to get people to work differently. New platforms, new security controls, new AI tools, rolled out to up to 12,000 users across EMEA, APJ, and the Americas. I used ADKAR as my backbone, and I learned the rest the hard way: in pilots, in escalations, and in the quiet moments when a tool went live and nobody used it.

Recently I spent time with the behavioral science research on adoption, expecting to find new techniques. Instead, I kept recognizing things I had already done. The research gave names, and evidence, to decisions I had made on instinct.

This article maps six of those practices to the science behind them. It also covers what the research says about the limits of behavioral tactics, because that part changed how I think about my own work.

## First, the part most articles leave out

Behavioral science is often sold as a bag of clever tricks: change the default, add a nudge, watch adoption climb. The evidence is less generous.

When Stefano DellaVigna and Elizabeth Linos compared 126 nudge trials published by academics with 241 trials run at scale by government nudge units, the average effect fell from 8.7 percentage points in academic studies to 1.4 points in real-world deployments. A separate re-analysis of a large nudge meta-analysis by Maier and colleagues found that once publication bias was corrected for, little to no evidence of an average effect remained.

That does not mean behavioral science fails. It means small interventions on their own rarely move much at scale. They work when the structure around them is right: the pilot design, the support model, the sequencing, the people involved. That structure is what change practitioners actually build. Behavioral science explains why it works.

## 1. Seeing before relying: the 90-day parallel run

**What we did.** When we operationalized AI-validated work orders inside Salesforce CRM, we did not start by asking support teams to trust the AI. We ran it in a 90-day parallel run first, alongside the existing manual process, so users could see its decisions on their own real cases before anyone asked them to rely on it. We tracked override rates as the primary signal of genuine adoption, rather than training completion.

**The result.** About $1M in annual productivity gains through automation and fraud prevention.

**The science.** Research on algorithm aversion, beginning with Dietvorst, Simmons, and Massey, shows that people abandon an algorithm after seeing it make a mistake, even when it outperforms humans overall. We judge machine errors more harshly than human ones. A parallel run lets errors surface when they cost nothing, so trust is built on evidence rather than on a launch announcement.

## 2. Treating resistance as data: pilots that include the resisters

**What we did.** When a team pushed back, we did not argue harder. We ran controlled pilots that included the resisters, or their teams, alongside neutral users, and we measured customer experience, SLA, and adoption data before scaling. In the AI work order program, a controlled pilot showed that automatic enablement increased customer experience issues and service delays. The evidence reversed the decision in favor of customer-controlled enablement.

**The result.** Buy-in earned with data rather than persuasion, and in at least one case, a better decision than the one we started with.

**The science.** People trust what they experience directly, and they trust peers who report the same results. There is a second lesson here too. Defaults are powerful, and that is exactly why they must serve the people living with them. Madrian and Shea's landmark study showed that automatic enrollment raised retirement plan participation among new hires from 37.4% to 85.9%, yet most people then stayed stuck at the default contribution rate. A default is a decision made on someone's behalf. It should be tested like one.

## 3. The truth the tool told: real-time parts ETA

**What we did.** Before real-time parts visibility, remote support engineers gave customers a simple, comfortable line: a field engineer will come to your site with the part. When the real-time backlog ETA capability arrived, engineers could now see, and had to share, when a part was delayed or when the ETA was longer than the customer needed. Those were harder conversations. Instead of using the ETA, many engineers kept finding faults and escalating.

The resistance was not to the technology. It was to the truth the technology told. So we did two things. We reframed the capability as a planning advantage: engineers could now tell most customers exactly when the repair would happen, which is a better experience than an open-ended promise. And we gave planners direct visibility into the logistics partner's inventory system, so ETAs became more reliable and the difficult conversation became less frequent.

**The result.** Backlog SLA failures were cut from 20% to 7%, with about $5M in annual logistics savings. For engineers, the personal gain was confidence in Dell's parts availability, with more accuracy than before.

**The science.** Karlsson, Loewenstein, and Seppi described the ostrich effect: people avoid information they expect to be painful. Our engineers were not avoiding a tool. They were avoiding the uncomfortable conversation it created. More training would not have fixed that. Making the truth easier to deliver did.

## 4. A safety net with an end date: Citrix to VMware Horizon

**What we did.** Migrating around 7,000 users across 36 partner sites, we kept the old and new platforms running in parallel until the migration was complete and the new platform had no blockers, with a planned cutover built in from the start. We sequenced the migration site by site to avoid simultaneous disruption, made partner site IT coordinators local change champions, and ran two weeks of intensive hypercare at each site after go-live.

Midway through, two EMEA partner sites refused to proceed. Their site coordinators escalated to their own leadership, citing inadequate post-migration support, and the delay put the global cutover schedule at risk. I had no formal authority over either organization. Rather than defending the plan in group forums, where resistance tends to amplify, I spoke with each coordinator individually. The root cause was the same at both sites: fear that support after the migration would be slower than the Citrix support they had relied on for years. We co-designed a dedicated two-week hypercare model for those sites, with daily check-ins, a named Dell contact, and a documented escalation path faster than the standard one. Both sites migrated on schedule, and both became the program's most active champions, briefing other hesitant sites on what the support model looked like.

**The result.** Ticket volumes fell by 50%, and the program delivered about $300K in annual savings. That year, EMEA also showed a stronger improvement in the Horizon experience survey than any other region, a shift that sites like these two likely contributed to alongside others across the region.

**The science.** Losses tend to weigh more heavily than equivalent gains, a finding that runs through Kahneman and Tversky's work, although later research shows the effect varies by context. For users, a migration is first a potential loss: of a system that works, of routines that are familiar. The parallel run lowered that fear. The planned cutover did the other half of the job, stopping the old habit from lingering indefinitely. The two EMEA sites show the same principle at close range. Their objection was not to the new platform. It was to losing a support model they trusted. Once that loss was addressed directly, the former resisters became the most credible voices in the program, because other sites saw people like them making the move.

## 5. People like me: the RSA SecurID rollout

**What we did.** The RSA SecurID multi-factor rollout across 29 partner sites and about 6,000 users was mandatory. A mandate sets the rule, but it does not guarantee consistent behavior, especially under pressure. We paired it with site-specific change sequencing and a local champion model, so each site heard from people inside their own organization.

**The result.** The rollout reached about 6,000 users across 29 partner sites.

**The science.** A mandate is not a nudge, and it carries a risk: when people feel their autonomy is being restricted, they can push back or find workarounds, which psychologists call reactance. Social proof is the counterweight. In a well-known field experiment by Goldstein, Cialdini, and Griskevicius, telling hotel guests that most previous guests in their room had reused towels raised reuse from 35.1% to 44.1%. People follow people like them. Our champions made the rule feel like the local norm, not something imposed from far away.

## 6. Small wins in the sprint

**What we did.** Our delivery cadence moved from waterfall to monthly sprints and then to 2-week sprints. I embedded business and change management in the sprint teams from discovery to go-live, so change readiness kept pace with every release instead of arriving in one large wave at the end.

**The science.** Teresa Amabile and Steven Kramer analyzed nearly 12,000 daily diary entries from knowledge workers and found that making progress in meaningful work was present on 76% of people's best days. Small, visible steps keep motivation alive in a way that a single big launch cannot.

## Where ADKAR meets behavioral science

ADKAR remains my backbone. It tracks an individual's journey from Awareness through Desire, Knowledge, Ability, and Reinforcement. The behavioral models add what ADKAR does not name explicitly.

**COM-B**, from Susan Michie and colleagues, adds opportunity. Someone can be aware, willing, and trained, and still be blocked by their environment: workload, tool design, or what their team considers normal.

**The Fogg Behavior Model** adds the prompt. Behavior happens when motivation, ability, and a prompt come together. A person with every ADKAR element in place can still not act, simply because nothing cued them at the moment of work.

**The Behavioural Insights Team's EAST framework** (Easy, Attractive, Social, Timely) turns both into a practical design checklist.

## What changes now: intent, not invention

Most of what I did at Dell was right for the situation. What changes now is intent. Instead of discovering these principles mid-program, I will design for them from day one, and name them so teams can challenge and improve them.

**Diagnose before designing.** Before choosing interventions, map each user segment against capability, opportunity, and motivation. Different gaps need different fixes.

**Design the prompt.** Place cues inside the tools people already use, at the exact moment the new behavior is needed.

**Teach calibrated trust.** With generative AI, the goal is not maximum usage. In a field experiment with 758 BCG consultants, those using GPT-4 on tasks inside the AI's capabilities produced work rated 40% higher in quality. On a task just outside those capabilities, they were 19 percentage points less likely to get the right answer than consultants working without AI. Adoption programs must teach people when to rely on AI and when to check it.

## The ethical line

Behavioral design can help people or pressure them, and the difference matters. Three tests guide me. Would I be comfortable explaining exactly how the design works to the people it affects? Is opting out still easy and free of penalty? Does it serve the people changing their behavior, not just the organization's numbers? If the answer to any of these is no, it is manipulation, not change management.

## Adoption is designed

People do not adopt new ways of working because they understood a presentation. They adopt them when the new way becomes easier, safer, and more rewarding than the old one. I spent eleven years building that on instinct. The research made it deliberate.

Which of these principles have you seen make the biggest difference in your programs?

## Sources

- Madrian, B. C., and Shea, D. F. (2001). The Power of Suggestion: Inertia in 401(k) Participation and Savings Behavior. *Quarterly Journal of Economics*, 116(4), 1149 to 1187. [https://doi.org/10.1162/003355301753265543](https://doi.org/10.1162/003355301753265543)
- DellaVigna, S., and Linos, E. (2022). RCTs to Scale: Comprehensive Evidence from Two Nudge Units. *Econometrica*, 90(1).
- Maier, M., et al. (2022). No evidence for nudging after adjusting for publication bias. *Proceedings of the National Academy of Sciences*, 119(31).
- Dietvorst, B. J., Simmons, J. P., and Massey, C. (2015). Algorithm Aversion: People Erroneously Avoid Algorithms After Seeing Them Err. *Journal of Experimental Psychology: General*, 144(1).
- Karlsson, N., Loewenstein, G., and Seppi, D. (2009). The ostrich effect: Selective attention to information. *Journal of Risk and Uncertainty*, 38(2).
- Tversky, A., and Kahneman, D. (1992). Advances in Prospect Theory: Cumulative Representation of Uncertainty. *Journal of Risk and Uncertainty*, 5(4).
- Goldstein, N. J., Cialdini, R. B., and Griskevicius, V. (2008). A Room with a Viewpoint: Using Social Norms to Motivate Environmental Conservation in Hotels. *Journal of Consumer Research*, 35(3).
- Amabile, T. M., and Kramer, S. J. (2011). *The Progress Principle*. Harvard Business Review Press.
- Michie, S., van Stralen, M. M., and West, R. (2011). The behaviour change wheel. *Implementation Science*, 6(42).
- Fogg, B. J. (2009). A Behavior Model for Persuasive Design. *Proceedings of Persuasive 2009*.
- Behavioural Insights Team (2014). *EAST: Four Simple Ways to Apply Behavioural Insights*.
- Dell'Acqua, F., et al. (2023). Navigating the Jagged Technological Frontier. Harvard Business School Working Paper 24-013.

*Selvakumar Jayakrishnan is a Senior Change & Transformation Leader with 19 years of enterprise experience, including 11 years of core change management practice as an ADKAR Practitioner. He is the author of eight published practitioner frameworks, including [TRANSFORM™](#/blog/healthcare-gcs-adkar-transform) and [OPERATE™](#/blog/why-80-percent-dont-become-37-percent).*`,
    linkedInUrl: '',
    tags: ['Practitioner Reflection', 'TRANSFORM™', 'OPERATE™', 'Behavioral Science', 'Change Management'],
  },
  {
    id: 'four-chapters-20-years',
    title: 'Four Chapters, 20 Years, and a Deliberate Pause',
    subtitle: 'Preparing for what comes next',
    framework: 'Career Story',
    frameworkTag: 'Career Story',
    series: 'Career Story',
    date: '2026-11-05',
    readTime: '8 min',
    summary: 'Preparing for what comes next',
    content: `![Four chapters from 2006 to 2026, and the next one still to come.](/Career_Story_Shelf.png)

After completing 20 years since my pivot from an aspiring scientist to a corporate professional, I shared my career story on LinkedIn in four parts. Here, I have stitched them together so you can experience it end to end: from a 20-year-old who set aside a dream to the leader I am today.

## Part 1: One of a hundred options

A youngster who wanted to be a scientist had to leave that dream and start working at 20 to support his family financially.

He had two offers in hand. He chose the one that meant he would not have to borrow money to buy shoes and professional shirts. He didn't know that decision would pay off.

He was lucky enough to be part of pilot processes in 2006, engaging with clients from Malaysia to run those processes from Mumbai on the front line.

The energy he carried was contagious. He not only played a role in scaling his team from 1 to 5 in 9 months, he also supported other processes and grew into one of the two SMEs for the APJ account.

His first promotion came at eClerx in 10 months and 16 days. It surprised his fellow team members, because a senior with more than 2 years of experience was the one everyone expected to be promoted.

One of them asked him whether he was scared of the competition.

He smiled a little before answering. Yes, he was competing, but not with his colleagues at eClerx. When he sat at his desk and worked on the PC, he was competing with the hundreds of options Dell could replace eClerx with. The only thing on his mind was to do the work so well that Dell would always choose eClerx.

Back then, these hundred options were vendors. Today, one of them is AI.

By competing with external players, he never had to compete internally. Rare wisdom from a 21-year-old who had set aside his academic dream to take care of his family.

On October 16, 2026, he completed 20 years since that pivot into an early professional career. That youngster was me.

## Part 2: Carrying the weight alone

I almost lost a best friend.

I created a painful memory for him without realizing I had been misdirected and misguided by people at home and in my office. I am not sure whether he still remembers that moment, but it got etched in my soul: never be an arrow on someone else's bow. The arrow could break itself, or it could hit your dear ones, and you only find out later.

Some of my worst calls didn't come from missing facts. They came from carrying the weight alone in a pool of misinformation.

Looking back, I made enough mistakes trying different things, and the course corrections are what made me mature.

An AI partner wouldn't have carried these burdens. It would have helped me see them clearly, and maybe I could have avoided the situation with my friend as well. I will never know; it's just one of those "what if" moments.

That happened during my years at Dell Chennai.

I was lucky enough to become a people manager at 23, and I joined Dell as a first-level people leader in 2011, at 25. What followed over 3 years and 4 months made me not only an adaptive leader but also a more mature human being.

I was fortunate to play the receiving-end Ops leader role, working closely with the transition manager, who gave me much-needed visibility into presales, solution design, RFPs and SOWs.

We scaled the org from 0 to 115 FTEs in 14 months. I took the first-round technical fit interviews for both supervisors who joined, and later peer-managed them on delivery for 18 months, when I led the entire org as delivery lead.

The best outcome I remember from this time is progressing the right people: 30-plus promotions and helping the team accelerate their careers within Dell and outside it.

In my last years at Dell Chennai, I became a leader who stands by his statements, trusts his own gut, and filters the information around him so that process and people thrive in his teams.

## Part 3A: Starting over at the same company

I chose a role that took me through a metamorphosis.

How does one break from their comfort? In my case, leading people with authority and delivering results as a team had become a well-practiced skill, and after over five years in people leader roles, a comfort zone. The question now was: could I do it alone, and lead without authority?

While I was weighing this, Dell Bangalore had an opening. Dell Global Consumer Tech Support was seeking a Tools Program Manager in its newly created Operational Excellence org, to lead tech enablement projects, including owning change management and adoption.

I had no clue about the technical support or contact center world. I got selected because the hiring team was seeking someone tech savvy from outside technical support, who could bring a new pair of eyes and adapt quickly.

I entered this unknown world in August 2014 and began a long metamorphosis: from people leader to individual contributor, in a role where anyone could beat me on process knowledge.

In the first 12 months, I started my career over again. Reading process documents, sitting with the frontline, asking the most basic questions of everyone around me. It was horrifying. There were so many days I thought I had made a bad decision, jumping into a dark space without carrying a torch.

Today, an AI partner can become the headlight on a dark path, showing the way while you are at the wheel. Back then, I had to do it alone.

Then resilience kicked in. I reached out to more people, read more, asked more, failed more, worked in a structured way and documented where nothing existed. By the end of the first year, I could see things changing for the better.

The progress showed across all four of my programs, impacting about 10,000 users. The Partner Enablement Director took note of my way of solving problems.

Then came a challenge: higher billing from the LATAM email support team at our partner sites. As I managed the Moxie program, I was asked to check if the tool was at fault.

The first finding: partners got paid for every processed email, which was really the count of deleted emails, since every actioned email had to be deleted. And 36% of those deleted emails were spam. Every other region was around 1%. No one, including IT, had an answer.

One action found the root cause. Sitting in Bengaluru, I switched Google Search to the Brazil site and searched for our support email IDs. Bingo. The LATAM product detail pages featured those email IDs, and as they were not support pages, Services had no idea. I reached out to the online merchandising team in Sales to remove them, and we changed the mailbox names and mapped them to contact forms. A few weeks later, the new mailbox was at the same 1% spam as everyone else.

That one piece of problem solving opened the gate to the Partner Enablement team.

## Part 3B: Leading without a title

*Doing the right thing and delivering results.*

From 2017, I continued to engage in solving unknowns while enabling technology. Some of these problems had been active for months, some for years, and solving them was like a mini metamorphosis.

It didn't stop at problem solving. Many of them meant figuring out how to do something for the first time, as Partner IT and the environment were quite unfamiliar to most. These uncharted waters helped me learn to navigate ambiguity and find solutions that work.

This learning first showed at scale with RSA 2FA enablement for 6,000 users across 29 Partner sites, where I had to identify product-level changes to make it work for Partners.

If anyone asks me whether I can deliver under pressure, the answer is this: after the COVID lockdown in 2020, I designed and deployed a Work from Home solution within 3 days, ensuring Partner users could use their own systems to support Dell customers. My short-term solution design shaped the long-term solution, which I enabled at Partner sites with IT and Cybersecurity teams. Both the RSA and WFH deployments were firsts at Dell, and our enablement procedures became the reference for other BUs.

From 2021, my scope scaled to 50 plus Dell and Partner sites and 12,000 users.

In my last 4 years at Dell, I led the change and adoption for the Citrix to Horizon migration, real-time parts availability while booking a Service Work Order, and AI validations on Service Work Orders.

The success of these programs didn't come only from knowing what to do or using a framework like ADKAR. These things mattered more:

1. Engaging key stakeholders for feedback before the design was finalized
2. Influencing leaders with data-driven facts and viable alternatives
3. Structuring and documenting the overall program end-to-end
4. Steering and governing the programs with disciplined cadence
5. Tracking not only user adoption but also benefit realization and KPIs
6. Flagging risks and findings in real time, even when it meant more effort or rework
7. Reaching out directly to impacted users for high and critical defects
8. Interviewing users across stakeholder groups to learn what worked and what to improve
9. Looking at upstream and downstream team impacts to foster a One Dell Way attitude
10. Bringing a consulting and collaborative problem-solving mindset

From navigating dark spaces without a torch to making changes across multiple organizations, departments from IT to Cybersecurity, multiple BUs, hundreds of leaders and thousands of touchpoints, I built a personal brand as a go-to problem solver enabling technology solutions.

And I led it all without a title.

These rewarding years at Dell shaped me into someone stakeholders trust to do the right thing and deliver results. They also taught me that we can go through metamorphosis as many times as we want.

## The pause

After reading my journey, you may feel that I have been through every metamorphosis I needed. That is NOT true. The realization came when 19 years of sitting at a desk needed dedicated attention: the metamorphosis into a healthier version of me was still missing. This made me take a deliberate career break in September 2025 to focus on my health and well-being. I was absolutely clear when I took the decision, and I still am: we need to be healthy enough to deliver outcomes with utmost focus. With that clarity, by March 2026 I had completed the needed remediation to become a healthier and fitter version of me.

From April 2026, my intentional second metamorphosis began: upskilling and becoming AI fluent, to build a team of AI partners with personalities. This led to publishing 8 frameworks that complement industry frameworks like ADKAR. They are the result of my personal research and the lessons from 19 years of enterprise experience. I also realized that this intentional transformation is something I have to keep fueling until I retire from the corporate world.

In Part 1, you read what "one of a hundred options" meant for me. Today, each of us is one of a thousand options with a similar skill set for any opportunity. So the focus has to be on creating the enterprise value that is needed, with a passion for solving problems and a curiosity to fuel our personal transformation.

I am fully ready for the next chapter, whatever awaits.

*"Every rejection gives us one of two things: a lesson that makes us better, or people who now know what we are seeking."*`,
    linkedInUrl: '',
    tags: ['Career Story', 'Career Journey', 'Change Management', 'Leadership'],
  },
  {
    id: 'review-continuously-change-deliberately',
    title: 'Review Continuously, Change Deliberately',
    subtitle: 'Why the pace of AI tools should not set the pace of change inside an organization',
    framework: 'OPERATE™ + TRANSFORM™',
    frameworkTag: 'Practitioner Reflection',
    series: 'Practitioner Reflection',
    date: '2026-11-10',
    readTime: '6 min',
    summary: 'Why the pace of AI tools should not set the pace of change inside an organization',
    content: `![Review continuously, pass the threshold, change deliberately. Exceptions: security, compliance, end of life.](/P34_Image.png)

Every week brings multiple new AI models, a new assistant, a new agent that promises to do the work better than the one we adopted last quarter. Most organizations respond in one of two ways. Some chase every release, and their people spend more time learning tools than doing the work. Others freeze, wait for the market to settle, and fall behind the teams that kept learning.

Both responses treat the decision as a technology question. In my experience, it is mostly a people question.

## The cost of change is more than the license

When a new tool looks better, the comparison usually stops at features and price. The real cost of switching is much larger: integration, process rework, retraining, new governance, and a period where output drops while people relearn how to work.

There is one more cost that rarely appears in a business case. I call it the human absorption cost: the attention, confidence and trust people need to spend every time the way they work changes. Teams can only absorb so much change at once. Every new change competes with the one before it that has not fully landed yet.

I saw a version of this in my previous role. When fiscal roadmaps were approved, carried-over work from previous years took most of the capacity, and only a small share was left for new asks. Unfinished change does not disappear. It sits in the queue and takes the space the next idea needs.

## The stance

So my position is simple: **review continuously, change deliberately.**

Review new AI models and tools all the time. Watch them, test them, run contained pilots. Reviewing is cheap, and not reviewing is how organizations fall behind.

But change how people work only when the value clearly exceeds the full cost of change, including the human absorption cost. Not when a tool is newer. Not when a demo is impressive. When the value is clearly larger than everything the switch will ask of the organization and its people.

## Two questions, one decision

This is where I think most organizations split a decision that should be made together.

Business process improvement asks: **is this worth doing?** It looks at the process, the outcome and the value.

Change management asks: **can the organization absorb it?** It looks at readiness, saturation and how much change is already in flight.

When these two questions are answered by different teams at different times, you get approved changes that people cannot absorb, or ready teams waiting on changes that were never worth making. When they are answered together, before the roadmap locks, you get one threshold: change happens when the value is clear and the organization can carry it.

## What reviewing looks like in practice

Reviewing continuously does not mean doing nothing. On the programs I led, it took a few concrete forms.

**Run it alongside, not instead.** On AI-Validated Work Orders, the AI ran in parallel with the agents' manual process for 90 days before go-live. That period built the agents' confidence and told us exactly when a human should step in. Override rates became the signal of whether adoption was real.

**Let evidence reverse the plan.** On Customer Self Scheduling, a pilot showed that switching the feature on automatically created more customer experience issues and delays. The evidence moved the rollout to customer-controlled enablement. The pilot did its job: it stopped a change that looked good on paper.

**Do not apply one approach everywhere.** On the Citrix to Horizon migration, the sites that struggled most were the ones where a uniform change approach was applied first. Absorption capacity is not the same in every team, site or region.

## The exceptions

Some changes are not optional. Security, compliance and end-of-life changes bypass the threshold, because the cost of not changing is higher than any cost of change.

Citrix to Horizon was one of these. The Citrix infrastructure was at end of life, so the question was never whether to move, only how. In those cases, the job of change management shifts from deciding whether to deciding how to make the move as absorbable as possible: hypercare, champions, parallel running and a planned sunset.

## What is not new, and what is

I want to be clear about where this sits. Technology radars, with rings such as adopt, trial, assess and hold, already give organizations a disciplined way to review emerging tools. Change management research already describes change saturation and fatigue. Economics already explains switching costs.

What I am adding is the combination: one threshold that weighs technology value and human absorption cost together, judged jointly by process improvement and change management rather than in separate rooms. The radar tells you what is ready. Absorption tells you whether your people are.

## Before the next switch

When a better tool appears, these are the questions I would ask before changing anything:

1. What does the current way of working cost us today, and what will the new tool genuinely improve?
2. What is the full cost of switching, including retraining, rework and lost output during the transition?
3. How much change is this team already carrying, and what is still not fully adopted?
4. Can we prove it in a contained pilot or a parallel run first?
5. Is this a security, compliance or end-of-life change that we cannot defer?

AI can amplify an organization's ability to improve. It can also amplify its fatigue. The tools will keep changing every week. The people using them should not have to pay for every one of those changes.

Review continuously. Change deliberately.`,
    linkedInUrl: '',
    tags: ['Practitioner Reflection', 'OPERATE™', 'TRANSFORM™', 'Change Management', 'AI Adoption'],
  },
  {
    id: 'ai-2026-what-mattered-what-2027-will-test',
    title: "AI in 2026: What mattered, and what 2027 will test",
    subtitle: "In 2026, AI got more capable and more widely used, and most organizations are still learning how to absorb it. That gap, not the technology, is what 2027 will test.",
    framework: 'Industry Trends',
    frameworkTag: 'Industry Trends',
    series: 'Industry & Technology Trends',
    date: '2026-12-21T08:00:00+05:30',
    readTime: '6 min',
    summary: "In 2026, AI got more capable and more widely used, and most organizations are still learning how to absorb it. That gap, not the technology, is what 2027 will test.",
    content: `![AI in 2026: the absorption gap. A wave of golden light meets people on a shore holding bowls, buckets, a watering can and lanterns, some already glowing. Adoption is 88% of organizations, while about 6% of respondents credit AI with at least 5% of earnings.](/P35_Image.jpg)

[Stanford’s AI Index 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report) reports that performance on the SWE-bench Verified coding benchmark rose from 60% to near 100% in a single year, and that organizational adoption reached 88%. Yet [McKinsey’s 2026 survey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) finds only about 6% of respondents attribute at least 5% of their earnings before interest and taxes to AI, the same share as a year earlier.

This post covers what the evidence shows, what named analysts expect next, and what it asks of the people who lead change. Every figure links to its source, and forecasts are labeled as forecasts.

## What 2026 proved

Capability, scale and capital all moved in 2026. These are the milestones I could trace to a primary source.

- **Science.** On 28 January, Google DeepMind published [AlphaGenome in Nature](https://pubmed.ncbi.nlm.nih.gov/41606153/). It takes one megabase of DNA sequence and predicts regulatory effects at single-base resolution. The authors report it matches or exceeds the strongest external models in 25 of 26 variant effect evaluations. In November, DeepMind announced [AlphaGenome 2](https://deepmind.google/blog/alphagenome-2-deciphering-how-cells-read-dna-to-better-understand-disease/) for cell-type-specific predictions. That one links a preprint and is not yet peer reviewed.
- **Open models.** On 24 April, DeepSeek released [V4 Preview](https://www.deepseek.com/en/news/v4-preview/) with open weights and a 1 million token context as the default. DeepSeek says V4-Pro rivals top closed models, a claim its page makes without benchmark numbers in the text.
- **Frontier releases.** OpenAI’s [release page](https://openai.com/research/index/release/) lists GPT-6.3 Astra as its new flagship model on 11 December.
- **Agents at scale.** [McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) found that 40% of respondents at organizations with more than $1 billion in revenue are scaling AI agents, up from 27% a year earlier.
- **Capital.** Anthropic’s [SEC prospectus](https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm), dated 18 November, covers a Nasdaq listing under the ticker ANT at $83.00 a share, an offering of $81.34 billion. It reports $17.0 billion of revenue for the third quarter and about $900.9 billion in compute and infrastructure commitments.
- **Regulation.** The [EU AI Omnibus](https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force) entered into force on 27 July and moved the Annex III high-risk rules to 2 December 2027. In the United States, the [White House Accord on Super Intelligence](https://www.presidency.ucsb.edu/documents/white-house-accord-super-intelligence) of 29 September was signed by Google, Anthropic, Meta, OpenAI, xAI and Nvidia, and is voluntary. On 16 December, President Trump said Amazon and Microsoft would be allowed to sign, which would bring the accord to eight companies.

## The gap: what the data says is not working yet

Spending and adoption are rising faster than measurable returns.

- **Returns are concentrated.** In McKinsey’s survey, only about 6% of respondents are high performers on AI, unchanged from the year before, even as 40% of respondents at firms with more than $1 billion in revenue are scaling agents.
- **Some flagship deployments will be reversed.** In its [Predictions 2027 AI series](https://www.forrester.com/blogs/predictions-2027-disruption-unleashed/), Forrester forecasts that at least three well-known enterprises will reverse a flagship AI deployment or push it back a year, and that one dollar in five of business technology spending will go to AI.
- **CIOs will miss ROI targets.** [Forrester’s tech leadership predictions](https://www.forrester.com/blogs/predictions-2027-the-seat-at-the-table-comes-with-a-few-surprises/) say more than half of CIOs will miss their AI return targets in 2027, and one in four will create an agent operating model office.
- **Costs surprise.** In an [October 26 release](https://www.gartner.com/en/newsroom/press-releases/2026-10-26-gartner-identifies-the-top-ai-trends-in-infrastructure-and-it-operations-for-2027), Gartner predicted that through 2027, enterprises running AI agents in IT operations on uncapped, token-based pricing will exceed initial cost expectations by more than 50%.
- **Early-career jobs show a gap.** [Stanford’s Canaries research](https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/) finds employment of workers aged 22 to 25 in AI-exposed occupations is 19% below where it would be had it kept pace with less-exposed peers. The authors call these early, descriptive indicators and not causal estimates.

The common thread is absorption. The technology works in a demo faster than an organization can change how it works. These figures are survey based and cannot show cause. Absorption is my reading of the gap.

## What 2027 will test

These are forecasts from named analysts, not facts. Each one is a bet on how fast organizations absorb what the technology can already do.

- **Spending.** [Gartner forecasts](https://www.gartner.com/en/newsroom/press-releases/2026-11-12-gartner-forecasts-artificial-intelligence-infrastructure-spending-to-represent-59-percent-of-total-global-artificial-intelligence-spending-in-2027) worldwide AI spending of about $4 trillion in 2027, up 47.5% from 2026, with AI infrastructure at 59% of the total.
- **Power.** In a 24 November note, Goldman Sachs commodities analysts put US data center capacity at 64 gigawatts at the end of 2026 and 92 gigawatts by the end of 2027, an addition of 28 gigawatts, [as reported by Blockspace](https://blockspace.media/insight/us-data-center-power-forecast/).
- **Cancellations.** In a June 2025 press release, [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) predicted that over 40% of agentic AI projects will be canceled by the end of 2027.
- **Sovereignty.** [Forrester](https://www.forrester.com/blogs/predictions-2027-ais-sovereignty-crisis-drives-governments-to-attempt-greater-control/) predicts that a state-sponsored autonomous AI attack will lead at least one G7 nation to move a sensitive system into an air-gapped environment, and that political intervention will derail $40 billion in government technology procurement.
- **Rules.** Under the [EU AI Omnibus](https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force), high-risk obligations under Annex III start on 2 December 2027, and Annex I obligations on 2 August 2028.

The EU date is the only item here that is fixed. Everything else depends on whether organizations can turn capability into changed work.

## The human side: review continuously, change deliberately

Absorption is a people problem before it is a technology problem. Models change every few months, while habits, roles and incentives change over quarters. Teams that wait for the technology to settle fall behind, and teams that chase every release exhaust their people. In my experience, absorption usually stalls on incentives, role design and governance before it stalls on the tools.

The approach I come back to is simple: review continuously, change deliberately. Keep a steady rhythm of looking at what the tools can now do and what the work actually needs. Then make each change on purpose, with a named owner, a measure, and a way to learn from it.

The frameworks I have published on adoption, operating models and trust are designed for that second half, and 2027 will show how much it matters.

If 2026 was the year capability moved, where does absorption stall in your organization: governance, incentives, or day-to-day workflows?

## A personal reflection on 2026

**2026: Genuinely AIFied, with my judgment intact.** From "How do I prompt this?" to "Look what I built." 🚀

![A short video: my 2026, AIFied](/AIfied_2026.mp4)

At the start of this year, AI felt like an indulgence I was cautiously savoring once in a while.

Today, it's an everyday collaborator in how I think, build, and solve problems. It has become what I always believed it should be: something that can amplify human potential.

Early in the year, my AI partner pushed back on a major family property decision I was about to commit to. The checks that followed found problems in the paperwork, and I walked away from a decision that could have cost me serious time and money. I was already working with a limited financial runway that I had planned for. I realized that working in a structured way, like a team, could aid my personal and professional transformation. From there, I took a series of small actions throughout 2026 that shaped how I partner with AI.

Two of those actions mattered most. The first, giving each one a name and adding guardrails so they challenge my plans and ideas, made the biggest difference. The other key differentiator was learning together: I learned from my AI partners, and I taught them by sharing how things work in my specialized areas and through my feedback.

Looking back at 2026, my biggest shifts weren't just about learning new tools. They were about changing my mindset:

🔹 **Moving from prompting to workflow design:** Going beyond one-off questions to integrating AI into daily research, planning, and brainstorming, challenging myself to think differently, being more creative and, most importantly, bringing more structure to what I do.

🔹 **Knowing when not to use it:** Understanding where human judgment, accountability, context, and creativity still lead the way, like still enjoying writing posts like this myself. I may be AIFied, but my judgment stays mine, and the guardrails apply to me as much as to my AI partners.

🔹 **Building, not just consuming:** Going from reading about updates to actually shipping meaningful outcomes for myself and the people I share my learnings with.

The learning curve was steep, and the space moved fast, but becoming "AI fluent" has easily been my favorite milestone of the year.

To everyone who read, commented, and shared along the way this year, thank you. You made the learning better.

What's one AI skill or workflow that completely changed how you worked in 2026? 👇

## Sources

Links go to the source pages. Confidence notes mark where a claim is narrower than it first sounds.

- [Stanford AI Index 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report), 13 April. High confidence.
- [McKinsey, The state of AI](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai). High confidence.
- [AlphaGenome, Nature](https://pubmed.ncbi.nlm.nih.gov/41606153/), 28 January. High confidence. [AlphaGenome 2](https://deepmind.google/blog/alphagenome-2-deciphering-how-cells-read-dna-to-better-understand-disease/), 11 November, links a preprint and is not peer reviewed.
- [DeepSeek V4 Preview](https://www.deepseek.com/en/news/v4-preview/), 24 April. High confidence on specifications, vendor claims on performance.
- [OpenAI release page](https://openai.com/research/index/release/), GPT-6.3 Astra, 11 December. Vendor page.
- [Anthropic SEC prospectus 424B4](https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm), 18 November. High confidence. Disclosure: Anthropic made the assistant that helped draft this post.
- [EU AI Omnibus](https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force), in force 27 July. High confidence.
- [White House Accord on Super Intelligence](https://www.presidency.ucsb.edu/documents/white-house-accord-super-intelligence), 29 September. High confidence. Voluntary. The 16 December Amazon and Microsoft announcement is from [Reuters via Yahoo](https://www.yahoo.com/news/politics/articles/trump-says-amazon-microsoft-allowed-003907432.html), medium confidence: permission to sign, not a confirmed signing.
- [Stanford Canaries research](https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/). High confidence, descriptive and not causal.
- Forrester Predictions 2027: [AI spending and governance](https://www.forrester.com/blogs/predictions-2027-disruption-unleashed/), [tech leadership](https://www.forrester.com/blogs/predictions-2027-the-seat-at-the-table-comes-with-a-few-surprises/) and [sovereignty](https://www.forrester.com/blogs/predictions-2027-ais-sovereignty-crisis-drives-governments-to-attempt-greater-control/), October 2026. Forecasts.
- Gartner: [AI spending forecast](https://www.gartner.com/en/newsroom/press-releases/2026-11-12-gartner-forecasts-artificial-intelligence-infrastructure-spending-to-represent-59-percent-of-total-global-artificial-intelligence-spending-in-2027), 12 November, and [IT operations trends](https://www.gartner.com/en/newsroom/press-releases/2026-10-26-gartner-identifies-the-top-ai-trends-in-infrastructure-and-it-operations-for-2027), 26 October. Forecasts.
- [Gartner, 40% of agentic AI projects canceled](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027), 25 June 2025. Forecast.
- [Blockspace on Goldman Sachs US data center forecast](https://blockspace.media/insight/us-data-center-power-forecast/), 3 December. Secondary report of a Goldman note, so medium confidence. Forecast.`,
    linkedInUrl: '',
    tags: ['Industry Trends', 'AI Adoption', 'Change Management'],
  },
]
