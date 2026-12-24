# Evaluation: CreditorWatch — IT Systems Engineer

**Date:** 2026-12-22
**URL:** https://apply.workable.com/j/5200A70A32
**Official employer posting:** https://apply.workable.com/j/5200A70A32
**SEEK Mirror:** https://www.seek.com.au/job/96582685
**Via:** —
**Archetype:** Systems Administrator
**Score:** 3.4/5
**Decision:** Consider
**Legitimacy:** High Confidence
**Work Auth:** ➖ Not needed
**PDF:** pending

Consider — Good automation, SSO (`Keycloak`), networking/VPN, Jira/Google Workspace, and pro-AI cultural match in Melbourne, but the Mac-heavy corporate IT stack (`macOS`, `Iru` MDM, `Okta`/`Entra`, `M365`, office AV/printers/signage) steps back from your AWS/Linux/Terraform infrastructure trajectory.

---

## A) Role Summary

| Field | Value |
|---|---|
| Archetype detected | Systems Administrator |
| Domain | B2B Commercial Credit / Data & Risk Technology (PE-backed by Warburg Pincus) |
| Function | Corporate IT Operations, Endpoint/IAM Administration, Office Tech & Automation |
| Seniority | Mid-Level / Generalist IC |
| Remote | Melbourne, VIC — Hybrid (`Full-time, hybrid`) |
| Team size | Unstated ("growing IT team"), reporting to `IT Team Lead` |
| Culture screen | Pass — AFR Top 10 Best Places to Work, Great Place to Work 2022–2025, explicit pro-AI interview stance, monthly wellness day + gym/phone perks; note fast-paced PE transition reviews and Sydney CBD perks boilerplate copy |
| TL;DR | Automate and run CreditorWatch's Mac-heavy corporate IT stack (`Iru` MDM, `Okta`/`Entra`, `M365`, Jira/Slack, office AV/networking) in Melbourne while collaborating with Security and adopting AI tooling. |

Work authorization (`config/profile.yml` `location.authorized_in: ["Australia"]`, `needs_sponsorship: false`): **➖ Not needed** — Melbourne, VIC role; no sponsorship restriction or citizenship requirement stated.

Note: Location copy anomaly — Workable metadata, SEEK header, and JD role header all state `Melbourne, VIC` (`hybrid`), while the boilerplate perks section reads *"Enjoy our state-of-the-art office space in the heart of Sydney CBD"*. Treated as template copy from Sydney HQ rather than a geo-mismatch; confirm Melbourne office perks at screen if overriding.

---

