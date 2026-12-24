# Evaluation: Telstra Broadcast Services — DevOps Engineer

**Date:** 2026-12-18
**URL:** https://www.seek.com.au/job/96323910
**Via:** —
**Archetype:** DevOps / Cloud Infrastructure Engineer + Platform / Site Reliability Engineer (SRE)
**Score:** 4.3/5
**Decision:** Apply
**Legitimacy:** Proceed with Caution
**Integrity:** clean
**Work Auth:** ➖ Not needed
**PDF:** pending

Apply — Rare tool-for-tool overlap across Proxmox, AWS, Linux, Terraform, GitLab CI/CD, Podman/Docker, REST APIs, Python/Bash, network architecture, and observability alerting in Melbourne Hybrid (plus an explicit training commitment for partial skill gaps), tempered by the 1-year fixed-term contract structure, broader Telstra 2025–2026 restructuring, unconfirmed direct ATS board, and gaps in Splunk/Kafka/Flink, Ansible/Packer, and HashiCorp Vault.

---

## A) Role Summary

| Field | Value |
|---|---|
| Archetype detected | DevOps / Cloud Infrastructure Engineer + Platform / Site Reliability Engineer (SRE) |
| Domain | Broadcast Media / Global Managed Video & Connectivity Infrastructure (`Telstra Broadcast Services`) |
| Function | Automate, Integrate & Observe |
| Seniority | Mid-Senior IC (`Minimum of 5 years' experience in a DevOps or similar role within enterprise environments`) |
| Remote | Melbourne or Sydney — Hybrid (`Melbourne VIC (Hybrid)`, *"fixed-term basis for one year"*) |
| Team size | Multiple DevOps Engineers hiring into global TBS operations team across broadcast operations centers |
| Culture screen | Caution — hybrid Melbourne flexibility and explicit training support (*"TBS is committed to ensuring that those who have an interest in this role receive appropriate training"*), tempered by 1-year fixed-term tenure and broader Telstra Group restructuring (`~2,300` roles cut across Telstra in 2025; Accenture/Infosys outsourcing initiatives in 2026) |
| TL;DR | Build IaC/CI-CD pipelines, REST API integrations, telemetry data onboarding (`Splunk`/`Kafka`/`Flink`), alerting/dashboards, and resilient hybrid `Proxmox` + `AWS` Linux infrastructure for broadcast services on a 1-year fixed-term contract. |

Work authorization (`config/profile.yml` `location.authorized_in: ["Australia"]`, `needs_sponsorship: false`): **➖ Not needed** — Melbourne, VIC role; candidate holds Australian citizenship (`Applicants will need to have full working rights within Australia`, satisfied via `cv.md` / `config/profile.yml`).

---

