# Evaluation: Amazon Web Services Australia Pty Ltd — Security Engineer II, AWS Security Corporate Response

**Date:** 2026-12-18 *(re-scored from 2026-12-07)*
**URL:** https://www.amazon.jobs/en/jobs/10583500/security-engineer-ii-aws-security-corporate-response
**Official employer posting:** https://www.amazon.jobs/en/jobs/10583500/security-engineer-ii-aws-security-corporate-response
**Via:** —
**Archetype:** Platform / Site Reliability Engineer (SRE) + Systems Administrator
**Score:** 3.9/5
**Decision:** Consider
**Legitimacy:** High Confidence
**Work Auth:** ➖ Not needed
**PDF:** pending

Consider — Same CorpSec Response profile as `10592914` (`3.9/5`, no AGSVA/OSA requirement), upgraded on security engineering via your Trivy/Prowler/Gitleaks/SecObserve vulnerability scanning programme, CIS benchmark hardening review, critical Linux CVE patching, SPF/DKIM/DMARC, multi-region PIRs, and Python automation; dedicated SOC/EDR/malware forensics experience remains missing from `cv.md`.

---

## A) Role Summary

| Field | Value |
|---|---|
| Archetype detected | Platform / Site Reliability Engineer (SRE) + Systems Administrator |
| Domain | Corporate Security Incident Response / Security Automation |
| Function | Operate & Automate |
| Seniority | Mid-level (Security Engineer II) |
| Remote | Melbourne, VIC, AUS (24/7 follow-the-sun shift model) |
| Team size | Global follow-the-sun CorpSec Response team |
| Culture screen | Pass — sustainable follow-the-sun shifts (not 24/7 pager), clean handoffs |
| TL;DR | Lead high-severity corporate security incident investigations during your shift and build Python/agentic automation to scale threat response. |

## B) Match with CV

| Requirement | JD Signal | Evidence | Importance | Match |
|---|---|---|---|---|
| CS degree or IT Security experience | `Bachelor's degree in computer science or equivalent, or experience in IT Security` | stated | critical | strong |
| Security operations / incident response / security eng | `Experience in security operations, incident response, or security engineering` | stated | critical | strong |
| Hands-on incident investigation (malware, phishing, intrusion) | `Hands-on experience investigating security incidents (malware analysis, phishing response, credential compromise, or network intrusion)` | stated | critical | missing |
| Python / scripting for security automation | `Proficiency in Python or similar scripting language for security automation and tooling` | stated | critical | strong |
| Log analysis (Splunk/ELK) & EDR (CrowdStrike/Carbon Black) | `Experience with log analysis platforms (Splunk, ELK, or equivalent) and EDR tools (CrowdStrike, Carbon Black, or equivalent)` | stated | high | partial |
| Networking (HTTP, DNS, TCP/IP) & OS internals | `Knowledge of networking protocols (HTTP, DNS, TCP/IP) and operating system internals (Windows and Linux)` | stated | high | strong |

- **Top Strengths:** End-to-end vulnerability scanning programme (`Trivy`, `Prowler`, `Gitleaks`, `SecObserve`), CIS benchmark hardening review, rapid patching of two critical Linux root-access CVEs, `SPF/DKIM/DMARC`, Linux (`Debian`, `Ubuntu`, `Alpine`, `Flatcar Linux`)/Windows internals, DNS/`TCP-IP`/`OPNsense`/`WireGuard`/`IPtables` networking, Keycloak SSO/Fwknop/Let's Encrypt hardening, Python/Shell automation, AWS cloud security, and multi-region PIRs.
- **Gaps:** No explicit malware forensics, phishing triage, Splunk/ELK, or CrowdStrike/Carbon Black EDR in `cv.md` (observability is Prometheus/Grafana/Alertmanager/CloudWatch).

## C) Level and Strategy

- **Positioning:** `target` — Sister req to `10592914` under AWS Australia Pty Ltd; now satisfies the security engineering pillar (`Trivy`/CIS/CVE patching/email auth), with DFIR/EDR as the remaining gap. Keep `#005` (`10561017`, Cloud Response) and `#006` (`10501858`) ahead of this.

## D) Comp and Demand

- **Advertised comp:** Not stated in JD.
- **Target alignment:** Exceeds 120k AUD target.

## E) Customization Plan

- Highlight `Trivy`/`Prowler`/`Gitleaks`/`SecObserve` vulnerability scanning, CIS hardening review, critical Linux CVE patching, `SPF/DKIM/DMARC`, Keycloak SSO/Fwknop hardening, DNS ownership, multi-region PIRs, AWS security, and Python automation.

## F) Interview Plan

