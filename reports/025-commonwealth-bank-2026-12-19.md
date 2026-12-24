# Evaluation: Commonwealth Bank — Staff Software Engineer

**Date:** 2026-12-19
**URL:** https://www.seek.com.au/job/96376784
**Via:** —
**Archetype:** Software Engineer (Backend / Distributed) + DevOps / Cloud Infrastructure Engineer
**Score:** 3.7/5
**Decision:** Consider
**Legitimacy:** Proceed with Caution
**Integrity:** clean
**Work Auth:** ➖ Not needed
**PDF:** pending

Consider — Melbourne Hybrid AWS + Python/Java + AI platform seat matching AWS, security, observability, and CI/CD fundamentals, but held below Apply by Staff-level banking scope, missing deep Amazon EKS/Helm/Argo CD, RAG/agentic production integration, and OpenText domain depth, alongside 2026 CBA tech layoffs and a tight `22/12/2026` closing date.

---

## A) Role Summary

| Field | Value |
|---|---|
| Archetype detected | Software Engineer (Backend / Distributed) + DevOps / Cloud Infrastructure Engineer |
| Domain | Enterprise Retail/Operations Banking Technology (`Document Retention & Archiving Crew`, `Operations Technology / COO Transformation Tech`, post-migration `OpenText` on AWS) |
| Function | Staff Technical Leadership, Cloud-Native Platform Architecture & AI Integration |
| Seniority | Staff (`Staff Software Engineer`, influencing multiple squads across a crew) |
| Remote | Melbourne, VIC (`Melbourne VIC` — SEEK summary) |
| Team size | Squad-spanning Staff IC role within Document Retention & Archiving Crew (`reporting line unstated`) |
| Culture screen | Caution — inclusive policies & Future Workforce transition resources noted, but FSU reported >1,000 CBA layoffs in 2026 (including ~176 mid-2026 tech/eng and 230+ late-2026 cuts) plus offshoring disputes, and JD lacks supervisor/deliverables clarity |
| TL;DR | Provide Staff-level technical direction across CommBank's AWS/EKS OpenText document archiving platform, integrating AI/RAG workflows, GitOps (`Argo CD`/`Helm`), observability, and reliability engineering. |

Work authorization (`config/profile.yml` `location.authorized_in: ["Australia"]`, `needs_sponsorship: false`): **➖ Not needed** — Melbourne VIC role for an Australian Citizen.

---

## B) Match with CV

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| Deep hands-on `AWS` and `Kubernetes` (`Amazon EKS`) | `critical (structural)` | ⚠️ Partial | `Deep hands-on experience designing and operating solutions on AWS and Kubernetes, ideally including Amazon EKS.` | Strong `AWS` (`ECS Fargate`, `Lambda`, `IAM`, `RDS`, `CloudWatch`, `EC2`) and `Docker`/`rootless Podman` (`cv.md`), but **no production `Kubernetes` / `Amazon EKS` cluster operation** |
| Staff-level technical leadership mentoring squads across crews | `critical (structural)` | ⚠️ Partial | `The ability to provide technical leadership, mentor engineers and influence architecture and engineering standards across teams.` | Managed a contractor developer (`EMM`), mentored 20+ grad students, and owned solo/small-team multi-region infra (`cv.md`), below enterprise-bank multi-squad `Staff` bar |
| Production AI / ML integration patterns (`RAG` or `agentic AI`) | `high (structural)` | ⚠️ Partial | `Practical experience with AI-enabled solutions, intelligent automation, machine learning integration patterns, retrieval-augmented generation or agentic AI.` | Defined Flatcar/rootless Podman and bare-metal infra for AI/LLM coding agent workflows (`cv.md`), without building production `RAG` pipelines or `agentic AI` features inside enterprise software |
| CI/CD, GitOps (`GitHub Actions`, `Argo CD`, `Helm`, `CloudFormation`) | `high (structural)` | ⚠️ Partial | `Experience with continuous integration and deployment, GitHub Actions, GitOps, Argo CD, Helm and infrastructure as code such as CloudFormation.` | Deployed self-hosted `GitLab CI/CD` Docker runners + `Terraform` (`cv.md`); `GitHub Actions`, `Argo CD`, `Helm`, and `CloudFormation` absent |
| Software engineering in `Python`, `Java` or `.NET` | `critical (structural)` | ✅ Strong | `Strong software engineering experience in Python, Java or .NET, including sound design, testing and secure coding practices.` | Commercial `Java` (`EMM` platform), `Python` (`OCPP/MQTT` proxy, `Cloudflare DDNS`, Django), and `C#` (`cv.md`) |
| Observability, reliability engineering, security, IAM & ops support | `high (structural)` | ✅ Strong | `Strong knowledge of observability, reliability engineering, security, identity and access management, encryption and operational support.` | `Prometheus`/`Grafana`/`Alertmanager`, `CloudWatch Container Insights`, multi-region PIRs, `IAM`, secrets handling, `CIS benchmark`, `Trivy`/`Prowler`/`Gitleaks`, `Keycloak` SSO (`cv.md`) |
| Relational / NoSQL DBs (`PostgreSQL`, `Oracle`, `MongoDB`) | `preferred (stated)` | ⚠️ Partial | `Experience with relational or NoSQL databases, such as PostgreSQL, Oracle or MongoDB, will be well regarded.` | Operated `MySQL`, `AWS RDS`, `DynamoDB`, and Oracle Cloud exposure (`cv.md`); limited deep production `PostgreSQL`/`MongoDB` |
| Enterprise `OpenText` document retention/archiving domain | `meaningful (structural)` | ❌ Missing | `Following the migration of OpenText products from on-premises infrastructure to AWS-hosted, containerised services...` | No `OpenText` or banking records-retention domain experience in `cv.md` |

