# Shreyas Walvekar

**Email:** me@shreyas.au | **Phone:** 0423059571 | **Location:** Melbourne, VIC, Australia | **LinkedIn:** https://www.linkedin.com/in/shreyasw/

## Summary

DevOps Engineer with 5+ years managing Linux servers, production systems, and cloud platforms. Skilled in bare metal migrations, AWS, Docker, Terraform, Prometheus/Grafana, security hardening, and self-hosted infrastructure. Proven track record reducing costs, improving reliability, and operating systems end-to-end. Master of IT (Distributed Computing), University of Melbourne. Eligible for Australian Government NV1 security clearance.

## Experience

### RealThing AI — Melbourne, VIC
**Software Engineer (Cloud Infrastructure & DevOps)**
Jan 2021 - Present

- Migrated company workloads from AWS EC2 to a 7-server bare metal multi-region fleet across UK and US data centres; achieved zero downtime, reduced monthly AWS EC2 compute spend by ~70%, and delivered noticeably faster application response times (Linux, Docker).
- Replaced a third-party MDM provider by building a bespoke Android EMM platform on Google's Android Management API (zero-touch enrolment, kiosk mode, app/policy enforcement, remote reboot/factory reset across all company devices); managed a contractor developer across build and testing and took the app through Google's approval process (Java, Caddy, MySQL).
- Provisioned a US government client's AWS environment with Terraform (ECS Fargate, IAM, RDS, CloudWatch Container Insights, persistent volumes, secrets handling) for auth-proxy and audio-streaming services; conducted a CIS benchmark hardening review and achieved client sign-off.
- Owned end-to-end vulnerability scanning programme across company and client infrastructure (Trivy AWS and container scans, weekly scan standards, severity reporting to client security stakeholders; rolling out SecObserve, Prowler, and Gitleaks on rootless Podman/Flatcar); patched production Linux fleet for two critical root-access CVEs.
- Defined production service standards on Flatcar Linux with rootless Podman and provisioned dedicated bare-metal infrastructure to run multi-developer AI/LLM coding agent workflows.
- Deployed self-hosted GitLab (Docker CI runner, GitHub backup mirror, code-formatting push hooks), completed team-wide cutover in a single maintenance window, and remediated Docker registry image bloat across 4 build pipelines.
- Deployed Prometheus, Grafana, and Alertmanager with RBAC and group alerting; rewrote legacy SSL/endpoint health monitors (zsh/Java) feeding Grafana.
- Diagnosed and resolved production incidents (including out-of-hours response), authored multi-region post-incident reviews, fixed disk-alert overrides, and built daily git-backed crontab backups to prevent recurrence.
- Built AWS regional AMI copy automation and failover capacity scripts maintaining 50 warm user slots across two production services.
- Sole owner of company DNS records; rolled out SPF, DKIM, and DMARC across multiple company domains for Google Workspace, helpdesk, CRM, marketing, and accounting platforms.
- Automated SSL certificate renewal and SSH key management centrally (Certbot, Let's Encrypt), retiring paid annual wildcard certificates across all production hosts.
- Hardened remote servers with port knocking and internal services with SSO (IPtables, Fwknop, Keycloak).
- Managed incremental backups across all production servers (rdiff-backup) and systems handling sensitive user data (contacts, SMS, logs), performing live data recoveries and enforcing access controls and data integrity.
- Led containerisation of company services with load testing and autoscaling (GitLab CI/CD, Docker Compose) and produced technical documentation covering server build guides, setup procedures, and incident response.
- Primary technical liaison to US-based support staff; led weekly cross-functional meetings to prioritise Jira backlog, built automated weekly device/release and stale-upgrade reports, triaged 100+ customer escalations, and administered Jira and Google Workspace.

### Netwin Infosolutions — Nashik, India
**Software Developer**
Jun 2017 - Nov 2017

- Improved computation responsiveness using serverless architecture (AWS Lambda).
- Assisted deployment and maintenance of Linux servers hosting client web applications.
- Built and maintained lighting and HVAC automation using presence detection (OpenCV, PIR Sensors).

### R2 Robotronics — New Delhi, India
**Software Developer - Internship**
Jun 2016 - May 2017

- Designed and implemented connected flight computer interface to pilot drones (Arduino, Raspberry Pi).
- Built cloud API backend for drone waypoint generation and flight tracking (PHP, Maps API).

## Projects

- **Local Solar EV Charging & OCPP 1.6 Proxy (Python):** Built a custom Python OCPP 1.6 WebSocket proxy (Home Assistant add-on) intercepting vendor-specific OCPP `DataTransfer` meter messages and publishing grid current over persistent MQTT (with LWT availability) to drive 100% local dynamic excess-solar EV charging (7–32 A) and time-of-use tariff tracking with zero cloud dependency.
- **Self-Hosted Multi-Node Homelab Infrastructure:** Operate 25+ containerized services across Proxmox VE (Linux VMs, LXC, nightly zstd `vzdump`), virtualized OPNsense (802.1Q VLANs, WireGuard VPN, Unbound DoT/DNSBL, `os-git-backup`), Oracle Cloud ARM64 VM, Cloudflare Tunnels, custom Python Cloudflare DDNS (`systemd` timers), and isolated multi-user Linux environments for AI/LLM coding agents.

## Technical Skills

- **Virtualisation & Containers:** Proxmox VE, Oracle VirtualBox, Docker, Docker Compose, Podman (rootless), LXC
- **Operating Systems:** Linux (Debian, Ubuntu, Alpine, Flatcar Linux, systemd), Windows Server
- **Networking & Web:** HTTP/HTTPS, TCP/IP, DNS management, VLANs, Unbound DNS, OPNsense firewall/router, OpenWrt, WireGuard, IPtables, Cloudflare, Cloudflare Tunnels, Route53, Caddy, reverse proxy
- **Observability:** Prometheus, Grafana, Alertmanager, Beszel, Gotify
- **Backup & Data:** rdiff-backup, UrBackup, MySQL
- **DevOps & Platforms:** GitLab CI/CD, Self-hosted GitLab, Terraform Infrastructure as Code, Android Management API, AI/LLM coding agent workflows, Jira Administration, Google Workspace Admin
- **Security:** Certbot SSL, Let's Encrypt, Keycloak (SSO/OIDC), Fwknop SSH, Trivy, Prowler, Gitleaks, SecObserve, CIS Benchmark hardening, SPF/DKIM/DMARC
- **Cloud:** AWS (EC2, VPC, ECS, ECS Fargate, RDS, S3, Lambda, IAM, CloudWatch, AMIs, Cost Explorer), Oracle, GCP (APIs)
- **Programming & Protocols:** Java, Python, C/C++, C#, Bash, Shell scripting, MQTT, WebSockets

## Volunteer and Extra-Curricular Activity

### The University of Melbourne — Melbourne, VIC
**Graduate Programming Tutor and Freelance Developer**
Feb 2018 - Jan 2021

- Tutored 20+ postgraduate students in Java, Python, C#, and web development via pair programming.
- Freelance: deployed Django inventory app, dockerized C# transaction system, and built distributed e-commerce backend on AWS (DynamoDB, Lambda).

### Vellore Institute of Technology — Chennai, India
**Electronics Team Leader — Formula SAE Student Racing Team**
Jul 2015 - May 2017

- Led electronics sub-team for a student Formula SAE race car — wiring harness, sensors, and embedded control systems.
- Coordinated with mechanical and software teams to meet competition deadlines for Formula SAE Australasia.

## Education

### The University of Melbourne — Melbourne, VIC
**Master of Information Technology (Specialization in Distributed Computing)**
Feb 2018 - Jan 2020

- Thesis: Walkability analysis — parallelised walkability index calculations on Spartan HPC cluster; built API and mapping frontend for public health data (PHP, JavaScript, Charts API).

### Vellore Institute of Technology — Chennai, India
**Bachelor of Technology in Computer Science and Engineering**
Jun 2013 - May 2017

- Capstone Project: Secure Home Automation — IoT sensors, embedded controller, and cloud-connected API backend.

## Interests

- Self-Hosting, Home Automation, and Energy Management.
- Building Embedded systems with Arduino and Raspberry Pi.
- Bushwalking, Cycling.
