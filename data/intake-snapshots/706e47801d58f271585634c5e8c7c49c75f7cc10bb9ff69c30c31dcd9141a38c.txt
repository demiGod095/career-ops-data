Searching Jira and Gmail across their full date ranges now, then I'll pull out the facts in parts.

## Part 0: What I could see

**1. Sources searched:** both.
- **Jira:** one Atlassian site. I pulled every ticket assigned to you (496 issues) and read the full text and comments of about 70 key ones.
- **Email:** your work Gmail. I searched sent mail page by page and by keyword (migration, incident, RCA, post-incident review), searched for praise, and read about 15 threads in full.

**2. Date range:**
- **Jira:** earliest ticket 2021-02-15, latest 2026-12-10.
- **Email (inbox):** reaches back to at least 2021-05. I only looked at the first page of results that old, so it may go back further.
- **Email (sent):** earliest message I opened is from 2021-11. Latest is 2026-12-15.

**3. Gaps:**
- **Jira:** only tickets assigned to you. Tickets you reported or commented on but didn't own were left out. Confluence and the wiki were not searched.
- **Email:** I didn't page through every sent message. A large share is routine account-closure replies, which I skipped.
- **Not opened:** attachments and linked Google Docs, including the post-incident review documents themselves.
- **Not checked:** the shared-mailbox labels.
- **Thin records:** 2023 and early 2024 email is thin. Most 2024–2026 detail comes from Jira.

---

## Part 1 (2021 – 2023)

[1] EXPERIENCE | Software Engineer at a voice-AI assistive-technology company (product for people with sight loss); title unchanged since joining
    when: 2021-02 – 2026-12
    evidence: Jira profile title; first assigned tasks 2021-02
    confidence: high

[2] PROJECT | Built a self-hosted single sign-on platform (Keycloak) and connected it to the wiki, WordPress, Django and Java apps, and the handset code
    when: 2021-02 – 2021-06
    evidence: about 20 Jira tasks under an authentication-server epic
    confidence: high

[3] PROJECT | Moved the identity server's database to AWS RDS
    when: 2021-03
    evidence: Jira task, self-reported
    confidence: high

[4] SKILL | Evaluated AWS Cognito as an alternative identity provider; designed service-account (bot) identities
    when: 2021-02 – 2021-03
    evidence: Jira research tasks
    confidence: high

[5] PROJECT | Researched redundancy and clustering options for the identity server; chose docker-compose as the infrastructure-as-code approach
    when: 2021-02 – 2021-12
    evidence: Jira tasks + your closing comment
    confidence: high

[6] PROJECT | Internet-radio integration work: search handling, station filtering, XML-to-JSON conversion, URL-encoding fix
    when: 2021-02
    evidence: Jira tasks under a radio epic
    confidence: high

[7] PROJECT | Local development environment: containerised the load-balancer and user-data servers; wrote start/stop and upload scripts for the dialogue server
    when: 2021-03
    evidence: Jira epic + tasks
    confidence: high

[8] PROJECT | Android accessibility R&D: switching the screen reader on/off from code, overlays, gesture exclusion zones, blocking the status-bar swipe; built and studied an open-source screen reader
    when: 2021-05 – 2021-06
    evidence: Jira research epic
    confidence: high

[9] PROJECT | SSH hardening: investigated brute-force login prevention, then built, documented and rolled out port knocking on all servers
    when: 2021-07 – 2021-12
    evidence: 3 Jira tasks, self-reported
    confidence: high

[10] PROJECT | Investigated central SSH key management; added port knocking, SSH keys and renewed TLS certificates to the standard server template
    when: 2021-10 – 2021-12
    evidence: Jira tasks
    confidence: high

[11] PROJECT | Self-hosted GitLab: evaluation instance on AWS, then local install, groups, repo migration, a CI runner in Docker, backup mirror to GitHub, and a push hook that checks code formatting
    when: 2021-09 – 2021-12
    evidence: 7 Jira tasks
    confidence: high

[12] ACHIEVEMENT | Planned and ran the GitLab cut-over: announced the maintenance window to all developers, finished the same morning, published a repo URL-mapping sheet, then added backup access routes for network outages
    when: 2021-11
    evidence: sent migration announcement + follow-up emails
    confidence: high