## B) Match with CV

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| 5+ years DevOps experience in enterprise environments | `critical (stated)` | ✅ Strong | `Minimum of 5 years' experience in a DevOps or similar role within enterprise environments` | `5+` years as Software Engineer (`Cloud Infrastructure & DevOps`) owning multi-region UK/US infrastructure (`Jan 2021 - Present`, `cv.md`) |
| Full Australian working rights | `critical (stated)` | ✅ Strong | `Applicants will need to have full working rights within Australia.` | `Australian Citizen`, `authorized_in: ["Australia"]`, `needs_sponsorship: false` (`config/profile.yml`) |
| Data onboarding & optimization (`Splunk`, `Kafka`, `Flink`) | `high (structural)` | ❌ Missing | `Strong experience on data onboarding, data analysis and data optimisation using platforms such as Splunk, Kafka and Flink` | Deployed Prometheus, Grafana, Alertmanager, and rewrote endpoint/SSL health monitors feeding dashboards (`cv.md`), plus MQTT/WebSocket messaging (`OCPP 1.6 proxy`), but lacks `Splunk`, `Kafka`, and `Flink`. High interview risk: screening on log-ingestion volume/cost tuning and streaming backpressure; mitigate by highlighting log/alert hygiene, telemetry pipeline rewrites (`zsh`/`Java`), MQTT broker persistence, and explicitly citing TBS's training clause in cover letter/application |
| CI/CD, IaC & configuration management (`GitLab`, `Terraform`, `Ansible`, `Packer`, `Bash`, `Python`) | `high (structural)` | ⚠️ Partial | `Strong experience with DevOps methodologies and automation tools including CI/CD pipelines, GitHub or GitLab, Ansible, Packer, Terraform, Bash/Shell and Python` | Strong overlap on self-hosted `GitLab CI/CD` Docker runners, `Terraform` IaC, AWS AMI copy automation, `Python`, and `Shell scripting` (`cv.md`), while `Ansible` and `Packer` are absent. Interview risk: golden-image creation (`Packer`) or config-management convergence (`Ansible`) questions; mitigate using Terraform + Flatcar Linux immutable/declarative service standards, AWS AMI automation scripts, and `systemd` provisioning |
| Secrets management (`HashiCorp Vault` or similar) | `high (structural)` | ❌ Missing | `Experience deploying and managing HashiCorp Vault or similar secrets management tooling` | Managed secrets handling in US govt AWS Terraform (`ECS Fargate`/`IAM`), centralized SSH key/SSL automation (`Certbot`), and `Keycloak` SSO/OIDC (`cv.md`), but `HashiCorp Vault` specifically is unverified. Interview risk: dynamic secret rotation and PKI lease concepts; mitigate by comparing cloud/SSH/Certbot/Keycloak secret lifecycles and Vault fundamentals |
| `Proxmox` & `AWS` virtual infrastructure | `high (structural)` | ✅ Strong | `Hands-on experience deploying and maintaining virtual infrastructure and applications on Proxmox and AWS public cloud services` | Rare 1-to-1 match: 25+ services across `Proxmox VE` (Linux VMs, LXC, nightly zstd `vzdump`) in homelab + `5+` yrs `AWS` (`EC2`, `ECS Fargate`, `RDS`, `S3`, `Lambda`, `IAM`, `CloudWatch`, `AMIs`) at RealThing AI (`cv.md`) |
| Strong Linux OS & services | `high (structural)` | ✅ Strong | `Strong experience with Linux OS and services` | `Linux` (`Debian`, `Ubuntu`, `Alpine`, `Flatcar Linux`, `systemd`), zero-downtime 7-server multi-region fleet, critical CVE root-access patching (`cv.md`) |
| REST API platform & system integration | `high (structural)` | ✅ Strong | `Strong experience with platform and application integration, including integrating platforms and systems via REST APIs` | Built bespoke Android EMM platform integrating Google Android Management API (`Java`, `Caddy`, `MySQL`), built cloud API backends (`PHP`/`Maps API`, `AWS Lambda`/`DynamoDB`, University HPC API), and automated weekly Jira/device reports (`cv.md`) |
| Operational alerts & dashboards | `high (structural)` | ✅ Strong | `Demonstrated experience designing and building alerts and dashboards that provide actionable operational insight` | Deployed Prometheus, Grafana, and Alertmanager with RBAC and group alerting; fixed alert overrides; rewrote health monitors feeding Grafana (`cv.md`) |
| Bachelor's degree in CS, IT, or related field | `high (structural)` | ✅ Strong | `Bachelor's degree in computer science, information technology or a related field` | Bachelor of Technology in CSE (VIT) + Master of Information Technology in Distributed Computing (University of Melbourne, `cv.md`) |
| `TypeScript` and `React` (`Highly Desirable`) | `preferred (stated)` | ❌ Missing | `Programming experience with TypeScript and React` | Listed under `Highly Desirable`; candidate uses `Java`, `Python`, `C/C++`, `C#`, `PHP`, `JavaScript`, `Shell` (`cv.md`). Low interview risk since explicitly desirable-only |
| Containers (`Docker`, `Docker Swarm`, `Podman`) & network architecture | `preferred (stated)` | ✅ Strong | `Experience with containers and container platforms such as Docker, Docker Swarm or Podman` / `Strong experience with network architecture, topologies and principles` | Exact match on `Docker`, `Docker Compose`, and rootless `Podman` on `Flatcar Linux`, plus `OPNsense`, `802.1Q VLANs`, `WireGuard`, `IPtables`, `DNS`, `HTTP/HTTPS`, `TCP/IP` (`cv.md`) |

- **Top Strengths:** Unusually rare 1-to-1 match on **`Proxmox VE` + `AWS` + `Linux` + `Terraform` + `GitLab` + rootless `Podman`/`Docker` + `Python`/`Shell`**, combined with Prometheus/Grafana/Alertmanager dashboard design, REST API platform integration (`Google Android Management API`, `AWS Lambda`/`DynamoDB`), and deep network architecture (`VLANs`, `WireGuard`, `IPtables`, `OPNsense`, `DNS`).
- **Gaps (Targeted Tooling & Contract Structure):**
  1. **`Splunk`, `Kafka`, `Flink` (`high`):** Candidate lacks these enterprise streaming/log platforms, having built on `Prometheus`/`Grafana`/`Alertmanager` + `MQTT`/`WebSockets` instead. Worth applying cleanly because the JD explicitly invites applicants with partial gaps to call them out and states TBS will provide training (*"Where a candidate feels that they may not meet the experience requirements ... TBS is committed to ensuring that those who have an interest in this role receive appropriate training"*).
  2. **`Ansible`, `Packer`, `HashiCorp Vault` (`high`):** Present conceptually via immutable `Flatcar Linux` standards, Terraform + secrets handling, AWS regional AMI copy automation, and centralized Certbot/SSH/Keycloak management, rather than HashiCorp Vault / Ansible / Packer syntax directly.
  3. **Fixed-term 1-year role & Telstra restructuring context:** Verify salary/day-rate uplift expectations and extension/conversion path given Telstra Group workforce cuts (`2,300+` in 2025, outsourcing moves in 2026).

