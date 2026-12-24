# Evaluation: NCS Australia — Senior AWS DevOps Engineer

**Date:** 2026-12-24
**URL:** https://www.seek.com.au/job/96387303
**Via:** —
**Archetype:** DevOps / Cloud Infrastructure Engineer
**Score:** 4.6/5
**Decision:** Apply
**Legitimacy:** High Confidence
**Work Auth:** ➖ Not needed
**PDF:** output/034-ncs-australia-cv-shreyas-walvekar-2026-12-24.pdf

Apply — Strong primary-archetype match for a permanent Melbourne AWS DevOps role focused on on-prem-to-AWS migrations, Terraform IaC, GitLab CI/CD, Docker/Linux, Prometheus/Grafana observability, security/vulnerability management, and FinOps, with addressable gaps in Kubernetes (EKS) and CloudFormation.

---

## A) Role Summary

| Field | Value |
|---|---|
| Archetype detected | DevOps / Cloud Infrastructure Engineer |
| Domain | Enterprise IT Consulting & Cloud Transformation (NCS Australia — Digital Resilience, Singtel group) |
| Function | Build, Migrate, Automate & Operate |
| Seniority | Mid-Senior IC (title: Senior AWS DevOps Engineer; body: "Mid-Senior AWS DevOps Engineer") |
| Remote | Melbourne, VIC (hybrid/client-site expectations unstated; full-time permanent) |
| Team size | Unstated (1,300+ specialists across Australia; collaborating with architects, developers, security teams) |
| Culture screen | Pass — Direct employer posting (no agency intermediary); emphasizes mentorship, learning & development, and EEO; note ongoing entity integration (contracts issued under ARQ, Dialog, CatapultBI, ICEMEDIA, Eighty20, Riley, or AccessHQ) and unstated hybrid/salary details |
| TL;DR | Lead and support enterprise on-prem-to-AWS migrations using Terraform, CI/CD, Docker/EKS, observability, and security governance for NCS Australia clients in Melbourne. |

Work authorization (`config/profile.yml` `location.authorized_in: ["Australia"]`, `needs_sponsorship: false`): **➖ Not needed** — Melbourne, VIC role requiring *"valid work rights for Australia"* and probity/police checks for an Australian Citizen.

---

