# Evaluation: Maurice Blackburn — Senior Platform Engineer

**Date:** 2026-12-19
**URL:** https://www.seek.com.au/job/96401444
**Via:** —
**Archetype:** DevOps / Cloud Infrastructure Engineer + Platform / Site Reliability Engineer (SRE)
**Score:** 4.8/5
**Decision:** Apply
**Legitimacy:** Proceed with Caution
**Integrity:** clean
**Work Auth:** ➖ Not needed
**PDF:** pending

Apply — Direct hands-on match across AWS architecture, reusable IaC modules/drift control, DNS/certificates/networking, observability/recovery testing, CI/CD self-service with human approval gates, and measurable cloud cost savings in Maurice Blackburn's Connect team (`AWS certifications help, but we care most about what you've delivered`), pending salary and SmartRecruiters verification.

---

## A) Role Summary

| Field | Value |
|---|---|
| Archetype detected | DevOps / Cloud Infrastructure Engineer + Platform / Site Reliability Engineer (SRE) |
| Domain | Legal Services Technology (`Connect team`, shared platforms & client-facing integrations) |
| Function | Own, Architect & Operate |
| Seniority | Senior IC (`hands-on ownership of our AWS cloud and infrastructure`, explicit delivery focus over certifications) |
| Remote | Melbourne, VIC — Hybrid (`Melbourne VIC (Hybrid)`) |
| Team size | Connect platform engineering role working across product, application, and security teams |
| Culture screen | Pass — explicit autonomy ("work that makes a difference"), values life outside work, Circle Back Initiative, practical AI automation with human oversight, no layoffs in 2025–2026; confirm Connect team size and reporting line |
| TL;DR | Own Connect's multi-account AWS architecture, IaC modules/state, DNS/certificates, shared platform integrations, observability, CI/CD self-service, and measurable cost optimisation. |

Work authorization (`config/profile.yml` `location.authorized_in: ["Australia"]`, `needs_sponsorship: false`): **➖ Not needed** — Melbourne VIC role for an Australian Citizen.

---

## B) Match with CV

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| Production AWS architecture & multi-account governance | `critical (structural)` | ✅ Strong | `Hands-on experience owning and improving production AWS environments, including multi-account architecture and governance` | Multi-region AWS ops (`EC2`, `ECS Fargate`, `RDS`, `S3`, `Lambda`, `IAM`, `CloudWatch`, `Route53`, `AMIs`, `Cost Explorer`) + US govt segregated AWS enclave (`cv.md`) |
| Deep IaC skills (`modules`, `state and drift management`, `safe deployments`) | `critical (structural)` | ✅ Strong | `Deep infrastructure-as-code skills: reusable modules, state and drift management, safe deployments` | Provisioned US government client AWS infrastructure (`ECS Fargate`, `IAM`, `RDS`, `CloudWatch`) with Terraform through CIS benchmark hardening and sign-off (`cv.md`); confirm multi-team remote state/drift tooling at scale (`⚠️` in Gaps) |
| Networking, DNS, certificates & connectivity (`IAM`, encryption, secrets) | `critical (structural)` | ✅ Strong | `Design and troubleshoot networking, DNS, certificates and connectivity across AWS and firm platforms` / `Solid technical depth in IAM, networking, encryption and secrets management` | Sole owner of company DNS (`SPF/DKIM/DMARC`), automated SSL/SSH (`Certbot`, Let's Encrypt), `Cloudflare`/`Route53`, `Keycloak` SSO, `IPtables`/`Fwknop`, `IAM` & secrets handling (`cv.md`) |
| Shared platforms & integrations lifecycle management | `high (structural)` | ✅ Strong | `Run and improve Connect's shared platforms and integrations in production, plan their lifecycles and deliver upgrades` | Deployed self-hosted GitLab, Keycloak SSO, Grafana/Prometheus, BESPOKE Android EMM platform, Jira/Google Workspace admin, and critical CVE OS upgrades (`cv.md`) |
| Observability, incident response & recovery testing | `high (structural)` | ✅ Strong | `Experience with observability, incident response and recovery testing across cloud and platform services` | Deployed Prometheus/Grafana/Alertmanager (RBAC + health monitor rewrite), multi-region PIRs, live `rdiff-backup` recoveries, daily git crontab backups (`cv.md`) |
| CI/CD & scripting for safe self-service (testing, approvals, rollback) | `high (structural)` | ✅ Strong | `Strong CI/CD, scripting and automation skills for safe self-service, including testing, approvals and rollback` | Self-hosted GitLab CI/CD Docker runners + push hooks, autoscaling/load testing, automated regional AMI failover, `Python`, `Shell`, `Java`, `C++`, `C#` (`cv.md`) |
| Measurable gains in reliability, cost, efficiency or security | `high (structural)` | ✅ Strong | `A track record of measurable gains in reliability, efficiency, security or cloud cost` | `~70%` lower monthly AWS EC2 compute spend with zero downtime; retired annual wildcard certs via Let's Encrypt; 4 bloated Docker pipelines remediated (`cv.md`) |
| Safe self-service tools / AI ops with human oversight (`highly regarded`) | `preferred (stated)` | ✅ Strong | `Experience building safe self-service tools or using AI to improve operations with human oversight will be highly regarded.` | Flatcar Linux + rootless Podman standards & bare-metal multi-dev AI/LLM coding agent infra (`cv.md`) |
| Enterprise AWS multi-account `Connect` shared platform integrations | `high (structural)` | ⚠️ Partial | `Hands-on experience operating shared platforms and integrations in production, including upgrades and lifecycle planning` | Owned SaaS/internal shared tooling (`GitLab`, `Keycloak`, `EMM`), though formal enterprise legal-tech Connect platform integrations require domain ramp-up |