---

## C) Level and Strategy

- **Positioning:** `target` — Your `5+` years at RealThing AI meet TBS's `Minimum of 5 years` enterprise DevOps bar, while the **`Proxmox` + `AWS` + `Podman` + `GitLab` + network architecture** intersection puts you ahead of pure public-cloud candidates who lack on-prem hypervisor/network chops.
- **Follow TBS's explicit instruction when applying:** Note transparently in your cover letter/application where `Splunk/Kafka/Flink`, `Ansible/Packer`, and `HashiCorp Vault` are adjacent (`Prometheus/Grafana/Alertmanager`, `MQTT`, immutable `Flatcar Linux`/Terraform/AMI scripts, `Keycloak`/AWS secrets) so they pair you into their training/onboarding track honestly.
- **Clarify early:** Confirm compensation band (`base + super` or fixed-term package), conversion probability at end of 12 months, and whether broadcast support involves shift/on-call rosters and TOIL/overtime pay.

---

## D) Comp and Demand

- **Advertised comp:** Not stated in JD (`Contract/Temp`, `fixed-term basis for one year`, SEEK asks candidate salary).
- **Company type:** Enterprise / traditional corporate (`Telstra` Group division `Telstra Broadcast Services`, `10,000+` employees) — **Unknown** comp reliability tier in JD.
- **Compensation reliability:** Unknown — no advertised salary figure; skip component split, detailed market rows, and HR verification questions.

---

## E) Customization Plan

| # | Section | Current status | Proposed change | Why |
|---|---|---|---|---|
| 1 | Summary | Security-tilted (`#005`) | Emphasize `5+` years hybrid on-prem/cloud (`Proxmox VE`, `AWS`, `Linux`), `Terraform` IaC, `GitLab CI/CD`, `Docker`/`Podman`, `Python`/`Shell`, observability (`Prometheus`/`Grafana`), and network architecture | Mirrors TBS's hybrid Proxmox+AWS+observability brief verbatim |
| 2 | Core Competencies | General skills | Lead with `Proxmox VE & AWS Hybrid Infra`, `Linux & Rootless Podman/Docker`, `Terraform & GitLab CI/CD`, `Prometheus, Grafana & Alerting`, `REST API Integrations`, `Python & Shell Automation`, `Network Architecture (VLANs, DNS, VPN)`, `Secrets & Access Control` | Surfaces exact differentiators (`Proxmox`, `Podman`, `GitLab`, networking) in 6-second scan |
| 3 | RealThing AI bullets | Vuln scan first | Prioritize (1) multi-region 7-server Linux/Docker fleet + AWS EC2 migration (`~70%` cut, zero downtime), (2) Flatcar Linux + rootless `Podman` standards, (3) `Prometheus/Grafana/Alertmanager` + `zsh/Java` health monitor rewrite, (4) `GitLab CI/CD` cutover & registry optimization, (5) Terraform AWS deployment + bespoke REST API EMM platform | Proves hybrid on-prem/AWS, containers, observability, APIs, and IaC directly |
| 4 | Projects | Homelab + OCPP | Highlight Homelab `Proxmox VE` (`25+` services, LXC, nightly zstd `vzdump`, virtualized `OPNsense`, `802.1Q VLANs`, `WireGuard`) prominently | Directly satisfies `Proxmox` hands-on experience requirement |
| 5 | Direct check | SEEK URL only | Check Telstra Careers (`careers.telstra.com`) before applying to confirm direct internal req ID (`UNCONFIRMED` on public ATS feeds) | Protects against SEEK stale-post lag |

---

## F) Interview Plan

