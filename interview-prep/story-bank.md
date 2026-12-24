# Story Bank — Master STAR+R Stories

Your reusable interview stories. Evaluations (Block F), `interview-prep` and `interview/debrief` add to this file; `npm run star`, `negotiation-roi.mjs` and `story-provenance-check.mjs` read it. Aim for 5-10 deep stories you can bend to almost any behavioral question, not 100 shallow ones.

## Entry format

Every story is a `### ` block in exactly this shape. The readers match it literally, so:

- One field per line, each starting with its bold label.
- `**A (Action):**` is required. A block without it is invisible to `npm run star`.
- The `### ` heading and the field labels stay in **English**, whatever language the story itself is written in.
- Never paste Block F table rows here. Turn each row into a block.
- Do not add a `**Provenance:**` line when writing from an evaluation: an evaluation does not get to vouch for its own figures. Without a marker, `story-provenance-check.mjs` sorts each figure by `cv.md`: `existing` when the same number appears there in context, `supportedByResume` when `cv.md` supports the fact but not the number, otherwise `derived-unverified`.
- When the user answers for a story's figures, add `**Provenance:**` followed by exactly one of `source: cv.md`, `user-stated YYYY-MM-DD` or `user-cannot-confirm`, alone on its line. Any text after the value makes the readers ignore the marker.
- Other single-line `**Label:** value` lines are allowed and ignored by the readers. Keep tables and `#`/`##` headings out of a story, since the readers stop at them, and keep code fences out too, since their content is skipped.

```markdown
### [Theme] Story Title
**Source:** Report #NNN — Company — Role
**S (Situation):** The context, in one line.
**T (Task):** What you were responsible for.
**A (Action):** What you did, specifically.
**R (Result):** What changed, with figures only if they are in cv.md.
**Reflection:** What you learned or would do differently.
**Best for questions about:** leadership, ambiguity, stakeholder conflict
```

## Stories

### [Cost Optimisation] AWS EC2 to Multi-Region Bare Metal Migration
**Source:** Report #028 — Carsales — Senior DevOps Engineer
**S (Situation):** Multi-region production workloads on AWS EC2 carried high recurring monthly compute spend across UK and US operations.
**T (Task):** Migrate production services off AWS EC2 onto bare metal with zero downtime and without degrading application responsiveness.
**A (Action):** Planned and executed a staged migration onto a 7-server bare metal multi-region fleet across UK and US data centres using Linux and Docker.
**R (Result):** Achieved zero downtime, reduced monthly AWS EC2 compute spend by ~70%, and delivered noticeably faster application response times.
**Reflection:** Measuring workload baselines before cutover keeps cost-driven migrations from trading away latency or reliability.
**Best for questions about:** cost optimisation, FinOps, migrations, zero-downtime delivery, architecture tradeoffs

### [IaC & Compliance] US Government Client AWS Terraform Enclave & CIS Review
**Source:** Report #028 — Carsales — Senior DevOps Engineer
**S (Situation):** A US government client needed a dedicated, hardened AWS environment for auth-proxy and audio-streaming services.
**T (Task):** Provision repeatable, auditable cloud infrastructure and satisfy client security sign-off criteria.
**A (Action):** Provisioned ECS Fargate, IAM, RDS, CloudWatch Container Insights, persistent volumes, and secrets handling with Terraform, then conducted a CIS benchmark hardening review.
**R (Result):** Passed client security sign-off and launched the enclave cleanly with codified infrastructure.
**Reflection:** Encoding least-privilege IAM and hardening controls directly in Terraform prevents configuration drift and speeds security reviews.
**Best for questions about:** Infrastructure as Code, Terraform, AWS, security hardening, compliance, government clients

### [Security] End-to-End Vulnerability Scanning Programme & Critical CVE Patching
**Source:** Report #028 — Carsales — Senior DevOps Engineer
**S (Situation):** Company and client production infrastructure needed consistent vulnerability visibility, weekly standards, and timely Linux patching.
**T (Task):** Own the vulnerability scanning programme across AWS and containers and remediate critical fleet vulnerabilities.
**A (Action):** Ran Trivy AWS and container scans with weekly standards and severity reporting to client security stakeholders, rolled out SecObserve, Prowler, and Gitleaks on rootless Podman/Flatcar, and patched the production Linux fleet for two critical root-access CVEs.
**R (Result):** Established repeatable weekly vulnerability reporting for client security stakeholders and closed two critical root-access CVEs across production hosts.
**Reflection:** Automating secret and CVE checks inside deployment hygiene reduces remediation fatigue more than periodic manual audits.
**Best for questions about:** DevSecOps, vulnerability management, Linux patching, stakeholder security reporting