- **Top Strengths:** Practically every single responsibility maps directly to named `cv.md` evidence — especially **sole DNS + Let's Encrypt certificate automation**, **~70% AWS EC2 cost reduction**, **Terraform AWS provisioning + CIS hardening**, **self-hosted CI/CD + registry cleanup**, **live backup recoveries**, and explicit JD endorsement that real delivery outweighs missing AWS certifications.
- **Gaps & Mitigation:**
  1. **Enterprise legal platform (`Connect`) specifics & multi-team Terraform drift tooling (`high`):** Clarify what Connect's shared platforms and integrations run on (AWS services, managed PaaS/SaaS connectors, state pipeline tools like Terragrunt/Atlantis/Terraform Cloud). Mitigate with disciplined state hygiene and Terraform module testing stories.
  2. **Salary range and direct SmartRecruiters link (`unknown`):** Confirm `$140k–$170k+` senior market alignment and check `jobs.smartrecruiters.com/MauriceBlackburnLawyers`.
  3. **Choosing between `#020` Personal Law & `#021` Connect:** Both fit at `4.8/5` — `#021` Connect leans slightly closer to pure AWS architecture/DNS/certificates/cost optimization (`Senior Platform Engineer`), while `#020` Personal Law leans slightly closer to vulnerability management + AI agent governance (`Platform Engineer`).

---

## C) Level and Strategy

- **Positioning:** `target` — Fits `Series D+ / public / enterprise` Senior Platform / Infrastructure Engineer calibration (`5+` years end-to-end production ownership plus Master of IT in Distributed Computing).
- **Sell senior without lying:** Lead with three concrete ownership outcomes: (1) retiring paid wildcard certificates via automated DNS/Certbot SSL + `SPF/DKIM/DMARC` DNS ownership, (2) cutting AWS EC2 compute spend by `~70%` with zero downtime, and (3) provisioning the US govt Terraform AWS environment to CIS client sign-off.
- **Probe early:** Confirm salary band, weekly office days, Connect team headcount, and whether applying to both `#020` and `#021` routes to the same internal Talent Acquisition partner.

---

## D) Comp and Demand

| Source | Range | Notes |
|---|---|---|
| Advertised (JD) | `not stated` | SEEK (`96401444`) omits salary; `Team MB` senior engineering typically sits above standard legal support tiers |
| Market benchmark (Melbourne Senior Platform Engineer) | `~$150,000 – $180,000+ AUD` base | SEEK / Robert Half / Employment Hero 2026 Melbourne Senior Platform benchmarks |