## B) Match with CV

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| `macOS` expertise & Apple hardware | `critical (stated)` | ❌ Missing | What you'll bring: `"macOS expertise: Strong working knowledge of macOS and Apple hardware."` | Not in `cv.md` (experience is `Linux`, `Windows Server`, and `Android` EMM) |
| Device management via MDM (`Iru`) | `critical (stated)` | ⚠️ Partial | What you'll bring: `"Device management: Experience managing and deploying software via MDM (Iru)."` | Built bespoke `Android EMM` platform replacing third-party MDM (`cv.md`), proving MDM concepts; **no `Iru` (formerly Kandji) or Apple MDM** |
| IAM systems (`Okta` or `Microsoft Entra`, `SSO`, `SAML`, `SCIM`, `OAuth`) | `critical (stated)` | ⚠️ Partial | What you'll bring: `"Identity & access: Experience with IAM systems such as Okta or Microsoft Entra, including SSO, SAML, SCIM and OAuth."` | Deployed `Keycloak (SSO/OIDC)` and managed `IAM` (`AWS`) + `Google Workspace Admin` (`cv.md`); **no `Okta`, `Microsoft Entra`, `SAML`, or `SCIM`** |
| SaaS administration (`Microsoft 365`, `Jira`, `Confluence`, `Slack`) | `critical (stated)` | ⚠️ Partial | What you'll bring: `"SaaS administration: Experience administering SaaS platforms including Microsoft 365, Jira, Confluence and Slack."` | Administered `Jira` and `Google Workspace` (`cv.md`); **no `Microsoft 365`, `Confluence`, or `Slack` admin** |
| Office tech maintenance (meeting rooms, AV, printers, digital signage) | `high (structural)` | ❌ Missing | What you'll own: `"Monitor and maintain our office tech, including meeting rooms, audio-visual equipment, networking, printers and digital signage."` | Networking is strong (`cv.md`), but corporate AV/meeting rooms/printers/digital signage are absent and outside target trajectory |
| Office networking & remote access (`VPN` / Zero Trust) | `high (stated)` | ✅ Strong | What you'll bring: `"Networking: Experience installing, implementing and maintaining office networking and remote access (VPN/Zero Trust)."` | `OPNsense`, `VLANs`, `WireGuard` VPN, `Cloudflare Tunnels` (Zero Trust-style), `IPtables`, `OpenWrt`, `Unbound DNS`, `DNS`/SPF/DKIM/DMARC (`cv.md`) |
| Scripting, APIs & AI tools automation with security/privacy care | `high (stated)` | ✅ Strong | What you'll bring: `"Scripting & AI automation: Experience with scripting, APIs and AI tools to automate work, with an understanding of their security and data-privacy considerations."` | `Python`, `Bash`, `Shell`, APIs (`Android Management API`, `OCPP`), `AI/LLM coding agent workflows`, isolated multi-user agent hosts, `rdiff-backup` data-integrity controls (`cv.md`) |
| Day-to-day technical support & troubleshooting across users | `high (structural)` | ✅ Strong | What you'll own: `"Provide day-to-day technical support across the business in a Mac-heavy environment."` / `"Troubleshoot a wide range of issues..."` | Primary liaison to US support, triaged `100+` customer escalations, live data recoveries, DNS/SSL/auth troubleshooting (`cv.md`) |
| Implementing technical projects across technologies & platforms | `high (stated)` | ✅ Strong | What you'll bring: `"Project delivery: Experience implementing technical projects across various technologies and platforms."` | Bare-metal migration, bespoke Android EMM build, self-hosted GitLab cutover, SPF/DKIM/DMARC rollout (`cv.md`) |
| Clear communication across technical & non-technical users | `meaningful (stated)` | ✅ Strong | What you'll bring: `"Clear communication: Excellent written and interpersonal skills to help users with varying levels of technical knowledge..."` | Weekly cross-functional meetings, technical docs, client security reporting, tutoring `20+` postgrads (`cv.md`) |

- **Top Strengths:** Genuine automation-first builder mindset, `Keycloak`/`OIDC` SSO, networking/`WireGuard`/`Cloudflare Tunnels`, `Jira`/`Google Workspace` admin, `100+` escalations triaged, and authentic pro-AI workflow experience.
- **Gaps & Mitigation (mandatory for `critical`/`high` gaps):**
  1. **`macOS` / Apple hardware — `critical`:** *Interview risk:* Role explicitly describes a `"Mac-heavy environment"` supporting laptops daily; lack of macOS admin depth is a direct screen filter. *Mitigation:* Do not claim macOS fleet admin; only frame Linux/Unix command-line fluency as transferable if overriding.
  2. **`Iru` MDM — `critical`:** *Interview risk:* Expected familiarity with zero-touch Apple MDM policies/profiles in `Iru`. *Mitigation:* Compare conceptually to building Google `Android Management API` zero-touch enrolment + kiosk/policy enforcement.
  3. **`Okta` / `Microsoft Entra` (`SAML`, `SCIM`) — `critical`:** *Interview risk:* Automated provisioning troubleshooting expects hands-on `SCIM` + `SAML` flows. *Mitigation:* Connect `Keycloak (SSO/OIDC)` and `AWS IAM` truthfully while stating `Okta`/`Entra`/`SCIM` as ramp-up tools.
  4. **`M365`, `Confluence`, `Slack` — `critical`:** *Interview risk:* Corporate SaaS day-to-day expects `M365` licensing/mail admin. *Mitigation:* Highlight `Google Workspace Admin` + `SPF`/`DKIM`/`DMARC` + `Jira Administration` equivalents.
  5. **Office AV / printers / signage — `high`:** *Interview risk:* Hands-on on-site office support takes time away from systems engineering and cloud/DevOps growth.

---

## C) Level and Strategy

1. **JD level vs natural level:** `safety_net` — Mid-level corporate IT generalist (`IT Systems Engineer`) reporting to an `IT Team Lead`. You are slightly over-qualified on production cloud/Linux/IaC/security infrastructure, while missing the specific corporate Apple/M365/Okta tooling.
2. **Sell senior without lying:** If applying, position as an automation-first systems engineer who replaced manual toil and third-party MDM with code, and who brings strong security/networking judgment alongside pro-AI automation.
3. **Career-trajectory warning:** This role drops AWS, Terraform, Docker/Podman, CI/CD, and Prometheus/Grafana production engineering in favor of Mac laptops, `M365`, meeting rooms, and printers — inconsistent with your `exit_story` (*"dedicated DevOps/Cloud/Platform role at greater scale"*).

