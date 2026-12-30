# Evaluation: Toshiba Global Commerce Solutions — DevOps Engineer

**Date:** 2026-12-19
**URL:** https://www.seek.com.au/job/96386583
**Via:** —
**Archetype:** DevOps / Cloud Infrastructure Engineer
**Score:** 4.3/5
**Decision:** Apply
**Legitimacy:** Proceed with Caution
**Integrity:** clean
**Work Auth:** ➖ Not needed
**PDF:** output/024-toshiba-global-commerce-solutions-cv-shreyas-walvekar-2026-12-30.pdf

Apply — Strong core overlap across Linux, Bash/Python, Terraform, GitLab CI/CD, Docker, Prometheus/Grafana monitoring, DevSecOps, and on-prem/AWS infrastructure in South Yarra, though verify salary clears `$120k AUD` given the `Minimum 2 years` gate and transferability across Azure DevOps, Kubernetes, and ELK.

---

## A) Role Summary

| Field | Value |
|---|---|
| Archetype detected | DevOps / Cloud Infrastructure Engineer |
| Domain | Enterprise Retail & Point-of-Sale (POS) Solutions (`ELERA` / retail store rollout Delivery Team) |
| Function | CI/CD, IaC Provisioning & Rollout Operations |
| Seniority | Early-to-Mid (`Minimum 2 years of experience in DevOps/Systems Administration`) |
| Remote | South Yarra, Melbourne VIC (`South Yarra, Melbourne VIC` — WebSearch shows hybrid, SEEK header omits remote tag) |
| Team size | Expanding Delivery Team working with developers, QA, and IT teams |
| Culture screen | Caution — collaborative delivery team noted and AU expansion active (Worldsmart / IGA NSW ELERA rollout, no layoffs reported), but JD omits remote cadence, reporting line, and deliverables |
| TL;DR | Support Cloud/on-prem infrastructure, Terraform/CloudFormation IaC, CI/CD (`Azure DevOps`/`GitLab`/`Jenkins`), Prometheus/Grafana/ELK monitoring, and DevSecOps for store POS rollouts in South Yarra. |

Work authorization (`config/profile.yml` `location.authorized_in: ["Australia"]`, `needs_sponsorship: false`): **➖ Not needed** — South Yarra VIC role for an Australian Citizen.

---

## B) Match with CV

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| CI/CD Pipeline Management (`Azure DevOps`, `GitLab CI`, `Jenkins`) | `high (structural)` | ⚠️ Partial | `It is also necessary to ensure continued azure devops support for the project related activities.` / `CI/CD Tools: Jenkins, GitLab CI, etc.` | Deployed self-hosted GitLab CI/CD with Docker CI runners, push hooks, GitHub backup mirror, and registry bloat cleanup (`cv.md`); `Azure DevOps` and `Jenkins` syntax unverified |
| Containers (`Docker`, `Kubernetes`) | `high (structural)` | ⚠️ Partial | `Containers: Docker, Kubernetes` | Production `Docker`, `Docker Compose`, rootless `Podman`, `LXC`, and containerised autoscaling (`cv.md`); no production `Kubernetes` cluster ops |
| Infrastructure as Code (`Terraform`, `CloudFormation`, `Ansible`) | `critical (structural)` | ✅ Strong | `Infrastructure as Code (IaC) - Automate infrastructure provisioning using tools like Terraform, CloudFormation, or Ansible.` | Provisioned US government client's AWS environment with `Terraform` (`ECS Fargate`, `IAM`, `RDS`, `CloudWatch`) through CIS hardening sign-off (`cv.md`) |
| OS & Scripting (`Linux`, `Bash`, `Python`) | `critical (stated)` | ✅ Strong | `OS & Scripting: Linux, Bash, Python` | `5+` years Linux fleets (`Debian`, `Ubuntu`, `Alpine`, `Flatcar`, `systemd`), `Shell scripting`, `Python` (`OCPP/MQTT` proxy, `Cloudflare DDNS`) (`cv.md`) |
| Monitoring & Logging (`Prometheus`, `Grafana`, `ELK`) | `critical (structural)` | ✅ Strong | `Monitoring & Logging - Set up and manage system monitoring, alerting, and logging tools (e.g., Prometheus, Grafana, ELK).` | Deployed `Prometheus`, `Grafana`, and `Alertmanager` with RBAC/group alerting + rewrote health monitors (`zsh`/`Java`, `cv.md`); `ELK` unverified |
| Cloud & On-Prem Server Management (`AWS`, `Azure`, `GCP`) | `critical (structural)` | ✅ Strong | `Cloud & Server Management - Deploy and manage cloud environments (AWS, Azure, GCP) and on-prem servers.` | Production `AWS` (`EC2`, `ECS`, `RDS`, `IAM`, `Lambda`, `CloudWatch`), 7-server multi-region bare-metal fleet migration (`~70%` EC2 savings), and `Proxmox VE` (`cv.md`) |
| DevSecOps & Security Compliance | `critical (structural)` | ✅ Strong | `Security & Compliance - Implement DevSecOps practices to ensure secure infrastructure and code deployments.` | `Trivy` AWS/container scanning programme, `SecObserve`/`Prowler`/`Gitleaks`, CIS hardening, `Keycloak` SSO, `Certbot` TLS, `IPtables`/`Fwknop`, patched two critical root CVEs (`cv.md`) |
| Minimum 2 years DevOps / Systems Admin experience | `critical (stated)` | ✅ Strong | `Minimum 2 years of experience in DevOps/Systems Administration` | `5+` years Software Engineer (`Cloud Infrastructure & DevOps`) at RealThing AI (`Jan 2021 - Present`, `cv.md`) |