[13] EXPERIENCE | Company WordPress sites: investigated and fixed a site compromise, set up backups, fixed disk and sharing bugs, added captcha/honeypot, moved tracking tags
    when: 2021-04 – 2021-08
    evidence: Jira tasks
    confidence: high

[14] PROJECT | Wrote a script that creates smart-speaker test-user accounts for a client project
    when: 2021-10
    evidence: Jira task; colleague's comment confirms you built it
    confidence: high

[15] PROJECT | Office network: installed a new access point and replaced the consumer router with an edge router
    when: 2021-06 – 2021-07
    evidence: Jira tasks
    confidence: high

[16] EXPERIENCE | Handset fleet support: fixed devices stuck at startup using scripts; documented an accessibility-loss fix and a post-activation test procedure
    when: 2021-06 – 2021-07
    evidence: Jira tasks
    confidence: high

[17] PROJECT | Search-server (Solr) upkeep: automated temp-file cleanup, upgraded the machine, handed over ownership
    when: 2021-07 – 2021-10
    evidence: Jira tasks
    confidence: high

[18] PROJECT | Speech-recognition (Kaldi) support: set up S3 storage and access profiles for test audio
    when: 2021-07
    evidence: Jira task
    confidence: medium

[19] PROJECT | Server monitoring: wrote the specification (machines, services, alerts), added error-cleared detection and consecutive-error counting, added missing servers and an email reader
    when: 2022-03 – 2022-10
    evidence: Jira tasks under a monitoring story
    confidence: high

[20] PROJECT | Rebuilt a client's book-catalogue search index (Solr) on company infrastructure, with SFTP scripts that sync changes; in production 2022-06; later added schema fields and ran full rebuilds
    when: 2022-04 – 2022-12
    evidence: Jira task + 2022-12 email threads
    confidence: high

[21] EXPERIENCE | Delivered source code to a client's git server at the end of every two-sprint cycle, plus one-off deliveries
    when: 2022-05 – 2026-07
    evidence: about 40 recurring Jira tasks
    confidence: high

[22] PROJECT | Set up a mailbox that turns client emails into Jira tickets; pointed out the risk that anyone could create tickets because Jira can't filter by subject
    when: 2022-09
    evidence: Jira task + your comments
    confidence: high

[23] PROJECT | Built a Jira automation rule that creates a recurring monthly maintenance task
    when: 2022-05
    evidence: Jira task + your comment
    confidence: high

[24] EXPERIENCE | Jira and Google Workspace admin: onboarding, offboarding, exit checklists, account transfers, permissions, groups
    when: 2021 – 2026
    evidence: about 25 Jira tasks
    confidence: high

[25] SKILL | Email authentication: set up SPF, DKIM and DMARC and verified domains for helpdesk, CRM, marketing and accounting tools across several company domains
    when: 2022-04 – 2026-12
    evidence: about 15 Jira tasks
    confidence: high

[26] PROJECT | Helped connect UK and US helpdesks to Jira using dedicated integration accounts
    when: 2022-07 – 2022-09
    evidence: Jira tickets; much of the setup was done by others
    confidence: medium

[27] PROJECT | Android device management (company MDM product): researched zero-touch enrolment, device-policy provisioning, kiosk mode, app-policy JSON, runtime-permission policy and configuration management
    when: 2022-11 – 2023-05
    evidence: 7 Jira research tasks
    confidence: high

[28] ACHIEVEMENT | MDM product: led a contractor's development work, made the demo videos, took the app through Google's approval, set up the Samsung Knox account
    when: 2022 – 2023
    evidence: your own 2026-12 email summary; Jira video task 2023-01
    confidence: medium (stated by you)

[29] PROJECT | Set up daily backups for a client feedback server, and backups for the company website so restores are never more than 7 days old
    when: 2022-10 – 2023-03
    evidence: Jira tasks
    confidence: high

[30] PROJECT | Built a region-neutral file server for user guides and handset releases; recommended Let's Encrypt with Caddy instead of the old web server
    when: 2022-12 – 2023-03
    evidence: Jira task + your comments
    confidence: high

[31] PROJECT | Launched new US and UK WordPress shop sites
    when: 2022-04
    evidence: sent status email
    confidence: high

[32] EXPERIENCE | First response when the main UK content server didn't come back after a datacentre power outage; diagnosed and escalated
    when: 2022-12
    evidence: sent email
    confidence: medium