- **Top Strengths:** Combines `Python` and `Java` programming with deep production `AWS` (`ECS Fargate`, `IAM`, `CloudWatch`), `Trivy`/`CIS` security compliance, observability/PIR rigor, and real bare-metal AI coding-agent infrastructure work.
- **Gaps & Mitigation:**
  1. **Deep `Amazon EKS` / `Kubernetes` / `Argo CD` / `Helm` (`critical`):** JD explicitly anchors on `"Deep hands-on experience designing and operating solutions on AWS and Kubernetes, ideally including Amazon EKS"` and `Argo CD`/`Helm`. Real interview risk: hands-on Staff K8s networking, cluster upgrade, and Helm/GitOps architecture questioning. Mitigate honestly by positioning `ECS Fargate` + `Docker` + `rootless Podman` + `Terraform` + `GitLab CI` depth while building explicit K8s study if pursued — not realistic for a dec-22 rushed submit without K8s production background.
  2. **Enterprise `Staff Software Engineer` scope & `RAG` / `OpenText`:** CBA Staff engineers mentor multiple banking squads and embed production AI/RAG in enterprise content retention systems.
  3. **Imminent closing date (`22/12/2026`) & 2026 CBA tech restructuring:** Weigh whether investing time in an urgent Monday `22 Dec` deadline beats prioritizing `#015` EstimateOne (`4.8/5`), `#020`/`#021` Maurice Blackburn (`4.8/5`), `#022` Esendex (`4.7/5`), `#005` Amazon (`4.6/5`), and `#016`/`#017` (`4.6/5`).

---

## C) Level and Strategy

- **Positioning:** `challenge` — Staff SWE inside a Big-4 ASX bank is one band above `Series D+ Senior / Mid-Senior` (`RealThing AI` small-team IC + contractor management), compounded by deep `EKS`/`Argo CD`/`Helm`/`RAG`/`OpenText` gaps.
- **Recommended posture (Ethical Use < 4.0):** Do **not** prioritise over your `4.2–4.8/5` `Apply` pipeline ahead of the `22 Dec` close unless you specifically want Big-4 bank interviewing practice and find the `OpenText` / `EKS` gap acceptable.

---

## D) Comp and Demand

| Source | Range | Notes |
|---|---|---|
| Advertised (JD) | `not stated` | SEEK (`96376784`) omits salary; CBA Staff Software Engineer market total packages typically high |
| Market benchmark (Melbourne Bank Staff SWE) | `~$185,000 – $230,000+ AUD` base | Big-4 bank Staff/Principal engineering bands (Levels.fyi / Hays / Seek) |