### [CI/CD] Self-Hosted GitLab Cutover & Docker Build Bloat Cleanup
**Source:** Report #028 — Carsales — Senior DevOps Engineer
**S (Situation):** Engineering workflows needed unified CI/CD runners, formatting checks, backup mirroring, and leaner container images.
**T (Task):** Stand up self-hosted GitLab, move the team over cleanly in one maintenance window, and clean up bloated build pipelines.
**A (Action):** Deployed self-hosted GitLab with a Docker CI runner, GitHub backup mirror, and code-formatting push hooks, executed a single-window team cutover, and remediated Docker registry image bloat across 4 build pipelines.
**R (Result):** Completed the team-wide cutover in a single maintenance window and cleaned Docker image bloat across 4 build pipelines.
**Reflection:** Automated push hooks and early image hygiene compound across every future release without manual policing.
**Best for questions about:** CI/CD, GitLab, developer experience, migrations, configuration management

### [Reliability] Multi-Region Observability, Incident Response & PIRs
**Source:** Report #028 — Carsales — Senior DevOps Engineer
**S (Situation):** Production services spanned UK and US regions and experienced out-of-hours incidents and recurring disk-alert overrides.
**T (Task):** Strengthen observability, lead incident response, and implement automated safeguards to stop repeat failures.
**A (Action):** Deployed Prometheus, Grafana, and Alertmanager with RBAC and group alerting, rewrote legacy SSL/endpoint health monitors in zsh/Java, led out-of-hours incident response and multi-region PIRs, fixed disk-alert overrides, and built daily git-backed crontab backups.
**R (Result):** Delivered clearer alert ownership, faster incident triage, and versioned backup safeguards against repeat configuration failures.
**Reflection:** Alert fatigue drops faster when engineers fix root causes and automate recovery checks rather than tuning notifications alone.
**Best for questions about:** incident response, on-call, observability, Prometheus, Grafana, post-incident reviews

### [AI Infrastructure] Flatcar Linux & Rootless Podman Hosts for AI Coding Agents
**Source:** Report #028 — Carsales — Senior DevOps Engineer
**S (Situation):** Developers needed consistent, safe Linux environments for running AI/LLM coding agent workflows.
**T (Task):** Define production service standards and provision dedicated bare-metal infrastructure to isolate multi-developer agent workloads.
**A (Action):** Defined production service standards on Flatcar Linux with rootless Podman and provisioned dedicated bare-metal hosts for multi-developer AI/LLM coding agent workflows.
**R (Result):** Delivered standardised, isolated environments supporting team-wide AI/LLM coding agent workflows.
**Reflection:** Immutable, rootless infrastructure contains blast radius so teams can adopt AI coding agents without slowing iteration.
**Best for questions about:** AI-assisted engineering, container security, rootless Podman, Flatcar Linux, standardisation

### [Software Build & Leadership] Bespoke Android EMM Platform Replacing Third-Party MDM
**Source:** Report #029 — Saab Australia Pty Ltd — Software Engineer - Multiple Opportunities
**S (Situation):** The company depended on a third-party MDM provider across company devices with ongoing cost and limited flexibility.
**T (Task):** Build an in-house Android EMM replacement, oversee contractor delivery, and complete Google's approval process.
**A (Action):** Built a bespoke Android EMM platform on Google's Android Management API (zero-touch enrolment, kiosk mode, app/policy enforcement, remote reboot/factory reset) using Java, Caddy, and MySQL, managed a contractor developer across build and testing, and guided the app through Google approval.
**R (Result):** Replaced the third-party MDM provider across all company devices.
**Reflection:** Clear API contracts and acceptance criteria eliminate rework when managing contractor delivery under external platform approvals.
**Best for questions about:** software engineering, Java, leadership, contractor management, build vs buy, vendor replacement

### [Stakeholder Liaison] US Support Liaison, Jira Prioritisation & Automated Reporting
**Source:** Report #028 — Carsales — Senior DevOps Engineer
**S (Situation):** US-based support staff needed clear engineering prioritisation and visibility into device releases and stale upgrades.
**T (Task):** Serve as primary technical liaison, administer Jira and Google Workspace, and triage escalations systematically.
**A (Action):** Led weekly cross-functional meetings to prioritise the Jira backlog, built automated weekly device/release and stale-upgrade reports, triaged 100+ customer escalations, and administered Jira and Google Workspace.
**R (Result):** Triaged 100+ customer escalations with clearer cross-team prioritisation and reduced manual status reporting.
**Reflection:** Turning recurring status questions into automated weekly reports frees engineers from interrupt-driven chasing.
**Best for questions about:** stakeholder communication, customer mindset, cross-functional collaboration, Jira, escalation triage