| # | JD Requirement | STAR+R Story | S | T | A | R | Reflection |
|---|---|---|---|---|---|---|---|
| 1 | Hybrid `Proxmox` + `AWS` & on-prem Linux ops | Multi-region AWS EC2-to-bare-metal migration & Proxmox homelab | RealThing AI ran high-cost AWS EC2 workloads across UK/US; also needed resilient virtualization infrastructure | Reduce EC2 spend while preserving multi-region reliability and high-speed Linux operations | Migrated workloads to a 7-server UK/US Linux/Docker fleet with AWS regional AMI failover scripts, alongside 25+ virtualized services on Proxmox VE (`LXC`, `vzdump`, `OPNsense`, VLANs) | Cut monthly AWS EC2 spend `~70%` with zero downtime and faster response times | Combining bare-metal/hypervisor control with cloud failover scripts delivers resilience without cloud-only lock-in |
| 2 | Observability platforms, alert quality & log tuning | Prometheus/Grafana/Alertmanager & monitor rewrite | Legacy `zsh`/`Java` health monitors and disk-alert overrides created blind spots across production hosts | Standardize dashboards, RBAC, and actionable alerts | Deployed Prometheus, Grafana, and Alertmanager with RBAC/group alerting; rewrote SSL/endpoint health monitors; fixed alert overrides during PIRs | Eliminated recurring noisy/masked failures and gave ops actionable visibility | Alert quality means tuning thresholds and fixing root overrides so engineers trust every page |
| 3 | REST API platform & external system integration | Bespoke Android EMM on Google Management API | Third-party MDM became a constraint for managing company hardware fleets | Replace vendor MDM with an internal platform integrating Google's APIs reliably | Architected and built a custom EMM backend (`Java`, `Caddy`, `MySQL`) against Google's Android Management REST API for zero-touch enrollment, policies, and remote actions; managed contractor build | Replaced vendor MDM across all devices and cleared Google approval | Designing clean idempotent API integrations and strict state models prevents edge-case device drift |
| 4 | IaC, `GitLab CI/CD` & container platforms (`Docker`/`Podman`) | Self-hosted GitLab cutover & Flatcar/Podman standards | Needed reliable CI runners, bloated registry cleanup, and safer rootless container standards | Consolidate source/CI in one cutover window and standardize production hosts | Deployed self-hosted GitLab CI Docker runners, remediated bloat across 4 pipelines, and defined immutable `Flatcar Linux` + rootless `Podman` service standards | Single-window team cutover and standardized rootless container ops | Rootless containers on immutable OS hosts reduce host-level blast radius while keeping CI workflows clean |
| 5 | Network architecture, security & incident RCA | End-to-end networking, `IPtables`/`OPNsense` & PIRs | Distributed servers and hybrid networks needed strict segmentation, TLS automation, and RCA discipline | Harden server/network paths and eliminate recurring outage causes | Hardened Linux fleets (`IPtables`, `Fwknop`, `Keycloak` SSO), centralized `Certbot` SSL/SSH management, segmented 802.1Q VLANs/`WireGuard`, and authored multi-region PIRs + git-backed crontabs | Retired annual paid wildcard certs and reduced repeat outage vectors | Centralizing cert/key lifecycles and codifying PIR fixes removes chronic human toil |

- **Recommended case study:** **Hybrid `AWS` + Bare-Metal/Proxmox infrastructure + `Prometheus/Grafana/Alertmanager` observability overhaul** — hits TBS's exact hybrid broadcast infrastructure problem space.
- **Gap mitigation note:** Explicitly mention TBS's JD training clause when discussing `Splunk` ingestion cost tuning vs `Prometheus/Alertmanager` and `Kafka/Flink` streaming vs `MQTT`/async Python.

---

## G) Posting Legitimacy

**Integrity:** clean
**Assessment:** **Proceed with Caution** — Posted `11d ago` (`96323910`) with detailed TBS broadcast engineering responsibilities and an unusual, authentic training/development invitation, though Telstra Broadcast Services returned no open jobs on public ATS probes (`discover-ats.mjs` found empty `apply.workable.com/telstra` and enterprise Telstra roles sit on proprietary/Workday portals), leaving direct employer URL confirmation unconfirmed.

| Signal | Finding | Weight |
|---|---|---|
| Official employer board | Unconfirmed (`apply.workable.com/telstra` has 0 jobs; enterprise Telstra uses a separate careers portal not probed by public ATS APIs); SEEK `96323910` only | Neutral |
| Posting freshness | `11d ago` | Positive |
| Description quality | Deeply specific (`Proxmox`, `Splunk`, `Kafka`, `Flink`, `Packer`, `Ansible`, `Podman`, `Docker Swarm`, broadcast operations centers), realistic hiring caveat encouraging applicants with partial gaps | Positive |
| Company hiring & stability | Major Telstra enterprise cuts (`2,300+` roles in 2025; Accenture/Infosys outsourcing moves in 2026) — verify budget ring-fencing for Broadcast Services fixed-term seats | Mixed / Caution |
| Reposting history (`scan-history.tsv`) | First appearance from SEEK scan (`2026-12-17`); zero churn | Positive |
| Employment classification (Signal 6) | Fixed-term 1-year employee role (`"fixed-term basis for one year"`, includes Telstra benefits/training) rather than ABN/invoice contractor — `clear` | Neutral |
| AI buzzword vs infra (Signal 7) | Zero AI hype — strictly practical broadcast DevOps/observability — `consistent` | Positive |
| Fixed-term disclosure (Signal 16) | States `"We are seeking multiple DevOps Engineers to join our dedicated team on a fixed-term basis for one year"` | Informational |