- **Company type:** Enterprise / Established Legal Services Firm (`1,001–5,000` staff across Australia) — **Medium** comp reliability.
- **Compensation reliability:** Unknown — no advertised salary figure; skip component split, detailed market rows, and HR verification questions.

---

## E) Customization Plan

| # | Section | Current status | Proposed change | Why |
|---|---|---|---|---|
| 1 | Header & Summary | `cv.md` omits `shreyas.au` (`_custom.md`); general DevOps wording | Keep `shreyas.au` omitted; open Summary with Senior Platform/AWS ownership, reusable IaC, DNS/SSL automation, `~70%` cloud cost reduction, and incident recovery | Mirrors `Senior Platform Engineer` Connect mandate cleanly |
| 2 | Core Competencies | General list | Group `AWS Architecture (ECS Fargate, IAM, RDS, Lambda, Route53)`, `Terraform Infrastructure as Code`, `DNS, SSL/TLS & Networking (Certbot, Cloudflare, Keycloak)`, `Observability & Recovery Testing`, `CI/CD & Safe Self-Service Automation`, `Cloud Cost Optimisation` | Direct keyword match on every Connect pillar |
| 3 | RealThing AI bullets | General order | Lead with: (1) US govt AWS Terraform (`ECS Fargate`, `IAM`, `RDS`, `CloudWatch` + CIS hardening), (2) AWS EC2-to-bare-metal migration (`~70%` EC2 savings, zero downtime), (3) sole DNS ownership (`SPF/DKIM/DMARC`) + automated Let's Encrypt/SSH retiring wildcard certs, (4) GitLab CI/CD cutover + `rdiff-backup` live recoveries | Covers IaC, FinOps, DNS/certs, CI/CD, and DR testing immediately |
| 4 | Projects & Differentiation | Homelab general | Highlight multi-node Proxmox/OPNsense homelab (`Cloudflare` DDNS + DNSBL + `os-git-backup`) and isolated AI-agent environments with human oversight | Confirms lifelong DNS/network depth and safe AI workflow tooling |
| 5 | SmartRecruiters Check | SEEK `96401444` | Check `jobs.smartrecruiters.com/MauriceBlackburnLawyers` directly in browser so application goes direct to MB TA alongside `#020` coordination | Highest-confidence submission path |

---

## F) Interview Plan

| # | JD Requirement | STAR+R Story | S | T | A | R | Reflection |
|---|---|---|---|---|---|---|---|
| 1 | Multi-account AWS IaC (`modules`, `state`, `CIS`) | US govt AWS Terraform delivery | Client needed an isolated AWS production deployment for auth-proxy and audio streaming | Build reproducible IaC and pass CIS hardening audit | Authored Terraform provisioning for `ECS Fargate`, `IAM`, `RDS`, `CloudWatch Container Insights`, persistent volumes, and secrets; executed CIS hardening review | Client sign-off and clean production operation | Treating IaC modules as security boundaries keeps configuration drift minimal |
| 2 | Cloud cost optimisation with measurable savings | Zero-downtime `~70%` EC2 cost reduction | Growing multi-region workloads pushed monthly AWS EC2 spend high across UK/US | Cut compute cost dramatically without sacrificing uptime or latency | Migrated EC2 workloads to a 7-server multi-region fleet + tracked AWS Cost Explorer | `~70%` monthly AWS EC2 savings, zero downtime, noticeably faster response | Cost optimisation requires verifying latency and failover budgets alongside billing dashboards |
| 3 | DNS, SSL certificates & connectivity | Company DNS consolidation & Certbot automation | Multiple domains relied on costly annual wildcard certs and fragmented DNS hygiene | Eliminate manual cert renewals and strengthen email/domain trust | Consolidated company DNS records, automated Let's Encrypt SSL + SSH rotation, and deployed `SPF/DKIM/DMARC` across domains | Retired paid wildcard certs across all production hosts | Automating DNS/TLS lifecycle prevents silent Friday-night cert outages |
| 4 | Incident response, observability & recovery testing | Multi-region PIRs & live `rdiff-backup` recoveries | Production systems held sensitive operational data across UK/US nodes | Cut incident recurrence and verify recovery readiness | Built Prometheus/Grafana/Alertmanager with RBAC, rewrote health monitors (`zsh/Java`), ran `rdiff-backup` live restores, daily git crontab backups, and multi-region PIRs | Proven recoverability and elimination of repeat alert-override failures | Backups and monitoring only earn trust after tested restores and fixed alert policies |
| 5 | CI/CD & safe self-service with human approvals | Self-hosted GitLab & multi-dev AI agent isolation | Developers needed fast CI pipelines and safe AI agent access without breaking repos or secrets | Deliver reliable CI/CD and governed agent isolation | Deployed self-hosted GitLab with Docker runners, push hooks, GitHub backup mirror, cleaned 4 bloated pipelines, and provisioned Flatcar/rootless Podman AI agent environments | Clean single-window migration and safe automated team workflows | Fast self-service works when lint hooks, container limits, and human approval gates stay automated |
| 6 | Cross-team platform ownership & lifecycle upgrades | Critical root CVE patching & backlog triage | Company and client Linux fleets faced critical CVE exposure and support backlog friction | Patch rapidly and align product/support priorities | Coordinated weekly backlog triage across US support and engineering, ran `Trivy` scans, and patched two critical root-access CVEs | Timely mitigation and clearer platform-support ownership | Publishing clear severity reports and runbooks aligns product teams on platform maintenance windows |