## B) Match with CV

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| Containerized workloads with Docker and Kubernetes (EKS preferred) | `critical (stated)` | ⚠️ Partial | Essential: `"Strong experience with Docker, Kubernetes, Linux OR Windows server administration."` / Responsibilities: `"Manage containerized workloads using Docker and Kubernetes (EKS preferred)."` | `cv.md` covers `Docker`, `Docker Compose`, rootless `Podman`, `ECS`/`ECS Fargate`, and `Linux` (`Debian`, `Ubuntu`, `Alpine`, `Flatcar Linux`); production `Kubernetes`/`EKS` is absent |
| Terraform (essential) and CloudFormation IaC | `critical (stated)` | ⚠️ Partial | Essential: `"Hands on with Terraform (essential), CloudFormation and Infrastructure automation and environment provisioning"` | Provisioned US government client AWS enclave (`ECS Fargate`, `IAM`, `RDS`, `CloudWatch`, persistent volumes, secrets) in `Terraform` with `CIS Benchmark` sign-off (`cv.md`); `CloudFormation` is absent |
| Strong hands-on AWS (`EC2`, `Route 53`, `VPC`, `ALB/NLB`, `IAM`, `S3`, `RDS`, `ECS`, `CloudWatch`, `Lambda`) | `critical (stated)` | ✅ Strong | Essential: `"Strong hands-on experience with AWS services including- EC2, Route 53, VPC, ALB/NLB, IAM, S3, RDS, ECS/ELS, Cloudwatch, Lambda etc."` | `cv.md` covers `EC2`, `VPC`, `ECS`, `ECS Fargate`, `RDS`, `S3`, `Lambda`, `IAM`, `CloudWatch`, `Route53`, `AMIs`, `Cost Explorer` across company and US-gov client environments |
| Proven cloud migration programs (server, app, database migrations) | `critical (stated)` | ✅ Strong | Essential: `"Proven experience delivering cloud migration programs, Server, application, and database migration strategies."` | Migrated workloads between AWS EC2 and a 7-server multi-region UK/US bare-metal fleet with zero downtime and `~70%` lower monthly AWS EC2 compute spend; provisioned US-gov AWS migration (`cv.md`) |
| CI/CD pipelines (`GitLab CI/CD`, `GitHub Actions`, `Azure DevOps`, or `Jenkins`) + `Bash`/`Python` scripting | `critical (stated)` | ✅ Strong | Essential: `"Hands-on experience building and managing CI/CD pipelines using Azure DevOps, GitHub Actions, GitLab CI/CD, or Jenkins."` / `"Bash, Python, or PowerShell scripting."` | Deployed self-hosted `GitLab CI/CD` (`Docker` runner, GitHub mirror, push hooks) with single-window team cutover; daily `Python` and `Bash` scripting (`cv.md`) |
| Linux server administration | `critical (stated)` | ✅ Strong | Essential: `"Strong experience with Docker, Kubernetes, Linux OR Windows server administration."` | `5+` years owning production `Linux` (`Debian`, `Ubuntu`, `Alpine`, `Flatcar Linux`, `systemd`) fleets (`cv.md`) |
| Monitoring, logging & alerting (`CloudWatch`, `Prometheus`, `Grafana`, `ELK`, `Splunk`) | `high (structural)` | ✅ Strong | Responsibilities: `"Implement monitoring, logging, and alerting solutions using CloudWatch, Prometheus, Grafana, ELK, or Splunk."` | Deployed `Prometheus`, `Grafana`, and `Alertmanager` with RBAC/group alerting, `CloudWatch Container Insights`, and rewritten `zsh/Java` endpoint/SSL monitors (`cv.md`) |
| Security, compliance, vulnerability management & cloud best practices | `high (structural)` | ✅ Strong | Responsibilities: `"Drive security, compliance, vulnerability management, and cloud best practices."` | Owned `Trivy` AWS/container scanning programme, `SecObserve`/`Prowler`/`Gitleaks`, `CIS Benchmark` hardening review, patched 2 critical root CVEs (`cv.md`) |
| Incident management, root cause analysis & mentoring | `high (structural)` | ✅ Strong | Responsibilities: `"Support incident management, root cause analysis, and production issue resolution."` / `"Coach and mentor junior engineers"` | Out-of-hours production incident response, multi-region PIRs, managed contractor developer, tutored `20+` postgrads (`cv.md`) |
| FinOps / cloud cost optimisation | `preferred (stated)` | ✅ Strong | Highly Desirable: `"FinOps / cloud cost optimisation"` | Reduced monthly AWS EC2 compute spend by `~70%`, used `Cost Explorer`, retired paid wildcard SSL certs and third-party MDM (`cv.md`) |
| Enterprise Landing Zones, multi-account AWS, VPN/Direct Connect | `preferred (stated)` | ⚠️ Partial | Highly Desirable: `"Experience with Enterprise Landing Zones"` / `"Multi-account AWS environments"` / `"Networking and connectivity (VPN, Direct Connect)"` | `cv.md` covers `VPC`, `WireGuard` VPN, `OPNsense`/VLANs, and separate company + US-gov client AWS enclaves; no AWS Control Tower/Direct Connect |

- **Top Strengths:** Direct match on AWS core services (`EC2`, `VPC`, `ECS Fargate`, `RDS`, `S3`, `IAM`, `Lambda`, `Route53`, `CloudWatch`), `Terraform` (marked essential), `GitLab CI/CD`, `Linux`/`Docker`, `Prometheus`/`Grafana`, `Trivy`/`CIS` security governance, incident RCA, and FinOps (`~70%` EC2 cost reduction).
- **Gaps & Mitigation:**
  1. **Kubernetes / EKS (`critical`):** Be transparent that production container orchestration has been `ECS Fargate`, `Docker Compose`, and rootless `Podman`/`Flatcar` rather than EKS; highlight strong Linux/Docker/IAM/VPC fundamentals that make EKS ramp-up straightforward.
  2. **CloudFormation (`critical`):** Emphasize `Terraform` (explicitly marked `essential` in JD) as primary IaC strength and transferability of AWS resource modeling to CloudFormation.
  3. **Enterprise Landing Zones / Direct Connect (`preferred`):** Anchor on multi-region networking (`VPC`, `OPNsense`, `WireGuard`, `IPtables`) and segregated US-gov AWS provisioning.