- **Top Strengths:** Direct match across `Linux`, `Terraform`, `GitLab CI`, `Docker`, `Prometheus`/`Grafana`, `AWS` + on-prem servers, `Bash`/`Python`, and `DevSecOps` security compliance — exceeding the 2-year floor by more than double.
- **Gaps & Mitigation:**
  1. **`Azure DevOps`, `Kubernetes`, `Jenkins`, `ELK` (`high`):** `Azure DevOps` project boards/pipelines and `Kubernetes` orchestration are absent from `cv.md`. Interview risk: probing Azure DevOps release pipelines during store POS deployments. Mitigate by translating self-hosted GitLab runner pipelines, Terraform IaC discipline, and Docker containerisation directly to Azure DevOps / K8s workflows.
  2. **Seniority/compensation calibration (`Minimum 2 years` vs `5+ years`):** A `2+ years` floor can signal a mid-level salary ceiling below `$120k–$130k`. Verify band early before deeper interview rounds, plus confirm hybrid office cadence in South Yarra.

---

## C) Level and Strategy

- **Positioning:** `safety_net` / `target` — Your `5+` years end-to-end production ownership easily exceeds the `2+` years minimum qualification. Pitch yourself as a ready-made Senior Delivery DevOps Engineer who stabilizes POS rollout infrastructure without needing hand-holding.
- **Probe early:** Confirm salary expectations (`~120,000 AUD` target), exact split between `Azure DevOps` project support vs AWS/Linux/Terraform work, and hybrid flexibility in South Yarra.

---

## D) Comp and Demand

| Source | Range | Notes |
|---|---|---|
| Advertised (JD) | `not stated` | SEEK (`96386583`) omits salary; `Minimum 2 years` bar indicates mid-level banding potential |
| Market benchmark (Melbourne Mid-to-Senior DevOps) | `~$115,000 – $155,000 AUD` base | Wide range depending on 2-year vs 5-year leveling (SEEK / Employment Hero) |

- **Company type:** Enterprise Technology Subsidiary (`Toshiba Global Commerce Solutions`, global retail commerce arm under Toshiba) — **Medium** comp reliability.
- **Compensation reliability:** Unknown — no advertised salary figure; skip component split, detailed market rows, and HR verification questions.

---

## E) Customization Plan