[33] PROJECT | Extended the AWS control scripts so machine images (AMIs) are copied automatically to target regions for production services
    when: 2023-05
    evidence: Jira task
    confidence: high

[34] PROJECT | Improved how dialogue servers sync content at startup (parallel syncing instead of one server at a time)
    when: 2023-05 – 2023-06
    evidence: Jira task
    confidence: medium (assigned and closed; how much you implemented is not recorded)

[35] PROJECT | Put the content server's Docker configs under version control; backed up the file server and the Docker-hosted wiki
    when: 2023-03 – 2023-05
    evidence: Jira tasks
    confidence: high

[36] PROJECT | Before a server migration, audited the legacy EU server's cron jobs and services
    when: 2023-06 – 2024-08
    evidence: Jira review task
    confidence: medium

[37] PROJECT | Set up a VPN so the office smart-speaker test rig appears to be in the US
    when: 2023-12
    evidence: Jira task closed by the PM
    confidence: high

[38] PROJECT | Fixed four weather-forecast query bugs in the dialogue system (time of day, weekday, date, period)
    when: 2023-09
    evidence: 4 Jira bugs
    confidence: high

## Part 2 (2024 – 2026)

[39] PROJECT | Containerised a client's smart-speaker webhook service: wrote the Docker config, deployed it to a test host, and agreed which jobs the host runs vs. the container (certificate checks, log rotation)
    when: 2024-06 – 2024-07
    evidence: Jira infrastructure-scaling task + your comments
    confidence: high

[40] PROJECT | Containerised the audio streaming server; agreed with the developer which folders must persist; wrote a script to update running containers
    when: 2024-06
    evidence: Jira streaming-scaling task + your comments
    confidence: high

[41] PROJECT | First pass at containerising dialogue servers for the client project; the developer environment was running on it
    when: 2024-05 – 2024-07
    evidence: Jira dialogue-scaling task + your status comment
    confidence: high

[42] PROJECT | Auth proxy: exposed the events directory outside the container, then rebuilt and redeployed the auth proxy and webhook within a day
    when: 2024-07
    evidence: Jira task + comments
    confidence: high

[43] ACHIEVEMENT | A senior developer assigned you the auth-proxy fix because you'd do it faster than he would, then thanked you when it was done
    when: 2024-07
    evidence: Jira ticket description and comments
    confidence: high

[44] PROJECT | Changed the container log pipeline to write 5 MB files, which the developer had asked for
    when: 2024-09
    evidence: Jira log-storage task + comments
    confidence: high

[45] PROJECT | Changed the load-balancer servers to prefer Docker-hosted dialogue servers over AWS VMs; tested with the CTO
    when: 2024-07
    evidence: Jira task, self-reported
    confidence: high

[46] ACHIEVEMENT | Fixed a database connection-exhaustion incident on dialogue servers: raised MySQL max connections from 151 to 1000 live, with no restart; the problem didn't come back
    when: 2024-09 – 2024-11
    evidence: Jira bug + comments, including the developer's follow-up
    confidence: high

[47] EXPERIENCE | Cleanup after a file-share (NFS) failure: duplicate user accounts, and a fix so the account counter survives a server restart
    when: 2024-08 – 2024-09
    evidence: 2 Jira tickets
    confidence: medium (fix details not recorded)

[48] PROJECT | Set up an automated weekly email of device and release data for the US support team
    when: 2024-09
    evidence: Jira task + your closing comment
    confidence: high

[49] PROJECT | Moved the UK website off a managed static WordPress host to self-hosting: planned it, rebuilt staging, cut over DNS, added redirects; site was live the same day; found a Docker version mismatch that was breaking forms
    when: 2024-10 – 2024-12
    evidence: Jira project-plan ticket + comment thread
    confidence: high

[50] PROJECT | UK smart-speaker hub: set up a MySQL instance and a Docker host with a Caddy reverse proxy and a database bridge; wrote setup procedures
    when: 2024-11 – 2025-01
    evidence: 2 Jira tasks
    confidence: high

[51] PROJECT | Moved two more services into Docker, with a new logical database on RDS and Caddy/compose config updates
    when: 2024-12 – 2025-01
    evidence: Jira tasks
    confidence: high