- **Company type:** Public Big-4 Bank (`Commonwealth Bank of Australia`, `ASX: CBA`, 49,000+ staff) — **High-to-Medium** comp structure.
- **Compensation reliability:** Unknown — no advertised salary figure; skip component split, detailed market rows, and HR verification questions.

---

## E) Customization Plan

*(Diagnostic only — role scores `3.7/5 Consider`, below the `4.0/5 Apply` line)*

| # | Section | Current status | Proposed change | Why |
|---|---|---|---|---|
| 1 | Contact & Summary | `cv.md` omits `shreyas.au` (`_custom.md`) | Keep `shreyas.au` omitted; foreground `Python`, `Java`, `AWS` (`ECS Fargate`, `Lambda`, `IAM`), containerisation, security hardening, and multi-dev AI agent workflows | Matches CommBank technical screening profile honestly |
| 2 | Core Competencies | DevOps-led | Highlight `Python & Java`, `AWS & Containers (ECS Fargate, Docker, Podman)`, `CI/CD & IaC (GitLab CI, Terraform)`, `Security (CIS, Trivy, Prowler, Gitleaks)`, `Observability & DR` | Surfaces coding + platform overlap |
| 3 | RealThing AI bullets | General order | Lead with US govt AWS + `IAM`/CIS hardening, `GitLab CI` + container autoscaling/load testing, `Java` EMM platform leadership + contractor oversight, and AI coding-agent infra | Demonstrates engineering breadth and technical mentoring |
| 4 | Education & Distributed Systems | Compact | Highlight `Master of IT (Distributed Computing)` + `AWS Lambda`/`DynamoDB` distributed e-commerce backend | Supports Staff-level distributed-systems reasoning |
| 5 | Direct Portal Check | SEEK `96376784` (`Closes 22/12/2026`) | Search `commbank.wd3.myworkdayjobs.com` directly before Dec 22 only if deciding to submit | Confirms live Workday req before closing cutoff |

---

## F) Interview Plan

| # | JD Requirement | STAR+R Story | S | T | A | R | Reflection |
|---|---|---|---|---|---|---|---|
| 1 | Secure AWS cloud platform & compliance (`IAM`, CIS, ops) | US govt AWS Terraform & CIS delivery | Segregated client workload required auditable AWS container deployment | Architect cloud-native infra with strong IAM, secrets, and observability | Provisioned `ECS Fargate`, `IAM`, `RDS`, `CloudWatch Container Insights`, and completed CIS benchmark hardening | Passed client security sign-off with repeatable deployments | Codifying security and observability controls in IaC establishes predictable governance at scale |
| 2 | Software leadership & system delivery (`Java`/`Python`) | Bespoke Android EMM platform | Legacy MDM failed internal reliability and control needs | Build replacement platform end-to-end and lead contractor execution | Engineered system in `Java`, `Caddy`, `MySQL`, led contractor build/testing, and cleared Google approval | Production rollout across all company devices | Technical leadership requires clear module interfaces and strict verification before external review |
| 3 | CI/CD automation, testing & quality gates | Self-hosted GitLab & container load testing | Fragmented pipelines and image bloat slowed team releases | Standardise CI and ensure scalable service capacity | Deployed GitLab Docker runners with push formatting hooks, remediated 4 bloated pipelines, and added load testing/autoscaling | Clean maintenance-window migration and controlled builds | Fast feedback loops and automated testing keep delivery resilient across teams |
| 4 | AI adoption with risk and oversight guardrails | Isolated AI/LLM coding agent environments | Multiple developers adopting AI coding workflows created host/secret risk | Provision secure shared environments with clear accountability | Set Flatcar Linux + rootless `Podman` standards and isolated bare-metal multi-dev agent hosts paired with `Gitleaks` checks | Multi-dev AI agent workflows running safely | Isolating agent permissions and enforcing automated secrets checks beats post-hoc manual audits |
| 5 | Operational resilience, DR & cost optimisation | Zero-downtime EC2 migration & `rdiff-backup` DR | High AWS spend and multi-region resilience requirements across UK/US | Cut compute waste without hurting uptime or recovery readiness | Migrated workloads onto a 7-server fleet (`~70%` EC2 savings), maintained AWS regional AMI failover (`50` warm slots), and ran `rdiff-backup` live restores + multi-region PIRs | Verified DR capability and major cost reduction | Cost optimisation and reliability reinforce each other when backed by failover automation and tested restores |

