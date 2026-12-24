# Evaluation: Johns Lyng Group — Senior DevOps Engineer

**Date:** 2026-12-19
**URL:** https://www.johnslyngcareers.com.au/
**SEEK Mirror:** https://www.seek.com.au/job/96390703
**Via:** —
**Archetype:** DevOps / Cloud Infrastructure Engineer + Platform / Site Reliability Engineer (SRE)
**Score:** 4.7/5
**Decision:** Apply
**Legitimacy:** High Confidence
**Integrity:** clean
**Work Auth:** ➖ Not needed
**PDF:** output/027-johns-lyng-group-cv-shreyas-walvekar-2026-12-19.pdf

Apply — Near-exact match across AWS, Terraform IaC, Linux/bare-metal automation, GitLab CI/CD, Docker/ECS, Prometheus/Grafana observability, DevSecOps hardening, and AI coding-agent workflows for a Richmond Melbourne hybrid Senior DevOps role confirmed live on JLG's own careers portal, with unstated salary and enterprise scale/DORA/OPA/on-call details to verify at screen.

---

## A) Role Summary

| Field | Value |
|---|---|
| Archetype detected | DevOps / Cloud Infrastructure Engineer + Platform / Site Reliability Engineer (SRE) |
| Domain | Integrated Building, Restoration & Strata Services (~1,400 staff, 200+ subsidiaries) |
| Function | Build, Automate & Operate |
| Seniority | Senior IC (`5+ years`) |
| Remote | Richmond, Melbourne VIC — Hybrid (`Richmond, Melbourne VIC (Hybrid)`) |
| Team size | Infrastructure team acting as escalation point for IT Support across ~1,400 staff (exact team headcount unstated) |
| Culture screen | Pass (partial) — AI-first and automation-first engineering model, blameless post-incident reviews, high-trust outcome focus, candour; confirm post-PEP buyout team structure, hybrid days, and on-call roster |
| TL;DR | Own automation, Terraform IaC across cloud and on-premises, CI/CD, observability, DevSecOps, and AI-first engineering standards as a senior hands-on DevOps engineer supporting ~1,400 staff from Richmond. |

Work authorization (`config/profile.yml` `location.authorized_in: ["Australia"]`, `needs_sponsorship: false`): **➖ Not needed** — Melbourne VIC role requiring *"the right to work in Australia"* for an Australian Citizen.

---