> ℹ️ **Fixed-term contract note:** This posting explicitly states `"a fixed-term basis for one year"` (`Contract/Temp`). It describes a time-limited employee role rather than permanent tenure, without implying contractor-status risk. Confirm renewal/conversion expectations, leave/benefits entitlements, notice/end-of-term terms, and whether fixed-term total compensation accounts for the 1-year term.

> **Compensation conversation:** Because this role is explicitly fixed-term, consider asking how the total package accounts for the finite term, benefits coverage, renewal uncertainty, and transition risk at the end of the term. Contract roles commonly carry different compensation structures from equivalent permanent roles; verify current benchmarks for this market and role before choosing an anchor.

- **Role clarity (`role-clarity.mjs`):** `1 present / 5 partial / 0 missing` (`askBeforeYouCommit: false`, soft verbs `4` with `heavy: true`: `participate in` x2, `assist`, `contribute to`). Every clarity category has at least partial coverage, though exact supervisor title and concrete sprint/on-call deliverables need verbal clarification.
- **Compliance notes:** `AI-screening disclosure` (`— no jurisdiction match`), `Relocation purchasing power` (`— not evaluated`, Melbourne local), `Vacancy disclosure` (`— no jurisdiction match`), `Unpaid placement` / `Candidate fees` (`— not evaluated`), `Accommodation notice` (`— no jurisdiction match`; notes inclusive diversity encouragement without explicit interview accommodation instructions).

---

## Verdict (lead)

**Apply.** Exceptionally strong overlap on `Proxmox VE`, `AWS`, `Linux`, `Terraform`, `GitLab`, rootless `Podman`/`Docker`, `Python`/`Shell`, REST API integrations, and network architecture in Melbourne Hybrid with explicit training willingness for gaps, provided fixed-term compensation, Telstra team stability, and `Splunk`/`Kafka`/`Vault` ramp-up are acceptable.

---

## Risk Summary

| Signal | Status |
|---|---|
| Posting legitimacy | ⚠️ Proceed with Caution — active SEEK ad (`11d ago`) with authentic TBS specifics, but direct Telstra careers URL unconfirmed (`UNCONFIRMED`) |
| Employment classification | ✅ clear |
| Culture screen | ⚠️ caution — hybrid Melbourne flexibility + training support noted, offset by 1-year fixed-term structure and broader Telstra 2025–2026 restructuring |
| Interview red flags | — no interview sessions yet |
| AI claims vs. infrastructure | ✅ consistent |
| AI-screening disclosure | — no jurisdiction match |
| Fixed-term contract | ℹ️ fixed term — `"fixed-term basis for one year"` |
| Relocation purchasing power | — not evaluated |
| Vacancy-status disclosure | — no jurisdiction match |
| Unpaid placement | — not evaluated |
| Candidate-paid fee | — not evaluated |
| Accommodation notice | — no jurisdiction match |

---

## Score Evidence

| Dimension | Status | Source / Observation | Unresolved Question |
|---|---|---|---|
| CV match | supported | Direct `Proxmox VE`, `AWS`, `Linux`, `Terraform`, `GitLab CI/CD`, `Podman`/`Docker`, `Python`/`Shell`, REST API, networking, and Prometheus/Grafana overlap in `cv.md`; explicit gaps in `Splunk`/`Kafka`/`Flink`, `Ansible`/`Packer`, `HashiCorp Vault` | Whether observability training expectations comfortably cover zero `Splunk`/`Kafka`/`Flink` production time |
| North Star alignment | supported | Direct `DevOps / Cloud Infrastructure Engineer` + `Platform / SRE` match in `modes/_profile.md` | — |
| Compensation | unknown | Unstated in JD (`Contract/Temp`, 1-year fixed-term) | Fixed-term salary/package band vs `$120k AUD` target |
| Cultural signals | partial | Hybrid Melbourne policy + inclusive training commitment vs Telstra Group 2025–2026 restructuring | Budget durability for TBS fixed-term seats + broadcast on-call expectations |
| Red flags | partial | No OSA; `11d ago` SEEK posting, 1-year fixed-term cap, direct Telstra careers URL unconfirmed | Confirm direct Telstra Careers posting and renewal odds |

**Evidence confidence:** Medium — Stack match and fixed-term terms are well documented in the JD; compensation, on-call terms, direct Telstra portal link, and post-12-month stability remain to verify.
**Positioning band:** target - 5+ years of Software Engineer (`Cloud Infrastructure & DevOps`) across `Proxmox`, `AWS`, `Linux`, `Terraform`, `GitLab`, `Podman`, and monitoring directly satisfies the 5-year bar, while `Splunk/Kafka/Vault` gaps pull it from 4.6+ down to 4.3/5.

---

## Cover Letter Draft

> Draft generated at evaluation time. Complete via `/career-ops cover telstra-broadcast-services` to fill in angles, confirm research, and generate the PDF.
> Gaps flagged below — address them during the cover flow.