---

## D) Comp and Demand

Melbourne IT Systems Engineer demand is steady for Mac/Okta/Entra specialists, though ceiling pay trails Senior DevOps/Platform roles.

- **Company type:** Growth-stage / PE-backed tech (acquired by Warburg Pincus) — Medium comp reliability (market context: Melbourne IT Systems Engineer `~$110k–$150k+` base; CreditorWatch general tech avg `~$98k–$130k+`, vs your `$120,000 AUD` target).
- **Compensation reliability:** Unknown — no advertised salary figure; skip component split, detailed market rows, and HR verification questions.

---

## E) Customization Plan

| # | Section | Current status | Proposed change | Why |
|---|---|---|---|---|
| 1 | Summary | DevOps/Cloud Engineer | Reframe toward Systems Engineer focused on automation, IAM/SSO, networking, endpoint management, and support | Only truthful alignment for corporate IT |
| 2 | Experience ordering | Bare metal migration first | Move **Android EMM (zero-touch, MDM replacement)**, **Google Workspace/Jira/DNS admin**, **Keycloak SSO**, and **AI-agent hosts** up | Hits MDM, SaaS, IAM, and AI criteria |
| 3 | Projects | Homelab (`OPNsense`, `WireGuard`, `Cloudflare Tunnels`) | Keep Homelab first to spotlight networking, VPN, Zero Trust-style tunnels, and AI isolation | Closest match to corporate network/VPN scope |
| 4 | Core Competencies | Heavy AWS/Terraform | Emphasise `Keycloak (SSO/OIDC)`, `Google Workspace & Jira Admin`, `Android Management API (MDM)`, `OPNsense, WireGuard & VLANs`, `Python & Bash Automation`, `AI/LLM Workflows` | Avoids claiming `macOS`/`Iru`/`Okta`/`Entra`/`M365` |
| 5 | AI note | Application requirement | Write first draft personally, sharpen with AI (explicitly requested by CreditorWatch) | Respects JD's stated AI interview rule |

---

## F) Interview Plan

| # | JD Requirement | STAR+R Story | S | T | A | R | Reflection |
|---|---|---|---|---|---|---|---|
| 1 | MDM & device lifecycle | Bespoke Android EMM platform | Third-party MDM limited control and added cost | Replace MDM with zero-touch policy platform | Built Android EMM (`Java`, `Caddy`, `MySQL`) with zero-touch enrolment, kiosk mode, remote reboot/reset | Replaced third-party MDM across all company devices | Self-service policy defaults eliminate repetitive manual device work |
| 2 | Identity & access | Keycloak SSO + DNS/email auth | Internal services and corporate domains needed stronger auth | Harden access and email authentication | Deployed `Keycloak (SSO/OIDC)`, `IPtables`/`Fwknop`, and rolled out `SPF`/`DKIM`/`DMARC` across company domains | Stronger internal access and domain trust | Centralising identity early keeps offboarding reliable as teams scale |
| 3 | Networking & Zero Trust | Multi-node Homelab & office relocation | Services needed segmented VLANs, VPN, and ISP failover | Keep GitLab/services reachable through network moves | Built `OPNsense` 802.1Q VLANs, `WireGuard`, `Cloudflare Tunnels`, plus office relocation dual-WAN/reverse tunnels | Zero GitLab downtime during office move | Pre-tested failover paths reduce move-day stress |
| 4 | User support & escalations | US support liaison & Jira | Support staff needed clearer triage and release visibility | Streamline escalation handling | Triaged `100+` escalations, automated weekly device/release/stale-upgrade reports, administered Jira & Google Workspace | Fewer repeat tickets and clearer prioritisation | Turning recurring questions into automated reports scales small IT teams |
| 5 | Safe AI adoption | Flatcar/Podman AI coding-agent hosts | Developers used AI coding agents across shared systems | Isolate agent runtimes cleanly | Provisioned `Flatcar Linux` + rootless `Podman` hosts and isolated homelab agent environments | Safe multi-developer `AI/LLM coding agent workflows` | Safety guardrails help teams adopt AI faster without unnecessary lock-downs |
| 6 | Automation over repetition | Central SSL/SSH & crontab backups | Paid wildcard SSL certs and manual scripts risked outages | Automate renewals and backups | Rolled out `Certbot`/Let's Encrypt, central SSH management, and daily git-backed crontab backups | Retired paid annual wildcard certs across all prod hosts | Versioned automation prevents silent expiry and drift |

