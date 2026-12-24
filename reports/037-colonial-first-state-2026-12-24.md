# Evaluation: Colonial First State — Site Reliability Engineer

**Date:** 2026-12-24
**URL:** https://www.seek.com.au/job/96352140
**Via:** —
**Archetype:** Platform / Site Reliability Engineer (SRE)
**Score:** 3.6/5
**Decision:** Consider
**Legitimacy:** High Confidence
**Work Auth:** ➖ Not needed
**PDF:** not generated — run `/career-ops pdf colonial-first-state` to create on demand

Consider — Permanent Melbourne (Hawthorn) hybrid SRE role with solid alignment on incident response, PIRs, observability, disaster recovery, and AI/automation workflows, but heavily weighted toward ITSM/ITIL production support and third-party vendor coordination (FNZ) with zero mention of Linux, AWS, Terraform, or coding, plus unstated on-call compensation.

---

## A) Role Summary

| Field | Value |
|---|---|
| Archetype detected | Platform / Site Reliability Engineer (SRE) — operations/support-leaning variant |
| Domain | Wealth Management / Superannuation (Colonial First State — FirstChoice, Fund Services, Edge Wrap platform) |
| Function | Operate, Incident Management & Vendor Coordination |
| Seniority | Mid-level IC (reporting to Service Delivery Manager) |
| Remote | Hawthorn, Melbourne VIC — Hybrid (full-time permanent) |
| Team size | Unstated (FirstChoice & Edge Technology Operations Team) |
| Culture screen | Caution — Hybrid model, extra birthday/life leave, and AI-automation interest are positives, but reporting to a Service Delivery Manager with heavy vendor (FNZ) / BAU / ITIL focus suggests a production-support role titled "SRE", and on-call pay/TOIL is unstated; 3.3/5 SEEK company rating |
| TL;DR | Own P1/P2 incident resolution, vendor escalation (FNZ), observability dashboards, disaster recovery, and operational AI/automation improvements for CFS's Edge wealth platform from Hawthorn (hybrid). |

Work authorization (`config/profile.yml` `location.authorized_in: ["Australia"]`, `needs_sponsorship: false`): **➖ Not needed** — Melbourne, VIC role requiring *"full work rights in Australia"* for an Australian Citizen.

---

## B) Match with CV

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| Own P1/P2 incidents, workarounds & post-incident reviews | `critical (stated)` | ✅ Strong | Responsibilities: `"Own, manage and drive Edge platform incidents and defects through to resolution, including P1/P2 incidents, testing fixes, workarounds and post-incident reviews."` | Diagnosed/resolved production incidents (including out-of-hours), authored multi-region PIRs, fixed disk-alert overrides, and built git-backed crontab backups (`cv.md`) |
| Third-party vendor coordination (FNZ, external vendors) & cross-functional stakeholders | `critical (stated)` | ⚠️ Partial | Responsibilities: `"Work closely with internal teams and external vendors to investigate issues, navigate complex vendor processes and data"` | Primary technical liaison to US support (`100+` escalations triaged), managed contractor developer, and worked with client security stakeholders (`cv.md`); no enterprise wealth-vendor (FNZ) ITSM background |
| Build & enhance monitoring, alerting, dashboards & observability | `high (structural)` | ✅ Strong | Responsibilities: `"Build and enhance monitoring, alerting, dashboards and observability to proactively identify and address issues."` | Deployed `Prometheus`, `Grafana`, and `Alertmanager` with RBAC/group alerting; rewrote `zsh/Java` endpoint/SSL monitors (`cv.md`) |
| Incident response, disaster recovery & on-call activities | `high (structural)` | ✅ Strong | Responsibilities: `"Support incident response, disaster recovery and on-call activities"` | Out-of-hours incident response, AWS regional AMI failover automation (50 warm slots), `rdiff-backup` live data recoveries (`cv.md`) |
| Technical documentation, troubleshooting guides & BAU prioritisation | `high (stated)` | ✅ Strong | Responsibilities: `"Maintain clear technical documentation, troubleshooting guides and knowledge resources"` | Produced server build guides, setup procedures, incident runbooks, and led weekly Jira backlog prioritisation (`cv.md`) |
| Improve operations through AI, automation, workflows & agent orchestration | `preferred (stated)` | ✅ Strong | Qualifications: `"Exposure to Generative AI, automation, prompt design or agent orchestration would be advantageous."` | Provisioned `Flatcar Linux`/rootless `Podman` bare-metal hosts for multi-developer `AI/LLM coding agent workflows` and automated weekly reports (`cv.md`) |
| Wealth Management / Financial Services & ITIL Foundation certification | `preferred (stated)` | ❌ Missing | Qualifications: `"Experience in Wealth Management or Financial Services... and ITIL Foundation or equivalent certification. (Highly desirable)"` | Not in `cv.md` |