- **Recommended case study:** Position the **US govt AWS (`ECS Fargate`/`IAM`/`CIS`) + containerisation/GitLab CI + `~70%` EC2 optimization** story, while addressing the `EKS`/`Argo CD` gap transparently.
- **Prep focus:** Deepen `Kubernetes` (`Amazon EKS` control plane, `Helm` charts, `Argo CD` GitOps) and `RAG`/LLM production patterns before pursuing Staff-level enterprise K8s roles.

---

## G) Posting Legitimacy

**Integrity:** clean
**Assessment:** **Proceed with Caution** — Active 9-day SEEK listing (`96376784`, explicitly closing `22/12/2026`) backed by matching eFinancialCareers syndication and CommBank Workday presence, but exact `commbank.wd3.myworkdayjobs.com` req ID was not resolved for this specific `Document Retention & Archiving Crew` seat (`UNCONFIRMED`) AND 2026 CBA tech restructuring warrants caution.

| Signal | Finding | Weight |
|---|---|---|
| Official employer board | `discover-ats.mjs` excludes Workday without tenant hint; WebSearch confirmed active eFinancialCareers copy for this exact crew and CBA Workday Staff SWE reqs (`REQ267222` in Retail Banking), though exact Workday URL for `Document Retention & Archiving` wasn't retrieved (`UNCONFIRMED`) | Neutral |
| Posting freshness | `9d ago` with firm `Advertising End Date: 22/12/2026` (closes in 3 days) | Positive |
| Description quality | Highly specific internal org details (`Document Retention & Archiving Crew`, `Operations Technology (COO Transformation Tech)`, `OpenText` migration, `Sidekick` internal link) | Positive |
| Company hiring & stability | **FSU reported >1,000 CBA layoffs across 2026** (including ~176 mid-2026 tech/eng and 230+ pre-holiday cuts, plus FSU offshoring disputes and `$90M Future Workforce` internal redeployment) — active churn in COO/Ops Tech warrants checking team durability | Concerning |
| Reposting history (`scan-history.tsv`) | First appearance (`2026-12-17`); zero churn | Positive |
| Employment classification (Signal 6) | Permanent full-time bank employment — `clear` | Neutral |
| AI buzzword vs infra (Signal 7) | Concrete `OpenText`-to-AWS modernisation with measured AI/RAG integration (`consistent`, though bank-wide AI restructuring politics exist) | Neutral |
| Accommodation notice (Signal 22) | Explicitly states: `"At CommBank, we're committed to creating an accessible, inclusive and respectful workplace. If you require support or adjustments, please let us know."` (plus disability support contact line `18•• ••• 696` and accessibility note) | Informational |

- **Role clarity (`role-clarity.mjs`):** `1 present / 2 partial / 3 missing` (`askBeforeYouCommit: true`, soft verbs `0` / `heavy: false`).
  - Direct supervisor and department: `partial` — `"If you're already part of the Commonwealth Bank Group (including Bankwest, x15ventures), you'll need to apply through Sidekick to submit a valid application."`
  - Scope of work: `present` — `"Lead the design and operation of secure, resilient cloud-native platforms."` / `"Lead the design, development, deployment and operation of secure, scalable cloud-native software solutions"`
  - Deliverables and their format: `missing`
  - Success measure in the first 3-6 months: `missing`
  - Teams or people the role coordinates with: `partial` — `"Work with AWS, Kubernetes, Python and AI technologies as CommBank advances its technology strategy."` / `"Working with us"`
  - Delivery cadence: `missing`
- **Ask before you commit (`3 of 6 points missing`):**
  1. Who would this role report to (title and department), and is there a manager between the role and that person?
  2. What are the first concrete deliverables, in what format (document, system, report, training), and by when?
  3. How will success be measured in the first 3 to 6 months, and who judges it?
  4. Which teams or people would this role work with day to day, and who makes the final call when they disagree?
  5. What is the delivery cadence (weekly updates, monthly releases, term cycles), and which deadlines are already fixed?