| # | Section | Current status | Proposed change | Why |
|---|---|---|---|---|
| 1 | Contact & Summary | `cv.md` omits `shreyas.au` (`_custom.md`); general DevOps wording | Keep `shreyas.au` omitted; highlight Linux, `Terraform`, `GitLab CI/CD`, `Docker`, `Prometheus`/`Grafana`, AWS + on-prem servers, and `DevSecOps` | Hits every SKILL block keyword in 6 seconds |
| 2 | Core Competencies | General list | Group `Linux, Bash & Python`, `Terraform Infrastructure as Code`, `GitLab CI/CD & Docker`, `AWS & Multi-Region Bare Metal`, `Prometheus, Grafana & Alertmanager`, `DevSecOps (Trivy, Gitleaks, CIS)` | Direct 1:1 parser match |
| 3 | RealThing AI bullets | General order | Lead with: (1) AWS-to-bare-metal migration (`~70%` EC2 cut, zero downtime), (2) US govt AWS Terraform (`ECS Fargate`, `IAM`, `RDS`, `CloudWatch` + CIS hardening), (3) `GitLab CI/CD` Docker runners + registry cleanup, (4) `Prometheus`/`Grafana`/`Alertmanager` + `Trivy`/`Gitleaks`/`SecObserve` | Covers IaC, CI/CD, hybrid cloud/on-prem, monitoring, and DevSecOps |
| 4 | Retail / Support Liaison | Near end | Highlight US-support escalation triage (`100+` escalations) and `Jira Administration` + technical runbook authoring | Mirrors cross-functional delivery & retail QA/IT collaboration |
| 5 | Direct Portal Check | SEEK `96386583` | Check `commerce.toshiba.com` careers directly if available, and answer SEEK screening questions clearly (`5` years DevOps, full AU work rights) | Avoids over-focusing if salary sits below `$120k` |

---

## F) Interview Plan

| # | JD Requirement | STAR+R Story | S | T | A | R | Reflection |
|---|---|---|---|---|---|---|---|
| 1 | Cloud & on-prem server management | Zero-downtime EC2-to-bare-metal migration | High AWS EC2 compute costs across UK and US production servers | Move workloads cleanly onto bare-metal Linux/Docker hosts with high availability | Migrated EC2 services to a 7-server multi-region fleet with zero downtime and built AWS AMI copy/failover automation | `~70%` monthly AWS EC2 compute savings and faster response times | Running both AWS and bare-metal workloads side-by-side sharpens portability and failover discipline |
| 2 | IaC & DevSecOps compliance | US govt AWS Terraform + CIS review | Client required reproducible AWS infra passing security sign-off | Provision AWS resources via IaC and verify security controls | Authored Terraform (`ECS Fargate`, `IAM`, `RDS`, `CloudWatch`, secrets handling) and led CIS hardening review | Client sign-off and auditable IaC baseline | Standardising CIS guardrails in Terraform eliminates post-deploy security rework |
| 3 | CI/CD pipeline management | Self-hosted GitLab CI cutover | Fragmented workflows and bloated Docker registries slowed builds | Consolidate onto self-hosted CI runners cleanly | Deployed self-hosted GitLab with Docker runners, push hooks, GitHub backup mirror, and cleaned 4 bloated build pipelines | Seamless maintenance-window team migration | Automating formatting hooks and registry retention keeps CI fast as teams grow |
| 4 | Monitoring & performance optimization | Prometheus/Grafana & incident PIRs | Legacy endpoint checks and disk-alert overrides masked real failures | Build reliable alerting and faster triage | Deployed Prometheus/Grafana/Alertmanager with RBAC, rewrote monitors (`zsh/Java`), ran multi-region PIRs and container load testing | Faster alert accuracy and eliminated repeat incidents | Good monitoring separates actionable alerts from noise before scaling store rollouts |
| 5 | Scripting (`Bash`, `Python`) & cross-team delivery | Custom automation & escalation triage | Manual failover, SSL renewals, and recurring support bugs strained ops | Automate repetitive ops and streamline dev/support feedback loops | Automated Let's Encrypt SSL/SSH keys, AWS AMI failover scripts, DNS (`SPF/DKIM/DMARC`), and triaged 100+ support escalations | Zero paid wildcard cert overhead and prioritized backlog resolution | Clear runbooks and automation let DevOps teams support store/client rollouts without bottlenecks |

- **Recommended case study:** Show how **GitLab CI/CD container pipelines + Prometheus/Grafana monitoring + AWS/bare-metal Terraform automation** enable repeatable multi-site deployments.
- **Prep focus:** Brush up on `Azure DevOps` YAML pipelines vs `GitLab CI`, `Kubernetes` basics (`pods`/`deployments`/`Helm`), and retail POS store-rollout operational concerns (offline resilience, rollbacks, staged rollouts).

---

## G) Posting Legitimacy