- **Recommended case study:** Walk through **AWS Terraform + CIS hardening** combined with **DNS/Certbot automation + `~70%` AWS cost savings** to demonstrate full Connect platform lifecycle ownership.
- **Prep focus:** Review AWS Transit Gateway / PrivateLink / Route53 Resolver multi-account networking patterns and Terragrunt/Terraform drift-detection workflows (`plan`-on-PR + lock management).

---

## G) Posting Legitimacy

**Integrity:** clean
**Assessment:** **Proceed with Caution** — Active SEEK posting (`96401444`, `8 days ago`) matching Maurice Blackburn's `Connect` platform team; WebSearch shows `Connect Senior Platform Engineer` hosted on `jobs.smartrecruiters.com/MauriceBlackburnLawyers`, though direct ATS requisition URL confirmation did not resolve automatically (`UNCONFIRMED`).

| Signal | Finding | Weight |
|---|---|---|
| Official employer board | WebSearch indicates `jobs.smartrecruiters.com/MauriceBlackburnLawyers` hosts Senior Platform Engineer (`Connect`), while `discover-ats.mjs` (slug `mauriceblackburn`) returned 404 and outer `browser-extract` redirected to homepage (`UNCONFIRMED`) | Neutral |
| Posting freshness | `8d ago` (under 30d threshold) | Positive |
| Description quality | High specificity: names `Connect team`, reusable IaC state/drift, DNS/certs, self-service human approvals, explicitly values delivery over AWS certifications | Positive |
| Company hiring & stability | Established national law firm (1,000+ employees), zero layoffs in 2025–2026, active tech hiring across Personal Law & Connect | Positive |
| Reposting history (`scan-history.tsv`) | First appearance (`2026-12-17`); zero churn | Positive |
| Employment classification (Signal 6) | Full-time permanent employee package (`Circle Back`, parental/wellbeing/staff benefits) — `clear` | Neutral |
| AI buzzword vs infra (Signal 7) | Realistic operational AI use (*"flagging cost spikes, triaging support issues ... clear limits on what tools can do and decide when a person needs to review or approve"*) — `consistent` | Positive |

- **Role clarity (`role-clarity.mjs`):** `2 present / 0 partial / 4 missing` (`askBeforeYouCommit: true`, soft verbs `0` / `heavy: false`).
  - Direct supervisor and department: `missing`
  - Scope of work: `present` — `"Own our AWS architecture and technical roadmap, and keep the environment secure and reliable"` / `"Work with product and application teams to agree who owns and supports each platform"`
  - Deliverables and their format: `missing`
  - Success measure in the first 3-6 months: `missing`
  - Teams or people the role coordinates with: `present` — `"Work with product and application teams to agree who owns and supports each platform"` / `"You take ownership, work through complex problems end to end, and collaborate with product, application and security teams."`
  - Delivery cadence: `missing`