- **Recommended case study:** Android EMM replacement + automated weekly device/release reporting (closest fit to IT self-service and MDM).
- **Red-flag questions & answers:** *"Why move from cloud DevOps into corporate IT?"* — Be honest about whether you actually want endpoint/AV work versus platform engineering; note this is why the role scores `3.4/5` (`Consider`). *"Any macOS/Iru/Okta/Entra?"* — State no, mapping `Android EMM` and `Keycloak` transparently.

---

## G) Posting Legitimacy

**Integrity:** clean
**Assessment:** **High Confidence** — Live on CreditorWatch's official Workable board (`https://apply.workable.com/j/5200A70A32`, published `2026-12-20`, `state: published`, `check-liveness.mjs` returned `active (api)`), mirrored on SEEK (`96582685`).

| Signal | Finding | Weight |
|---|---|---|
| Official employer board | Live on `apply.workable.com/j/5200A70A32` (CreditorWatch official Workable account, 13 total open jobs) | Positive |
| Posting freshness | Published `2026-12-20` (2d old on Workable / `1d ago` on SEEK) | Positive |
| Description quality | High specificity: names `IT Team Lead` reporting line, exact 6-month outcomes, `Iru`/`Okta`/`Entra`/`M365`, explicit pro-AI note; minor quirk where perks copy mentions `"Sydney CBD"` on a Melbourne posting | Positive |
| Company hiring signals | Warburg Pincus acquisition driving active scaling; AFR Top 10 Best Places to Work & Great Place to Work 2022–2025; no AU layoff alerts identified | Positive |
| Reposting history | `company-history.mjs` reports `no-history` / `none-detected` | Positive |
| Role market context | Standard mid-level corporate IT hire for a PE-backed scaling B2B data firm | Positive |
| Employment classification (Signal 6) | `Full-time, hybrid` employee role — `clear` | Neutral |
| AI buzzword vs infra (Signal 7) | Refreshingly candid, practical AI stance (*"Write the first draft... use AI during at least one stage"*) — `consistent` | Positive |

- **Role-clarity check (`role-clarity.mjs`):** `3 present / 1 partial / 2 missing` (`soft verbs: 3`, `heavy: true`; `askBeforeYouCommit: false`).
  - Direct supervisor and department: `present` — `"🤝 Reporting to: IT Team Lead"` / `"As an IT Systems Engineer at CreditorWatch, you'll join our growing IT team in a technically strong role that combines deep systems expertise with the versatility of a modern generalist."`
  - Scope of work: `missing`
  - Deliverables and their format: `missing`
  - Success measure in the first 3-6 months: `present` — `"What success looks like in your first six months 🏁"`
  - Teams or people the role coordinates with: `present` — `"You'll find ways to automate processes, build self-service solutions and use AI tools to improve how IT runs, while partnering with our Security team to balance security, productivity and user experience."` / `"- Work with our Security team to strike the right balance between security, productivity and user experience."`
  - Delivery cadence: `partial` — `"☕ Daily Fuel – Barista-made coffee, breakfast, snacks, lunches and drinks on us."` / `"📱 Phone Credits – $50 per month towards your phone plan."` *(note: helper matched perks copy, not delivery cadence)*
  - Soft-verb hits (3): `help with` (3x, e.g. *"helping the business adopt them safely and responsibly"*).
- **Context Notes:** Strong employer transparency; note the `"Sydney CBD"` office perks sentence is likely shared template text from Sydney HQ — confirm Melbourne office parity if proceeding.
- **Compliance notes:** `AI-screening disclosure` (`— no jurisdiction match`; JD separately discloses *candidate* AI use encouraged in application and interview), `Fixed-term contract` (`✅ no fixed term disclosed`), `Relocation purchasing power` (`— not evaluated`, local Melbourne), `Vacancy-status disclosure` (`— no jurisdiction match`), `Unpaid placement` (`— not evaluated`), `Candidate-paid fee` (`— not evaluated`), `Accommodation notice` (`— no jurisdiction match`).

---

## Verdict (lead)

**Consider.** Good automation, SSO (`Keycloak`), networking/VPN, Jira/Google Workspace, and pro-AI cultural match in Melbourne, but the Mac-heavy corporate IT stack (`macOS`, `Iru` MDM, `Okta`/`Entra`, `M365`, office AV/printers/signage) steps back from your AWS/Linux/Terraform infrastructure trajectory.

---