**Integrity:** clean
**Assessment:** **Proceed with Caution** — Active SEEK posting (`96386583`, `9 days ago`) with authentic South Yarra office and POS rollout details, corroborated by WebSearch, though Toshiba Global Commerce Solutions did not resolve on any public ATS board (`discover-ats.mjs` returned 404s; `UNCONFIRMED`).

| Signal | Finding | Weight |
|---|---|---|
| Official employer board | `discover-ats.mjs` found no public ATS board across 11 vendors; corporate site `commerce.toshiba.com` holds own career system (`UNCONFIRMED` individual req URL) | Neutral |
| Posting freshness | `9d ago` (active and confirmed on re-extraction) | Positive |
| Description quality | Authentic specifics (`Point-of-Sale (POS) rollout`, `azure devops support`, `Delivery Team`, `South Yarra`); mixes `Azure DevOps` in intro with general `Linux`/`Terraform`/`GitLab` skills list | Neutral / Positive |
| Company hiring & stability | Active AU retail deployments (Worldsmart / IGA NSW ELERA rollout); no AU retail layoffs reported | Positive |
| Reposting history (`scan-history.tsv`) | First appearance (`2026-12-17`); zero churn | Positive |
| Employment classification (Signal 6) | Full-time permanent role — `clear` | Neutral |
| AI buzzword vs infra (Signal 7) | Zero AI hype — strictly practical DevOps/POS infrastructure — `consistent` | Positive |

- **Role clarity (`role-clarity.mjs`):** `1 present / 2 partial / 3 missing` (`askBeforeYouCommit: true`, soft verbs `0` / `heavy: false`).
  - Direct supervisor and department: `partial` — `"We are seeking an experienced DevOps Engineer responsible for expanding Delivery Team as continued support is essential for maintaining our cloud infrastructure, supporting agile development and ensuring system reliability across the organi"`
  - Scope of work: `partial` — `"We are seeking an experienced DevOps Engineer responsible for expanding Delivery Team as continued support is essential for maintaining our cloud infrastructure, supporting agile development and ensuring system reliability across the organi"`
  - Deliverables and their format: `missing`
  - Success measure in the first 3-6 months: `missing`
  - Teams or people the role coordinates with: `present` — `"Collaboration & Support - Work closely with developers, QA, and IT teams to ensure smooth delivery and operations."`
  - Delivery cadence: `missing`
- **Ask before you commit (`3 of 6 points missing`):**
  1. Who would this role report to (title and department), and is there a manager between the role and that person?
  2. What is in scope for this role, and what is explicitly out of scope or already owned by someone else?
  3. What are the first concrete deliverables, in what format (document, system, report, training), and by when?
  4. How will success be measured in the first 3 to 6 months, and who judges it?
  5. What is the delivery cadence (weekly updates, monthly releases, term cycles), and which deadlines are already fixed?
- **Recruiter question draft** *(review before sending; do not send directly)*:
  > Hi Toshiba Global Commerce Solutions recruiting team, I am applying for the DevOps Engineer role in South Yarra. Could you share the expected salary band, who this position reports to in the Delivery Team, and the balance between Azure DevOps, AWS, and Kubernetes work during the POS rollout? Best regards, Shreyas Walvekar
- **Compliance notes:** `AI-screening disclosure` (`— no jurisdiction match`), `Fixed-term contract` (`✅ no fixed term disclosed`), `Relocation purchasing power` (`— not evaluated`, Melbourne local), `Vacancy disclosure` (`— no jurisdiction match`), `Accommodation notice` (`— no jurisdiction match`).

---

## Verdict (lead)

**Apply.** Solid match across `Linux`, `Terraform`, `GitLab CI/CD`, `Docker`, `Prometheus`/`Grafana`, `AWS`/bare-metal, and `DevSecOps` in South Yarra, provided total salary clears `$120k AUD` and `Azure DevOps`/`Kubernetes` ramp-up fits the Delivery Team's expectations.

---

## Risk Summary