---

## C) Level and Strategy

1. **JD level vs natural level:** `target` — JD explicitly calls for a *"Mid-Senior AWS DevOps Engineer"*, matching `~5.9` years of hands-on Linux/AWS/DevOps ownership.
2. **Sell senior without lying:** Lead with the US-gov client AWS `Terraform` (`ECS Fargate`, `IAM`, `RDS`, `CloudWatch`) + `CIS Benchmark` sign-off, zero-downtime migration (`~70%` lower monthly AWS EC2 spend), `GitLab CI/CD` cutover, `Trivy`/`Prowler`/`Gitleaks` vulnerability programme, and `Prometheus`/`Grafana` observability.
3. **Questions for screen:** (1) Salary band vs Melbourne Senior AWS DevOps market (`$140k–$175k` AUD + super); (2) client hybrid/on-site days in Melbourne; (3) exact contracting entity (`ARQ`, `Dialog`, etc.) and whether permanent bench stability applies between client engagements; (4) confirm no OSA requirement on government client placements.

---

## D) Comp and Demand

Melbourne demand for AWS + Terraform DevOps engineers on enterprise migration programs remains strong.

- **Company type:** Enterprise IT consultancy / digital services (NCS Australia, Singtel subsidiary, 1,300+ AU staff) — Market benchmarks for Melbourne Senior AWS DevOps Engineer sit around `$140,000–$175,000 AUD` base + super (well above your `$120,000 AUD` target).
- **Compensation reliability:** Unknown — salary not stated in SEEK listing; confirm early in recruiter screen.

---

## E) Customization Plan

| # | Section | Current status | Proposed change | Why |
|---|---|---|---|---|
| 1 | Summary | General DevOps summary (`shreyas.au` omitted per `_custom.md`) | Focus on 5+ yrs AWS (`EC2`, `VPC`, `ECS Fargate`, `IAM`, `RDS`, `Lambda`, `Route53`, `CloudWatch`), `Terraform`, `GitLab CI/CD`, `Linux`/`Docker`, migrations, security (`Trivy`/`CIS`), and FinOps | Mirrors NCS essential checklist in 6 seconds |
| 2 | Core Competencies | Mixed homelab/sysadmin | Prioritize AWS core services, `Terraform`, `GitLab CI/CD`, `Docker`/`Linux`, `Python`/`Bash`, `Prometheus`/`Grafana`/`Alertmanager`, `Trivy`/`CIS` security, FinOps | Matches JD keywords without claiming EKS or CloudFormation |
| 3 | RealThing AI bullets | Bare metal first, EMM second | Order: (1) US-gov AWS Terraform + CIS sign-off, (2) zero-downtime migration + `~70%` EC2 spend reduction, (3) `GitLab CI/CD` cutover, (4) `Trivy`/`Prowler`/`Gitleaks` + CVE patching, (5) `Prometheus`/`Grafana`/`Alertmanager` + PIRs, (6) AMI failover + DNS/SSL/networking | Surfaces enterprise client AWS migration & governance first |

---

## F) Interview Plan