## Risk Summary

| Signal | Status |
|---|---|
| Posting legitimacy | ✅ High Confidence |
| Employment classification | ✅ clear |
| Culture screen | ✅ pass — AFR Top 10, GPTW 2022–2025, pro-AI interview stance, wellness days |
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
| CV match | supported | Strong scripting/automation, `Keycloak`/`OIDC`, `OPNsense`/`WireGuard`/`Cloudflare Tunnels`, `Jira`/`Google Workspace`, `Android EMM`, AI-agent infra; missing `macOS`, `Iru`, `Okta`/`Entra`, `M365`, AV/printers | Whether Apple/`Okta`/`M365` experience is strictly required day 1 |
| North Star alignment | supported | Secondary `Systems Administrator` archetype, but corporate Mac/AV focus drifts away from AWS/Linux/Terraform DevOps/Platform target | — |
| Compensation | unknown | Salary unstated on Workable and SEEK (`advertised_comp: null`) | Base band vs `$120k` target / `$110k–$150k+` Melbourne market |
| Cultural signals | supported | Strong awards, Warburg Pincus scaling, explicit pro-AI policy; minor Sydney HQ perks boilerplate | Melbourne office perks parity and PE-transition workload |
| Red flags | partial | Career-trajectory step back into corporate IT/AV; missing `macOS`/`Iru`/`Okta`/`M365` core tools | Confirm ratio of office/AV support vs automation/engineering |

**Evidence confidence:** Medium — Live posting, criteria, and company context are verified; salary band and Melbourne perks parity remain open.
**Positioning band:** safety_net - Corporate IT generalist role below your production cloud/AWS/Terraform engineering scope, despite gaps in Apple/`Iru`/`Okta`/`M365` tooling.

---

## Cover Letter Draft

> Draft generated at evaluation time. Complete via `/career-ops cover creditorwatch` to fill in angles, confirm research, and generate the PDF.
> Gaps flagged below — address them during the cover flow.

---

**Opening** *(placeholder — refine with your "why this role" angle)*
I am applying for the IT Systems Engineer role at CreditorWatch in Melbourne. I enjoy replacing repetitive manual work with reliable automation, supporting users clearly, and partnering with security teams to keep systems safe and usable.

**Profile introduction**
Over 5+ years at RealThing AI, I owned production Linux and cloud infrastructure end to end, alongside administering Jira, Google Workspace, company DNS, SSL automation, SSO, and user escalations. I also built isolated environments for multi-developer AI/LLM coding agent workflows and value practical, responsible AI adoption.

**Key achievements** *(selected from cv.md — exact wording preserved)*
- **Replaced a third-party MDM provider by building a bespoke Android EMM platform** on Google's Android Management API (zero-touch enrolment, kiosk mode, app/policy enforcement, remote reboot/factory reset across all company devices); managed a contractor developer across build and testing and took the app through Google's approval process (Java, Caddy, MySQL).
- **Hardened remote servers with port knocking and internal services with SSO** (IPtables, Fwknop, Keycloak).
- **Primary technical liaison to US-based support staff;** led weekly cross-functional meetings to prioritise Jira backlog, built automated weekly device/release and stale-upgrade reports, triaged 100+ customer escalations, and administered Jira and Google Workspace.
- **Defined production service standards on Flatcar Linux with rootless Podman** and provisioned dedicated bare-metal infrastructure to run multi-developer AI/LLM coding agent workflows.

**Problems I will solve** *(placeholder — requires company research + your input)*
> To be completed: how would you automate repetitive IT workflows and self-service tasks while balancing security and user experience?

**Closing**
I am happy to discuss further at your convenience.

---

**Gaps flagged:**
Missing `macOS`/Apple hardware admin, `Iru` MDM, `Okta`/`Microsoft Entra` (`SAML`/`SCIM`), `Microsoft 365`/`Confluence`/`Slack` admin, and office AV/printer/signage maintenance. Perks copy references Sydney CBD despite Melbourne Hybrid role. Recommendation: do not apply unless specifically prioritising a corporate IT/endpoint role over DevOps/Cloud engineering.

**JD keywords to mirror** *(extracted for ATS + human read)*
IT Systems Engineer, MDM, SSO, IAM, networking, VPN, Zero Trust, Jira, automation, self-service, scripting, AI tools

---
*Run `/career-ops cover creditorwatch` to complete angles, confirm company research, and generate the PDF.*

---

## Keywords extracted