---

**Opening** *(placeholder — refine with your "why this role" angle)*
I am applying for the DevOps Engineer fixed-term role with Telstra Broadcast Services in Melbourne. My background combines 5+ years running Linux, AWS, Terraform, GitLab CI/CD, and containerised production systems alongside hands-on Proxmox virtualization, REST API integration, and Prometheus/Grafana observability.

**Profile introduction**
At RealThing AI, I progressed from software developer into end-to-end production infrastructure owner across multi-region UK/US fleets and AWS environments. Following your note inviting transparency on requirement gaps, my hands-on experience covers `Proxmox VE`, `AWS`, `Linux`, `Terraform`, `GitLab CI/CD`, `Docker`/`Podman`, `Python`/`Shell`, and `Prometheus`/`Grafana`, while `Splunk`/`Kafka`/`Flink`, `Ansible`/`Packer`, and `HashiCorp Vault` would leverage transferable concepts and your onboarding training.

**Key achievements** *(selected from cv.md — exact wording preserved)*
- **Operated 25+ containerized services across Proxmox VE and segmented Linux networks,** managing Linux VMs, LXC, nightly zstd `vzdump`, virtualized `OPNsense`, `802.1Q VLANs`, and `WireGuard` VPN alongside production `AWS` workloads (`EC2`, `ECS Fargate`, `RDS`, `IAM`, `CloudWatch`, `Lambda`).
- **Migrated company workloads from AWS EC2 to a 7-server bare metal multi-region fleet,** achieving zero downtime, cutting monthly AWS EC2 spend by ~70%, and building automated AWS regional AMI copy/failover scripts.
- **Deployed Prometheus, Grafana, and Alertmanager observability and rewrote health monitors,** establishing RBAC and group alerting while resolving production incidents and multi-region PIRs.
- **Deployed self-hosted GitLab CI/CD, rootless Podman/Flatcar Linux standards, and custom REST APIs,** migrating teams in one maintenance window and building a bespoke Android EMM platform on Google's Android Management API (`Java`, `Caddy`, `MySQL`).

**Problems I will solve** *(placeholder — requires company research + your input)*
> To be completed: what challenges does Telstra Broadcast Services face that you'd address? How would you approach them?

**Closing**
I am happy to discuss further at your convenience.

---

**Gaps flagged:**
- Missing direct experience with `Splunk`, `Kafka`, `Flink`, `Ansible`, `Packer`, and `HashiCorp Vault` (`TypeScript`/`React` listed as `Highly Desirable` only); addressed transparently per JD invitation alongside equivalent observability/IaC/secrets work.
- Broadcast media domain transition (`primary_domain: cloud infrastructure and voice-AI SaaS` — real-time audio streaming in US govt AWS workload provides adjacent media/latency context).
- 1-year fixed-term duration (`fixed-term basis for one year`) — clarify total package and renewal/conversion path.

**JD keywords to mirror** *(extracted for ATS + human read)*
Terraform, GitLab, Proxmox, AWS, Linux, Python, Bash, REST APIs, Docker, Podman

---
*Run `/career-ops cover telstra-broadcast-services` to complete angles, confirm company research, and generate the PDF.*

---

## Keywords extracted

Terraform, GitLab, Ansible, Packer, Bash, Python, Proxmox, AWS, Linux, REST APIs, Splunk, Kafka, Flink, HashiCorp Vault, Docker, Podman, TypeScript, React, CI/CD, Observability

## Keyword Coverage

**ATS coverage: 50%** (10/20 keywords present)

_Scanned: cv.md (base CV, before per-role tailoring)._

**Present (10):** Terraform, GitLab, Python, Proxmox, AWS, Linux, Docker, Podman, CI/CD, Observability

**Missing (10):** Ansible, Packer, Bash, REST APIs, Splunk, Kafka, Flink, HashiCorp Vault, TypeScript, React

Missing means the keyword was not matched by this check. Your CV may describe the skill in other words.

> Diagnostic only. Add a missing keyword **only** if it reflects real experience — reformulated from your background, never fabricated.

### In your CV, not named in this JD (review, keep the differentiators)

Proxmox VE, Oracle VirtualBox, Docker Compose, Podman (rootless), LXC, Linux (Debian, Ubuntu, Alpine, Flatcar Linux, systemd), Windows Server, HTTP/HTTPS, TCP/IP, DNS management, VLANs, Unbound DNS, OPNsense firewall/router, OpenWrt, WireGuard, IPtables, Cloudflare, Cloudflare Tunnels, Route53, Caddy, reverse proxy, Prometheus, Grafana, Alertmanager, Beszel, Gotify, rdiff-backup, UrBackup, MySQL, GitLab CI/CD, Self-hosted GitLab, Terraform Infrastructure as Code, Android Management API, AI/LLM coding agent workflows, Jira Administration, Google Workspace Admin, Certbot SSL, Let's Encrypt, Keycloak (SSO/OIDC), Fwknop SSH, Trivy, Prowler, Gitleaks, SecObserve, CIS Benchmark hardening, SPF/DKIM/DMARC, AWS (EC2, ECS, ECS Fargate, RDS, S3, Lambda, IAM, CloudWatch, AMIs, Cost Explorer), Oracle, GCP (APIs), Java, C/C++, C#, Shell scripting, MQTT, WebSockets

