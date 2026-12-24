# Evaluation: Maurice Blackburn — Platform Engineer

**Date:** 2026-12-19
**URL:** https://www.seek.com.au/job/96423140
**Via:** —
**Archetype:** DevOps / Cloud Infrastructure Engineer + Platform / Site Reliability Engineer (SRE)
**Score:** 4.8/5
**Decision:** Apply
**Legitimacy:** Proceed with Caution
**Integrity:** clean
**Work Auth:** ➖ Not needed
**PDF:** output/020-maurice-blackburn-cv-shreyas-walvekar-2026-12-20.pdf

Apply — Rare 1:1 overlap across multi-account AWS foundations, IaC, cloud security and vulnerability management, incident recovery, cloud/AI cost optimisation, and governed AI coding-agent environments for Personal Law technology in Melbourne Hybrid, though direct SmartRecruiters req confirmation and salary range remain open.

---

## A) Role Summary

| Field | Value |
|---|---|
| Archetype detected | DevOps / Cloud Infrastructure Engineer + Platform / Site Reliability Engineer (SRE) |
| Domain | Legal Services Technology (`Personal Law division`, Australia's largest plaintiff law firm, 1,000+ staff) |
| Function | Build, Harden & Govern |
| Seniority | Mid-Senior IC (no years gate stated; broad multi-account AWS and AI-governance ownership) |
| Remote | Melbourne, VIC — Hybrid (`Melbourne VIC (Hybrid)`, `A hybrid flex working model`) |
| Team size | Cross-functional Personal Law / Technology team (reporting line unstated in ad) |
| Culture screen | Pass — collaborative AI-enabled engineering focus, Circle Back Initiative pledge, 22 wks parental leave, 4 wellbeing days + `$299` wellbeing reimbursement, 17.5% leave loading, no corporate layoffs reported in 2025–2026; confirm reporting line and hybrid anchor days |
| TL;DR | Build multi-account AWS foundations with IaC, strengthen cloud security and vulnerability management, govern coding-agent environments safely, and control cloud/AI spend for Maurice Blackburn's Personal Law division. |

Work authorization (`config/profile.yml` `location.authorized_in: ["Australia"]`, `needs_sponsorship: false`): **➖ Not needed** — Melbourne VIC role for an Australian Citizen.

---

## B) Match with CV

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| Production multi-account AWS & cloud foundations | `critical (structural)` | ✅ Strong | `Hands-on experience owning and supporting production AWS environments, including multi-account setups.` | Operated multi-region production AWS (`EC2`, `ECS Fargate`, `RDS`, `S3`, `Lambda`, `IAM`, `CloudWatch`, `Route53`, `AMIs`, `Cost Explorer`) at RealThing AI and US govt enclave (`cv.md`) |
| Infrastructure as Code at scale (`reusable patterns`) | `critical (structural)` | ✅ Strong | `Strong infrastructure-as-code skills and the ability to deliver changes safely and consistently at scale.` | Provisioned US government client AWS infrastructure (`ECS Fargate`, `IAM`, `RDS`, `CloudWatch`) with Terraform through CIS hardening and client sign-off (`cv.md`) |
| Cloud security, IAM, encryption & secrets management | `critical (structural)` | ✅ Strong | `Practical knowledge of cloud security, networking, identity and access management, encryption and secrets management.` | Managed `IAM`, secrets handling, `IPtables`/`Fwknop`, `Keycloak` SSO/OIDC, `Certbot`/Let's Encrypt TLS automation, DNS/`SPF/DKIM/DMARC` (`cv.md`) |
| Vulnerability management & security testing + AI adversarial familiarity | `high (structural)` | ✅ Strong | `Experience in vulnerability management and security testing, with familiarity with authorised adversarial testing of AI systems, including prompt injection, data leakage and unsafe tool use.` | Owned end-to-end `Trivy`/`Prowler`/`Gitleaks`/`SecObserve` vulnerability programme, patched two critical root-access CVEs, built isolated multi-user AI coding-agent environments (`cv.md`); formal authorised AI red-team testing methodology is adjacent/partial (`⚠️` note in Gaps) |
| Governed AI coding-agent pathways & automation | `high (structural)` | ✅ Strong | `Create safe, well-governed pathways for coding agents and teams to deliver changes and access approved services.` | Defined Flatcar Linux + rootless Podman standards, provisioned dedicated bare-metal multi-dev AI/LLM coding agent infra, and isolated homelab multi-user Linux AI-agent environments (`cv.md`) |
| Monitoring, incident response, backup & recovery testing | `high (structural)` | ✅ Strong | `Improve how services are monitored and supported, including incident response and agent-assisted troubleshooting.` / `Help teams recover quickly by testing backups, resilience and recovery plans.` | Deployed Prometheus/Grafana/Alertmanager with RBAC, rewrote health monitors, authored multi-region PIRs, ran live `rdiff-backup` recoveries and git-backed crontab backups (`cv.md`) |
| CI/CD, scripting, checks, approvals & safe rollback | `high (structural)` | ✅ Strong | `Confidence with CI/CD and scripting, including building in checks, approvals and safe rollback.` | Deployed self-hosted GitLab CI/CD with Docker runners and push hooks, automated regional AWS AMI failover scripts, fluent in `Python`, `Shell`, `Java`, `C++`, `C#` (`cv.md`) |
| Cloud & AI cost optimisation | `meaningful (structural)` | ✅ Strong | `Find practical ways to manage cloud and AI costs while maintaining security and reliability.` | Cut monthly AWS EC2 compute spend by `~70%` via zero-downtime EC2-to-bare-metal migration + `Cost Explorer` tracking (`cv.md`) |
| Authorised AI adversarial testing depth (prompt injection / data leakage / unsafe tool use) | `high (structural)` | ⚠️ Partial | `familiarity with authorised adversarial testing of AI systems, including prompt injection, data leakage and unsafe tool use.` | Strong defensive isolation (`rootless Podman`, isolated Linux accounts, secrets/secret-scanning via `Gitleaks`), but no formal AI red-team / adversarial evaluation benchmarks in `cv.md` |

- **Top Strengths:** Near-exact alignment with Maurice Blackburn's three rarest priorities: (1) AWS IaC + CIS security hardening, (2) running and isolating multi-developer AI/LLM coding agent environments with rootless containers and least privilege, and (3) proven cloud FinOps (`~70%` EC2 spend reduction), vulnerability scanning (`Trivy`/`Prowler`/`Gitleaks`/`SecObserve`), and recovery discipline.
- **Gaps & Mitigation:**
  1. **Authorised AI adversarial testing (`prompt injection`, `data leakage`, `unsafe tool use`) (`high`):** Candidate built isolated multi-user Linux/Podman sandboxes for coding agents rather than running formal AI red-teaming suites. Interview risk: probing how you test or enforce unsafe-tool-use guardrails. Mitigate by grounding in OS-level sandboxing (rootless Podman, network/filesystem namespaces, secret scanning with `Gitleaks`, human approval gates in CI) plus structured OWASP LLM Top 10 controls.
  2. **Enterprise AWS Organization multi-account governance (`Control Tower`/`SCPs`):** RealThing AI ran company/client AWS enclaves rather than a 1,000+ staff multi-division legal enterprise. Mitigate by framing Terraform module isolation, IAM boundary design, and CIS hardening sign-off.
  3. **Unstated compensation and reporting clarity (`4 of 6 points missing`):** Verify salary band (`≥ $120k`), supervisor title, and direct SmartRecruiters application flow early.

---

## C) Level and Strategy

- **Positioning:** `target` — Your `5+` years owning cloud/bare-metal infrastructure, CIS hardening, vulnerability programmes, and multi-developer AI coding agent environments fits this mid-senior Personal Law Platform Engineer role cleanly without inflating title or seniority.
- **Sell senior without lying:** Lead with real engineering proof points rather than hype: the US government AWS Terraform + CIS sign-off build, the `~70%` AWS EC2 cost reduction migration, the end-to-end `Trivy`/`SecObserve`/`Prowler`/`Gitleaks` vulnerability pipeline, and isolating multi-developer AI coding agent environments on Flatcar/rootless Podman.
- **Probe at screen:** Confirm salary band relative to your `$120k AUD` target (and whether the 2025 ASU Enterprise Agreement applies or tech sits on common-law contracts), confirm team reporting line, and clarify how the `Personal Law` Platform seat differs from `#021` (`Connect Senior Platform Engineer`).

---

## D) Comp and Demand

| Source | Range | Notes |
|---|---|---|
| Advertised (JD) | `not stated` | SEEK (`96423140`) omits salary; lists `17.5% Annual Leave Loading`, `$299` wellbeing reimbursement, 22 wks parental leave |
| Market benchmark (Melbourne Platform Engineer) | `~$135,000 – $170,000 AUD` base | Australian Platform / Cloud Engineer bands on SEEK / Hays |

- **Company type:** Enterprise / Established Legal Services Firm (`1,001–5,000` staff across Australia) — **Medium** comp reliability.
- **Compensation reliability:** Unknown — no advertised salary figure; skip component split, detailed market rows, and HR verification questions.

---

## E) Customization Plan

| # | Section | Current status | Proposed change | Why |
|---|---|---|---|---|
| 1 | Contact & Summary | `cv.md` omits `shreyas.au` per custom rule; general DevOps summary | Keep `shreyas.au` omitted (`me@shreyas.au` in header); lead Summary with AWS multi-account/IaC, vulnerability management, cost optimisation, and governed AI/LLM coding-agent workflows | Matches Personal Law JD priorities in 6-second scan while obeying `_custom.md` |
| 2 | Core Competencies | Security and infra mixed | Highlight `AWS (ECS, Fargate, IAM, RDS, Lambda)`, `Terraform Infrastructure as Code`, `Vulnerability Management (Trivy, Prowler, Gitleaks)`, `AI/LLM Coding Agent Workflows`, `CI/CD & Rollback Automation`, `Prometheus/Grafana & Incident Recovery` | Mirrors exact Personal Law Platform terminology truthfully |
| 3 | RealThing AI bullets | Bare metal migration first | Order top 4: (1) Flatcar/rootless Podman + bare-metal AI/LLM coding agent infra, (2) US govt AWS Terraform (`ECS Fargate`, `IAM`, `RDS`, `CloudWatch`) + CIS hardening, (3) `Trivy`/`Prowler`/`Gitleaks`/`SecObserve` vulnerability scanning + critical CVE patching, (4) `~70%` AWS EC2 cost-cut migration + `rdiff-backup` recoveries | Puts AI governance, Terraform AWS, vulnerability management, and cost savings upfront |
| 4 | Projects & LinkedIn | Homelab general | Emphasize isolated multi-user Linux environments for AI/LLM coding agents, `Cloudflare` DNS/TLS automation, and `IAM`/networking hardening | Reinforces practical governed agent experimentation |
| 5 | Application strategy | Two open MB roles (`#020` & `#021`) | Apply via Maurice Blackburn's SmartRecruiters portal (`jobs.smartrecruiters.com/MauriceBlackburnLawyers`) if listed there, and tailor clearly for Personal Law vs Connect | Avoids duplicate/generic submission across two sibling requisitions |

---

## F) Interview Plan

| # | JD Requirement | STAR+R Story | S | T | A | R | Reflection |
|---|---|---|---|---|---|---|---|
| 1 | Governed AI coding-agent environments & OS isolation | Bare-metal AI/LLM coding agent standards | Engineering teams and local experimentation needed safe environments to run multi-developer AI coding agents | Prevent cross-user leakage and unsafe host exposure while enabling agent workflows | Defined Flatcar Linux + rootless Podman standards, provisioned dedicated bare-metal agent hosts, and built isolated multi-user Linux agent environments in homelab | Enabled multi-developer AI/LLM coding agent usage with strict process and filesystem isolation | Treating coding agents as untrusted workloads requiring rootless isolation and explicit secret boundaries stops blast radius before it happens |
| 2 | AWS IaC foundations & security hardening | US govt AWS Terraform + CIS delivery | US government client required a hardened, segregated AWS production enclave | Deliver repeatable Terraform infrastructure passing security sign-off | Built Terraform modules (`ECS Fargate`, `IAM`, `RDS`, `CloudWatch`, secrets handling, persistent volumes) and ran a CIS benchmark hardening review | Achieved formal client security sign-off and production deployment | Embedding CIS controls directly inside Terraform templates prevents configuration drift during scaling |
| 3 | Vulnerability management & critical CVE patching | Production Trivy/Prowler/Gitleaks programme | Fleet and AWS accounts lacked automated vulnerability visibility and secret scanning | Institutionalise scanning standards across company and client systems | Owned weekly `Trivy` AWS and container scans, deployed `SecObserve`/`Prowler`/`Gitleaks` on rootless Podman/Flatcar, and patched two critical root CVEs | Sustained security posture with regular stakeholder severity reporting | Scheduled, low-noise scans paired with rootless runtime limits close critical CVE windows faster than ad-hoc audits |
| 4 | Cloud cost optimisation & reliability | AWS EC2-to-bare-metal migration | Multi-region AWS EC2 compute costs ran high across UK/US workloads | Reduce monthly AWS spend while maintaining zero downtime and fast response times | Architected and executed a zero-downtime workload migration onto a 7-server Linux/Docker fleet and tracked billing via AWS Cost Explorer | Cut monthly AWS EC2 compute spend by `~70%` with noticeably faster response times | Pairing Cost Explorer telemetry with workload right-sizing avoids sacrificing uptime for savings |
| 5 | Incident response, recovery testing & observability | Production PIRs & `rdiff-backup` live recoveries | Distributed Linux infrastructure held sensitive operational data across regions | Eliminate recurring disk/cert incidents and verify recoverability | Deployed Prometheus/Grafana/Alertmanager with RBAC, rewrote health monitors (`zsh/Java`), led multi-region PIRs, ran `rdiff-backup` live recoveries and daily git crontab backups | Faster alert triage, verified live restores, and elimination of repeat alert-override failures | A backup strategy only works if restores are tested and post-incident fixes automate away manual traps |
| 6 | CI/CD checks, approvals & safe rollback | Self-hosted GitLab CI & AMI failover automation | Teams needed unified source control, formatting gates, and reliable regional failover | Complete CI migration cleanly and prevent bloated builds or slow failover | Deployed self-hosted GitLab with Docker runners, push hooks, GitHub backup mirror, cleaned 4 bloated pipelines, and automated regional AWS AMI failover maintaining 50 warm user slots | Single-window team cutover and predictable deployment/failover controls | Enforcing pipeline hygiene and approval checks early keeps fast developer iteration compatible with auditability |

- **Recommended case study:** Walk through designing isolated **Flatcar + rootless Podman** environments for multi-developer AI/LLM coding agents alongside the **US govt AWS Terraform + CIS hardening** delivery.
- **Prep focus:** Brush up on AWS Organization multi-account patterns (`SCPs`, `Control Tower`, `IAM Identity Center`), `OWASP Top 10 for LLM Applications` (prompt injection, excessive agency, data exfiltration controls), and formal disaster-recovery drill documentation.

---

## G) Posting Legitimacy

**Integrity:** clean
**Assessment:** **Proceed with Caution** — Posting is active on SEEK (`96423140`, `7 days ago`) with authentic Maurice Blackburn benefits (`Circle Back`, `17.5% Leave Loading`, `$299` wellbeing reimbursement) and specific Personal Law AI/cloud scope, and WebSearch confirms SmartRecruiters listings for Maurice Blackburn Personal Law; however direct automated ATS confirmation (`discover-ats.mjs` + outer SmartRecruiters listing check) did not retrieve the individual SmartRecruiters requisition URL.

| Signal | Finding | Weight |
|---|---|---|
| Official employer board | WebSearch indicates `jobs.smartrecruiters.com/MauriceBlackburnLawyers` hosts Personal Law Platform Engineer, though `discover-ats.mjs` returned 404 for slug `mauriceblackburn` and `browser-extract.mjs` redirected to root SmartRecruiters (`UNCONFIRMED`) | Neutral |
| Posting freshness | `7d ago` (fresh posting under 30d) | Positive |
| Description quality | High domain specificity (`Personal Law division`, governed coding-agent pathways, authorised AI adversarial testing, multi-account AWS) | Positive |
| Company hiring & stability | No corporate layoffs in 2025–2026; ASU Enterprise Agreement settled with 5.5% raises and 35 legal promotions announced for Jan 2026 | Positive |
| Reposting history (`scan-history.tsv`) | First scan appearance (`2026-12-17`); zero churn | Positive |
| Employment classification (Signal 6) | Full-time permanent employee package (`17.5% Leave Loading`, `22 Weeks Parental leave`) — `clear` | Neutral |
| AI buzzword vs infra (Signal 7) | Concrete engineering controls (`prompt injection`, `data leakage`, `unsafe tool use`, `governed agent environments`) backed by platform AWS team — `consistent` | Positive |

- **Role clarity (`role-clarity.mjs`):** `0 present / 2 partial / 4 missing` (`askBeforeYouCommit: true`, soft verbs `0` / `heavy: false`).
  - Direct supervisor and department: `missing`
  - Scope of work: `missing`
  - Deliverables and their format: `missing`
  - Success measure in the first 3-6 months: `partial` — `"End-of-year leave: 1 day in the first year, 4 days after 2 years"`
  - Teams or people the role coordinates with: `missing`
  - Delivery cadence: `partial` — `"Ongoing coaching and career development opportunities"` / `"17.5% Annual Leave Loading"`
- **Ask before you commit (`4 of 6 points missing`):**
  1. Who would this role report to (title and department), and is there a manager between the role and that person?
  2. What is in scope for this role, and what is explicitly out of scope or already owned by someone else?
  3. What are the first concrete deliverables, in what format (document, system, report, training), and by when?
  4. How will success be measured in the first 3 to 6 months, and who judges it?
  5. Which teams or people would this role work with day to day, and who makes the final call when they disagree?
  6. What is the delivery cadence (weekly updates, monthly releases, term cycles), and which deadlines are already fixed?
- **Recruiter question draft** *(review before sending; do not send directly)*:
  > Hi team, I am excited to apply for the Platform Engineer role in Personal Law at Maurice Blackburn. Before interviews progress, could you share who this role reports to, how Personal Law collaborates with the Connect platform team, and the key first 3 to 6 month deliverables and success measures? Best regards, Shreyas Walvekar
- **Compliance notes:** `AI-screening disclosure` (`— no jurisdiction match`), `Fixed-term contract` (`✅ no fixed term disclosed`), `Relocation purchasing power` (`— not evaluated`, Melbourne local), `Vacancy disclosure` (`— no jurisdiction match`), `Accommodation notice` (`— no jurisdiction match`).

---

## Verdict (lead)

**Apply.** Exceptional stack overlap across multi-account AWS IaC, vulnerability management, cloud cost optimisation, and governed AI coding-agent environments in Melbourne Hybrid, pending direct SmartRecruiters requisition confirmation and salary-band verification.

---

## Risk Summary

| Signal | Status |
|---|---|
| Posting legitimacy | ⚠️ Proceed with Caution — fresh SEEK ad (`7d ago`) with authentic benefits, direct SmartRecruiters URL not retrieved automatically (`UNCONFIRMED`) |
| Employment classification | ✅ clear |
| Culture screen | ✅ pass — collaborative Personal Law engineering culture, Circle Back pledge, strong leave/wellbeing benefits, stable firm |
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
| CV match | supported | Direct AWS, Terraform, CIS/Trivy/Prowler/Gitleaks security, Prometheus/Grafana, `rdiff-backup` recoveries, `~70%` EC2 cost savings, and bare-metal/Podman multi-dev AI coding agent isolation in `cv.md`; adjacent gap on formal authorised AI adversarial red-teaming | Depth expected on formal AI red-teaming vs operational agent sandboxing |
| North Star alignment | supported | Exact `DevOps / Cloud Infrastructure Engineer` + `Platform / SRE` match in `modes/_profile.md` | — |
| Compensation | unknown | Salary unstated on SEEK (`96423140`) | Whether salary clears `$120k AUD` target |
| Cultural signals | partial | Hybrid flex model, Circle Back, strong benefits, and zero 2025–2026 layoffs; 4 of 6 clarity fields missing in JD | Reporting structure and hybrid office cadence |
| Red flags | partial | Background checks standard; no OSA or hard stops; SmartRecruiters URL not automatically confirmed | Confirm direct `jobs.smartrecruiters.com/MauriceBlackburnLawyers` listing before applying |

**Evidence confidence:** Medium — Technical and AI-governance alignment in `cv.md` is unusually strong, while compensation band, reporting line, and direct SmartRecruiters link remain to confirm.
**Positioning band:** target - 5+ years of Software Engineer (`Cloud Infrastructure & DevOps`) across AWS, Terraform, vulnerability management, FinOps, and multi-dev AI coding-agent environments matches Maurice Blackburn's Personal Law Platform Engineer mandate cleanly.

---

## H) Draft Application Answers (draft)

1. **Australian Work Rights**
   > Australian Citizen with full, unrestricted work rights in Australia and no visa sponsorship required.

2. **Notice Period**
   > 4 weeks (30 calendar days, default from profile config; confirm exact contractual notice period before submitting).

3. **Salary Expectations** *(from `modes/_profile.md`)*
   > Based on Melbourne market data for platform engineering roles, I am targeting around 120,000 AUD base plus super, and I am flexible on overall package structure.

4. **Briefly describe your experience with multi-account AWS security, vulnerability management, and governed AI coding-agent environments.**
   > At RealThing AI, I provisioned a US government client's isolated AWS environment with Terraform (`ECS Fargate`, `IAM`, `RDS`, `CloudWatch Container Insights`, and secrets handling) and led it through a CIS benchmark hardening review to client sign-off. Across company and client infrastructure, I also owned the vulnerability scanning programme using `Trivy` (rolling out `SecObserve`, `Prowler`, and `Gitleaks` on `Flatcar Linux` and rootless `Podman`) and patched two critical root-access CVEs. Alongside that security work, I defined rootless `Podman` service standards and provisioned isolated bare-metal environments for multi-developer AI/LLM coding agent workflows, pairing automation with least-privilege access, secret scanning, and human review gates.

---

## Cover Letter Draft

> Draft generated at evaluation time. Complete via `/career-ops cover maurice-blackburn-personal-law` to fill in angles, confirm research, and generate the PDF.
> Gaps flagged below — address them during the cover flow.

---

**Opening** *(placeholder — refine with your "why this role" angle)*
I am applying for the Platform Engineer role in Maurice Blackburn's Personal Law division in Melbourne. My background pairs 5+ years of production AWS, Terraform, vulnerability management, and incident recovery ownership with practical work building isolated environments for AI coding-agent workflows.

**Profile introduction**
At RealThing AI, I grew from software development into owning multi-region cloud and Linux infrastructure end-to-end. I hold a Master of Information Technology (Distributed Computing) from the University of Melbourne and full Australian citizenship.

**Key achievements** *(selected from cv.md — exact wording preserved)*
- **Provisioned a US government client's AWS environment with Terraform,** spanning `ECS Fargate`, `IAM`, `RDS`, `CloudWatch Container Insights`, persistent volumes, and secrets handling, and completed a CIS benchmark hardening review through client sign-off.
- **Owned end-to-end vulnerability scanning programme across company and client infrastructure,** using `Trivy` AWS and container scans while rolling out `SecObserve`, `Prowler`, and `Gitleaks` on rootless `Podman`/`Flatcar` and patching production Linux hosts for two critical root-access CVEs.
- **Defined production service standards on Flatcar Linux with rootless Podman,** and provisioned dedicated bare-metal infrastructure to run multi-developer AI/LLM coding agent workflows safely.
- **Migrated company workloads from AWS EC2 to a 7-server bare metal multi-region fleet,** achieving zero downtime and cutting monthly AWS EC2 compute spend by ~70%.

**Problems I will solve** *(placeholder — requires company research + your input)*
> To be completed: what Personal Law cloud foundation and safe AI-agent governance challenges would you tackle first?

**Closing**
I am happy to discuss further at your convenience.

---

**Gaps flagged:**
- Legal services domain (`primary_domain: cloud infrastructure and voice-AI SaaS`) vs security-conscious legal client data requirements (`CIS benchmark` + background checks directly relevant).
- Clarify expectations around formal authorised AI adversarial testing vs container/IAM/secret isolation and CI human-approval gates.
- Two open Platform roles at Maurice Blackburn (`#020` Personal Law vs `#021` Connect): confirm whether applying separately on SmartRecruiters or expressing dual interest.

**JD keywords to mirror** *(extracted for ATS + human read)*
AWS, infrastructure as code, Terraform, cloud security, IAM, vulnerability management, incident response, recovery, cloud costs, coding agents

---
*Run `/career-ops cover maurice-blackburn-personal-law` to complete angles, confirm company research, and generate the PDF.*

PDF generated: output/020-maurice-blackburn-personal-law-cover-shreyas-walvekar-2026-12-20.pdf on 2026-12-20

---

## Keywords extracted

AWS, multi-account, infrastructure as code, Terraform, cloud security, identity and access management, encryption, secrets management, vulnerability management, incident response, recovery, CI/CD, scripting, cloud cost optimisation, AI agents, coding agents, prompt injection, data leakage

## Keyword Coverage

**ATS coverage: 39%** (7/18 keywords present)

_Scanned: cv.md (base CV, before per-role tailoring)._

**Present (7):** AWS, infrastructure as code, Terraform, incident response, CI/CD, scripting, coding agents

**Missing (11):** multi-account, cloud security, identity and access management, encryption, secrets management, vulnerability management, recovery, cloud cost optimisation, AI agents, prompt injection, data leakage

Missing means the keyword was not matched by this check. Your CV may describe the skill in other words.

> Diagnostic only. Add a missing keyword **only** if it reflects real experience — reformulated from your background, never fabricated.

### In your CV, not named in this JD (review, keep the differentiators)

Proxmox VE, Oracle VirtualBox, Docker, Docker Compose, Podman (rootless), LXC, Linux (Debian, Ubuntu, Alpine, Flatcar Linux, systemd), Windows Server, HTTP/HTTPS, TCP/IP, DNS management, VLANs, Unbound DNS, OPNsense firewall/router, OpenWrt, WireGuard, IPtables, Cloudflare, Cloudflare Tunnels, Route53, Caddy, reverse proxy, Prometheus, Grafana, Alertmanager, Beszel, Gotify, rdiff-backup, UrBackup, MySQL, GitLab CI/CD, Self-hosted GitLab, Terraform Infrastructure as Code, Android Management API, AI/LLM coding agent workflows, Jira Administration, Google Workspace Admin, Certbot SSL, Let's Encrypt, Keycloak (SSO/OIDC), Fwknop SSH, Trivy, Prowler, Gitleaks, SecObserve, CIS Benchmark hardening, SPF/DKIM/DMARC, AWS (EC2, ECS, ECS Fargate, RDS, S3, Lambda, IAM, CloudWatch, AMIs, Cost Explorer), Oracle, GCP (APIs), Java, Python, C/C++, C#, Shell scripting, MQTT, WebSockets

Informational only. These terms do not change coverage. Keep relevant strengths even when the JD does not name them.

## Job Description (archived verbatim)

Posted: 7d ago (captured 2026-12-19)
Title: Platform Engineer
Company: Maurice Blackburn
Location: Melbourne VIC (Hybrid)
Employment Type: Full time
URL: https://www.seek.com.au/job/96423140

Company Description

We welcome fearless thinkers.

For over 100 years, Maurice Blackburn has stood up for those who need us most. With courage and compassion, we extend access to justice to countless Australians. We look beyond the immediate challenge to support people in moments that matter across their lives and continually push for better solutions for our clients. We invest in and empower our people to stand up for what we believe in and go fearlessly forward together.

We work on real cases, achieving important and positive results in real people’s lives, which is why we are one of Australia’s most respected law firms. Maurice Blackburn, experience you can count on.

The opportunity

Help build the cloud foundations that support better technology for our Personal Law division.

Join a collaborative team exploring how AI can make engineering and cloud operations more secure and effective.

Shape new ways of working as Maurice Blackburn continues to invest in technology.

In this role, you’ll:

Build and improve secure AWS foundations across multiple accounts, using infrastructure as code and reusable patterns.

Strengthen cloud security through access controls, vulnerability management and carefully governed agent environments.

Improve how services are monitored and supported, including incident response and agent-assisted troubleshooting.

Help teams recover quickly by testing backups, resilience and recovery plans.

Find practical ways to manage cloud and AI costs while maintaining security and reliability.

Create safe, well-governed pathways for coding agents and teams to deliver changes and access approved services.

Share your knowledge, improve runbooks and make cloud operations simpler and more effective.

About you:

Hands-on experience owning and supporting production AWS environments, including multi-account setups.

Strong infrastructure-as-code skills and the ability to deliver changes safely and consistently at scale.

Practical knowledge of cloud security, networking, identity and access management, encryption and secrets management.

Experience with monitoring, incident response, recovery and vulnerability management, and a knack for turning lessons learned into lasting improvements.

Confidence with CI/CD and scripting, including building in checks, approvals and safe rollback.

Hands-on experience using AI agents or automation in engineering or operations, with a clear understanding of how to keep their actions secure and accountable.

Experience in vulnerability management and security testing, with familiarity with authorised adversarial testing of AI systems, including prompt injection, data leakage and unsafe tool use.

Strong problem-solving skills and the judgement to balance security, reliability, cost and delivery.

A collaborative style, clear communication and a practical approach to helping teams get things done safely.

Experience with cloud cost optimisation, governed self-service platforms or coding-agent environments would be a bonus.

Team MB benefits:

Ongoing coaching and career development opportunities

End-of-year leave: 1 day in the first year, 4 days after 2 years

Comprehensive mental health framework, including wellbeing leave (up to 4 extra days per year) and $299 reimbursement

22 Weeks Parental leave with your superannuation guaranteed and back-to-work transition policy

Rewards and recognition platform with fitness, retail, and entertainment discounts

A hybrid flex working model

Salary Continuance & Life Insurance

17.5% Annual Leave Loading

*T's & C's apply.

Additional Information

Our Circle Back Initiative partnership means we’re committed to responding to every applicant.

Please note that all successful candidates will be required to undergo background checks as part of our commitment to maintaining a safe and compliant workplace

## Machine Summary
```yaml
company: "Maurice Blackburn"
role: "Platform Engineer (Personal Law)"
job_facts_cache: null
score: 4.8
legitimacy_tier: "Proceed with Caution"
archetype: "DevOps / Cloud Infrastructure Engineer"
final_decision: "Apply"
hard_stops: []
soft_gaps:
  - "Authorised adversarial AI testing (prompt injection, data leakage, unsafe tool use) is adjacent rather than formally evidenced"
  - "Salary range unstated on SEEK and SmartRecruiters direct requisition URL not retrieved automatically"
top_strengths:
  - "Production AWS + Terraform IaC + CIS hardening sign-off + Cost Explorer / ~70% EC2 cost reduction"
  - "Rootless Podman / Flatcar Linux multi-developer AI/LLM coding agent isolation & homelab multi-user agent sandboxes"
  - "Trivy/Prowler/Gitleaks/SecObserve vulnerability programme, rdiff-backup recoveries, Prometheus/Grafana & multi-region PIRs"
risk_level: "Low"
confidence: "Medium"
score_evidence:
  cv_match: "supported"
  north_star: "supported"
  compensation: "unknown"
  culture: "partial"
  red_flags: "partial"
confidence_gaps:
  - "Confirm salary band clears $120k AUD target and check common-law vs EBA terms"
  - "Locate exact Personal Law req on jobs.smartrecruiters.com/MauriceBlackburnLawyers"
  - "Confirm reporting line and how role coordinates with Connect Senior Platform Engineer (#021)"
positioning_band: "target"
positioning_band_reason: "5+ years Software Engineer (Cloud Infrastructure & DevOps) directly matching AWS IaC, vulnerability management, FinOps, recovery testing, and coding-agent governance."
positioning_band_evidence:
  role_family: "supported"
  seniority: "supported"
  required_experience: "supported"
  scope: "supported"
evidence_freshness: "not_evaluated"
next_action: "Locate exact SmartRecruiters posting if live, verify salary, generate tailored CV on demand, and apply"
work_auth: "not_needed"
discard_reasons: []
via: null
company_confidential: false
advertised_comp: null
reports_to: null
posting_location: "Melbourne VIC (Hybrid)"
requirement_importance:
  - requirement: "Production multi-account AWS foundations"
    jd_signal: "Hands-on experience owning and supporting production AWS environments, including multi-account setups."
    evidence: "structural"
    importance: "critical"
    match: "strong"
  - requirement: "Infrastructure as Code (reusable patterns at scale)"
    jd_signal: "Strong infrastructure-as-code skills and the ability to deliver changes safely and consistently at scale."
    evidence: "structural"
    importance: "critical"
    match: "strong"
  - requirement: "Cloud security, IAM, encryption, secrets management"
    jd_signal: "Practical knowledge of cloud security, networking, identity and access management, encryption and secrets management."
    evidence: "structural"
    importance: "critical"
    match: "strong"
  - requirement: "Vulnerability management & authorised AI adversarial testing"
    jd_signal: "Experience in vulnerability management and security testing, with familiarity with authorised adversarial testing of AI systems, including prompt injection, data leakage and unsafe tool use."
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Governed AI coding-agent pathways"
    jd_signal: "Create safe, well-governed pathways for coding agents and teams to deliver changes and access approved services."
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "Monitoring, incident response, backup & recovery testing"
    jd_signal: "Improve how services are monitored and supported, including incident response and agent-assisted troubleshooting."
    evidence: "structural"
    importance: "high"
    match: "strong"
risk_summary:
  legitimacy: "proceed_with_caution"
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