IT Systems Engineer, macOS, Apple, MDM, Iru, Okta, Microsoft Entra, SSO, SAML, SCIM, OAuth, Microsoft 365, Jira, Confluence, Slack, VPN, Zero Trust, scripting, APIs, AI tools

## Keyword Coverage

**ATS coverage: 30%** (6/20 keywords present)

_Scanned: cv.md (base CV, before per-role tailoring)._

**Present (6):** MDM, SSO, Jira, VPN, scripting, APIs

**Missing (14):** IT Systems Engineer, macOS, Apple, Iru, Okta, Microsoft Entra, SAML, SCIM, OAuth, Microsoft 365, Confluence, Slack, Zero Trust, AI tools

Missing means the keyword was not matched by this check. Your CV may describe the skill in other words.

> Diagnostic only. Add a missing keyword **only** if it reflects real experience — reformulated from your background, never fabricated.

### In your CV, not named in this JD (review, keep the differentiators)

Proxmox VE, Oracle VirtualBox, Docker, Docker Compose, Podman (rootless), LXC, Linux (Debian, Ubuntu, Alpine, Flatcar Linux, systemd), Windows Server, HTTP/HTTPS, TCP/IP, DNS management, VLANs, Unbound DNS, OPNsense firewall/router, OpenWrt, WireGuard, IPtables, Cloudflare, Cloudflare Tunnels, Route53, Caddy, reverse proxy, Prometheus, Grafana, Alertmanager, Beszel, Gotify, rdiff-backup, UrBackup, MySQL, GitLab CI/CD, Self-hosted GitLab, Terraform Infrastructure as Code, Android Management API, AI/LLM coding agent workflows, Jira Administration, Google Workspace Admin, Certbot SSL, Let's Encrypt, Keycloak (SSO/OIDC), Fwknop SSH, Trivy, Prowler, Gitleaks, SecObserve, CIS Benchmark hardening, SPF/DKIM/DMARC, AWS (EC2, VPC, ECS, ECS Fargate, RDS, S3, Lambda, IAM, CloudWatch, AMIs, Cost Explorer), Oracle, GCP (APIs), Java, Python, C/C++, C#, Bash, Shell scripting, MQTT, WebSockets

Informational only. These terms do not change coverage. Keep relevant strengths even when the JD does not name them.

## Job Description (archived verbatim)

Posted: 2026-12-20 (Workable 5200A70A32) / 1d ago on SEEK (96582685)

Title: IT Systems Engineer

Company: CreditorWatch

Location: Melbourne, Victoria, Australia

Employment Type: full

Workplace: hybrid

Published: 2026-12-20T00:00:00.000Z