- **Recruiter question draft** *(review before sending; do not send directly)*:
  > Hi CommBank Technology recruiting team, I am considering the Staff Software Engineer role in the Document Retention and Archiving Crew in Melbourne. Could you share who this role reports to, whether OpenText operational depth or core AWS/Kubernetes leadership carries higher weight in the first 6 months, and confirm interview scheduling past the 22 December close? Best regards, Shreyas Walvekar
- **Compliance notes:** `AI-screening disclosure` (`— no jurisdiction match`), `Fixed-term contract` (`✅ no fixed term disclosed`), `Relocation purchasing power` (`— not evaluated`, Melbourne local), `Vacancy disclosure` (`— no jurisdiction match`), `Accommodation notice` (`ℹ️ states accommodation available`).

---

## Verdict (lead)

**Consider.** Strong `Python`/`Java`, `AWS`, security, observability, and AI-workflow fundamentals, but Staff-level enterprise scale, missing production `EKS`/`Helm`/`Argo CD`/`RAG`/`OpenText`, `2026` CBA tech restructuring (>1,000 FSU-reported cuts), and the `22 Dec` deadline sit below your clear `Apply` targets.

---

## Risk Summary

| Signal | Status |
|---|---|
| Posting legitimacy | ⚠️ Proceed with Caution — active 9d SEEK ad (`closes 22/12/2026`) corroborated by eFinancialCareers, direct Workday req URL unconfirmed (`UNCONFIRMED`) |
| Employment classification | ✅ clear |
| Culture screen | ⚠️ caution — 2026 CBA tech layoffs (>1,000 cuts per FSU) + offshoring disputes + 3 clarity items missing |
| Interview red flags | — no interview sessions yet |
| AI claims vs. infrastructure | ✅ consistent |
| AI-screening disclosure | — no jurisdiction match |
| Fixed-term contract | ✅ no fixed term disclosed |
| Relocation purchasing power | — not evaluated |
| Vacancy-status disclosure | — no jurisdiction match |
| Unpaid placement | — not evaluated |
| Candidate-paid fee | — not evaluated |
| Accommodation notice | ℹ️ states accommodation available — `"At CommBank, we're committed to creating an accessible, inclusive and respectful workplace. If you require support or adjustments, please let us know."` |

---

## Score Evidence

| Dimension | Status | Source / Observation | Unresolved Question |
|---|---|---|---|
| CV match | supported | `Python`, `Java`, `AWS`, `CI/CD`, observability, and AI agent infra match in `cv.md`; clear gaps in `Amazon EKS`/`Kubernetes`, `Argo CD`, `Helm`, `RAG`, `OpenText`, and Big-4 `Staff` scope | Weighting of `EKS`/`OpenText` vs core `AWS`/`Python` |
| North Star alignment | partial | Aligns with `Backend / Distributed SWE` + `Cloud Infra`, stretched to multi-squad banking `Staff` level | Exact hands-on IC vs cross-squad architecture ratio |
| Compensation | unknown | Unstated in JD (`SEEK 96376784`) | Staff package range (`typically $185k+`) |
| Cultural signals | partial | Inclusive accommodation pledge vs >1,000 FSU-reported CBA 2026 layoffs and 3 missing clarity points | Crew budget durability post-2026 COO Tech restructures |
| Red flags | supported | Major 2026 CBA tech restructuring news (`mid/late 2026 cuts`), short `22/12/2026` deadline, and direct Workday URL unverified | Confirm external hiring is open beyond internal Sidekick transfers |

**Evidence confidence:** Medium — Stack gaps and 2026 CBA restructuring signals are clearly documented, while exact salary band and internal vs external competition on this req remain unknown.
**Positioning band:** challenge - Staff IC mentoring squads at CBA sits above 5+ yr mid-senior infra/SWE track record alongside critical EKS/Argo CD/OpenText gaps.

---

## Cover Letter Draft

> Draft generated at evaluation time. Complete via `/career-ops cover commonwealth-bank` to fill in angles, confirm research, and generate the PDF.
> Gaps flagged below — address them during the cover flow.

---