| Signal | Status |
|---|---|
| Posting legitimacy | ⚠️ Proceed with Caution — 9d SEEK ad active with South Yarra POS specifics, direct Toshiba Careers requisition URL unconfirmed |
| Employment classification | ✅ clear |
| Culture screen | ⚠️ caution — AU retail growth active, but JD omits reporting line, deliverables, hybrid frequency, and salary |
| Interview red flags | — no interview sessions yet |
| AI claims vs. infrastructure | ✅ consistent |
| AI-screening disclosure | — no jurisdiction match |
| Fixed-term contract | ✅ no fixed term disclosed |
| Relocation purchasing power | — not evaluated |
| Vacancy-status disclosure | — no jurisdiction match |
| Unpaid placement | — not evaluated |
| Candidate-paid fee | — not evaluated |
| Accommodation notice | — no jurisdiction match |

---

## Score Evidence

| Dimension | Status | Source / Observation | Unresolved Question |
|---|---|---|---|
| CV match | supported | Strong overlap in `cv.md` on `Linux`, `Bash`/`Python`, `Terraform`, `GitLab CI`, `Docker`, `AWS` + on-prem bare metal, `Prometheus`/`Grafana`, and DevSecOps; missing `Azure DevOps`, `Kubernetes`, `Jenkins`, `ELK` | True primary stack weighting (`Azure DevOps` vs `AWS`/`GitLab`) |
| North Star alignment | supported | Direct `DevOps / Cloud Infrastructure Engineer` target match in `modes/_profile.md` | — |
| Compensation | unknown | Unstated in SEEK ad (`96386583`) | Whether `2+ years` minimum caps band near/below `$120k AUD` |
| Cultural signals | partial | Stable enterprise subsidiary + collaborative delivery team framing; 3 clarity items missing and hybrid days omitted on SEEK | South Yarra hybrid schedule & Delivery Team size |
| Red flags | partial | No hard stops or OSA; direct `commerce.toshiba.com` req unverified; mixed Azure DevOps / AWS / Linux stack | Clarify POS rollout urgency and budget band |

**Evidence confidence:** Medium — Stack overlap is clear in `cv.md`, while compensation band relative to the 2-year minimum bar and exact stack split remain open.
**Positioning band:** safety_net - 5+ years of Software Engineer (`Cloud Infrastructure & DevOps`) exceeds the 2+ year minimum bar; confirm comp meets target before prioritising over `4.6–4.8/5` leads.

---

## Cover Letter Draft

> Draft generated at evaluation time. Complete via `/career-ops cover toshiba-global-commerce` to fill in angles, confirm research, and generate the PDF.
> Gaps flagged below — address them during the cover flow.

---

**Opening** *(placeholder — refine with your "why this role" angle)*
I am applying for the DevOps Engineer role with Toshiba Global Commerce Solutions in South Yarra. With 5+ years owning Linux infrastructure, Terraform, CI/CD pipelines, monitoring, and multi-site cloud/on-prem deployments, I would bring steady reliability to your retail POS rollout Delivery Team.

**Profile introduction**
At RealThing AI, I progressed from software development into owning end-to-end production cloud and bare-metal infrastructure, combining automation in `Python`/`Bash` with `GitLab CI/CD`, `Docker`, `Prometheus`/`Grafana`, and `DevSecOps` security compliance. I hold a Master of Information Technology (Distributed Computing) from the University of Melbourne and full Australian citizenship.

**Key achievements** *(selected from cv.md — exact wording preserved)*
- **Migrated company workloads from AWS EC2 to a 7-server bare metal multi-region fleet,** achieving zero downtime and reducing monthly AWS EC2 compute spend by ~70%.
- **Provisioned a US government client's AWS environment with Terraform,** spanning `ECS Fargate`, `IAM`, `RDS`, and `CloudWatch Container Insights`, and completed a CIS benchmark hardening review to client sign-off.
- **Deployed self-hosted GitLab CI/CD with Docker runners and containerisation autoscaling,** completing cutover in one maintenance window and remediating Docker registry bloat across 4 build pipelines.
- **Deployed Prometheus, Grafana, and Alertmanager with RBAC and group alerting,** rewrote health monitors (`zsh`/`Java`), and managed `Trivy` vulnerability scanning across fleets.

**Problems I will solve** *(placeholder — requires company research + your input)*
> To be completed: how would you strengthen CI/CD, IaC repeatability, and monitoring during Toshiba's store POS rollouts?

**Closing**
I am happy to discuss further at your convenience.

---