- Review incident response lifecycle, network/HTTP/DNS log triage, and Python scripting.

## G) Posting Legitimacy

- **Tier:** High Confidence — Official `amazon.jobs` posting (`10583500`), still live in `amazon.jobs` feed, no AGSVA/OSA requirement.

## Verdict (lead)

Consider — Same CorpSec Response profile as `10592914` (`3.9/5`, no AGSVA/OSA requirement), upgraded on security engineering via your Trivy/Prowler/Gitleaks/SecObserve vulnerability scanning programme, CIS benchmark hardening review, critical Linux CVE patching, SPF/DKIM/DMARC, multi-region PIRs, and Python automation; dedicated SOC/EDR/malware forensics experience remains missing from `cv.md`.

## Risk Summary

| Signal | Status |
|---|---|
| Legitimacy | High Confidence |
| Classification | Clear |
| Culture | Pass |
| Interview red flags | — no interview sessions yet |
| AI infra | Consistent |
| AI screening disclosure | No match |
| Fixed term | Not detected |
| Relocation purchasing power | Not evaluated |
| Vacancy disclosure | No match |
| Unpaid placement | Not evaluated |
| Candidate fees | Not evaluated |
| Accommodation notice | States accommodation |

## Score Evidence

| Dimension | Status | Source / Observation | Unresolved Question |
|---|---|---|---|
| CV match | supported | Strong security engineering (Trivy/CIS/CVE/SPF-DKIM-DMARC), systems, networking; lacks DFIR/EDR/Splunk in `cv.md` | Flexibility on DFIR/EDR ramp-up |
| North Star alignment | supported | Adjacent to SRE/SysAdmin security operations | — |
| Compensation | unknown | Unstated in JD | Exact Melbourne band |
| Cultural signals | supported | Follow-the-sun shift model explicitly described | — |
| Red flags | supported | No AGSVA/OSA requirement | — |

**Evidence confidence:** Medium — Technical overlap and gaps are clear from the JD; compensation is unstated.
**Positioning band:** target - Strong Linux, networking, security hardening, and Python automation fit the level, with a domain pivot to SOC/DFIR.

---

## Keywords extracted

Incident Response, Security Engineering, Python, AWS, Linux, Windows, DNS, TCP/IP, HTTP, EDR, Splunk, Threat Intelligence, YARA, Sigma, MITRE ATT&CK

## Job Description (archived verbatim)

Posted: October 19, 2026

# Security Engineer II, AWS Security Corporate Response
Company: Amazon Web Services Australia Pty Ltd
Location: Melbourne, VIC, AUS
Posted: October 19, 2026
URL: https://www.amazon.jobs/en/jobs/10583500/security-engineer-ii-aws-security-corporate-response

## Description
AWS Corporate Security Response is looking for a Security Engineer who thrives at the intersection of hands-on incident response and intelligent automation. You must think like both an attacker and a defender — understanding adversary tradecraft to detect, investigate, and disrupt threats across Amazon's corporate infrastructure at massive scale.

You'll investigate active threats — malware campaigns, phishing attacks, credential compromise, and novel attack patterns — while simultaneously shaping an agentic investigation platform that scales our response capability beyond what any human team could achieve alone.

You will independently lead security investigations from detection through containment and remediation. You'll extract IOCs, perform host forensics, scope impact across multiple data sources, check for lateral movement, and drive security issues to resolution — documenting every step as the investigation unfolds. You'll also serve as a demanding customer and quality owner of our AI-powered investigation platform, authoring the investigation user stories that define how autonomous agents analyze threats, designing the guardrails that keep them safe, and validating that automated output meets the same standard a skilled human investigator would produce.

When you identify gaps in our capabilities, you won't wait — you'll quickly design and build tooling that enables programmatic automation at scale, then feed those patterns into the next generation of autonomous investigation.

Key job responsibilities
* Lead High Severity security investigations end-to-end: acknowledge, investigate with depth (not speed), document as you go, and own through resolution
* Triage High Severity candidates — promote decisively when indicators are clear, downgrade with documented rationale when they're not
* Analyze open source threat intelligence — these reports contain temporal IOCs that decay with age, making rapid validation and proactive blocking critical
* Author and validate agent investigation user stories, ensuring autonomous investigations match human-quality rigor
* Design and test guardrails and policies — think about how attackers would evade detection, how edge cases produce incorrect results, and how agents might fail in ways developers didn't anticipate
* Build tactical scripts, detection rules, and response automations that address immediate operational gaps — then drive their transition into scalable agentic capabilities
* Participate in a global on-call rotation: own the queue for your shift, monitor operational health, and maintain readiness
* Execute clean shift handoffs: document active investigations, flag anomalies observed during your shift, and explicitly transfer ticket ownership

