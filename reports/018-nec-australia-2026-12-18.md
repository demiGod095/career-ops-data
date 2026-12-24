# Evaluation: NEC Australia Pty Ltd — Senior AWS Cloud Engineer

**Date:** 2026-12-18
**URL:** https://www.seek.com.au/job/96297067
**Via:** —
**Archetype:** DevOps / Cloud Infrastructure Engineer
**Score:** 4.5/5
**Decision:** Apply
**Legitimacy:** Proceed with Caution
**Integrity:** clean
**Work Auth:** ➖ Not needed
**PDF:** output/018-nec-australia-cv-shreyas-walvekar-2026-12-21.pdf

Apply — Strong overlap with `5+ years` AWS (`EC2`, `IAM`, `RDS`, `S3`, `ECS`, `Lambda`, `CloudWatch`), `Terraform` as primary IaC, `Cost Explorer` / FinOps cost optimization (`~70%` EC2 cut), government compliance (`CIS` hardening + Australian citizen / `NV1` clearance eligible), and incident escalation in Melbourne, tempered by client-embedded on-site delivery, unstated comp, and secondary gaps in `GitHub Actions`, `CloudFormation`, `EKS`, and formal `ITIL`/`ISO27001`.

---

## A) Role Summary

| Field | Value |
|---|---|
| Archetype detected | DevOps / Cloud Infrastructure Engineer |
| Domain | Managed Public Cloud / Enterprise & Government Hybrid-IT Consulting (NEC Australia) |
| Function | Consult, Design & Operate |
| Seniority | Senior (`5+ years' hands-on experience with core AWS services`, customer technical governance & mentoring) |
| Remote | Melbourne, VIC — Hybrid / Client on-site (`Melbourne VIC (Hybrid)` in header, while JD body notes `This role will be based on-site at the customer location`) |
| Team size | Enterprise Hybrid-IT / Public Cloud squad working with Solutions Managers, Architects, and client boards |
| Culture screen | Caution — established government/enterprise contractor (`101–1,000` staff, Glassdoor/Levels ~`$135k` median), but customer-embedded on-site delivery, Agile/ITIL consulting rigor, and historical corporate restructuring cycles apply; confirm client site and weekly on-site cadence |
| TL;DR | Lead Terraform AWS engineering, CI/CD, FinOps cost optimization, cloud security governance, and major AWS incident escalation for an embedded Melbourne government or enterprise client. |

Work authorization (`config/profile.yml` `location.authorized_in: ["Australia"]`, `needs_sponsorship: false`): **➖ Not needed** — Melbourne VIC role; candidate holds Australian citizenship and is eligible for Australian Government NV1 security clearance (`cv.md`, `config/profile.yml`).

---