## B) Match with CV

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| Policy as code (`OPA`, `Sentinel`), GitOps (`Argo CD`), feature flags, & DORA metrics | `preferred (stated)` | ❌ Missing | Desirable: `Policy as code (OPA, Sentinel) and DevSecOps practices.` / `GitOps, progressive delivery and feature flags.` / `Familiar with DORA metrics` | Not in `cv.md`; DevSecOps scanning IS present (`Trivy`, `Prowler`, `Gitleaks`, `SecObserve`), while `OPA`/`Sentinel`, `Argo CD`, feature flags, and formal `DORA` metrics are gaps |
| `5+ years` in DevOps, platform, SRE, or infrastructure engineering | `critical (stated)` | ✅ Strong | Essential: `5+ years in DevOps, platform, SRE or infrastructure engineering roles.` | `Jan 2021 - Present` (~5 yrs 11 mos) at RealThing AI as Software Engineer (Cloud Infrastructure & DevOps), plus prior `Jun 2017 - Nov 2017` developer work (`cv.md`) |
| Track record replacing manual processes with repeatable automation & measurable outcomes | `critical (stated)` | ✅ Strong | Essential: `A demonstrated track record of identifying manual processes and replacing them with automation, with measurable outcomes.` | Migrated AWS EC2 to 7-server bare-metal fleet (`~70%` lower monthly AWS EC2 compute spend, zero downtime); automated SSL/SSH via `Certbot`/Let's Encrypt; built AWS regional AMI failover scripts (50 warm slots); replaced third-party MDM with bespoke Android EMM (`cv.md`) |
| Deep hands-on experience with a major cloud platform (`AWS`, `Azure`, or `GCP`) | `critical (stated)` | ✅ Strong | Essential: `Deep hands-on experience with at least one major cloud platform: AWS, Azure or GCP.` | Production AWS across `EC2`, `ECS`, `ECS Fargate`, `RDS`, `S3`, `Lambda`, `IAM`, `CloudWatch`, `AMIs`, `Cost Explorer`, and `Route53`, plus `GCP (APIs)` and Oracle (`cv.md`) |
| Infrastructure as Code (`Terraform`, `Pulumi`, `CloudFormation`/`Bicep`) | `critical (stated)` | ✅ Strong | Essential: `Strong infrastructure as code skills with Terraform, Pulumi, CloudFormation/Bicep or similar.` | Provisioned US government client AWS environment with `Terraform` (`ECS Fargate`, `IAM`, `RDS`, `CloudWatch Container Insights`, persistent volumes, secrets handling) through CIS review (`cv.md`) |
| CI/CD pipelines & deployment automation | `critical (stated)` | ✅ Strong | Essential: `Built and run CI/CD pipelines and deployment automation (e.g. GitHub Actions, GitLab CI, Azure DevOps, TeamCity, Octopus Deploy, Argo CD).` | Deployed self-hosted GitLab (`Docker` CI runner, GitHub mirror, push hooks), completed single-window cutover, remediated image bloat across 4 build pipelines, containerised services with `GitLab CI/CD` (`cv.md`) |
| Containers & orchestration (`Docker` and `Kubernetes` or `ECS`) | `critical (stated)` | ✅ Strong | Essential: `Containers and orchestration: Docker and Kubernetes or ECS.` | `Docker`, `Docker Compose`, rootless `Podman`, `LXC`, and `ECS`/`ECS Fargate` in production (`cv.md`); no `Kubernetes`, satisfied by JD's explicit `or ECS` |
| Scripting & tooling (`Python`, `Go`, `PowerShell`, `Bash`, or `C#`) | `critical (stated)` | ✅ Strong | Essential: `Comfortable scripting and writing tooling in at least one language: Python, Go, PowerShell, Bash or C#.` | `Python`, `Shell scripting` (`zsh`/Bash), `C#`, `Java`, `C/C++` (`cv.md`); built Python OCPP 1.6 proxy, Cloudflare DDNS timers, and `zsh/Java` monitoring rewrites |
| Observability tooling (`Datadog`, `Prometheus`/`Grafana`, or `OpenTelemetry`) | `critical (stated)` | ✅ Strong | Essential: `Hands-on with observability tooling such as Datadog, Prometheus/Grafana or OpenTelemetry.` | Deployed `Prometheus`, `Grafana`, and `Alertmanager` with RBAC and group alerting; rewrote legacy SSL/endpoint health monitors (`zsh/Java`) feeding Grafana (`cv.md`) |
| AI-first approach using AI agents in engineering delivery | `critical (structural)` | ✅ Strong | Role overview & About you: `We operate an AI-first engineering model, and this role is central to it.` / `Uses AI agents as the primary means of delivering engineering work.` | Defined Flatcar Linux + rootless Podman standards and provisioned dedicated bare-metal infra for multi-developer `AI/LLM coding agent workflows`; isolated multi-user homelab Linux agent environments (`cv.md`) |
| Embedded security controls & cloud cost waste remediation | `high (structural)` | ✅ Strong | Key responsibilities: `Embed security controls in delivery pipelines, including automated scanning, policy as code, least-privilege access` / `Monitor cloud expenditure and automate the identification and remediation of waste.` | Owned `Trivy` scans (`SecObserve`, `Prowler`, `Gitleaks`), patched 2 critical root CVEs, `CIS Benchmark hardening`, `Keycloak` SSO, `IPtables`/`Fwknop`, `~70%` EC2 spend cut via migration + `Cost Explorer` (`cv.md`) |
| Senior IT Support escalation, on-call roster, & blameless post-incident reviews | `high (structural)` | ✅ Strong | Key responsibilities: `Act as a senior escalation point for IT Support and participate in the on-call roster` / `Lead blameless post-incident reviews` | Triaged `100+` customer escalations as primary liaison to US support, handled out-of-hours incidents, authored multi-region PIRs, built git-backed crontab backups (`cv.md`); scale steps up to ~1,400 staff |
| Both Windows and Linux workloads | `preferred (stated)` | ⚠️ Partial | Desirable: `Experience with both Windows and Linux workloads.` | Deep Linux (`Debian`, `Ubuntu`, `Alpine`, `Flatcar Linux`, `systemd`) + `Windows Server` listed in `cv.md` Skills; primary production depth is Linux |

- **Top Strengths:** Direct hit on almost every `critical` and `high` requirement: ~5.9 years end-to-end infrastructure ownership, `AWS` + `Terraform` + `ECS Fargate` + `CIS` hardening, `GitLab CI/CD`, `Docker`/rootless `Podman`, `Prometheus`/`Grafana`/`Alertmanager`, `~70%` EC2 spend cut, `Trivy`/`Prowler`/`Gitleaks`/`SecObserve` scanning, incident PIRs, and hands-on `AI/LLM coding agent workflows`.
- **Gaps & Mitigation:**
  1. **`OPA`/`Sentinel`, `Argo CD`, feature flags, & `DORA` metrics (`preferred`):** Not present in `cv.md`. Address honestly: position `Gitleaks`/`Trivy`/`Prowler` CI gates and Terraform peer review as the operational precursor to policy-as-code, and note how `GitLab CI/CD` release tracking maps directly onto `DORA` baselines.
  2. **`Kubernetes` & `Windows` production depth:** JD accepts `ECS` alongside `Kubernetes`, and `Windows Server` is listed in `cv.md` Skills, though Linux is Shreyas's daily driver. Confirm how much of JLG's estate sits on Windows/Azure vs Linux/AWS/GCP (JLG also hires for GCP Data Platform + Looker).
  3. **Scale step-up (~1,400 staff & 200+ subsidiaries) + unstated comp:** RealThing AI is smaller than JLG's multi-subsidiary group, and the posting omits salary. Confirm team size, escalation volume, on-call cadence/TOIL, and salary band at first screen.