**Opening** *(placeholder — refine with your "why this role" angle)*
I am writing to express interest in the Staff Software Engineer role within Commonwealth Bank's Document Retention and Archiving Crew in Melbourne. My background pairs `Python`, `Java`, and `AWS` engineering with CIS security hardening, observability, and bare-metal AI coding-agent infrastructure.

**Profile introduction**
At RealThing AI, I progressed from software development into end-to-end production cloud and Linux infrastructure ownership across multiple regions. I hold a Master of Information Technology (Distributed Computing) from the University of Melbourne and full Australian citizenship.

**Key achievements** *(selected from cv.md — exact wording preserved)*
- **Provisioned a US government client's AWS environment with Terraform,** spanning `ECS Fargate`, `IAM`, `RDS`, and `CloudWatch Container Insights`, and completed a CIS benchmark hardening review to client sign-off.
- **Built a bespoke Android EMM platform (`Java`, `Caddy`, `MySQL`) and managed contractor delivery through Google approval,** replacing third-party MDM across all company devices.
- **Defined Flatcar Linux / rootless Podman standards and bare-metal AI/LLM coding agent environments,** alongside end-to-end `Trivy`/`SecObserve`/`Prowler`/`Gitleaks` vulnerability governance.
- **Migrated AWS EC2 workloads to a 7-server multi-region fleet and deployed self-hosted GitLab CI/CD,** achieving zero downtime, ~70% lower EC2 spend, and automated load testing/autoscaling.

**Problems I will solve** *(placeholder — requires company research + your input)*
> To be completed: which AWS resilience, security, or platform-automation problems in Document Retention & Archiving would you tackle?

**Closing**
I am happy to discuss further at your convenience.

---

**Gaps flagged:**
- Critical stack gaps: no production `Amazon EKS` / `Kubernetes`, `Argo CD`, `Helm`, `CloudFormation`, `RAG`, or `OpenText` experience.
- Level & stability risk: `Staff` enterprise banking bar (`challenge`), imminent `22/12/2026` closing date, and >1,000 FSU-reported 2026 CBA layoffs.

**JD keywords to mirror** *(extracted for ATS + human read)*
AWS, Python, Java, Kubernetes, Amazon EKS, CI/CD, GitOps, Argo CD, Helm, IAM

---
*Run `/career-ops cover commonwealth-bank` to complete angles, confirm company research, and generate the PDF.*

---

## Keywords extracted

Staff Software Engineer, AWS, Kubernetes, Amazon EKS, Python, Java, AI, RAG, agentic AI, GitHub Actions, GitOps, Argo CD, Helm, CloudFormation, observability, IAM, PostgreSQL, Oracle, MongoDB, CI/CD

## Keyword Coverage

**ATS coverage: 40%** (8/20 keywords present)

_Scanned: cv.md (base CV, before per-role tailoring)._

**Present (8):** AWS, Python, Java, AI, observability, IAM, Oracle, CI/CD

**Missing (12):** Staff Software Engineer, Kubernetes, Amazon EKS, RAG, agentic AI, GitHub Actions, GitOps, Argo CD, Helm, CloudFormation, PostgreSQL, MongoDB

Missing means the keyword was not matched by this check. Your CV may describe the skill in other words.

> Diagnostic only. Add a missing keyword **only** if it reflects real experience — reformulated from your background, never fabricated.

### In your CV, not named in this JD (review, keep the differentiators)

Proxmox VE, Oracle VirtualBox, Docker, Docker Compose, Podman (rootless), LXC, Linux (Debian, Ubuntu, Alpine, Flatcar Linux, systemd), Windows Server, HTTP/HTTPS, TCP/IP, DNS management, VLANs, Unbound DNS, OPNsense firewall/router, OpenWrt, WireGuard, IPtables, Cloudflare, Cloudflare Tunnels, Route53, Caddy, reverse proxy, Prometheus, Grafana, Alertmanager, Beszel, Gotify, rdiff-backup, UrBackup, MySQL, GitLab CI/CD, Self-hosted GitLab, Terraform Infrastructure as Code, Android Management API, AI/LLM coding agent workflows, Jira Administration, Google Workspace Admin, Certbot SSL, Let's Encrypt, Keycloak (SSO/OIDC), Fwknop SSH, Trivy, Prowler, Gitleaks, SecObserve, CIS Benchmark hardening, SPF/DKIM/DMARC, AWS (EC2, ECS, ECS Fargate, RDS, S3, Lambda, IAM, CloudWatch, AMIs, Cost Explorer), GCP (APIs), C/C++, C#, Shell scripting, MQTT, WebSockets