About the team
CorpSec Response operates 24/7 as a global, follow-the-sun team protecting Amazon's corporate infrastructure. We combine deep human expertise with leading autonomous investigation capabilities. Our engineers are hands-on investigators who also shape the AI systems that augment their work — creating a unique feedback loop between human security expertise and machine-scale automation.

Inclusive Team Culture
We are committed to building a diverse and inclusive team. Amazon's culture of inclusion is reinforced within our Leadership Principles, which remind team members to seek diverse perspectives, learn and be curious, and earn trust.

Work-Life Balance
We value sustainable performance. Our follow-the-sun model means you're not carrying a pager 24/7 — your node owns its shift, and clean handoffs are a core operational discipline.

Growth and Impact
This role offers a rare combination: hands-on technical security work at massive scale, leadership of a high-performing team, and direct influence over an AI-augmented security platform. You'll grow as both a security practitioner and a technical leader.

## Basic Qualifications
- Bachelor's degree in computer science or equivalent, or experience in IT Security
- Experience in security operations, incident response, or security engineering
- Hands-on experience investigating security incidents (malware analysis, phishing response, credential compromise, or network intrusion)
- Proficiency in Python or similar scripting language for security automation and tooling
- Experience with log analysis platforms (Splunk, ELK, or equivalent) and EDR tools (CrowdStrike, Carbon Black, or equivalent)
- Knowledge of networking protocols (HTTP, DNS, TCP/IP) and operating system internals (Windows and Linux)

## Preferred Qualifications
- Experience performing detection engineering in a dedicated or hybrid capacity supporting incident response and threat intelligence operations
- Experience designing or validating AI/LLM-powered automation in a security context
- Proficiency in at least one specialization domain: Malware Analysis / Reverse Engineering; Digital Forensics; Security Tool Development & Automation; Network & OS Security; Identity Management
- Experience with threat intelligence platforms and IOC enrichment (VirusTotal, MITRE ATT&CK framework)
- Experience writing detection rules (YARA, Sigma, or custom)
- Experience with Amazon Web Services and cloud security
- Track record of building security automation that measurably reduced manual operational burden
- Security certifications (GCIH, GCFA, GREM, OSCP, or equivalent) are a plus but not required

## Machine Summary
```yaml
company: "Amazon Web Services Australia Pty Ltd"
role: "Security Engineer II, AWS Security Corporate Response"
job_facts_cache: null
score: 3.9
legitimacy_tier: "High Confidence"
archetype: "Platform / Site Reliability Engineer (SRE)"
final_decision: "Consider"
hard_stops: []
soft_gaps:
  - "No explicit malware forensics, phishing response, Splunk/ELK, or EDR experience in cv.md"
top_strengths:
  - "Trivy/Prowler/Gitleaks/SecObserve vulnerability scanning, CIS hardening review, Linux CVE patching, and SPF/DKIM/DMARC"
  - "Linux/Windows internals, DNS/TCP-IP/IPtables/OPNsense/WireGuard networking, and Keycloak SSO/Fwknop hardening"
  - "Python/Shell automation, AWS cloud security, and multi-region PIRs"
risk_level: "Low"
confidence: "Medium"
score_evidence:
  cv_match: "supported"
  north_star: "supported"
  compensation: "unknown"
  culture: "supported"
  red_flags: "supported"
confidence_gaps:
  - "Ask Maria/Manisha if strong systems/security-hardening engineers can ramp on EDR/DFIR tooling"
positioning_band: "target"
positioning_band_reason: "Strong Linux, networking, security hardening, and Python automation fit the level, with a domain shift to SOC/DFIR."
positioning_band_evidence:
  role_family: "supported"
  seniority: "supported"
  required_experience: "supported"
  scope: "supported"
evidence_freshness: "not_evaluated"
next_action: "Prioritize 10561017 first, keep 10583500/10592914 as secondary"
work_auth: "not_needed"
discard_reasons: []
via: null
company_confidential: false
advertised_comp: null
reports_to: null
posting_location: "Melbourne, VIC, AUS"
requirement_importance:
  - requirement: "Hands-on experience investigating security incidents (malware, phishing, intrusion)"
    jd_signal: "Hands-on experience investigating security incidents (malware analysis, phishing response, credential compromise, or network intrusion)"
    evidence: "stated"
    importance: "critical"
    match: "missing"
  - requirement: "Proficiency in Python or similar scripting language"
    jd_signal: "Proficiency in Python or similar scripting language for security automation and tooling"
    evidence: "stated"
    importance: "critical"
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
  accommodation_notice: "states_accommodation"
```