---

## C) Level and Strategy

- **Positioning:** `target` — Your `5+` years (`Jan 2021 - Present` owning production infrastructure end-to-end plus `Jun 2017 - Nov 2017` developer experience) aligns directly with JLG's `5+ years` Senior DevOps Engineer bar without stretching title or seniority.
- **Sell senior without lying:** Lead with concrete outcomes rather than job titles: the `~70%` EC2 cost-cut bare-metal migration with zero downtime, the US government AWS `Terraform` + `ECS Fargate` + `CIS` hardening sign-off, the self-hosted `GitLab CI/CD` cutover, the `Trivy`/`SecObserve`/`Prowler`/`Gitleaks` vulnerability pipeline, and running dedicated Flatcar/rootless Podman hosts for multi-developer AI/LLM coding agent workflows.
- **Probe at screen:**
  1. Base salary band + super inclusivity (`$150k–$175k AUD` Melbourne market median vs your `$120k AUD` target).
  2. Cloud/OS split (AWS vs GCP/Azure vs on-premises, and Linux vs Windows Server workload share).
  3. On-call roster rotation frequency, response SLAs, and allowance/TOIL terms.
  4. Hybrid office days in Richmond, reporting line, and infrastructure team size supporting ~1,400 staff.
  5. Post-Pacific Equity Partners acquisition (Oct 2025) IT roadmap and team stability.

---

## D) Comp and Demand

| Source | Range | Notes |
|---|---|---|
| Advertised (JD) | `not stated` | Neither `johnslyngcareers.com.au` nor SEEK (`96390703`) publishes a salary figure |
| Market benchmark (Melbourne Senior DevOps Engineer, 2026) | `$140,000 – $185,000 AUD` base (`$150k–$175k` median) | Base exclusive of statutory super (11.5%–12% context cited across SEEK/Clicks/market guides; lower crossover ~$130k–$145k, enterprise top end $180k–$210k+) |

- **Company type:** Enterprise / traditional corporate (private equity-owned by Pacific Equity Partners following ~$1.1B equity / ~$1.3B EV buyout and Oct 2025 ASX delisting; ~1,400 staff, 200+ subsidiaries) — **Medium** comp reliability.
- **Compensation reliability:** Unknown — no advertised salary figure in the posting. Candidate target (`$120,000 AUD`, floor `$100,000 AUD`) sits conservatively below the typical Melbourne Senior DevOps base median (`$150k–$175k AUD`).

---

## E) Customization Plan