Informational only. These terms do not change coverage. Keep relevant strengths even when the JD does not name them.

## Job Description (archived verbatim)

Posted: 9d ago (captured 2026-12-19)
Closing Date: 22/12/2026
Title: Staff Software Engineer
Company: Commonwealth Bank
Location: Melbourne VIC
Employment Type: Full time
URL: https://www.seek.com.au/job/96376784

Lead the design and operation of secure, resilient cloud-native platforms.
Shape an evolving enterprise platform while mentoring engineers and improving engineering practices.
Work with AWS, Kubernetes, Python and AI technologies as CommBank advances its technology strategy.

Do Work That Matters

As a Staff Software Engineer, you’ll provide hands-on technical leadership across cloud-native platforms and enterprise content services. Following the migration of OpenText products from on-premises infrastructure to AWS-hosted, containerised services, the team is focused on operating, strengthening and progressively enhancing the platform, including integrating AI capabilities.

You will help shape the future of our cloud-first platforms and services, ensuring they meet business needs, while aligning with modern engineering principles, secure-by-design practices, and operational excellence standards.

See yourself in our team

This role sits within the Document Retention & Archiving Crew in Operations Technology (COO Transformation Tech), where we design and deliver cutting-edge technology solutions that enable secure, scalable, and resilient content platforms for the enterprise.

You will:

Lead the design, development, deployment and operation of secure, scalable cloud-native software solutions
Shape architecture and technical direction across AWS and Kubernetes-based platforms
Develop software and automation
Integrate AI-enabled capabilities into the platform and guide their practical, responsible adoption
Embed comprehensive automated testing, observability, monitoring and secure-by-design engineering practices
Improve delivery through infrastructure as code, continuous integration and deployment, GitOps and reusable engineering patterns
Strengthen operational resilience, reliability, disaster recovery, performance and cost efficiency
Mentor engineers, share knowledge and influence technical outcomes across squads and the wider crew.

We’re interested in hearing from people who

You’re an experienced software engineer and technical leader who enjoys working across software, platforms and operations. You can turn complex requirements into practical engineering solutions, influence architectural decisions and support others to grow. Experience applying AI within software or platform engineering is strongly preferred, although candidates with relevant exposure and a strong ability to build capability will also be considered.

You’ll bring:

Strong software engineering experience in Python, Java or .NET, including sound design, testing and secure coding practices.
Deep hands-on experience designing and operating solutions on AWS and Kubernetes, ideally including Amazon EKS.
Practical experience with AI-enabled solutions, intelligent automation, machine learning integration patterns, retrieval-augmented generation or agentic AI.
Experience with continuous integration and deployment, GitHub Actions, GitOps, Argo CD, Helm and infrastructure as code such as CloudFormation.
Strong knowledge of observability, reliability engineering, security, identity and access management, encryption and operational support.
The ability to provide technical leadership, mentor engineers and influence architecture and engineering standards across teams.
Experience with relational or NoSQL databases, such as PostgreSQL, Oracle or MongoDB, will be well regarded.

Working with us

At CommBank, we're committed to creating an accessible, inclusive and respectful workplace. If you require support or adjustments, please let us know. We welcome applications from people of all backgrounds, and we're particularly committed to making a positive difference for Aboriginal and/or Torres Strait Islander Peoples. For support, please contact 18•• ••• 696.

If this sounds like your next opportunity, apply now.

If you're already part of the Commonwealth Bank Group (including Bankwest, x15ventures), you'll need to apply through Sidekick to submit a valid application. We’re keen to support you with the next step in your career.

We're aware of some accessibility issues on this site, particularly for screen reader users. We want to make finding your dream job as easy as possible, so if you require additional support please contact HR Direct on 18•• ••• 696.

Advertising End Date: 22/12/2026