[52] PROJECT | Rewrote the old monitoring script in zsh/Java (checks SSL certificates, HTTPS endpoints and dialogue response times); added a curl-based way to push error reports into Grafana so slow scripts no longer break the monitor
    when: 2024-12 – 2025-03
    evidence: 2 Jira tasks, self-reported
    confidence: high

[53] PROJECT | Built one AWS machine image that can run any dialogue-server Docker image
    when: 2024-12 – 2026-06
    evidence: Jira task
    confidence: high

[54] ACHIEVEMENT | Moved all hosts to auto-renewing Let's Encrypt certificates, retiring the paid annual wildcard certificates
    when: 2024-06
    evidence: sent email reply
    confidence: high

[55] EXPERIENCE | Wrote the post-incident review for a US service outage and shared it with the country manager
    when: 2024-11
    evidence: sent email
    confidence: high

[56] PROJECT | Migrated the main UK content server to a new host; announced it to all staff with times for each region; scheduled outside UK business hours
    when: 2025-03
    evidence: sent announcement emails
    confidence: high

[57] WORK_STYLE | Led the cleanup of developers' AWS hosts: shut down instances after taking final backup images; argued for running cron jobs on one central log host
    when: 2025-01 – 2025-02
    evidence: multi-party email thread
    confidence: high

[58] PROJECT | Reworked the email-to-handset gateway for the new database: fixed a third-party app registration for RDS users; confirmed emails reach handsets in about 20 minutes
    when: 2025-04 – 2025-05
    evidence: Jira task + your comments
    confidence: high

[59] PROJECT | Set up AWS failover capacity: the control scripts keep 50 free user slots for two production services
    when: 2025-04 – 2026-02
    evidence: Jira task + your closing comment
    confidence: high

[60] PROJECT | Wrote Terraform to move the auth proxy and streamer into a client's AWS account (ECS Fargate): log groups, IAM roles, Container Insights, persistent volumes, RDS, secrets handling; pushed weekly to the client's repo; tests passed and work was signed off
    when: 2025-06 – 2026-01
    evidence: 3 Jira tasks + your progress comments
    confidence: high

[61] SKILL | Security hardening review: checked how the CIS benchmark applies to Fargate containers; named container- and RDS-hardening steps
    when: 2025-07
    evidence: Jira comment
    confidence: high

[62] SKILL | Learned Terraform and ECS Fargate on the job and delivered the migration code
    when: 2025-06 – 2025-07
    evidence: Jira daily progress notes
    confidence: high

[63] PROJECT | Moved the UK streamer off an overloaded content server (load average about 11) onto a larger Docker server
    when: 2025-07 – 2025-09
    evidence: Jira task + your comment
    confidence: high

[64] PROJECT | Post-incident actions: found why no early disk warning fired (hostname-based overrides broke after a server move; thresholds were sized for small hosts); added the support phone number to critical alerts; moved misplaced data
    when: 2025-08 – 2025-10
    evidence: 3 Jira PIR tasks + your comments
    confidence: high

[65] PROJECT | Moved a user-onboarding service from AWS to Docker
    when: 2025-09 – 2025-12
    evidence: Jira task, closed by your manager
    confidence: medium

[66] PROJECT | Set up a staging server
    when: 2025-10
    evidence: Jira task
    confidence: medium (no detail recorded)

[67] PROJECT | Automated a weekly "stale upgrades" report (devices more than 7 days behind) for US support; the US support lead thanked you
    when: 2025-09
    evidence: sent email + reply
    confidence: high

[68] PROJECT | Documented the handset over-the-air upgrade process so it can be automated
    when: 2025-11 – 2026-07
    evidence: Jira task, deployed
    confidence: high

[69] PROJECT | Server performance monitoring, stage 1: Prometheus, Grafana and Alertmanager, with access control and alerts sent to groups
    when: 2026-03
    evidence: Jira task
    confidence: high

[70] PROJECT | After all crontabs on a production server were wiped by mistake, built a daily crontab backup to git and documented it on the wiki
    when: 2026-10
    evidence: Jira task + your comments
    confidence: high

[71] PROJECT | Deployed a shared kanban app (with Redis) on a Flatcar Linux host for the AI-coding work; documented adding new services
    when: 2026-10
    evidence: Jira task + wiki doc
    confidence: high

[72] PROJECT | Cleaned up the Docker registries and fixed the build scripts in 4 repos so old date-tagged images stop piling up; announced it to developers
    when: 2026-11
    evidence: sent emails
    confidence: high