**Gaps flagged:**
- Retail POS domain (`primary_domain: cloud infrastructure and voice-AI SaaS`) vs store rollout / ELERA environment.
- Transferable tools: `Azure DevOps` (`GitLab CI`), `Kubernetes` (`Docker`/`Podman`/`ECS Fargate`), `ELK` (`Prometheus`/`Grafana`/`CloudWatch`), `Ansible`/`Jenkins`.
- Salary band verification against `$120k AUD` target given `Minimum 2 years` gate.

**JD keywords to mirror** *(extracted for ATS + human read)*
DevOps Engineer, Linux, Bash, Python, Terraform, Docker, AWS, Prometheus, Grafana, CI/CD

---
*Run `/career-ops cover toshiba-global-commerce` to complete angles, confirm company research, and generate the PDF.*

---

## Keywords extracted

DevOps Engineer, CI/CD, Azure DevOps, Terraform, CloudFormation, Ansible, Prometheus, Grafana, ELK, AWS, Azure, GCP, DevSecOps, Linux, Bash, Python, Jenkins, GitLab CI, Docker, Kubernetes

## Keyword Coverage

**ATS coverage: 55%** (11/20 keywords present)

_Scanned: cv.md (base CV, before per-role tailoring)._

**Present (11):** DevOps Engineer, CI/CD, Terraform, Prometheus, Grafana, AWS, GCP, Linux, Python, GitLab CI, Docker

**Missing (9):** Azure DevOps, CloudFormation, Ansible, ELK, Azure, DevSecOps, Bash, Jenkins, Kubernetes

Missing means the keyword was not matched by this check. Your CV may describe the skill in other words.

> Diagnostic only. Add a missing keyword **only** if it reflects real experience — reformulated from your background, never fabricated.

### In your CV, not named in this JD (review, keep the differentiators)

Proxmox VE, Oracle VirtualBox, Docker Compose, Podman (rootless), LXC, Linux (Debian, Ubuntu, Alpine, Flatcar Linux, systemd), Windows Server, HTTP/HTTPS, TCP/IP, DNS management, VLANs, Unbound DNS, OPNsense firewall/router, OpenWrt, WireGuard, IPtables, Cloudflare, Cloudflare Tunnels, Route53, Caddy, reverse proxy, Alertmanager, Beszel, Gotify, rdiff-backup, UrBackup, MySQL, GitLab CI/CD, Self-hosted GitLab, Terraform Infrastructure as Code, Android Management API, AI/LLM coding agent workflows, Jira Administration, Google Workspace Admin, Certbot SSL, Let's Encrypt, Keycloak (SSO/OIDC), Fwknop SSH, Trivy, Prowler, Gitleaks, SecObserve, CIS Benchmark hardening, SPF/DKIM/DMARC, AWS (EC2, ECS, ECS Fargate, RDS, S3, Lambda, IAM, CloudWatch, AMIs, Cost Explorer), Oracle, GCP (APIs), Java, C/C++, C#, Shell scripting, MQTT, WebSockets

Informational only. These terms do not change coverage. Keep relevant strengths even when the JD does not name them.

## Job Description (archived verbatim)

Posted: 9d ago (captured 2026-12-19)
Title: DevOps Engineer
Company: Toshiba Global Commerce Solutions
Location: South Yarra, Melbourne VIC
Employment Type: Full time
URL: https://www.seek.com.au/job/96386583

We are seeking an experienced DevOps Engineer responsible for expanding Delivery Team as continued support is essential for maintaining our cloud infrastructure, supporting agile development and ensuring system reliability across the organization. This role will play a critical role in setting up new stores with the new Point-of-Sale (POS) system and is a key contributor to the success of the rollout. It is also necessary to ensure continued azure devops support for the project related activities.

Key Responsibilities:

CI/CD Pipeline Management - Design, implement, and maintain continuous integration and delivery pipelines.

Infrastructure as Code (IaC) - Automate infrastructure provisioning using tools like Terraform, CloudFormation, or Ansible.

Monitoring & Logging - Set up and manage system monitoring, alerting, and logging tools (e.g., Prometheus, Grafana, ELK).

Cloud & Server Management - Deploy and manage cloud environments (AWS, Azure, GCP) and on-prem servers.

Collaboration & Support - Work closely with developers, QA, and IT teams to ensure smooth delivery and operations.