- **Top Strengths:** Strong match on production incident ownership, PIRs, `Prometheus`/`Grafana` observability, disaster recovery/failover, cross-functional escalation management (`100+` escalations), and AI/automation workflows.
- **Gaps & Mitigation:**
  1. **Role scope risk (ITSM/BAU vs hands-on engineering):** JD mentions no cloud provider, Linux, IaC, or programming language and reports to a Service Delivery Manager. In an interview, verify how much hands-on engineering/automation exists vs ticket routing to FNZ.
  2. **Wealth Management / ITIL (`preferred`):** Frame structured incident PIRs, Jira backlog triage, and regulated US-gov security sign-off as strong operational governance equivalents.
  3. **Unstated on-call pay:** Soft red flag per `modes/_brief.md` — confirm on-call rotation and allowance/TOIL early.

---

## C) Level and Strategy

1. **JD level vs natural level:** `target` (engineering-light) — Matches SRE incident/observability skills, but risks under-utilizing your deep AWS, Linux, Terraform, and coding skills compared to NCS (`034`) or Future Grid (`035`).
2. **Screen checklist:** Confirm (1) technical stack (AWS/Azure? IaC? scripting?) vs pure vendor-support coordination; (2) on-call frequency and allowance/TOIL; (3) salary band vs `$120k` target (`$120k–$150k` Melbourne mid-SRE market); (4) Hawthorn hybrid days/wk.

---

## D) Comp and Demand

- **Company type:** Major Australian financial services / wealth management firm — Mid-level Melbourne SRE base typically sits around `$120,000–$150,000 AUD` + super (aligns with `$120k` target, though support-leaning roles can land at the lower end).
- **Compensation reliability:** Unknown — unstated in SEEK ad.

---

## E) Customization Plan

| # | Section | Current status | Proposed change | Why |
|---|---|---|---|---|
| 1 | Summary | DevOps/bare-metal led | Emphasize production reliability, incident response/PIRs, `Prometheus`/`Grafana` observability, disaster recovery, stakeholder liaison, and AI workflow automation | Matches CFS SRE language |
| 2 | RealThing AI bullets | Bare metal first | Lead with `Prometheus`/`Grafana`/`Alertmanager`, out-of-hours incidents & PIRs, AWS failover & `rdiff-backup` recoveries, US support (`100+` escalations, Jira), and AI-agent automation | Highlights operational reliability & stakeholder ownership |

---

## F) Interview Plan

| # | JD Requirement | STAR+R Story | S | T | A | R | Reflection |
|---|---|---|---|---|---|---|---|
| 1 | P1/P2 incidents & PIRs | Multi-region incident RCA | Out-of-hours incidents and alert overrides hit UK/US prod | Resolve quickly and prevent repeat failures | Led out-of-hours triage, wrote multi-region PIRs, fixed disk-alert overrides, added git-backed crontab backups | Reduced repeat incidents and improved alert reliability | Pairing PIRs with lightweight automation stops recurring BAU toil |
| 2 | Observability & dashboards | Prometheus/Grafana rollout | Needed RBAC monitoring and accurate SSL/endpoint checks | Stand up centralized alerting and dashboards | Deployed `Prometheus`, `Grafana`, `Alertmanager` RBAC; rewrote `zsh/Java` monitors | Proactive visibility across multi-region fleet | Good alerting prioritizes actionable signals over raw metric volume |
| 3 | Stakeholder & escalation mgmt | US support technical liaison | US support needed clearer triage and release visibility | Coordinate escalations and Jira priorities | Led weekly meetings, automated device/release/stale-upgrade reports, triaged `100+` escalations | Faster escalation turnaround and aligned backlog | Automated visibility reports reduce friction across ops and product teams |

---

## G) Posting Legitimacy

**Integrity:** clean
**Assessment:** **High Confidence** — Live direct employer posting on SEEK (`https://www.seek.com.au/job/96352140`, posted 16d ago, verified active via `check-liveness.mjs`) from Colonial First State Investments Limited.

| Signal | Finding | Weight |
|---|---|---|
| Posting freshness | Posted 16d ago on SEEK; verified active | Positive |
| Description quality | Clear FirstChoice/Edge Operations scope, Hawthorn hybrid, background-check disclosures | Positive |
| Company hiring signals | Major Australian wealth management institution actively supporting Edge platform | Positive |
| Reposting history | First sighting in `scan-history.tsv` | Positive |
| Employment classification | Permanent full-time employee role — `clear` | Neutral |