Who are we? 👋
CreditorWatch is entering its next chapter — and it’s an exciting one.
We’re a leading Australian data and technology company transforming how businesses manage commercial risk, make credit decisions and improve cash flow. Since 2010, we’ve built a strong position in the market, helping thousands of businesses make smarter decisions through our data, insights and technology.
Following our acquisition by global private equity firm Warburg Pincus, we have a new opportunity to build on that success and take the business to the next level. With an established platform, ambitious growth plans and plenty of opportunity ahead, we’re focused on scaling our impact and shaping what comes next.
We’re also proud to have been recognised as one of the AFR’s Top 10 Best Places to Work and certified by Great Place to Work across 2022–2025. For people who want to make a meaningful impact in a growing business, this is an opportunity worth exploring.
Our Purpose
✅ Empower Australian businesses to trade confidently with their customers.
Our Mission
🏆 We aim to be number one in our industry by delivering unique data insights and innovative products.
Your role & team 🚀
If you're a hands-on problem-solver who'd rather automate a fix than repeat it, this one's for you.
As an IT Systems Engineer at CreditorWatch, you'll join our growing IT team in a technically strong role that combines deep systems expertise with the versatility of a modern generalist.
This isn't a traditional support-only role. You'll support people across the business, from laptops and networks to SSO and account provisioning, and look after the tech in our offices. You'll also work across a broad range of technologies in a Mac-heavy environment and deliver complex technical projects.
The focus is on working smarter, not harder. You'll find ways to automate processes, build self-service solutions and use AI tools to improve how IT runs, while partnering with our Security team to balance security, productivity and user experience.
If you show initiative, think creatively and enjoy helping our IT environment evolve as the business grows, you'll fit right in.
📍 Location: Melbourne, VIC
💼 Working arrangements: Full-time, hybrid 
🤝 Reporting to: IT Team Lead
What you'll own 🔍
🛠️ Keep the business running
- Provide day-to-day technical support across the business in a Mac-heavy environment.
- Troubleshoot a wide range of issues, from laptop and network problems to automated account provisioning failures and SSO issues.
- Monitor and maintain our office tech, including meeting rooms, audio-visual equipment, networking, printers and digital signage.
⚡ Automate & improve
- Find opportunities to automate processes and improve the user experience.
- Design and build self-service solutions that help people solve problems themselves.
- Use AI tools and platforms day to day to automate tasks and improve IT service delivery, while helping the business adopt them safely and responsibly.
🔐 Balance security & productivity
- Work with our Security team to strike the right balance between security, productivity and user experience.
- Implement, manage and maintain complex technical projects across a range of technologies.
What success looks like in your first six months 🏁
- Trusted support: People across the business rely on you to resolve technical issues quickly and clearly.
- Smarter processes: You've automated repetitive tasks and reduced manual effort for the IT team.
- Self-service in place: New self-service solutions are helping people fix common issues without raising a ticket.
- Reliable offices: Meeting rooms, AV, networking and office tech are well maintained and working smoothly.
- Projects delivered: You've implemented technical projects that improve how our systems and tools operate.
- Safe AI adoption: You're using AI tools to improve IT delivery and helping the business use them responsibly.
What you'll bring 🧠
- macOS expertise: Strong working knowledge of macOS and Apple hardware.
- Device management: Experience managing and deploying software via MDM (Iru).
- Identity & access: Experience with IAM systems such as Okta or Microsoft Entra, including SSO, SAML, SCIM and OAuth.
- SaaS administration: Experience administering SaaS platforms including Microsoft 365, Jira, Confluence and Slack.
- Networking: Experience installing, implementing and maintaining office networking and remote access (VPN/Zero Trust).
- Scripting & AI automation: Experience with scripting, APIs and AI tools to automate work, with an understanding of their security and data-privacy considerations.
- Project delivery: Experience implementing technical projects across various technologies and platforms.
- Clear communication: Excellent written and interpersonal skills to help users with varying levels of technical knowledge, plus the drive to learn new technology and work independently.
Tech stack & experience that will help 🔧
- Devices & MDM: macOS, Apple hardware and Iru.
- Identity: Okta, Microsoft Entra, SSO, SAML, SCIM and OAuth.
- SaaS: Microsoft 365, Jira, Confluence and Slack.
- Networking: Office networking, VPN and Zero Trust remote access.
A note on AI ✨
Use it. We'd think less of you if you didn't.
We see AI as an opportunity to improve how we work, and we're interested in people who are already experimenting with it in practical ways.
Write the first draft of your application yourself, then use AI to sharpen it rather than replace your thinking. You can also expect to use AI during at least one stage of the interview process. We're interested in how you work with it, not whether you can work without it.
The perks? They’re pretty good 🎁
🏋️ Fitness First – Access to a Fitness First Platinum gym membership to help you stay active.
☕ Daily Fuel – Barista-made coffee, breakfast, snacks, lunches and drinks on us. You’re welcome!
📱 Phone Credits – $50 per month towards your phone plan. One less bill to worry about.
❤️ Wellness Days – An additional day off each month to recharge, focus on your wellbeing or spend time on what matters outside work.
💆 Monthly Massages – In-house massages to work out those knots and help you reset.
🎉 Fun Stuff – From wine tasting with a sommelier and sailing to escape rooms, darts, boat days and team activities, there’s always something happening. We also host Bring Your Family to Work Day, giving the people who matter most a chance to see where you spend your working day.
🏢 A Great Place to Work – Enjoy our state-of-the-art office space in the heart of Sydney CBD, designed to bring people together, collaborate and do great work.
📈 Learn & Grow – We’re big on development. With opportunities to build new skills, take on new challenges and explore career pathways, we want you to keep growing alongside the business.
🫶 Employee Assistance Program (EAP) – Access confidential support and resources to help you navigate personal or work-related challenges and look after your wellbeing.
We’re committed to you ❤️ 
We value open communication, celebrating wins and creating an inclusive workplace where everyone can thrive. We’re proud to be an equal opportunity employer and welcome people from all backgrounds.
Ready to join us? If you’re excited by the opportunity, we’d love to hear from you. Apply now.