- **Ask before you commit (`4 of 6 points missing`):**
  1. Who would this role report to (title and department), and is there a manager between the role and that person?
  2. What are the first concrete deliverables, in what format (document, system, report, training), and by when?
  3. How will success be measured in the first 3 to 6 months, and who judges it?
  4. What is the delivery cadence (weekly updates, monthly releases, term cycles), and which deadlines are already fixed?
- **Recruiter question draft** *(review before sending; do not send directly)*:
  > Hi team, I am applying for the Senior Platform Engineer role in the Connect team at Maurice Blackburn. Could you clarify who this position reports to, the top infrastructure priorities in the first 3 to 6 months, and the Connect platform release cadence? Best regards, Shreyas Walvekar
- **Compliance notes:** `AI-screening disclosure` (`— no jurisdiction match`), `Fixed-term contract` (`✅ no fixed term disclosed`), `Relocation purchasing power` (`— not evaluated`, Melbourne local), `Vacancy disclosure` (`— no jurisdiction match`), `Accommodation notice` (`— no jurisdiction match`).

---

## Verdict (lead)

**Apply.** Strong senior match across multi-account AWS architecture, Terraform modules/drift control, DNS/TLS automation, observability/recovery testing, CI/CD self-service, and measurable cost savings in Connect, pending salary confirmation and SmartRecruiters direct verification.

---

## Risk Summary

| Signal | Status |
|---|---|
| Posting legitimacy | ⚠️ Proceed with Caution — fresh SEEK ad (`8d ago`) with authentic Connect scope, direct SmartRecruiters URL not retrieved automatically (`UNCONFIRMED`) |
| Employment classification | ✅ clear |
| Culture screen | ✅ pass — collaborative autonomy, Circle Back Initiative, practical AI human-oversight philosophy, stable employer |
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
| CV match | supported | Direct AWS (`ECS Fargate`, `IAM`, `RDS`, `Route53`, `Cost Explorer`), Terraform, DNS/`Certbot` automation, Prometheus/Grafana, `rdiff-backup` live restores, and `~70%` EC2 cost savings in `cv.md` | Specifics of Connect's existing shared integrations & Terraform drift tooling |
| North Star alignment | supported | Exact `DevOps / Cloud Infrastructure Engineer` + `Platform / SRE` match in `modes/_profile.md` | — |
| Compensation | unknown | Salary unstated on SEEK (`96401444`) | Confirm senior compensation band (`$140k–$170k+`) |
| Cultural signals | partial | Autonomy, hybrid flex, human-in-loop AI mindset, and Circle Back stated; 4 of 6 clarity items unstated | Reporting line, weekly office days, and Connect team structure |
| Red flags | partial | No hard stops or OSA; background checks standard; SmartRecruiters requisition link unconfirmed automatically | Confirm direct SmartRecruiters listing |

**Evidence confidence:** Medium — Core technical match is exceptionally clear in `cv.md`, while compensation band, reporting line, and direct SmartRecruiters requisition link remain to confirm.
**Positioning band:** target - 5+ years Software Engineer (`Cloud Infrastructure & DevOps`) delivering AWS Terraform, DNS/SSL automation, `~70%` EC2 cost reduction, and multi-region recovery meets Maurice Blackburn's senior delivery bar.

---

## H) Draft Application Answers (draft)

1. **Australian Work Rights**
   > Australian Citizen with full, unrestricted working rights in Australia and no visa sponsorship required.

2. **Notice Period**
   > 4 weeks (30 calendar days, default from profile config; confirm exact notice period before submitting).

3. **Salary Expectations** *(from `modes/_profile.md`)*
   > Based on Melbourne market data for Senior Platform Engineering roles, I am targeting around 120,000 AUD or above in base salary depending on total package structure and scope.