| # | JD Requirement | STAR+R Story | S | T | A | R | Reflection |
|---|---|---|---|---|---|---|---|
| 1 | AWS Terraform & governance | US-gov AWS Terraform enclave | US government client needed compliant AWS deployment | Provision repeatable IaC and pass hardening review | Built `ECS Fargate`, `IAM`, `RDS`, `CloudWatch`, volumes, secrets in `Terraform`; ran `CIS Benchmark` review | Achieved client sign-off | Codifying security controls in Terraform prevents drift during client handoffs |
| 2 | Cloud migration & FinOps | EC2-to-bare-metal migration | Multi-region AWS EC2 compute drove high monthly spend | Migrate workloads with zero downtime and cut cost | Executed zero-downtime migration to 7-server UK/US Linux/Docker fleet | Zero downtime, `~70%` lower monthly AWS EC2 spend, faster responses | Thorough cutover rehearsal and rollback plans make zero-downtime migrations repeatable |
| 3 | CI/CD automation | Self-hosted GitLab CI/CD cutover | Team needed unified CI runners and cleaner builds | Cut over in one window and fix image bloat | Deployed GitLab (`Docker` runner, GitHub mirror, push hooks); cleaned 4 pipelines | Single-window cutover with leaner builds | Standardizing build hygiene early avoids compounding deployment friction |
| 4 | Vulnerability & compliance | Vulnerability scanning programme | Company and client infra needed continuous scanning | Establish weekly scanning and patch critical CVEs | Owned `Trivy` scans, rolled out `SecObserve`, `Prowler`, `Gitleaks`, patched 2 critical root CVEs | Weekly standards + client security severity reporting | Clear severity reporting aligns engineering and client security teams |
| 5 | Observability & incident RCA | Multi-region monitoring & PIRs | UK/US fleet had recurring alert overrides and incidents | Improve observability and stop repeat incidents | Deployed `Prometheus`/`Grafana`/`Alertmanager` RBAC, led out-of-hours RCA, added git-backed crontab backups | Faster triage and fewer repeat failures | Fixing root causes reduces alert fatigue more than tuning thresholds |

---

## G) Posting Legitimacy

**Integrity:** clean
**Assessment:** **High Confidence** — Live direct employer posting on SEEK (`https://www.seek.com.au/job/96387303`, posted 15d ago, verified active via `check-liveness.mjs`) matching active NCS Australia Digital Resilience AWS DevOps openings.

| Signal | Finding | Weight |
|---|---|---|
| Posting freshness | Posted 15d ago on SEEK; verified active | Positive |
| Description quality | Detailed AWS/Terraform/CI-CD/observability scope; explicitly states direct TA process and contracting entities | Positive |
| Company hiring signals | Established 1,300+ AU consultancy (Singtel group) actively hiring for enterprise cloud migrations | Positive |
| Reposting history | First sighting in `scan-history.tsv` | Positive |
| Employment classification | Permanent full-time employee role — `clear` | Neutral |

---

## H) Draft Application Answers (draft)

- **Why are you interested in this role?**
  Your focus on enterprise on-prem-to-AWS migrations using Terraform, CI/CD, and cloud security governance maps directly to the work I enjoy most. At RealThing AI, I provisioned a US government client's AWS environment in Terraform with CIS benchmark hardening through to client sign-off and executed a zero-downtime multi-region migration that cut monthly AWS EC2 spend by ~70%. I want to bring that hands-on AWS, Linux, and automation ownership to larger enterprise transformation programs in Melbourne.

- **Why do you want to work at NCS Australia?**
  NCS Australia combines the scale of 1,300+ local specialists with hands-on delivery across government and enterprise migrations. Working alongside architects, developers, and security teams on complex cloud transformations matches my background bridging software engineering and production infrastructure.

- **Tell us about a relevant project or achievement**
  I provisioned a US government client's production AWS environment (ECS Fargate, IAM, RDS, CloudWatch Container Insights, persistent volumes, and secrets handling) end-to-end using Terraform, led the CIS benchmark hardening review, and secured client sign-off. Alongside that, I owned our Trivy vulnerability scanning programme and self-hosted GitLab CI/CD pipelines across company and client infrastructure.

- **What makes you a good fit for this position?**
  I sit at the intersection of AWS cloud engineering, Linux systems administration, and software development (Python, Bash, Java). With 5+ years owning production AWS services (EC2, VPC, ECS Fargate, RDS, IAM, Route 53, CloudWatch, Lambda), Terraform, GitLab CI/CD, and Prometheus/Grafana observability, I can contribute to migration delivery and operational reliability from day one.

- **How did you hear about this role?**
  Found via SEEK while searching for permanent Melbourne AWS DevOps roles focused on cloud migrations and Terraform automation.