## B) Match with CV

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| 5+ yrs core AWS (`EC2`, `VPC`, `IAM`, `RDS`, `S3`, `EKS`/`ECS`, `Lambda`, `CloudWatch`, `Orgs`) | `critical (stated)` | ✅ Strong | `5+ years’ hands-on experience with core AWS services including (but not limited to) EC2, VPC, IAM, RDS, S3, EKS/ECS, Lambda, CloudWatch and AWS Organizations.` | 5+ yrs AWS (`EC2`, `ECS`, `ECS Fargate`, `RDS`, `S3`, `Lambda`, `IAM`, `CloudWatch`, `AMIs`, `Cost Explorer`) + US govt AWS Terraform delivery (`cv.md`); `EKS` & multi-account `AWS Organizations` less evidenced than `ECS Fargate` |
| Customer-facing on-site technical leadership & governance | `critical (stated)` | ✅ Strong | `This role will be based on-site at the customer location.` / `Proven ability to work independently within a customer on-site environment and manage stakeholder expectations effectively.` | Provisioned US government client's AWS enclave through CIS hardening sign-off; primary technical liaison to US support staff running weekly backlog meetings (`cv.md`); probe pure on-site vs hybrid expectation |
| Working rights in Australia | `critical (stated)` | ✅ Strong | `Which of the following statements best describes your right to work in Australia?` | `Australian Citizen`, `authorized_in: ["Australia"]`, NV1 clearance eligible (`config/profile.yml`, `cv.md`) |
| `GitHub` / `GitHub Actions` CI/CD with security scanning | `high (structural)` | ⚠️ Partial | `Develop and maintain CI/CD pipelines using GitHub and GitHub Actions (or equivalent), integrating automated testing, security scanning and deployment workflows.` | Self-hosted `GitLab CI/CD` Docker runners + `Trivy`/`Gitleaks` vulnerability scanning (`cv.md`); `GitHub Actions` specifically unverified (`"or equivalent"` reduces risk) |
| Workload migration & modernisation (`on-prem` / AWS) | `high (structural)` | ⚠️ Partial | `Proven experience migrating on-premises infrastructure and workloads to AWS` / `Demonstrated experience modernising application workloads within AWS` | Proven multi-region migration (`AWS EC2` ↔ 7-server bare-metal Linux/Docker fleet, zero downtime) and containerisation/serverless adoption (`cv.md`), though directional focus was EC2-to-bare-metal cost optimization alongside US govt cloud build rather than on-prem-to-AWS lift-and-shift |
| IaC with `Terraform` (primary) and `CloudFormation` (secondary) | `high (structural)` | ✅ Strong | `Strong experience with Infrastructure as Code using Terraform (primary) and AWS CloudFormation.` | Primary IaC experience matches (`Terraform Infrastructure as Code` for US govt AWS `ECS Fargate`, `IAM`, `RDS`, `CloudWatch`); `AWS CloudFormation` secondary gap |
| FinOps & AWS cost optimization (`Cost Explorer`) | `high (structural)` | ✅ Strong | `Utilise operational and financial metrics (e.g. CloudWatch, Cost Explorer) to drive continuous service improvement and optimisation.` | Explicitly includes `AWS Cost Explorer` in `cv.md`, plus achieved `~70%` lower monthly AWS EC2 compute spend without downtime (`cv.md`) |
| AWS networking, security, identity & governance | `high (structural)` | ✅ Strong | `Strong knowledge of AWS networking, security architecture, identity federation and cloud governance best practices.` | `Keycloak (SSO/OIDC)`, `IAM`, CIS benchmark hardening review, `Trivy`/`Prowler`/`Gitleaks`/`SecObserve` programme, `IPtables`/`Fwknop`/`SPF/DKIM/DMARC` (`cv.md`) |
| Scripting (`Python`, `Bash` or similar) | `high (structural)` | ✅ Strong | `Scripting capability in at least one language (Python, Bash or similar).` | `Python`, `Shell scripting` / `zsh`, AWS AMI failover scripting (`cv.md`) |
| Major AWS incident escalation & mentoring | `high (structural)` | ✅ Strong | `Act as a primary technical escalation point for major AWS incidents within the customer environment.` | Out-of-hours incident response, multi-region PIRs, `100+` customer escalations triaged, mentored contractor dev + 20+ grad students (`cv.md`) |
| `ITIL` service management & `ISO 27001` / privacy compliance | `meaningful (structural)` | ⚠️ Partial | `Understanding and practical application of IT standards such as ITIL.` / `Experience with IT compliance and risk management requirements (e.g. security, privacy, ISO27001).` | CIS benchmark hardening sign-off, Jira ticketing/change administration, and sensitive user data access controls (`cv.md`); formal `ITIL` / `ISO 27001` certs not held |
| Stakeholder communication & detailed design docs | `high (structural)` | ✅ Strong | `Produce Detailed Design documentation for AWS platform services` / `engage senior stakeholders on architecture trade-offs` | Produced technical documentation covering server builds, setup, and incident response; US client CIS sign-off & stakeholder reporting (`cv.md`) |