| # | Section | Current status | Proposed change | Why |
|---|---|---|---|---|
| 1 | Header & Summary | `cv.md` omits `shreyas.au` per `_custom.md`; general DevOps summary | Keep `shreyas.au` omitted (`me@shreyas.au` in contact row); tailor Summary to 5+ years end-to-end AWS + bare-metal ownership, Terraform IaC, GitLab CI/CD, Docker/ECS, Prometheus/Grafana, DevSecOps scanning, and AI/LLM coding agent workflows | Hits JLG's 6-second scan criteria truthfully while obeying `_custom.md` |
| 2 | Core Competencies | Mixed infrastructure & homelab tags | Select 8 JD-matched tags backed by `cv.md` (`AWS & Bare-Metal Infrastructure`, `Terraform Infrastructure as Code`, `CI/CD & Deployment Automation`, `Docker, Podman & ECS Fargate`, `Prometheus, Grafana & Alerting`, `DevSecOps & Vulnerability Scanning`, `AI/LLM Coding Agent Workflows`, `Python, Bash & C# Automation`) — exclude gap terms (`Kubernetes`, `OPA`, `DORA`) | Mirrors exact JLG vocabulary without inflating gaps |
| 3 | RealThing AI bullets | Bare metal first, EMM second | Put top JLG signals first: (1) bare-metal migration (`~70%` EC2 cut), (2) US govt AWS Terraform + ECS Fargate + CIS review, (3) self-hosted GitLab CI/CD + containerisation/autoscaling, (4) Flatcar/rootless Podman + AI/LLM coding agent infra, (5) `Trivy`/`SecObserve`/`Prowler`/`Gitleaks` + CVE patching + SSL/SSH/SSO hardening, (6) `Prometheus`/`Grafana`/`Alertmanager` + PIRs + AMI failover, (7) US support escalation liaison (`100+` escalations), (8) Android EMM build, (9) DNS + `rdiff-backup` recoveries | Moves JLG's highest-weight operational and AI-first requirements above the fold |
| 4 | Projects & Education | OCPP proxy listed before homelab | Put `Self-Hosted Multi-Node Homelab Infrastructure` first (multi-user AI/LLM coding agent environments, Proxmox, OPNsense, Cloudflare DDNS), then `Local Solar EV Charging & OCPP 1.6 Proxy (Python)`; preserve both degree descriptions | Reinforces automation-first mindset and isolated AI agent environments |
| 5 | Application channel | Both JLG direct portal and SEEK live | Submit via **one** channel only (either directly on https://www.johnslyngcareers.com.au/ or SEEK Quick Apply https://www.seek.com.au/job/96390703) — never double-submit | Global 360 is JLG's internal recruiting arm feeding the same JobAdder pipeline |

---

## F) Interview Plan

| # | JD Requirement | STAR+R Story | S | T | A | R | Reflection |
|---|---|---|---|---|---|---|---|
| 1 | Automation-first & cost waste reduction | AWS EC2-to-bare-metal migration | Multi-region AWS EC2 workloads carried high ongoing monthly compute spend | Cut compute cost without downtime or slower response times | Migrated workloads to a 7-server Linux/Docker bare-metal fleet across UK and US data centres with zero downtime | Cut monthly AWS EC2 compute spend by `~70%` and improved application response times | Treating recurring compute spend and manual provisioning as engineering defects yields durable savings |
| 2 | Infrastructure as Code & security controls | US government client AWS Terraform build | US government client needed a segregated, hardened AWS enclave for auth-proxy and audio-streaming services | Deliver repeatable, auditable cloud infrastructure that passes security sign-off | Provisioned `ECS Fargate`, `IAM`, `RDS`, `CloudWatch Container Insights`, persistent volumes, and secrets handling in `Terraform`, then ran a `CIS Benchmark` hardening review | Passed client security sign-off and launched cleanly into production | Encoding hardening standards in Terraform prevents configuration drift later |
| 3 | CI/CD pipelines & self-service hygiene | Self-hosted GitLab CI/CD cutover | Source control and builds needed unified runners, formatting checks, and smaller container images | Cut the engineering team over in a single window and clear image bloat | Deployed self-hosted GitLab (`Docker` CI runner, GitHub mirror, push hooks) and cleaned 4 bloated build pipelines | Completed cutover in one maintenance window with cleaner, faster builds | Standardising push hooks and runner hygiene early keeps pipelines reliable as teams grow |
| 4 | AI-first engineering workflows | Multi-developer AI/LLM coding agent infra | Developers needed reproducible, safe Linux hosts for running AI/LLM coding agents | Standardise service runtime and isolate developer agent workloads | Defined `Flatcar Linux` + rootless `Podman` standards and provisioned dedicated bare-metal hosts for multi-developer AI/LLM coding agent workflows | Gave developers repeatable, isolated environments for daily agent-assisted delivery | Running AI agents on immutable, rootless infrastructure contains blast radius without slowing iteration |
| 5 | Senior escalation, on-call & blameless PIRs | Multi-region incident reviews & disk alerts | Production services spanned UK/US regions with out-of-hours incidents and recurring alert overrides | Reduce repeat incidents and stop manual config loss | Handled out-of-hours incidents, authored multi-region PIRs, fixed disk-alert overrides, deployed `Prometheus`/`Grafana`/`Alertmanager` RBAC, and built daily git-backed crontab backups | Faster triage, clearer alert ownership, and fewer repeat failures | Fixing incident causes with automated checks and versioned backups beats long post-mortem docs |

- **Recommended case study:** Pair the `~70%` EC2-to-bare-metal migration (outcome-driven automation) with the `Flatcar + rootless Podman` AI coding-agent host standards (AI-first delivery).
- **Prep focus:** Review `DORA` metric definitions and practical GitLab CI collection, `OPA`/`Sentinel` basics alongside Terraform plan checks, AWS vs GCP/Azure service equivalents, and on-call alert-fatigue reduction strategies for ~1,400-staff IT escalation teams.

---

## G) Posting Legitimacy

**Integrity:** clean
**Assessment:** **High Confidence** — Posting is confirmed live directly on Johns Lyng Group's official JobAdder careers portal (https://www.johnslyngcareers.com.au/, posted `10/12/2026`), mirrored verbatim on SEEK (`96390703`, `8d ago`). JLG's official careers page explicitly confirms *"Global360 are the official recruiting agency for Johns Lyng Group."*

| Signal | Finding | Weight |
|---|---|---|
| Official employer board | Confirmed live on `https://www.johnslyngcareers.com.au/` (`Senior DevOps Engineer`, `VIC - Melbourne`, `Permanent / Full Time`, posted `10/12/2026`) | Positive |
| Intermediary identity | Careers portal states verbatim: `"Global360 are the official recruiting agency for Johns Lyng Group."` (internal recruiting arm, not third-party blind ad) | Positive |
| Posting freshness | `10/12/2026` on JLG portal / `8d ago` on SEEK (`< 30d`) | Positive |
| Description quality | High technical specificity (`AI-first`, `Terraform`/`Pulumi`, `CI/CD`, `Docker`/`ECS`/`K8s`, `Prometheus`/`Grafana`, `DORA`, `OPA`, ~1,400 staff escalation context) | Positive |
| Company hiring & stability | Acquired by Pacific Equity Partners (`$4.00/sh`, ~$1.1B equity / ~$1.3B EV) and delisted from ASX on `24 Oct 2025`; FY25 overhead right-sizing completed prior to buyout; actively hiring Melbourne tech roles (`Senior DevOps Engineer`, `Senior Data Platform Engineer (GCP)`, `Looker Analytics Engineer`) | Neutral / Positive |
| Reposting history (`scan-history.tsv`) | `company-history.mjs` reports `no-history` and `none-detected` posting churn | Positive |
| Employment classification (Signal 6) | Permanent full-time role (`Full time`, `Permanent / Full Time`) — `clear` | Neutral |
| AI buzzword vs infra (Signal 7) | Concrete engineering expectations (IaC, CI/CD, observability, root-cause automation, security scanning, multi-role data/platform hiring) — `consistent` | Positive |

- **Role clarity (`role-clarity.mjs`):** `1 present / 3 partial / 2 missing` (`soft verbs: 1` — `"participate in"` on-call roster).
  - Direct supervisor and department: `partial` — `"Proactively identify manual processes across infrastructure, release and operations..."`
  - Scope of work: `present` — `"Own infrastructure as code (Terraform, Pulumi or equivalent) across the cloud and on-premises estate..."`
  - Deliverables and their format: `missing`
  - Success measure in the first 3-6 months: `partial` — `"Measure and report on delivery performance using DORA metrics..."`
  - Teams or people the role coordinates with: `missing`
  - Delivery cadence: `partial` — `"Gives and seeks timely, specific and direct feedback, including to leadership."`
- **Verify early:** Unstated salary band, exact on-call roster/TOIL terms, pre-employment medical examination & criminal background check requirements, and post-PEP buyout IT leadership priorities.
- **Compliance notes:** `AI-screening disclosure` (`— no jurisdiction match`), `Fixed-term contract` (`✅ no fixed term disclosed`), `Relocation purchasing power` (`— not evaluated`, Melbourne local), `Vacancy disclosure` (`— no jurisdiction match`), `Accommodation notice` (`— no jurisdiction match`).

---

## Verdict (lead)

Apply — Near-exact match across AWS, Terraform IaC, Linux/bare-metal automation, GitLab CI/CD, Docker/ECS, Prometheus/Grafana observability, DevSecOps hardening, and AI coding-agent workflows for a Richmond Melbourne hybrid Senior DevOps role confirmed live on JLG's own careers portal, with unstated salary and enterprise scale/DORA/OPA/on-call details to verify at screen.

---

## Risk Summary

| Signal | Status |
|---|---|
| Posting legitimacy | ✅ High Confidence — confirmed live directly on `johnslyngcareers.com.au` (`10/12/2026`); Global 360 confirmed as JLG's official recruiting arm |
| Employment classification | ✅ clear |
| Culture screen | ✅ pass (partial) — AI-first, automation-first, blameless PIRs, outcome focus; confirm post-PEP team structure & on-call roster |
| Interview red flags | — no interview sessions yet |
| AI claims vs. infrastructure | ✅ consistent |
| AI-screening disclosure | — no jurisdiction match |
| Fixed-term contract | ✅ no fixed term disclosed |
| Relocation purchasing power | — not evaluated |
| Vacancy-status disclosure | — no jurisdiction match |
| Unpaid placement | — not evaluated |
| Candidate-paid fee | — not evaluated |
| Accommodation notice | — not evaluated |

---

## Score Evidence

| Dimension | Status | Source / Observation | Unresolved Question |
|---|---|---|---|
| CV match | supported | Direct `AWS`, `Terraform`, `ECS Fargate`, `GitLab CI/CD`, `Docker`/rootless `Podman`, `Prometheus`/`Grafana`/`Alertmanager`, `Trivy`/`Prowler`/`Gitleaks`/`SecObserve`, `Python`/`Shell`/`C#`, `~70%` EC2 cut, PIRs, and `AI/LLM coding agent workflows` in `cv.md`; gaps only on preferred `OPA`/`Sentinel`, `Argo CD`, feature flags, and `DORA` | Depth of `Windows Server`, `GCP`, or `Kubernetes` needed day-to-day |
| North Star alignment | supported | Primary `DevOps / Cloud Infrastructure Engineer` + `Platform / SRE` match in `modes/_profile.md` | — |
| Compensation | unknown | Salary unstated on JLG careers site and SEEK (`96390703`) | Base band + super inclusivity vs `$120k` target / `$150k–$175k` Melbourne market |
| Cultural signals | partial | Clear AI-first, automation-first, blameless PIR culture signals in JD; Oct 2025 PEP buyout & FY25 overhead right-sizing noted in public filings | Hybrid office days in Richmond, team size, and on-call cadence/TOIL |
| Red flags | partial | Pre-employment medical & criminal check standard; no OSA or hard stops; role clarity `missing` deliverables format & coordinating teams | Verify post-PEP IT team roadmap and whether on-call is compensated or TOIL |

**Evidence confidence:** Medium — Technical fit and posting legitimacy are strongly verified; salary band, cloud/OS split, and on-call/team structure remain open for the first screen.
**Positioning band:** target - 5+ years end-to-end production infrastructure ownership matches JLG's `5+ years` Senior DevOps Engineer bar directly.

---

## H) Draft Application Answers (draft)

1. **SEEK Q1: Which of the following statements best describes your right to work in Australia?**
   > I'm an Australian citizen (full, unrestricted work rights; no sponsorship needed).

2. **SEEK Q2: How many years' experience do you have as a devops engineer?**
   > **5+ years** (select `5 years` or `More than 5 years` if dropdown options are capped at integer steps; `Jan 2021 - Present` at RealThing AI is nearly 6 years).

3. **SEEK Q3: Which of the following programming languages are you experienced in?**
   > Select from `cv.md` only: **Python**, **Java**, **C++**, **C#**, **Shell / Bash** (also **PHP** / **JavaScript** only if basic prior experience applies; do **not** select `Go` or `PowerShell`).

4. **SEEK Q4: Which of the following configuration management tools are you experienced with?**
   > Select **Terraform only** if it appears on the list. Do **not** tick `Ansible`, `Puppet`, `Chef`, `SaltStack`, or `Pulumi` because none appear in `cv.md`.

5. **SEEK Q5: What's your expected annual base salary?**
   > Pick based on your comfort level:
   > - Profile target (`modes/_profile.md`): `$120,000 AUD` base + super.
   > - Melbourne 2026 Senior DevOps market range (`$140k–$185k` base, median `$150k–$175k`): stating `$145,000–$160,000 AUD` base + super avoids under-anchoring on a Senior req, while staying competitive. If SEEK requires a single integer, pick your preferred figure (for example `120000` or `150000`).

6. **Optional short note for direct careers portal (`johnslyngcareers.com.au`)**
   > I've spent the past 5+ years at RealThing AI owning production Linux and AWS infrastructure end to end. That included migrating AWS EC2 workloads onto a 7-server bare-metal fleet with zero downtime and ~70% lower monthly EC2 spend, provisioning a US government client's AWS enclave in Terraform (`ECS Fargate`, `IAM`, `RDS`, `CloudWatch`) through CIS hardening review, cutting over to self-hosted GitLab CI/CD in one maintenance window, and setting up Flatcar Linux and rootless Podman hosts for multi-developer AI/LLM coding agent workflows. I'm based in Melbourne and keen to help JLG automate manual toil and tighten delivery reliability across your ~1,400-staff environment.

## Cover Letter

PDF generated: output/027-johns-lyng-group-cover-shreyas-walvekar-2026-12-20.pdf on 2026-12-20

---

## Keywords extracted

DevOps, AI-first, AI agents, automation, CI/CD, GitLab CI, Infrastructure as Code, Terraform, AWS, Docker, ECS, Python, Bash, C#, Prometheus, Grafana, DevSecOps, on-premises

## Keyword Coverage

**ATS coverage: 72%** (13/18 keywords present)

_Scanned: cv.md (base CV, before per-role tailoring)._

**Present (13):** DevOps, automation, CI/CD, GitLab CI, Infrastructure as Code, Terraform, AWS, Docker, ECS, Python, C#, Prometheus, Grafana

**Missing (5):** AI-first, AI agents, Bash, DevSecOps, on-premises

Missing means the keyword was not matched by this check. Your CV may describe the skill in other words.

> Diagnostic only. Add a missing keyword **only** if it reflects real experience — reformulated from your background, never fabricated.

### In your CV, not named in this JD (review, keep the differentiators)

Proxmox VE, Oracle VirtualBox, Docker Compose, Podman (rootless), LXC, Linux (Debian, Ubuntu, Alpine, Flatcar Linux, systemd), Windows Server, HTTP/HTTPS, TCP/IP, DNS management, VLANs, Unbound DNS, OPNsense firewall/router, OpenWrt, WireGuard, IPtables, Cloudflare, Cloudflare Tunnels, Route53, Caddy, reverse proxy, Alertmanager, Beszel, Gotify, rdiff-backup, UrBackup, MySQL, GitLab CI/CD, Self-hosted GitLab, Terraform Infrastructure as Code, Android Management API, AI/LLM coding agent workflows, Jira Administration, Google Workspace Admin, Certbot SSL, Let's Encrypt, Keycloak (SSO/OIDC), Fwknop SSH, Trivy, Prowler, Gitleaks, SecObserve, CIS Benchmark hardening, SPF/DKIM/DMARC, AWS (EC2, ECS, ECS Fargate, RDS, S3, Lambda, IAM, CloudWatch, AMIs, Cost Explorer), Oracle, GCP (APIs), Java, C/C++, Shell scripting, MQTT, WebSockets

Informational only. These terms do not change coverage. Keep relevant strengths even when the JD does not name them.

## Job Description (archived verbatim)

Posted: 10/12/2026 (johnslyngcareers.com.au) / 8d ago (SEEK, captured 2026-12-19)
Senior DevOps Engineer
Global 360
View all jobs
Richmond, Melbourne VIC (Hybrid)
Engineering - Software (Information & Communication Technology)
Full time
Sign in and add your expected salary to see matches
Posted 8d ago
Quick apply
Save
Role overview:
We are seeking a Senior DevOps Engineer to strengthen the automation, reliability and delivery capability of our infrastructure function. The role suits an engineer who treats manual, repetitive work as a defect to be engineered out, and who takes ownership of outcomes in a high-trust, low-supervision environment. We operate an AI-first engineering model, and this role is central to it.

This is a hands-on senior engineering role. The infrastructure team is the escalation point for IT Support across an organisation of approximately 1,400 staff, and the successful candidate will set the standard for how infrastructure is designed, delivered and operated.

About you:
The successful candidate will demonstrate the following attributes:

AI-first approach. Uses AI agents as the primary means of delivering engineering work.
Automation-first mindset. Proactively identifies manual and repetitive processes and replaces them with repeatable, version-controlled automation as a matter of course.
Ownership and accountability. Takes full responsibility for their work and its outcomes, operates autonomously, and does not require prompting to deliver work of a high standard.
Outcome focus. Measures success by results delivered rather than activity or hours, and manages their own time and commitments.
Solutions, not just problems. Accelerates decisions by proposing solutions and making a clear case for them. Raises risks early and works towards resolution.
Candour. Gives and seeks timely, specific and direct feedback, including to leadership. Constructively challenges decisions where warranted, and commits fully once a decision is made.
Systems thinking. Addresses root causes and classes of problem rather than individual symptoms.
Team orientation. Humble, collaborative and a net-positive presence. Shares knowledge, mentors colleagues and enables other teams to self-serve.
Continuous improvement. Demonstrates a strong drive to learn, and actively looks for ways to improve how the organisation works and delivers value.

Key responsibilities:
Automation and delivery

Proactively identify manual processes across infrastructure, release and operations, and lead their replacement with automated, repeatable solutions.
Design, build and maintain CI/CD pipelines that enable engineers to release to production safely, frequently and independently.
Ensure deployments are consistent across all environments, with automated rollback and progressive delivery where appropriate.
Develop self-service tooling that enables teams to provision resources without manual intervention.
Infrastructure as code

Own infrastructure as code (Terraform, Pulumi or equivalent) across the cloud and on-premises estate, ensuring all infrastructure is defined, version-controlled and peer-reviewed.
Drive configuration, secrets and environment management towards declarative, auditable change.
Reduce reliance on manually configured systems so that any environment can be rebuilt reliably from code.
Reliability and observability

Implement monitoring, logging, alerting and tracing that detect issues before they affect the business.
Act as a senior escalation point for IT Support and participate in the on-call roster, with a continual focus on reducing alert volume and recurring incidents.
Lead blameless post-incident reviews and ensure findings are addressed through automated controls rather than documentation alone.
Security and cost

Embed security controls in delivery pipelines, including automated scanning, policy as code, least-privilege access and auditable change.
Monitor cloud expenditure and automate the identification and remediation of waste.
Collaboration and enablement

Promote DevOps practices across engineering teams so that ownership of delivery sits with the teams building the services.
Maintain concise, current documentation, supported by self-describing tooling.
Measure and report on delivery performance using DORA metrics: deployment frequency, lead time for changes, change failure rate and time to restore service.
Share knowledge and mentor colleagues to raise capability across the team.

Skills and experience:
Essential

5+ years in DevOps, platform, SRE or infrastructure engineering roles.
A demonstrated track record of identifying manual processes and replacing them with automation, with measurable outcomes.
Deep hands-on experience with at least one major cloud platform: AWS, Azure or GCP.
Strong infrastructure as code skills with Terraform, Pulumi, CloudFormation/Bicep or similar.
Built and run CI/CD pipelines and deployment automation (e.g. GitHub Actions, GitLab CI, Azure DevOps, TeamCity, Octopus Deploy, Argo CD).
Containers and orchestration: Docker and Kubernetes or ECS.
Comfortable scripting and writing tooling in at least one language: Python, Go, PowerShell, Bash or C#.
Hands-on with observability tooling such as Datadog, Prometheus/Grafana or OpenTelemetry.
Strong communication skills, with the ability to articulate technical recommendations to both technical and non-technical stakeholders.
Desirable

Experience in a software or DevOps tooling company with a high-trust, outcome-focused engineering culture.
Has led technical initiatives across teams, mentored engineers or acted as a tech lead.
Policy as code (OPA, Sentinel) and DevSecOps practices.
GitOps, progressive delivery and feature flags.
Experience with both Windows and Linux workloads.
Familiar with DORA metrics and running continuous improvement against them.
Contributions to open-source tooling, internal platforms or the DevOps community.

What we offer and how to apply:

A modern toolset and a team committed to automation and continuous improvement.
The autonomy and authority to improve how infrastructure is delivered and operated.

Please note: The successful candidate must have the right to work in Australia and be prepared to undergo a pre-employment medical examination and criminal background check where required.

Agency Notice: JLG do not accept unsolicited resumes or candidate profiles from recruitment agencies. Please do not forward resumes to hiring managers, or any other company employees. JLG are not responsible for any fees related to unsolicited resumes.

## Machine Summary
```yaml
company: "Johns Lyng Group"
role: "Senior DevOps Engineer"
job_facts_cache: null
score: 4.7
legitimacy_tier: "High Confidence"
archetype: "DevOps / Cloud Infrastructure Engineer"
final_decision: "Apply"
hard_stops: []
soft_gaps:
  - "Preferred OPA/Sentinel policy-as-code, Argo CD GitOps, progressive feature flags, and DORA metrics not evidenced in cv.md"
  - "No Kubernetes in cv.md (satisfied by ECS/ECS Fargate); Windows Server depth is secondary to Linux"
  - "Salary unstated; scale step-up to ~1,400 staff and on-call roster terms to verify at screen"
top_strengths:
  - "5+ years end-to-end AWS + bare-metal Linux infra ownership, Terraform IaC (ECS Fargate, IAM, RDS, CIS hardening), and ~70% EC2 compute spend cut"
  - "Self-hosted GitLab CI/CD cutover, Docker/rootless Podman standards, Prometheus/Grafana/Alertmanager observability, and Trivy/Prowler/Gitleaks/SecObserve scanning"
  - "Dedicated bare-metal Flatcar/rootless Podman hosts for multi-developer AI/LLM coding agent workflows plus multi-region incident PIRs and 100+ escalations triaged"
risk_level: "Low"
confidence: "Medium"
score_evidence:
  cv_match: "supported"
  north_star: "supported"
  compensation: "unknown"
  culture: "partial"
  red_flags: "partial"
confidence_gaps:
  - "Confirm salary band and super inclusivity relative to $120k target and $150k-$175k Melbourne market"
  - "Confirm cloud/OS split (AWS vs GCP/Azure vs on-prem; Linux vs Windows Server)"
  - "Confirm on-call roster frequency, TOIL/allowance, hybrid office days, and post-PEP IT team roadmap"
positioning_band: "target"
positioning_band_reason: "5+ years Software Engineer (Cloud Infrastructure & DevOps) directly matches JLG's 5+ years Senior DevOps Engineer mandate across AWS, Terraform, CI/CD, observability, security, and AI-first workflows."
positioning_band_evidence:
  role_family: "supported"
  seniority: "supported"
  required_experience: "supported"
  scope: "supported"
evidence_freshness: "disabled"
next_action: "Generate tailored CV PDF, confirm cover-letter inputs, and apply once via JLG direct portal or SEEK"
work_auth: "not_needed"
discard_reasons: []
via: null
company_confidential: false
advertised_comp: null
reports_to: null
posting_location: "Richmond, Melbourne VIC (Hybrid)"
requirement_importance:
  - requirement: "Policy as code (OPA, Sentinel), GitOps (Argo CD), feature flags, & DORA metrics"
    jd_signal: "Policy as code (OPA, Sentinel) and DevSecOps practices."
    evidence: "stated"
    importance: "preferred"
    match: "missing"
  - requirement: "5+ years in DevOps, platform, SRE, or infrastructure engineering"
    jd_signal: "5+ years in DevOps, platform, SRE or infrastructure engineering roles."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Track record replacing manual processes with repeatable automation & measurable outcomes"
    jd_signal: "A demonstrated track record of identifying manual processes and replacing them with automation, with measurable outcomes."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Deep hands-on experience with a major cloud platform (AWS, Azure, or GCP)"
    jd_signal: "Deep hands-on experience with at least one major cloud platform: AWS, Azure or GCP."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Infrastructure as Code (Terraform, Pulumi, CloudFormation/Bicep)"
    jd_signal: "Strong infrastructure as code skills with Terraform, Pulumi, CloudFormation/Bicep or similar."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "CI/CD pipelines & deployment automation"
    jd_signal: "Built and run CI/CD pipelines and deployment automation (e.g. GitHub Actions, GitLab CI, Azure DevOps, TeamCity, Octopus Deploy, Argo CD)."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Containers & orchestration (Docker and Kubernetes or ECS)"
    jd_signal: "Containers and orchestration: Docker and Kubernetes or ECS."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Scripting & tooling (Python, Go, PowerShell, Bash, or C#)"
    jd_signal: "Comfortable scripting and writing tooling in at least one language: Python, Go, PowerShell, Bash or C#."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Observability tooling (Datadog, Prometheus/Grafana, or OpenTelemetry)"
    jd_signal: "Hands-on with observability tooling such as Datadog, Prometheus/Grafana or OpenTelemetry."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "AI-first approach using AI agents in engineering delivery"
    jd_signal: "We operate an AI-first engineering model, and this role is central to it."
    evidence: "structural"
    importance: "critical"
    match: "strong"
  - requirement: "Embedded security controls & cloud cost waste remediation"
    jd_signal: "Embed security controls in delivery pipelines, including automated scanning, policy as code, least-privilege access and auditable change."
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "Senior IT Support escalation, on-call roster, & blameless post-incident reviews"
    jd_signal: "Act as a senior escalation point for IT Support and participate in the on-call roster"
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "Both Windows and Linux workloads"
    jd_signal: "Experience with both Windows and Linux workloads."
    evidence: "stated"
    importance: "preferred"
    match: "partial"
risk_summary:
  legitimacy: "high_confidence"
  classification: "clear"
  culture: "pass"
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