## Machine Summary
```yaml
company: "CreditorWatch"
role: "IT Systems Engineer"
job_facts_cache: null
score: 3.4
legitimacy_tier: "High Confidence"
archetype: "Systems Administrator"
final_decision: "Consider"
hard_stops: []
soft_gaps:
  - "No macOS/Apple fleet admin, Iru MDM, Okta/Entra (SAML/SCIM), or Microsoft 365/Confluence/Slack admin in cv.md"
  - "Office AV, meeting rooms, printers, and digital signage step back from AWS/Linux/Terraform career direction"
  - "Perks copy mentions Sydney CBD office despite Melbourne Hybrid posting header"
top_strengths:
  - "Automation-first scripting/APIs, Keycloak (SSO/OIDC), Google Workspace & Jira Admin, and bespoke Android EMM (MDM replacement)"
  - "OPNsense, VLANs, WireGuard VPN, Cloudflare Tunnels, and office network relocation experience"
  - "100+ support escalations triaged plus real multi-developer AI/LLM coding agent workflows"
risk_level: "Low"
confidence: "Medium"
score_evidence:
  cv_match: "supported"
  north_star: "supported"
  compensation: "unknown"
  culture: "supported"
  red_flags: "partial"
confidence_gaps:
  - "Confirm whether macOS, Iru, Okta/Entra, and M365 are strict day-1 gates"
  - "Confirm base salary band relative to $120k target and $110k-$150k+ Melbourne market"
  - "Confirm Melbourne office perks parity and ratio of office AV support vs automation projects"
positioning_band: "safety_net"
positioning_band_reason: "Corporate IT generalist scope sits below your production AWS/Linux/Terraform engineering track despite Apple/Okta/M365 tool gaps."
positioning_band_evidence:
  role_family: "supported"
  seniority: "supported"
  required_experience: "partial"
  scope: "supported"
evidence_freshness: "not_evaluated"
next_action: "Skip unless specifically targeting corporate IT/endpoint systems over DevOps/Cloud engineering"
work_auth: "not_needed"
discard_reasons:
  - "role_trajectory_mismatch"
  - "missing_core_stack"
via: null
company_confidential: false
advertised_comp: null
reports_to: "IT Team Lead"
posting_location: "Melbourne, Victoria, Australia"
requirement_importance:
  - requirement: "macOS expertise & Apple hardware"
    jd_signal: "macOS expertise: Strong working knowledge of macOS and Apple hardware."
    evidence: "stated"
    importance: "critical"
    match: "missing"
  - requirement: "Device management via MDM (Iru)"
    jd_signal: "Device management: Experience managing and deploying software via MDM (Iru)."
    evidence: "stated"
    importance: "critical"
    match: "partial"
  - requirement: "IAM systems (Okta or Microsoft Entra, SSO, SAML, SCIM, OAuth)"
    jd_signal: "Identity & access: Experience with IAM systems such as Okta or Microsoft Entra, including SSO, SAML, SCIM and OAuth."
    evidence: "stated"
    importance: "critical"
    match: "partial"
  - requirement: "SaaS administration (Microsoft 365, Jira, Confluence, Slack)"
    jd_signal: "SaaS administration: Experience administering SaaS platforms including Microsoft 365, Jira, Confluence and Slack."
    evidence: "stated"
    importance: "critical"
    match: "partial"
  - requirement: "Office tech maintenance (meeting rooms, AV, printers, digital signage)"
    jd_signal: "Monitor and maintain our office tech, including meeting rooms, audio-visual equipment, networking, printers and digital signage."
    evidence: "structural"
    importance: "high"
    match: "missing"
  - requirement: "Office networking & remote access (VPN / Zero Trust)"
    jd_signal: "Networking: Experience installing, implementing and maintaining office networking and remote access (VPN/Zero Trust)."
    evidence: "stated"
    importance: "high"
    match: "strong"
  - requirement: "Scripting, APIs & AI tools automation with security/privacy care"
    jd_signal: "Scripting & AI automation: Experience with scripting, APIs and AI tools to automate work, with an understanding of their security and data-privacy considerations."
    evidence: "stated"
    importance: "high"
    match: "strong"
  - requirement: "Day-to-day technical support & troubleshooting across users"
    jd_signal: "Provide day-to-day technical support across the business in a Mac-heavy environment."
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "Implementing technical projects across technologies & platforms"
    jd_signal: "Project delivery: Experience implementing technical projects across various technologies and platforms."
    evidence: "stated"
    importance: "high"
    match: "strong"
  - requirement: "Clear communication across technical & non-technical users"
    jd_signal: "Clear communication: Excellent written and interpersonal skills to help users with varying levels of technical knowledge..."
    evidence: "stated"
    importance: "meaningful"
    match: "strong"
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