Security & Compliance - Implement DevSecOps practices to ensure secure infrastructure and code deployments.

Automation & Scripting - Write scripts (e.g., Bash, Python) to automate tasks and improve efficiency.

Performance Optimization - Identify and resolve system bottlenecks and performance issues.

MINIMUM QUALIFICATIONS:-

Minimum 2 years of experience in DevOps/Systems Administration

KNOWLEDGE & KEY SKILLS

OS & Scripting: Linux, Bash, Python

CI/CD Tools: Jenkins, GitLab CI, etc.

IaC: Terraform, Ansible, CloudFormation

Containers: Docker, Kubernetes

Cloud Platforms: AWS, Azure, or GCP

Monitoring: Prometheus, Grafana, ELK

Networking & Security: Basic networking, DevSecOps

Version Control: Git

Soft Skills: Collaboration, problem-solving, communication

## Machine Summary
```yaml
company: "Toshiba Global Commerce Solutions"
role: "DevOps Engineer"
job_facts_cache: null
score: 4.3
legitimacy_tier: "Proceed with Caution"
archetype: "DevOps / Cloud Infrastructure Engineer"
final_decision: "Apply"
hard_stops: []
soft_gaps:
  - "Azure DevOps, Kubernetes orchestration, Jenkins, ELK, and Ansible not directly evidenced in cv.md"
  - "Minimum 2 years bar may anchor salary below senior bands; salary unstated on SEEK"
  - "Direct Toshiba Global Commerce Solutions Careers req URL not verified automatically"
top_strengths:
  - "Linux, Shell/Bash, Python, Terraform AWS IaC + zero-downtime EC2-to-bare-metal migration (~70% EC2 savings)"
  - "GitLab CI/CD Docker runners, Prometheus/Grafana/Alertmanager monitoring & DevSecOps (Trivy, Gitleaks, CIS hardening)"
  - "Jira Administration & cross-functional support/escalation liaison experience"
risk_level: "Low"
confidence: "Medium"
score_evidence:
  cv_match: "supported"
  north_star: "supported"
  compensation: "unknown"
  culture: "partial"
  red_flags: "partial"
confidence_gaps:
  - "Confirm salary clears $120k AUD target given 2+ year minimum bar"
  - "Clarify Azure DevOps vs AWS/Linux/GitLab primary day-to-day split"
  - "Verify hybrid working schedule and Delivery Team size in South Yarra"
positioning_band: "safety_net"
positioning_band_reason: "5+ years Software Engineer (Cloud Infrastructure & DevOps) comfortably clears the 2+ year minimum requirement, with comp/stack weighting to confirm."
positioning_band_evidence:
  role_family: "supported"
  seniority: "supported"
  required_experience: "supported"
  scope: "supported"
evidence_freshness: "not_evaluated"
next_action: "Verify salary expectation and Azure DevOps weighting; apply via Toshiba/SEEK (96386583) if comp fits"
work_auth: "not_needed"
discard_reasons: []
via: null
company_confidential: false
advertised_comp: null
reports_to: null
posting_location: "South Yarra, Melbourne VIC"
requirement_importance:
  - requirement: "Minimum 2 years DevOps/Systems Administration experience"
    jd_signal: "Minimum 2 years of experience in DevOps/Systems Administration"
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Linux, Bash, Python scripting"
    jd_signal: "OS & Scripting: Linux, Bash, Python"
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Infrastructure as Code (Terraform, CloudFormation, Ansible)"
    jd_signal: "Infrastructure as Code (IaC) - Automate infrastructure provisioning using tools like Terraform, CloudFormation, or Ansible."
    evidence: "structural"
    importance: "critical"
    match: "strong"
  - requirement: "Cloud & on-prem servers + DevSecOps compliance"
    jd_signal: "Deploy and manage cloud environments (AWS, Azure, GCP) and on-prem servers."
    evidence: "structural"
    importance: "critical"
    match: "strong"
  - requirement: "CI/CD pipelines including Azure DevOps, Jenkins, GitLab CI"
    jd_signal: "It is also necessary to ensure continued azure devops support for the project related activities."
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Containers (Docker, Kubernetes)"
    jd_signal: "Containers: Docker, Kubernetes"
    evidence: "structural"
    importance: "high"
    match: "partial"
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
  accommodation_notice: "no_match"
```
