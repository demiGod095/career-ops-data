# Shreyas Walvekar — Triage Brief

## Identity
DevOps & Cloud Infrastructure Engineer — 5+ yrs. Melbourne, VIC, Australia (AEST/AEDT). Eligible for Australian Government NV1 security clearance.

## Target Archetypes
| # | Archetype | What they buy (your proof) |
|---|-----------|----------------------------|
| 1 | **DevOps / Cloud Infrastructure Engineer** | AWS EC2-to-bare-metal migration (~70% lower monthly EC2 spend, zero downtime), Terraform/ECS Fargate + CIS hardening, Flatcar/rootless Podman, self-hosted GitLab CI/CD |
| 2 | **Platform / Site Reliability Engineer (SRE)** | Prometheus/Grafana/Alertmanager observability, multi-region incident RCA, AWS AMI/failover automation, rdiff-backup & git-backed crontab recoveries |
| 3 | **Systems Administrator** | Linux fleet ownership, DNS + SPF/DKIM/DMARC, IPtables/Fwknop/Keycloak SSO/Trivy hardening, Let's Encrypt automation, Jira/Google Workspace admin, OPNsense/Proxmox |
| 4 | **Software Engineer (Backend / Distributed)** | Bespoke Android EMM platform (Java, Caddy, MySQL; managed contractor & Google approval), AWS Lambda/ECS, Master of IT (Distributed Computing) |

## Proof Points (use exact metrics in matching)
- Migrated AWS EC2 workloads to a 7-server multi-region bare metal fleet (UK/US) with zero downtime and ~70% lower monthly AWS EC2 compute spend.
- Provisioned a US government client's AWS environment (ECS Fargate, IAM, RDS, CloudWatch) with Terraform, completed CIS benchmark hardening review, and achieved client sign-off.
- Owned end-to-end vulnerability scanning programme (Trivy, weekly scan standards, Flatcar Linux / rootless Podman) and patched production Linux fleet for two critical root-access CVEs.
- Built bespoke Android EMM platform on Google's Android Management API (Java, Caddy, MySQL) replacing third-party MDM across all company devices; managed contractor developer and Google approval.
- Owned production DNS (including SPF/DKIM/DMARC), Let's Encrypt automation, backups (`rdiff-backup`, git-backed crontabs), Keycloak SSO, Fwknop/IPtables hardening, and self-hosted GitLab CI/CD.

## Comp Strategy
| Target | Requirement |
|--------|-------------|
| ~120,000 AUD | Standard Melbourne DevOps / Cloud / Platform / SWE role |
| 100,000 AUD | Hard minimum floor |

**Hard floor: 100,000 AUD. Below that, FAIL regardless of other signals.**

## Location Scoring
- Greater Melbourne (remote, hybrid, or on-site) → **5.0**
- Remote within Australia → **4.5–5.0**
- Outside Greater Melbourne requiring relocation → **2.0**

## Hard DQ Criteria — instant FAIL (< 3.0)
- Stated comp ceiling below 100,000 AUD
- On-site role outside Greater Melbourne / requiring relocation outside Victoria
- Active security clearance required above NV1 (e.g., TSPV) or non-Australian citizenship requirement if not eligible
- Organisational Suitability Assessment (OSA) requirement (any role requiring an Organisational/Organizational Suitability Assessment)
- Fixed-term or time-based contract roles (permanent full-time roles only)

## Quick Scoring Guide
| Score | Verdict | What it means |
|-------|---------|---------------|
| ≥ threshold (default 3.5) | **PASS** | Clears the bar — strong archetype + comp + Melbourne location |
| 3.0 – (threshold − 0.1) | **MARGINAL** | Borderline — shown to user as one line |
| < 3.0 | **FAIL** | Does not clear the bar — filtered |

## Soft Red Flags (−0.5 each, additive)
- Heavy focus on stacks outside core experience (e.g., pure Windows/.NET-only shop with no Linux/cloud)
- Unpaid on-call expectations with no TOIL/compensation