- **Top Strengths:** Exact `Terraform` primary + `AWS Cost Explorer` + `~70%` EC2 cost reduction fit, verified US government AWS (`ECS Fargate`, `IAM`, `RDS`, `CloudWatch`) + CIS benchmark sign-off, `Australian Citizen` + `NV1` clearance eligibility (valuable for NEC's government/emergency/corrections portfolio with zero OSA required in JD), and `100+` escalation + incident RCA track record.
- **Gaps (Enterprise Tooling & MSP Delivery Model):**
  1. **On-prem-to-AWS migration direction & `EKS`/`CloudFormation`/`GitHub Actions`:** Your headline migration moved EC2 *onto* bare metal (`~70%` cost cut) alongside greenfield Terraform AWS build (`ECS Fargate`), whereas NEC highlights moving on-prem workloads *into* AWS using `Terraform` + secondary `CloudFormation`/`EKS`/`GitHub Actions`. Interview risk: probing `EKS` vs `ECS`, `CloudFormation` stacks, or `GitHub Actions` workflows; mitigate by emphasizing infrastructure architecture portability, Terraform design patterns, `Podman`/`Docker` container standards, and `GitLab CI` transferability.
  2. **Client on-site delivery & formal `ITIL`/`ISO 27001` governance:** Posting notes *"based on-site at the customer location"*. Verify Melbourne CBD/Docklands vs suburb client location, security clearance requirement (likely baseline/NV1 rather than OSA, but confirm at screen), and whether `ITIL` certification is nice-to-have vs gate.

---

## C) Level and Strategy

- **Positioning:** `target` — `5+` years of Software Engineer (`Cloud Infrastructure & DevOps`) meets the `5+ years` AWS threshold cleanly (`Series D+ / public` enterprise calibration in `modes/_profile.md`), especially with government security hardening and FinOps savings proof.
- **Differentiator:** Highlight **Australian Citizenship + NV1 clearance eligibility** paired with proven **US government AWS Terraform (`ECS Fargate`, `IAM`, `RDS`, `CloudWatch`) + CIS benchmark client sign-off**. Most private-sector DevOps applicants lack verified government audit sign-off + clearance eligibility.
- **Verify early:** Client site location in Melbourne (hybrid split vs 5 days on customer site), clearance level required by the end client (confirm NV1 / Baseline only — no OSA), and base salary range against Melbourne Senior AWS Cloud benchmarks (`$145k–$165k+`).

---

## D) Comp and Demand

- **Advertised comp:** Not stated in JD (SEEK asks `"What's your expected annual base salary?"`).
- **Company type:** Enterprise / MSP & Systems Integrator (`NEC Australia`, 50+ years in AU, `101–1,000` local staff) — **Unknown** comp reliability in JD (Glassdoor/Levels IT median ~$135k; Melbourne SEEK Senior AWS Cloud roles typically `$145,000–$165,000+`).
- **Compensation reliability:** Unknown — no advertised salary figure; skip component split, detailed market rows, and HR verification questions.
- **Target alignment:** Melbourne Senior AWS Cloud Engineer market rates comfortably exceed your `120,000 AUD` target (`100,000 AUD` floor).

---

## E) Customization Plan

| # | Section | Current status | Proposed change | Why |
|---|---|---|---|---|
| 1 | Summary | Security-tilted (`#005`) | Highlight `5+` years Senior AWS (`EC2`, `ECS`, `IAM`, `RDS`, `S3`, `Lambda`, `CloudWatch`), `Terraform` IaC, AWS FinOps (`~70%` EC2 spend cut, `Cost Explorer`), CIS security compliance, and NV1 clearance eligibility | Matches NEC's Service Ownership, Technical Leadership, and FinOps pillars |
| 2 | Core Competencies | General skills | Lead with `AWS Cloud Architecture & Operations`, `Terraform Infrastructure as Code`, `AWS FinOps & Cost Explorer`, `CIS Hardening & Security Governance`, `CI/CD & Containerisation`, `Incident Management & Escalations`, `Python & Shell Scripting`, `Stakeholder Design Documentation` | Aligns terminology directly with NEC's key accountabilities |
| 3 | RealThing AI bullets | Vuln scan first | Reorder top 4: (1) US govt AWS Terraform (`ECS Fargate`, `IAM`, `RDS`, `CloudWatch`) + CIS review/sign-off, (2) Multi-region fleet migration cutting AWS EC2 spend `~70%` with zero downtime, (3) `Trivy`/`Prowler`/`Gitleaks`/`SecObserve` + CVE patching + stakeholder reporting, (4) GitLab CI/CD + Prometheus/Grafana + multi-region PIRs + documentation | Front-loads government cloud governance, cost savings, security compliance, and design docs |
| 4 | Education / Clearances | Summary tail | Keep `Australian Citizen · Eligible for Australian Government NV1 security clearance` prominent in Summary | High-value differentiator for NEC government & public-sector clients |
| 5 | Client-site readiness | Implicit | Verify customer-site location and confirm no OSA gate during recruiter phone screen | Protects against undisclosed client-site blockers |

---

## F) Interview Plan

| # | JD Requirement | STAR+R Story | S | T | A | R | Reflection |
|---|---|---|---|---|---|---|---|
| 1 | Government/enterprise AWS Terraform & compliance (`IAM`, `RDS`, `ECS`, `CIS`) | US government AWS Terraform build | US government client required a compliant AWS environment for auth and audio services | Build infrastructure via Terraform and earn client security sign-off | Provisioned `ECS Fargate`, `IAM`, `RDS`, and `CloudWatch Container Insights` in Terraform and conducted a CIS benchmark hardening review | Achieved full client sign-off on production AWS architecture | Treating compliance (`CIS`, least-privilege IAM, secrets handling) as Terraform code turns governance reviews into predictable gates |
| 2 | FinOps & total cost of ownership reduction | `~70%` monthly AWS EC2 spend cut | Multi-region AWS EC2 compute spend across UK/US was disproportionately high relative to workload needs | Reduce monthly AWS compute spend significantly without service downtime or latency regression | Analyzed usage and migrated EC2 workloads to a 7-server multi-region Linux/Docker fleet with automated regional AWS AMI failover | Cut monthly AWS EC2 compute spend by `~70%` with zero downtime and faster response times | Cloud cost optimization succeeds when paired with reliability SLAs and automated failover |
| 3 | Security governance & stakeholder reporting | End-to-end `Trivy` scanning programme & CVEs | Client and internal Linux/AWS estates lacked unified vulnerability reporting and rapid CVE standards | Stand up continuous security scanning and remediate critical Linux CVEs | Owned `Trivy` AWS/container scans, wrote weekly severity reports for client security stakeholders, rolled out `SecObserve`/`Prowler`/`Gitleaks`, and patched two root-access CVEs | Consistent security compliance posture across company and client infrastructure | Weekly automated baselines prevent last-minute audit scrambles |
| 4 | Major incident escalation & IT service ops | Out-of-hours incident RCA & `100+` escalations | Multi-region services and US support teams needed fast escalation resolution and root-cause prevention | Resolve incidents across timezones and eliminate recurring root causes | Diagnosed live outages, wrote multi-region PIRs, built daily git-backed crontabs, fixed alert overrides, and triaged 100+ Jira customer escalations | Reduced recurring config/disk incidents and streamlined support handoffs | Escalation work creates long-term value only when every RCA outputs an automated guardrail |
| 5 | Detailed documentation & governance alignment | Server build & incident runbook suite + Jira admin | Infrastructure builds and escalation processes needed standardized operational procedures | Author durable documentation and standardize backlog workflows | Produced build guides, setup procedures, and incident response docs; ran weekly backlog triage meetings | Team-wide repeatability across multi-region ops | Clear detailed design docs reduce bus factor in embedded customer environments |

- **Recommended case study:** **US govt AWS Terraform + CIS sign-off** paired with **~70% AWS EC2 TCO reduction** — hits both NEC's government compliance standard and its `Service Cost / Unit Price` accountability.
- **Prep focus:** Brush up on AWS multi-account architecture (`AWS Organizations`, `SCPs`, `Control Tower`), `EKS` vs `ECS` architectural trade-offs, basic `CloudFormation` comparison vs Terraform, and `ITIL` change/incident/problem terminology.

---

## G) Posting Legitimacy

**Integrity:** clean
**Assessment:** **Proceed with Caution** — Posted `14d ago` (`96297067`) with detailed enterprise Hybrid-IT/Public Cloud accountabilities matching NEC Australia's real Melbourne business unit, but NEC Australia has no public ATS board resolved (`discover-ats.mjs` returned 404 across 11 vendors), leaving direct careers-portal verification unconfirmed.

| Signal | Finding | Weight |
|---|---|---|
| Official employer board | Unconfirmed on 11 public ATS vendors (`UNCONFIRMED`; NEC AU uses an enterprise portal not covered by public APIs); SEEK `96297067` only | Neutral |
| Posting freshness | `14d ago` | Positive |
| Description quality | Highly structured corporate role architecture (`Primary Accountabilities`, `Service Ownership`, `Service Cost / Unit Price`, `Support / Operations`) consistent with NEC Hybrid-IT | Positive |
| Company hiring & stability | Long-established AU tech/gov integrator (`101–1,000` staff); historical hardware-to-managed-services restructuring earlier, currently hiring Cloud/AWS roles for enterprise & government delivery | Neutral |
| Reposting history (`scan-history.tsv`) | First appearance from SEEK scan (`2026-12-17`); zero repost churn | Positive |
| Employment classification (Signal 6) | Full-time permanent role (`Full time`) — `clear` | Neutral |
| AI buzzword vs infra (Signal 7) | AI mentioned only once inside company boilerplate (`across AI, cyber security, cloud`) — `consistent` | Positive |
| Location detail note | SEEK listing header states `Melbourne VIC (Hybrid)` while JD body specifies `This role will be based on-site at the customer location` (not remote contradiction, verify on-site days) | Neutral |

- **Role clarity (`role-clarity.mjs`):** `3 present / 2 partial / 1 missing` (`askBeforeYouCommit: false`, soft verbs `1` / `heavy: false`). Scope, Agile cadence, and stakeholder coordination are clearly spelled out; only the named direct manager/supervisor is omitted.
- **Compliance notes:** `AI-screening disclosure` (`— no jurisdiction match`), `Fixed-term contract` (`✅ no fixed term disclosed`), `Relocation purchasing power` (`— not evaluated`), `Vacancy disclosure` (`— no jurisdiction match`), `Accommodation notice` (`— no jurisdiction match`).

---

## Verdict (lead)

**Apply.** Direct match for `5+` years AWS, `Terraform` primary IaC, FinOps/`Cost Explorer` cost reduction (`~70%`), and Australian citizen/`NV1`-eligible government compliance, though verify client on-site expectations, security clearance tier (confirm no OSA), salary band, and active req status on SEEK (`96297067`).

---

## Risk Summary

| Signal | Status |
|---|---|
| Posting legitimacy | ⚠️ Proceed with Caution — specific NEC Hybrid-IT JD (`14d ago`), but no public employer ATS board resolved (`UNCONFIRMED`) |
| Employment classification | ✅ clear |
| Culture screen | ⚠️ caution — established gov/enterprise consultancy, but JD specifies `on-site at the customer location` alongside `Hybrid` tag; confirm hybrid days and historical MSP structure |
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
| CV match | supported | `5+` yrs AWS (`EC2`, `ECS Fargate`, `RDS`, `S3`, `Lambda`, `IAM`, `CloudWatch`, `Cost Explorer`), Terraform primary, FinOps `~70%` cut, CIS compliance + NV1 eligibility in `cv.md`; secondary gaps in `GitHub Actions`, `CloudFormation`, `EKS`, `ITIL` | Depth required on `EKS`, `AWS Organizations`, and `CloudFormation` |
| North Star alignment | supported | Direct `DevOps / Cloud Infrastructure Engineer` match in `modes/_profile.md` | — |
| Compensation | unknown | JD omits salary band and asks candidate's expected base salary | Confirm band vs Melbourne senior market (`$145k–$165k+`) |
| Cultural signals | partial | Detailed Hybrid-IT structure vs customer on-site statement + historical NEC hardware-to-services restructuring | Exact client suburb, weekly on-site cadence, and clearance scope (confirm no OSA) |
| Red flags | partial | No OSA stated; direct NEC ATS URL unconfirmed (`UNCONFIRMED`) | Verify direct NEC AU career listing and client clearance level |

**Evidence confidence:** Medium — Core AWS/Terraform/FinOps/security fit is verified in `cv.md`; compensation, customer on-site frequency, and client clearance requirements remain to confirm.
**Positioning band:** target - `5+` years AWS + Terraform + FinOps + government compliance meets NEC's Senior AWS Cloud Engineer bar while staying realistic on `GitHub Actions`/`CloudFormation` transferability.

---

## H) Draft Application Answers (draft)

1. **Which of the following statements best describes your right to work in Australia?**
   > Australian Citizen with full, unrestricted working rights in Australia (eligible for Australian Government NV1 security clearance; no visa sponsorship required).

2. **What's your expected annual base salary?**
   > `140,000 AUD` (or open to `130,000–150,000 AUD` base depending on role scope and package structure; aligns conservatively with your `120,000 AUD` target and Melbourne Senior AWS benchmarks — confirm final anchor before submitting).

3. **How many years' experience do you have as an AWS Cloud Engineer?**
   > 5+ years (`Jan 2021 - Present` managing production AWS EC2/ECS Fargate/RDS/S3/IAM/CloudWatch/Lambda/AMIs infrastructure, Terraform deployments, and FinOps cost optimization, plus earlier AWS Lambda project work).

4. **How much notice are you required to give your current employer?**
   > 4 weeks (30 calendar days) *(default from `config/profile.yml` `notice_period_days: 30` — confirm exact notice period before submitting).*

5. **Do you have CI/CD experience?**
   > Yes. I deployed self-hosted GitLab CI/CD with Docker runners in a single maintenance window, cleaned up bloated pipelines, automated containerisation/autoscaling workflows, and integrated `Trivy`/`Gitleaks` vulnerability scanning into engineering standards.

6. **How many years of Agile Delivery experience do you have?**
   > 5+ years collaborating across development and US-based support teams, running weekly Jira sprint/backlog triage meetings and iterative infrastructure delivery.

7. **How many years' experience do you have in a DevOps role?**
   > 5+ years (`Jan 2021 - Present` at RealThing AI as Software Engineer covering Cloud Infrastructure & DevOps).

---

## Cover Letter Draft

> Draft generated at evaluation time. Complete via `/career-ops cover nec-australia` to fill in angles, confirm research, and generate the PDF.
> Gaps flagged below — address them during the cover flow.

---

**Opening** *(placeholder — refine with your "why this role" angle)*
I am applying for the Senior AWS Cloud Engineer role with NEC Australia's Hybrid-IT team in Melbourne. With 5+ years of production AWS engineering, Terraform IaC delivery, government CIS hardening, and measurable cloud cost reductions, I am well placed to support your enterprise and public-sector customers.

**Profile introduction**
At RealThing AI, I grew from software development into owning multi-region AWS and Linux infrastructure end-to-end, combining repeatable Terraform provisioning, observability, security scanning, and cost governance. I hold a Master of Information Technology (Distributed Computing) from the University of Melbourne, Australian citizenship, and eligibility for an Australian Government NV1 security clearance.

**Key achievements** *(selected from cv.md — exact wording preserved)*
- **Provisioned a US government client's AWS environment with Terraform,** deploying `ECS Fargate`, `IAM`, `RDS`, `CloudWatch Container Insights`, persistent volumes, and secrets handling, and completed a CIS benchmark hardening review to client sign-off.
- **Migrated company workloads from AWS EC2 to a 7-server bare metal multi-region fleet,** achieving zero downtime and reducing monthly AWS EC2 compute spend by ~70% alongside Cost Explorer tracking.
- **Owned end-to-end vulnerability scanning and critical Linux CVE remediation,** operating `Trivy` AWS/container scans, severity reporting to security stakeholders, and rolling out `SecObserve`, `Prowler`, and `Gitleaks`.
- **Managed multi-region incident escalation and operational documentation,** authoring PIRs, triaging 100+ customer escalations with US support staff, and maintaining build and incident response runbooks.

**Problems I will solve** *(placeholder — requires company research + your input)*
> To be completed: what challenges does NEC Australia face that you'd address? How would you approach them?

**Closing**
I am happy to discuss further at your convenience.

---

**Gaps flagged:**
- Domain shift from product engineering (`primary_domain: cloud infrastructure and voice-AI SaaS`) to customer-embedded MSP/ITIL consulting.
- Secondary tooling gaps (`GitHub Actions`, `CloudFormation`, `EKS`, `AWS Organizations`) covered via `GitLab CI/CD`, `Terraform` (primary), `ECS Fargate` / `Podman` / `Docker`, and transferable governance practices.
- Formal `ITIL` and `ISO 27001` certifications not held (mitigated by CIS hardening sign-off and sensitive-data operational controls).

**JD keywords to mirror** *(extracted for ATS + human read)*
AWS, Terraform, Infrastructure as Code, CI/CD, EC2, VPC, IAM, RDS, Cost Explorer, Python

---
*Run `/career-ops cover nec-australia` to complete angles, confirm company research, and generate the PDF.*

---

## Keywords extracted

AWS, Terraform, Infrastructure as Code, CloudFormation, CI/CD, GitHub Actions, EC2, VPC, IAM, RDS, S3, EKS, ECS, Lambda, CloudWatch, Cost Explorer, Python, Bash, ISO27001, ITIL

## Keyword Coverage

**ATS coverage: 65%** (13/20 keywords present)

_Scanned: cv.md (base CV, before per-role tailoring)._

**Present (13):** AWS, Terraform, Infrastructure as Code, CI/CD, EC2, IAM, RDS, S3, ECS, Lambda, CloudWatch, Cost Explorer, Python

**Missing (7):** CloudFormation, GitHub Actions, VPC, EKS, Bash, ISO27001, ITIL

Missing means the keyword was not matched by this check. Your CV may describe the skill in other words.

> Diagnostic only. Add a missing keyword **only** if it reflects real experience — reformulated from your background, never fabricated.

### In your CV, not named in this JD (review, keep the differentiators)

Proxmox VE, Oracle VirtualBox, Docker, Docker Compose, Podman (rootless), LXC, Linux (Debian, Ubuntu, Alpine, Flatcar Linux, systemd), Windows Server, HTTP/HTTPS, TCP/IP, DNS management, VLANs, Unbound DNS, OPNsense firewall/router, OpenWrt, WireGuard, IPtables, Cloudflare, Cloudflare Tunnels, Route53, Caddy, reverse proxy, Prometheus, Grafana, Alertmanager, Beszel, Gotify, rdiff-backup, UrBackup, MySQL, GitLab CI/CD, Self-hosted GitLab, Terraform Infrastructure as Code, Android Management API, AI/LLM coding agent workflows, Jira Administration, Google Workspace Admin, Certbot SSL, Let's Encrypt, Keycloak (SSO/OIDC), Fwknop SSH, Trivy, Prowler, Gitleaks, SecObserve, CIS Benchmark hardening, SPF/DKIM/DMARC, AWS (EC2, ECS, ECS Fargate, RDS, S3, Lambda, IAM, CloudWatch, AMIs, Cost Explorer), Oracle, GCP (APIs), Java, C/C++, C#, Shell scripting, MQTT, WebSockets

Informational only. These terms do not change coverage. Keep relevant strengths even when the JD does not name them.

## Job Description (archived verbatim)

Posted: 14d ago (captured 2026-12-18)
Title: Senior AWS Cloud Engineer
Company: NEC Australia Pty Ltd
Location: Melbourne VIC (Hybrid)
Employment Type: Full time
URL: https://www.seek.com.au/job/96297067

Our Hybrid-IT team provides operational and project-based services to NEC and our customers.

These services include:

Operational monitoring and management of AWS cloud infrastructure and workloads.

Design, deployment and optimisation of AWS IaaS and PaaS services.

Cloud-native DevOps enablement including CI/CD pipeline implementation.

Infrastructure as Code (IaC) provisioning using Terraform and AWS CloudFormation.

Cloud security, governance, cost optimisation and operational management.

Integration of AWS services with enterprise platforms including identity, networking, backup and monitoring solutions.

Public Cloud delivers and operates shared and dedicated AWS cloud platforms and services for NEC and our customers.

These services are provided for government and non-government customers, utilising automation via Cloud Native orchestration, DevOps tooling and Infrastructure as Code methodologies.

With growth in our team, we are now seeking a Senior AWS Cloud Engineer to take on a key role in our Melbourne team.

This role will be based on-site at the customer location.

Primary Accountabilities

This role will be responsible for providing technical direction and leadership for AWS cloud infrastructure hosting platforms within a customer environment.

With a strong focus on delivering fit-for-purpose, repeatable, cost-effective, secure, stable and scalable AWS platforms with defined services, SLAs and performance metrics.

You will be called upon to design, implement and enhance standardised AWS service offerings and customer environments, leveraging DevOps and Agile practices.
In addition you will:

Work with Solutions Managers, Architects and Customer Stakeholders on the creation and adoption of AWS roadmaps and strategies to define standard cloud service offerings.

Participate actively in Agile ceremonies including Sprint Planning, Daily Stand-ups, Backlog Refinement and Retrospectives to continuously enhance AWS capability.

Define and implement end-to-end AWS cloud operations and delivery processes, leveraging Infrastructure as Code (Terraform), CI/CD pipelines and GitHub-based workflows wherever possible.

Drive continuous improvement initiatives to ensure high service availability, resilience, security and cost optimisation across AWS environments.

Lead incident management activities for major AWS-related issues and promote a proactive operational support model.

Key Accountabilities

Service Ownership

Provide technical leadership to define and evolve AWS cloud processes, standards and services.

Utilise operational and financial metrics (e.g. CloudWatch, Cost Explorer) to drive continuous service improvement and optimisation.

Ensure adherence to security, compliance and governance standards within AWS environments.

Technical / Delivery Leadership

Work closely with Solutions Managers, Architects and DevOps teams to define and improve AWS services delivered to the customer.

Design, build and maintain AWS infrastructure using Infrastructure as Code (Terraform as primary toolset, supplemented by AWS CloudFormation where appropriate).

Develop and maintain CI/CD pipelines using GitHub and GitHub Actions (or equivalent), integrating automated testing, security scanning and deployment workflows.

Deliver relevant technical solutions, lead AWS best practices and be responsible for technical governance across projects and supporting services.

Provide technical leadership within Agile project environments to ensure sprint deliverables are achieved on time and within scope.

Identify and manage technical risks, assumptions and dependencies within customer AWS environments.

Drive automation and orchestration into every operational and delivery process.

Facilitate the automation of AWS resource provisioning, networking, IAM, security controls and monitoring configurations via Terraform modules and reusable code patterns.

Provide technical review of AWS solutions for Architecture Review Forums and customer governance boards.

Produce Detailed Design documentation for AWS platform services and customer-specific solutions.

Ensure DevOps principles are embedded across the full lifecycle of AWS services.

Service Cost / Unit Price

Drive standardisation and consistency through Infrastructure as Code and DevOps practices to deliver measurable cost savings.

Lead cost optimisation initiatives including right-sizing, reserved capacity planning, tagging strategies and FinOps practices.

Advise and drive efficiencies within AWS platforms – both technically and operationally – to reduce total cost of ownership.

Support / Operations

Act as a primary technical escalation point for major AWS incidents within the customer environment.

Maintain a strong understanding of IT Service Management processes including change, incident, problem and release management.

Work collaboratively within Sprint cycles to prioritise operational improvements and technical debt reduction.

Mentor and uplift team capability in AWS, DevOps and automation practices.

Key Skills and Experience

Demonstrated experience in a Senior AWS Cloud Engineer role building and operating enterprise-scale AWS environments.

5+ years’ hands-on experience with core AWS services including (but not limited to) EC2, VPC, IAM, RDS, S3, EKS/ECS, Lambda, CloudWatch and AWS Organizations.

Proven experience migrating on-premises infrastructure and workloads to AWS, including assessment, planning, execution and post-migration optimisation.

Demonstrated experience modernising application workloads within AWS, including re-platforming, refactoring, containerisation, serverless adoption and cloud-native architectural patterns.

Strong experience with Infrastructure as Code using Terraform (primary) and AWS CloudFormation.

Experience implementing and managing CI/CD pipelines using GitHub, GitHub Actions (or equivalent DevOps tooling).

Solid understanding of DevOps methodologies, version control practices, branching strategies and automated testing approaches.

Experience working within Agile delivery frameworks and actively participating in Sprint-based delivery models.

Strong knowledge of AWS networking, security architecture, identity federation and cloud governance best practices.

Experience with cost management, tagging strategies and financial optimisation within AWS.

Proven ability to work independently within a customer on-site environment and manage stakeholder expectations effectively.

Scripting capability in at least one language (Python, Bash or similar).

Strong verbal and written communication skills with the ability to engage senior stakeholders on architecture trade-offs, risk mitigation and best practice implementation.

Understanding and practical application of IT standards such as ITIL.

Experience with IT compliance and risk management requirements (e.g. security, privacy, ISO27001).

Demonstrated ability to analyse complex technical challenges and deliver pragmatic, scalable AWS solutions.

Our Company

NEC is a leading global software and solutions technology business. Over the last 50+ years of business here in Australia, NEC has helped future-proof organisations in a dynamic and fast changing business environment, driving growth and efficiencies through smart technology solutions, manage risk, solve workforce issues and help businesses improve their customer and employee experience. Working with government agencies and private enterprise, NEC streamlines and simplifies the complex technology requirements, working in areas including health, transport, construction, manufacturing, emergency services, corrections and law enforcement and many more.

At NEC, we offer an outstanding working environment and the opportunity to be part of a high performance team. We place great emphasis on our staff satisfaction and have a fantastic corporate culture and a highly responsive management team.

NEC is committed to achieving a diverse workforce and strongly encourages applications from Aboriginal and Torres Strait Islanders.

Employer questions
- Which of the following statements best describes your right to work in Australia?
- What's your expected annual base salary?
- How many years' experience do you have as an AWS Cloud Engineer?
- How much notice are you required to give your current employer?
- Do you have CI/CD experience?
- How many years of Agile Delivery experience do you have?
- How many years' experience do you have in a DevOps role?

## Machine Summary
```yaml
company: "NEC Australia Pty Ltd"
role: "Senior AWS Cloud Engineer"
job_facts_cache: null
score: 4.5
legitimacy_tier: "Proceed with Caution"
archetype: "DevOps / Cloud Infrastructure Engineer"
final_decision: "Apply"
hard_stops: []
soft_gaps:
  - "Based on-site at the customer location despite Hybrid header; verify site location and client clearance (confirm no OSA)"
  - "GitHub Actions, CloudFormation, EKS, AWS Organizations, and formal ITIL/ISO 27001 missing or secondary"
  - "Salary unstated in JD and direct NEC ATS URL unconfirmed (UNCONFIRMED on public ATS probes)"
top_strengths:
  - "5+ years AWS (EC2, ECS Fargate, RDS, S3, IAM, Lambda, CloudWatch, Cost Explorer) and primary Terraform IaC"
  - "US government AWS Terraform deployment with CIS benchmark sign-off + Australian citizen / NV1 eligibility"
  - "~70% AWS EC2 spend reduction, 100+ customer escalations, and multi-region PIR/runbook track record"
risk_level: "Low"
confidence: "Medium"
score_evidence:
  cv_match: "supported"
  north_star: "supported"
  compensation: "unknown"
  culture: "partial"
  red_flags: "partial"
confidence_gaps:
  - "Confirm salary band against 120k AUD target and Melbourne senior market (~145k-165k)"
  - "Confirm customer on-site frequency, location, and whether any security clearance (confirm no OSA) applies"
  - "Confirm direct NEC Australia opening status"
positioning_band: "target"
positioning_band_reason: "5+ years AWS, Terraform, FinOps, and government CIS compliance meets NEC's 5+ years AWS bar; GitHub Actions and CloudFormation are transferable."
positioning_band_evidence:
  role_family: "supported"
  seniority: "supported"
  required_experience: "supported"
  scope: "supported"
evidence_freshness: "not_evaluated"
next_action: "Confirm client on-site location, clearance level (NV1 vs OSA), and salary band via SEEK 96297067"
work_auth: "not_needed"
discard_reasons: []
via: null
company_confidential: false
advertised_comp: null
reports_to: null
posting_location: "Melbourne VIC (Hybrid)"
requirement_importance:
  - requirement: "5+ years hands-on core AWS services (EC2, VPC, IAM, RDS, S3, EKS/ECS, Lambda, CloudWatch, Organizations)"
    jd_signal: "5+ years’ hands-on experience with core AWS services including (but not limited to) EC2, VPC, IAM, RDS, S3, EKS/ECS, Lambda, CloudWatch and AWS Organizations."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Customer on-site technical leadership & stakeholder management"
    jd_signal: "This role will be based on-site at the customer location."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Terraform Infrastructure as Code (primary) and CloudFormation"
    jd_signal: "Strong experience with Infrastructure as Code using Terraform (primary) and AWS CloudFormation."
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "CI/CD pipelines using GitHub and GitHub Actions (or equivalent)"
    jd_signal: "Develop and maintain CI/CD pipelines using GitHub and GitHub Actions (or equivalent), integrating automated testing, security scanning and deployment workflows."
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Migrating on-prem workloads to AWS & app modernisation"
    jd_signal: "Proven experience migrating on-premises infrastructure and workloads to AWS"
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "FinOps & cost optimisation (Cost Explorer)"
    jd_signal: "Utilise operational and financial metrics (e.g. CloudWatch, Cost Explorer) to drive continuous service improvement and optimisation."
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
  accommodation_notice: "no_match"
```