[73] PROJECT | Ran a Trivy misconfiguration scan of a whole AWS region and sorted the findings by severity for the project manager
    when: 2026-11
    evidence: sent email
    confidence: high

[74] PROJECT | Wrote a standard for running services on Flatcar hosts: rootless Podman, plus a weekly Trivy client/server scan design
    when: 2026-12
    evidence: sent email thread
    confidence: high

[75] ACHIEVEMENT | Wrote and sent the incident report for a UK hosting outage (timeline, affected services, about 50% of active users impacted); the country manager praised it as good and timely
    when: 2026-09
    evidence: sent email + reply
    confidence: high

[76] ACHIEVEMENT | Led the move of dialogue servers and most dev/test environments from EC2 to company Docker hosts; about 70% lower monthly EC2 spend from the mid-2024 peak, about US$12k/yr net saving
    when: 2024 – 2026
    evidence: your own summary email, 2026-12
    confidence: medium (your own figures, not checked against billing)

## Part 3 (Ongoing responsibilities and skills)

[77] ACHIEVEMENT | Patched affected servers quickly for two newly disclosed root-access Linux vulnerabilities
    when: 2026
    evidence: your own summary email, 2026-12
    confidence: medium (your own statement; no tickets found)

[78] EXPERIENCE | Took over sysadmin duties from the CTO; went from supporting infrastructure to running it day to day
    when: 2024 – 2026
    evidence: your own summary email; Jira ownership of infrastructure epics from 2025
    confidence: medium

[79] EXPERIENCE | Production incident response, including out-of-hours fixes such as restarting unresponsive dialogue servers and diagnosing monitoring failures
    when: 2024 – 2026
    evidence: sent replies to incident-alert emails, 2025-08 and 2026-09
    confidence: high

[80] WORK_STYLE | Main technical contact for the US support team: build tools for them and explain technical detail in plain terms
    when: 2024 – 2026
    evidence: Jira access and report tasks; stale-upgrade report thread; your own summary email
    confidence: medium

[81] EXPERIENCE | Handled about 30 remote handset upgrade requests for UK and US users during a fleet-wide upgrade programme
    when: 2025-05 – 2026-07
    evidence: Jira support tickets
    confidence: high

[82] EXPERIENCE | Triaged and fixed more than 100 customer support escalations: activation failures, contact and profile transfers between devices, third-party app errors, messaging bugs
    when: 2021 – 2026
    evidence: Jira support project tickets
    confidence: high

[83] EXPERIENCE | Processed account closures and service removals with a UK mobile-carrier partner and the UK support desk
    when: 2022 – 2025
    evidence: many short sent-email replies
    confidence: high

[84] EXPERIENCE | Vendor and billing upkeep: hosting renewals, domain renewals, cancelling unused cloud accounts, checking certificate-renewal notices against DNS
    when: 2022 – 2025
    evidence: sent emails
    confidence: high

[85] PROJECT | Sourcing an extra dedicated server for the team's AI agent "factory" rollout
    when: 2026-11 – ongoing
    evidence: Jira task, in progress
    confidence: high

[86] PROJECT | Upgraded PHP on the website hosting environment, including a critical security release
    when: 2026-08 – 2026-10
    evidence: 2 Jira tasks
    confidence: medium (unclear who applied the final update)

[87] PROJECT | Secondary Docker registry for resilience
    when: 2025-04 – ongoing
    evidence: Jira task, in progress
    confidence: medium

[88] WORK_STYLE | Technical liaison with a US government client: invited to their user-story sessions, wrote up technical calls, gave input on hosting-cost discussions
    when: 2025-09 – 2025-12
    evidence: email threads; Jira comment quoting your call summary
    confidence: medium

[89] WORK_STYLE | Documents systems on the internal wiki (port knocking, crontab backups, container host services)
    when: 2021 – 2026
    evidence: Jira comments linking wiki pages
    confidence: high

[90] WORK_STYLE | Pins down requirements before building (e.g. which logs, who gets access, how long to keep them)
    when: 2024-09
    evidence: Jira comment thread
    confidence: high

[91] WORK_STYLE | Sends advance notice to all staff before migrations, with impact and times for each region, and follow-ups after
    when: 2021 – 2026
    evidence: GitLab and content-server migration emails; registry cleanup email
    confidence: high