4. **Briefly describe your experience owning AWS infrastructure as code, DNS/certificates, reliability, and cost optimisation.**
   > At RealThing AI, I provisioned a US government client's AWS environment with Terraform (`ECS Fargate`, `IAM`, `RDS`, `CloudWatch Container Insights`, persistent volumes, and secrets handling) and led a CIS benchmark hardening review to client sign-off. Across company infrastructure, I cut monthly AWS EC2 compute spend by ~70% with zero downtime by migrating workloads onto a 7-server multi-region Linux/Docker fleet, served as sole owner of company DNS records (`SPF/DKIM/DMARC`), and automated Let's Encrypt/Certbot SSL and SSH key management to retire paid wildcard certificates. On reliability, I deployed Prometheus, Grafana, and Alertmanager with RBAC, rewrote health monitors, ran multi-region post-incident reviews, and managed live `rdiff-backup` recoveries alongside daily git-backed crontab backups.

---

## Cover Letter Draft

> Draft generated at evaluation time. Complete via `/career-ops cover maurice-blackburn-connect` to fill in angles, confirm research, and generate the PDF.
> Gaps flagged below — address them during the cover flow.

---

**Opening** *(placeholder — refine with your "why this role" angle)*
I am applying for the Senior Platform Engineer role in Maurice Blackburn's Connect team in Melbourne. My background combines 5+ years of end-to-end AWS architecture, Terraform infrastructure as code, DNS/certificate automation, observability, and measurable cloud cost optimisation.

**Profile introduction**
At RealThing AI, I grew from software development into owning multi-region cloud and Linux infrastructure end-to-end, keeping production platforms secure, recoverable, and cost-effective. I hold a Master of Information Technology (Distributed Computing) from the University of Melbourne and full Australian citizenship.