Informational only. These terms do not change coverage. Keep relevant strengths even when the JD does not name them.

## Job Description (archived verbatim)

Posted: 11d ago (captured 2026-12-18)
Title: DevOps Engineer
Company: Telstra Broadcast Services
Location: Melbourne VIC (Hybrid)
Employment Type: Contract/Temp (fixed-term basis for one year)
URL: https://www.seek.com.au/job/96323910

About the Company

At Telstra Broadcast Services, we help broadcast, media, sports, and entertainment companies deliver thousands of hours of live sports, news and entertainment to billions of fans and viewers around the world. Supported by our international field services, special events teams, and worldwide broadcast operations centres, our dedicated team of media industry professionals provides global connectivity and innovative managed media solutions to hundreds of customers globally. Join a team who's passionate about their work and better because of our people!

About the Role
We are seeking multiple DevOps Engineers to join our dedicated team on a fixed-term basis for one year. These roles offer the flexibility to be based in either Melbourne or Sydney, with hybrid working arrangements available.

The DevOps Engineer role exists to enhance the technical capabilities of Telstra Broadcast Services within the media and broadcasting domain. The primary purpose of this role is to automate, integrate and observe the infrastructure, platforms, applications and services that underpin TBS operations, ensuring they are secure, high-performing and resilient across multiple platforms and environments.

This role is critical for driving best practice in DevOps methodologies, automation, platform and systems integration, observability and security. You will assist with the development of technical solutions utilising best practices and automation of engineering tasks and functions, observability, integration patterns, and participate in building a team culture of good architecture, driving best practice operational excellence.

Key Duties and Reponsibilities

The key duties and responsibilities of this role include, but are not limited to:

Develop and maintain Infrastructure as Code, Configuration as Code and CI/CD pipelines to deliver consistent, repeatable deployments across on-premises and cloud environments
Design and implement platform, system and application integrations using REST APIs and established integration patterns
Onboard and optimise data sources in observability platforms: collect, analyse, parse, normalise and enrich logs, metrics and events, and tune ingestion, storage and search performance to manage data quality, volume and cost
Analyse operational and telemetry data to identify trends, anomalies and service health insights that drive improvement
Build and maintain alerts, dashboards and reports that provide actionable visibility of platform and service health to engineering, operations and stakeholders
Deploy and maintain infrastructure, operating systems and applications supporting media and broadcast services
Work across multiple platforms and environments to develop and build upon standards, patterns and frameworks for secure, high-performing, resilient infrastructure, applications and services
Collaborate with a range of stakeholders and engineering peers on various projects and initiatives to ensure quality deliveries
Utilise an analytic mind for troubleshooting and problem-solving technical issues, identifying root causes and developing effective solutions
Participate in building a team culture of good architecture and agile delivery practices, driving best-practice operational excellence

Key Decision Making

Determine automation approaches, tooling and standards to ensure maintainable, secure and scalable solutions
Decide on integration patterns and approaches to improve system interoperability, performance and reliability
Determine data onboarding, normalisation and optimisation approaches for observability platforms
Define alert thresholds, dashboard design and monitoring coverage to provide meaningful, actionable insight
Identify root causes and develop solutions for technical issues in infrastructure, platforms and applications
Prioritise automation, observability, security and technical debt improvements in alignment with platform and business objectives
Implement improvements to DevOps frameworks, systems and processes using best practices and tools
Ensure quality deliverables through collaboration with stakeholders and engineering peers

About You

The ideal applicant will possess:

Bachelor's degree in computer science, information technology or a related field
Minimum of 5 years' experience in a DevOps or similar role within enterprise environments
Strong experience with DevOps methodologies and automation tools including CI/CD pipelines, GitHub or GitLab, Ansible, Packer, Terraform, Bash/Shell and Python
Hands-on experience deploying and maintaining virtual infrastructure and applications on Proxmox and AWS public cloud services
Strong experience with Linux OS and services
Strong experience with platform and application integration, including integrating platforms and systems via REST APIs
Strong experience on data onboarding, data analysis and data optimisation using platforms such as Splunk, Kafka and Flink
Demonstrated experience designing and building alerts and dashboards that provide actionable operational insight
Experience deploying and managing HashiCorp Vault or similar secrets management tooling

Highly Desirable