[92] SKILL | Linux server administration across a mixed AWS and bare-metal fleet in the UK, US and AU
    when: 2021 – 2026
    evidence: Jira infrastructure tickets throughout
    confidence: high

[93] SKILL | Containers: Docker, docker-compose, Podman (rootless), Caddy, Flatcar Linux, private Docker registries
    when: 2021 – 2026
    evidence: Jira tasks + emails
    confidence: high

[94] SKILL | AWS: EC2, AMIs, RDS, S3, Route 53 health checks, ECS Fargate, IAM, CloudWatch
    when: 2021 – 2026
    evidence: Jira tasks
    confidence: high

[95] SKILL | Infrastructure as code: Terraform
    when: 2025 – 2026
    evidence: Jira migration tasks
    confidence: high

[96] SKILL | Monitoring and alerting: Grafana, Prometheus, Alertmanager, custom health-check scripts
    when: 2022 – 2026
    evidence: Jira tasks
    confidence: high

[97] SKILL | Security: Trivy, Let's Encrypt automation, SSH hardening, CIS-style hardening review, SPF/DKIM/DMARC
    when: 2021 – 2026
    evidence: Jira + emails
    confidence: high

[98] SKILL | Scripting and languages: bash/zsh, Java, SQL (MySQL)
    when: 2021 – 2026
    evidence: Jira tasks (monitoring rewrite, DB tuning)
    confidence: medium (Java depth unclear)

[99] SKILL | Identity: Keycloak, OpenID Connect, SSO for web apps
    when: 2021
    evidence: Jira authentication epic
    confidence: high

[100] SKILL | Search: Apache Solr schema, indexing and sync
    when: 2021 – 2023
    evidence: Jira + emails
    confidence: high

[101] SKILL | Android: accessibility services, the Android Management API / device policy, ADB-based device fixes
    when: 2021 – 2023
    evidence: Jira research tasks
    confidence: high

[102] SKILL | DNS and domain management across multiple company domains (Route 53, zone files)
    when: 2021 – 2026
    evidence: Jira tasks
    confidence: high

[103] SKILL | Admin of Jira, Google Workspace, helpdesk integrations and WordPress
    when: 2021 – 2026
    evidence: Jira tasks
    confidence: high

---

## Unknown

- **2023 and early 2024:** few sent emails turned up for this period. The record is mostly small Jira tasks, so bigger projects from then may be missing.
- **Outcomes with no numbers:** port knocking, GitLab, the monitoring rewrite, Prometheus, and the containerisation (apart from your own EC2 figure).
- **Post-incident review documents:** the Google Docs (2024-11, 2025-08) weren't opened. Root causes beyond the Jira comments are unknown.
- **Unclear ownership:** content-sync improvement, staging server, moving the onboarding service to Docker, the PHP update.
- **Not in Jira:** the client hosting-cost work and the Beach MDM approval. Both rest mostly on email or your own summary.
- **Not checked:** Confluence/wiki pages, and tickets you reported but weren't assigned.

## Questions

1. Can billing data back up the EC2 saving (about 70%, about US$12k/yr), and over what period?
2. How many servers, containers or users run on the Docker platform you built?
3. Did the Google approval for the MDM product succeed? Roughly how many devices use it?
4. After the port-knocking rollout, did SSH brute-force attempts or alert noise drop measurably?
5. What were the root causes and fixes in the 2024-11 US-outage review you wrote?
6. For the Terraform migration, how many services or environments are now in the client's AWS? Is it in production?
7. Did the monitoring rewrite or Prometheus cut false alerts or detection time? By how much?
8. Have you mentored anyone or led contractors (beyond the MDM work)? Who and when, in general terms?

## Patterns (my interpretation)

Your strongest thread is turning legacy, hand-run infrastructure into reproducible, monitored, containerised systems. That runs from SSO and self-hosted GitLab (2021), through monitoring and backups (2022–23), Docker migration of the voice platform (2024–25) and Terraform/Fargate delivery to a client (2025–26), to Flatcar and Trivy standards (2026). Alongside it you've kept a steady security focus (SSH hardening, certificate automation, email authentication, vulnerability scanning). You've also handled incident response and post-incident fixes, and acted as the bridge between engineering and non-technical support teams across three regions. Overall it reads as a gradual shift from software engineer to infrastructure/DevOps lead.

END OF EXPORT