**Key achievements** *(selected from cv.md — exact wording preserved)*
- **Provisioned a US government client's AWS environment with Terraform,** covering `ECS Fargate`, `IAM`, `RDS`, `CloudWatch Container Insights`, persistent volumes, and secrets handling, and completed a CIS benchmark hardening review to client sign-off.
- **Migrated company workloads from AWS EC2 to a 7-server bare metal multi-region fleet,** delivering zero downtime and cutting monthly AWS EC2 compute spend by ~70%.
- **Owned company DNS (`SPF/DKIM/DMARC`) and automated SSL certificate renewal (`Certbot`, Let's Encrypt),** retiring paid annual wildcard certificates across all production hosts while hardening access with `IPtables`, `Fwknop`, and `Keycloak` SSO.
- **Operated production monitoring, backups, and CI/CD pipelines,** deploying `Prometheus`/`Grafana`/`Alertmanager`, `rdiff-backup` live recoveries, self-hosted `GitLab` Docker runners, and bare-metal multi-developer AI/LLM coding agent environments.

**Problems I will solve** *(placeholder — requires company research + your input)*
> To be completed: what Connect shared-platform and AWS multi-account scaling challenges would you address first?

**Closing**
I am happy to discuss further at your convenience.

---

**Gaps flagged:**
- Legal services Connect domain (`primary_domain: cloud infrastructure and voice-AI SaaS`) vs client-facing enterprise legal platform integrations.
- Clarify Terraform state/drift automation (`Atlantis`/`Terragrunt`) and on-call expectations for Connect shared platforms.
- Sibling requisition (`#020` Personal Law Platform Engineer): coordinate application via SmartRecruiters so Talent Acquisition reviews both clearly.

**JD keywords to mirror** *(extracted for ATS + human read)*
AWS, multi-account, infrastructure as code, Terraform, DNS, certificates, IAM, secrets management, observability, CI/CD

---
*Run `/career-ops cover maurice-blackburn-connect` to complete angles, confirm company research, and generate the PDF.*

---

## Keywords extracted

AWS, multi-account architecture, infrastructure as code, Terraform, DNS, certificates, IAM, networking, secrets management, observability, incident response, recovery testing, CI/CD, self-service, cloud costs, automation, security

## Keyword Coverage

**ATS coverage: 71%** (12/17 keywords present)

_Scanned: cv.md (base CV, before per-role tailoring)._

**Present (12):** AWS, infrastructure as code, Terraform, DNS, certificates, IAM, networking, observability, incident response, CI/CD, automation, security

**Missing (5):** multi-account architecture, secrets management, recovery testing, self-service, cloud costs

Missing means the keyword was not matched by this check. Your CV may describe the skill in other words.

> Diagnostic only. Add a missing keyword **only** if it reflects real experience — reformulated from your background, never fabricated.

### In your CV, not named in this JD (review, keep the differentiators)

Proxmox VE, Oracle VirtualBox, Docker, Docker Compose, Podman (rootless), LXC, Linux (Debian, Ubuntu, Alpine, Flatcar Linux, systemd), Windows Server, HTTP/HTTPS, TCP/IP, DNS management, VLANs, Unbound DNS, OPNsense firewall/router, OpenWrt, WireGuard, IPtables, Cloudflare, Cloudflare Tunnels, Route53, Caddy, reverse proxy, Prometheus, Grafana, Alertmanager, Beszel, Gotify, rdiff-backup, UrBackup, MySQL, GitLab CI/CD, Self-hosted GitLab, Terraform Infrastructure as Code, Android Management API, AI/LLM coding agent workflows, Jira Administration, Google Workspace Admin, Certbot SSL, Let's Encrypt, Keycloak (SSO/OIDC), Fwknop SSH, Trivy, Prowler, Gitleaks, SecObserve, CIS Benchmark hardening, SPF/DKIM/DMARC, AWS (EC2, ECS, ECS Fargate, RDS, S3, Lambda, IAM, CloudWatch, AMIs, Cost Explorer), Oracle, GCP (APIs), Java, Python, C/C++, C#, Shell scripting, MQTT, WebSockets

Informational only. These terms do not change coverage. Keep relevant strengths even when the JD does not name them.

## Job Description (archived verbatim)

Posted: 8d ago (captured 2026-12-19)
Title: Senior Platform Engineer
Company: Maurice Blackburn
Location: Melbourne VIC (Hybrid)
Employment Type: Full time
URL: https://www.seek.com.au/job/96401444

Company Description

We welcome fearless thinkers.

For over 100 years, Maurice Blackburn has stood up for people when they need us most. With courage and compassion, we've helped countless Australians get access to justice. We look past the immediate problem, back people through the moments that matter, and keep pushing for better outcomes for our clients. We back our people to do the same, and to go fearlessly forward together.

Our work is real cases with real results in people's lives. It's why we're one of Australia's most respected law firms. Maurice Blackburn, experience you can count on.

The role

As a Senior Platform Engineer in our Connect team, you'll take hands-on ownership of our AWS cloud and infrastructure and run the shared platforms and integrations that Connect relies on. You'll keep both secure and reliable and decide what to improve next.

You'll use automation and AI where they help, such as flagging cost spikes, triaging support issues or turning routine tasks into safe self-service. You'll set clear limits on what tools can do and decide when a person needs to review or approve an action.

Our systems hold client information and support client-facing work, so security and reliability matter here. You'll have the autonomy to solve hard problems and the backing to try new ideas, and the impact will be visible.

What you'll do

Own our AWS architecture and technical roadmap, and keep the environment secure and reliable
Build and run scalable multi-account AWS foundations with infrastructure as code
Design and troubleshoot networking, DNS, certificates and connectivity across AWS and firm platforms
Run and improve Connect's shared platforms and integrations in production, plan their lifecycles and deliver upgrades
Work with product and application teams to agree who owns and supports each platform
Improve observability, lead incident response and test recovery across AWS, shared platforms and integrations
Build CI/CD and automation for safe self-service, with clear rules for when human approval is needed
Optimise cloud costs, reduce manual work and measure the savings

What you'll bring

You see the big picture and still love getting hands-on. You take ownership, work through complex problems end to end, and collaborate with product, application and security teams.

Hands-on experience owning and improving production AWS environments, including multi-account architecture and governance
Hands-on experience operating shared platforms and integrations in production, including upgrades and lifecycle planning
Solid technical depth in IAM, networking, encryption and secrets management
Experience with observability, incident response and recovery testing across cloud and platform services
Strong CI/CD, scripting and automation skills for safe self-service, including testing, approvals and rollback
Deep infrastructure-as-code skills: reusable modules, state and drift management, safe deployments
A track record of measurable gains in reliability, efficiency, security or cloud cost

Experience building safe self-service tools or using AI to improve operations with human oversight will be highly regarded.

A degree in Computer Science, IT or a related field, or equivalent practical experience, is welcome. AWS certifications help, but we care most about what you've delivered.

Additional Information

Our shared values represent what we stand for and guide how we act, with Courage, Compassion, Collaboration, Fairness and Tenacity.

We love that you have a life outside of work, and we’re happy to support yours. We provide you with a safe, supportive and collaborative environment, backed by inclusive leaders and progressive people policies, where you can be your authentic self and thrive. Here, we are committed to creating a diverse and inclusive culture, enriched by differences in ethnicity, gender, sexual orientation, gender identity, disability, religion, age and family arrangements. Applications from First Nations People are encouraged.

Ready to help more Australians get access to justice? Join a team where your work makes a difference. Apply now.

Our Circle Back Initiative partnership means we’re committed to responding to every applicant.

Please note that all successful candidates will be required to undergo background checks as part of our commitment to maintaining a safe and compliant workplace

## Machine Summary
```yaml
company: "Maurice Blackburn"
role: "Senior Platform Engineer (Connect)"
job_facts_cache: null
score: 4.8
legitimacy_tier: "Proceed with Caution"
archetype: "DevOps / Cloud Infrastructure Engineer"
final_decision: "Apply"
hard_stops: []
soft_gaps:
  - "Enterprise Connect shared-platform integrations and multi-team Terraform drift tooling require ramp-up"
  - "Salary range unstated on SEEK and SmartRecruiters direct requisition URL not retrieved automatically"
top_strengths:
  - "AWS architecture + Terraform IaC + CIS hardening sign-off + Cost Explorer / ~70% EC2 savings"
  - "Sole DNS ownership (SPF/DKIM/DMARC), Cloudflare/Route53 & Certbot/Let's Encrypt cert automation retiring wildcard certs"
  - "Prometheus/Grafana observability, rdiff-backup live recoveries, GitLab CI/CD cutover & multi-dev AI agent safety"
risk_level: "Low"
confidence: "Medium"
score_evidence:
  cv_match: "supported"
  north_star: "supported"
  compensation: "unknown"
  culture: "partial"
  red_flags: "partial"
confidence_gaps:
  - "Confirm senior salary band vs $120k AUD target and Connect team headcount"
  - "Locate exact Connect Senior Platform req on jobs.smartrecruiters.com/MauriceBlackburnLawyers"
  - "Confirm hybrid weekly days and coordinate dual application with Personal Law (#020)"
positioning_band: "target"
positioning_band_reason: "5+ years Software Engineer (Cloud Infrastructure & DevOps) directly matching AWS IaC, DNS/SSL automation, ~70% EC2 savings, observability, and recovery testing."
positioning_band_evidence:
  role_family: "supported"
  seniority: "supported"
  required_experience: "supported"
  scope: "supported"
evidence_freshness: "not_evaluated"
next_action: "Check SmartRecruiters Connect listing, clarify salary & coordination with #020, and apply"
work_auth: "not_needed"
discard_reasons: []
via: null
company_confidential: false
advertised_comp: null
reports_to: null
posting_location: "Melbourne VIC (Hybrid)"
requirement_importance:
  - requirement: "Production multi-account AWS architecture & governance"
    jd_signal: "Hands-on experience owning and improving production AWS environments, including multi-account architecture and governance"
    evidence: "structural"
    importance: "critical"
    match: "strong"
  - requirement: "Deep Terraform/IaC modules, state and drift management"
    jd_signal: "Deep infrastructure-as-code skills: reusable modules, state and drift management, safe deployments"
    evidence: "structural"
    importance: "critical"
    match: "strong"
  - requirement: "DNS, certificates, networking, IAM & secrets management"
    jd_signal: "Design and troubleshoot networking, DNS, certificates and connectivity across AWS and firm platforms"
    evidence: "structural"
    importance: "critical"
    match: "strong"
  - requirement: "Shared platforms and integrations production lifecycle"
    jd_signal: "Hands-on experience operating shared platforms and integrations in production, including upgrades and lifecycle planning"
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Observability, incident response & recovery testing"
    jd_signal: "Experience with observability, incident response and recovery testing across cloud and platform services"
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "CI/CD, scripting & measurable reliability/cost gains"
    jd_signal: "Strong CI/CD, scripting and automation skills for safe self-service, including testing, approvals and rollback"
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