Programming experience with TypeScript and React
Experience with containers and container platforms such as Docker, Docker Swarm or Podman
Strong experience with network architecture, topologies and principles
Experience with deploying and managing HashiCorp Vault or similar secrets management tooling
Experience working in large and complex environments
Agile delivery and teamwork experience

Benefits
TBS promotes an inclusive and diverse culture with inclusivity at all levels, ensuring that employees from different backgrounds feel valued and respected.
TBS offers ongoing opportunities for professional growth and development, helping employees advance their careers.
TBS encourages creativity and innovation, allowing employees to explore new ideas and contribute to the organisation's success

Where a candidate feels that they may not meet the experience requirements as set out in this role specification, they should call these out in their application. TBS is committed to ensuring that those who have an interest in this role receive appropriate training to enable them to develop and be fully effective in this role.

Applicants will need to have full working rights within Australia. We encourage applicants from diverse gender, cultural and linguistic backgrounds and applicants who may be living with a disability.

## Machine Summary
```yaml
company: "Telstra Broadcast Services"
role: "DevOps Engineer"
job_facts_cache: null
score: 4.3
legitimacy_tier: "Proceed with Caution"
archetype: "DevOps / Cloud Infrastructure Engineer"
final_decision: "Apply"
hard_stops: []
soft_gaps:
  - "Splunk, Kafka, Flink, Ansible, Packer, and HashiCorp Vault missing from cv.md (JD explicitly invites candidates with gaps + offers training)"
  - "Fixed-term 1-year role amid broader Telstra Group 2025-2026 restructuring and outsourcing"
  - "Unstated compensation and unconfirmed direct Telstra Careers URL (UNCONFIRMED on public ATS boards)"
top_strengths:
  - "Rare 1-to-1 match on Proxmox VE + AWS + Linux + Terraform + GitLab CI/CD + rootless Podman/Docker"
  - "Strong observability alerting (Prometheus, Grafana, Alertmanager), multi-region PIRs, and REST API integrations"
  - "Deep networking (OPNsense, 802.1Q VLANs, WireGuard, IPtables, DNS) and ~70% EC2 cost/migration track record"
risk_level: "Low"
confidence: "Medium"
score_evidence:
  cv_match: "supported"
  north_star: "supported"
  compensation: "unknown"
  culture: "partial"
  red_flags: "partial"
confidence_gaps:
  - "Confirm fixed-term 1-year compensation package vs 120k AUD target and renewal/conversion odds"
  - "Verify budget durability for TBS fixed-term seats amid broader Telstra restructuring"
  - "Confirm direct Telstra Careers opening status and whether on-call shifts carry extra pay"
positioning_band: "target"
positioning_band_reason: "5+ years Linux/AWS/Terraform/GitLab/Podman/Proxmox meets the 5-year DevOps bar, with Splunk/Kafka/Vault addressable via TBS training."
positioning_band_evidence:
  role_family: "supported"
  seniority: "supported"
  required_experience: "supported"
  scope: "supported"
evidence_freshness: "not_evaluated"
next_action: "Confirm direct Telstra Careers posting and apply transparently calling out Splunk/Kafka/Vault gaps"
work_auth: "not_needed"
discard_reasons: []
via: null
company_confidential: false
advertised_comp: null
reports_to: null
posting_location: "Melbourne VIC (Hybrid)"
requirement_importance:
  - requirement: "Minimum 5 years experience in DevOps or similar enterprise role"
    jd_signal: "Minimum of 5 years' experience in a DevOps or similar role within enterprise environments"
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Full working rights within Australia"
    jd_signal: "Applicants will need to have full working rights within Australia."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Data onboarding & optimization (Splunk, Kafka, Flink)"
    jd_signal: "Strong experience on data onboarding, data analysis and data optimisation using platforms such as Splunk, Kafka and Flink"
    evidence: "structural"
    importance: "high"
    match: "missing"
  - requirement: "DevOps & automation (CI/CD, GitHub/GitLab, Ansible, Packer, Terraform, Bash, Python)"
    jd_signal: "Strong experience with DevOps methodologies and automation tools including CI/CD pipelines, GitHub or GitLab, Ansible, Packer, Terraform, Bash/Shell and Python"
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Secrets management (HashiCorp Vault)"
    jd_signal: "Experience deploying and managing HashiCorp Vault or similar secrets management tooling"
    evidence: "structural"
    importance: "high"
    match: "missing"
  - requirement: "Deploy & maintain virtual infrastructure on Proxmox and AWS"
    jd_signal: "Hands-on experience deploying and maintaining virtual infrastructure and applications on Proxmox and AWS public cloud services"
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
  fixed_term: "detected"
  relocation_purchasing_power: "not_evaluated"
  vacancy_disclosure: "no_match"
  unpaid_placement: "not_evaluated"
  candidate_fees: "not_evaluated"
  accommodation_notice: "no_match"
```