## Machine Summary
```yaml
company: "Commonwealth Bank"
role: "Staff Software Engineer"
job_facts_cache: null
score: 3.7
legitimacy_tier: "Proceed with Caution"
archetype: "Software Engineer (Backend / Distributed)"
final_decision: "Consider"
hard_stops: []
soft_gaps:
  - "No production Amazon EKS/Kubernetes, Argo CD, Helm, CloudFormation, RAG, or OpenText experience in cv.md"
  - "Big-4 bank Staff scope above 5+ yr DevOps/Backend IC profile"
  - "FSU-reported >1,000 CBA layoffs in 2026 (including COO/tech waves) and short 22/12/2026 closing date"
top_strengths:
  - "Python, Java, AWS (ECS Fargate, IAM, RDS, CloudWatch, Lambda), GitLab CI/CD & Terraform"
  - "CIS hardening, Trivy/Prowler/Gitleaks vulnerability scanning, Prometheus/Grafana & multi-region PIRs"
  - "Master of IT (Distributed Computing) + multi-developer AI/LLM coding agent infra"
risk_level: "Medium"
confidence: "Medium"
score_evidence:
  cv_match: "supported"
  north_star: "partial"
  compensation: "unknown"
  culture: "partial"
  red_flags: "supported"
confidence_gaps:
  - "Confirm EKS/OpenText must-have strictness vs transferable AWS/ECS background"
  - "Verify team budget resilience post-2026 CBA tech restructuring before 22 Dec close"
  - "Confirm salary band and exact commbank.wd3.myworkdayjobs.com req"
positioning_band: "challenge"
positioning_band_reason: "Staff Software Engineer across enterprise banking squads plus deep EKS, Argo CD, Helm, and OpenText requirements sits one band above current DevOps/IC experience."
positioning_band_evidence:
  role_family: "partial"
  seniority: "partial"
  required_experience: "partial"
  scope: "partial"
evidence_freshness: "not_evaluated"
next_action: "Hold below top Apply roles unless choosing to stretch on commbank.wd3.myworkdayjobs.com before 22 Dec 2026"
work_auth: "not_needed"
discard_reasons: []
via: null
company_confidential: false
advertised_comp: null
reports_to: null
posting_location: "Melbourne VIC"
requirement_importance:
  - requirement: "Deep hands-on AWS and Kubernetes (Amazon EKS)"
    jd_signal: "Deep hands-on experience designing and operating solutions on AWS and Kubernetes, ideally including Amazon EKS."
    evidence: "structural"
    importance: "critical"
    match: "partial"
  - requirement: "Staff-level technical leadership & mentoring across teams"
    jd_signal: "The ability to provide technical leadership, mentor engineers and influence architecture and engineering standards across teams."
    evidence: "structural"
    importance: "critical"
    match: "partial"
  - requirement: "Python, Java or .NET engineering & secure coding"
    jd_signal: "Strong software engineering experience in Python, Java or .NET, including sound design, testing and secure coding practices."
    evidence: "structural"
    importance: "critical"
    match: "strong"
  - requirement: "AI-enabled solutions (RAG / agentic AI)"
    jd_signal: "Practical experience with AI-enabled solutions, intelligent automation, machine learning integration patterns, retrieval-augmented generation or agentic AI."
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "GitHub Actions, GitOps, Argo CD, Helm, CloudFormation"
    jd_signal: "Experience with continuous integration and deployment, GitHub Actions, GitOps, Argo CD, Helm and infrastructure as code such as CloudFormation."
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Observability, reliability engineering, security & IAM"
    jd_signal: "Strong knowledge of observability, reliability engineering, security, identity and access management, encryption and operational support."
    evidence: "structural"
    importance: "high"
    match: "strong"
risk_summary:
  legitimacy: "proceed_with_caution"
  classification: "clear"
  culture: "caution"
  interview_redflags: "not_evaluated"
  ai_infra: "consistent"
  ai_screening_disclosure: "no_match"
  fixed_term: "not_detected"
  relocation_purchasing_power: "not_evaluated"
  vacancy_disclosure: "no_match"
  unpaid_placement: "not_evaluated"
  candidate_fees: "not_evaluated"
  accommodation_notice: "states_accommodation"
```
