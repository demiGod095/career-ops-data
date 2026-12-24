## Part 0: What I can see

1. **Access:** Past local chat history only (no cross-session memory store; only global `caveman` rule in [AGENTS.md](file:///home/homebot/.gemini/config/plugins/caveman/rules/AGENTS.md) loads automatically). Per your request, the `career-ops` chat (`bbe6b3d7`) and all `career-ops` files/outputs are excluded.
2. **Period:** 5 days of direct chats, `2026-12-10` to `2026-12-15` UTC (`2026-12-11` to `2026-12-15` AEDT). Older dates (`2021-11` to `2026-12-09`) come only from homelab docs, configs, and host logs inspected inside those two chats.
3. **Limits:**
   - Only 2 local `homebot@scooby` chats included:
     - *Consolidating Remote Sessions And Control* (`acfe7295`, `2026-12-10`–`15`)
     - *Repository Overview and Contents* (`add3b339`, `homelab`, `2026-12-12`–`15`)
   - Excluded: `career-ops` chat (`bbe6b3d7`) and any `career-ops` terminal snippets seen on `stoick`.
   - Inaccessible: deleted earlier `scooby` chats (`078ae36a` "Home Assistant Server Migration Context", `56e398cf`), the 3 chats on `stoick` (`c5d023fb` "Homelab Agent", `582db1f3`, `6d80db0b`), `workbot@scooby` Claude Code chats, and Google Cloud Remote Agent chats.
   - Coverage is heavily weighted toward homelab infrastructure, Home Assistant/EV/solar engineering, multi-device AI tooling, and work style; almost nothing on education, formal job history, or career targets.

---

## Part 1

[1] IDENTITY | First name is Shreyas; uses Linux username `srw` on personal hosts (`stoick`, `scooby`, `ha`, `fred`, `yoga-s730`) and Windows username `shreyas` (`shreyas-tpE14`).
    when: 2026-12
    evidence: remote-sessions chat (acfe7295) PowerShell/SSH outputs; homelab chat (add3b339) [SCOOBY.md](file:///home/homebot/homelab/SCOOBY.md) and [INVENTORY.md](file:///home/homebot/homelab/home-assistant/INVENTORY.md)
    confidence: high

[2] IDENTITY | Located in Australia in `Australia/Melbourne` timezone (`+11:00` AEDT, currency `AUD`, NTP `au.pool.ntp.org` / `time.damo.au`, electricity retailer AGL).
    when: 2026-12
    evidence: homelab chat (add3b339) host timestamps, Proxmox/OPNsense configs, and [INVENTORY.md](file:///home/homebot/homelab/home-assistant/INVENTORY.md)
    confidence: high

[3] IDENTITY | Owns personal domain `shreyas.au` (used for 20+ self-hosted services and DDNS) and also references `shreyas.id.au` (`gp.shreyas.id.au`).
    when: 2026-12
    evidence: remote-sessions chat (acfe7295) `stoick` SSH config; homelab chat (add3b339) [SERVICES_TREE.md](file:///home/homebot/homelab/SERVICES_TREE.md)
    confidence: high

[4] IDENTITY | Personal Google/service email is `shreyas.whis@gmail.com` (Google AI Pro subscriber; also uses plus-addressing `shreyas.whis+tuya@gmail.com`).
    when: 2026-12
    evidence: remote-sessions chat (acfe7295) `agy` CLI banner; homelab chat (add3b339) Proxmox, Beszel, GoodWe SEMS, and Tuya configs
    confidence: high

[5] IDENTITY | Separates human admin (`srw`), homelab AI agents (`homebot`), and work AI agents (`workbot`) into isolated Linux users on `scooby`.
    when: 2026-12
    evidence: remote-sessions chat (acfe7295) and homelab chat (add3b339) via [SCOOBY.md](file:///home/homebot/homelab/SCOOBY.md)
    confidence: high

[6] IDENTITY | Shares home with partner/household member Shefali (separate bedside lights and smart heaters; shared bedroom wake-up automation).
    when: 2026-12
    evidence: homelab chat (add3b339) [INVENTORY.md](file:///home/homebot/homelab/home-assistant/INVENTORY.md) and user phrasing ("if we turn them on manually afterwards")
    confidence: medium

[7] IDENTITY | Has a friend whose house hosts an offsite Raspberry Pi 3 WireGuard peer (`daphne`).
    when: 2026-12
    evidence: homelab chat (add3b339) [AGENTS.md](file:///home/homebot/homelab/AGENTS.md)
    confidence: high

[8] EXPERIENCE | Work infrastructure touches Linux, AWS, Docker, GitLab, Grafana, Keycloak, Apache Solr, MediaWiki, and Kaldi speech-recognition servers.
    when: 2026-12
    evidence: remote-sessions chat (acfe7295) work SSH host aliases on `stoick` and copied work SSH config on `workbot@scooby`
    confidence: medium

[9] EXPERIENCE | Active work engineering streams include server operations, monitoring, vulnerability scanning, and internal AI agent skills.
    when: 2026-12
    evidence: remote-sessions chat (acfe7295) user-pasted `hc ls --all` showing `workbot@scooby` Claude Code sessions `rt-skills`, `servers`, `monitoring`, `vuln-scanning`
    confidence: medium

[10] EXPERIENCE | Uses a Windows + WSL work laptop (`shreyas-tpE14`) running Docker Desktop and `herdr-core` connected to `workbot@scooby`.
    when: 2026-12
    evidence: remote-sessions chat (acfe7295) PowerShell, WSL, and `HKCU:\...\Run` outputs pasted by user
    confidence: high

[11] PROJECT | Homelab repo (`/home/homebot/homelab`): local Git repo documenting a 9-node homelab with [AGENTS.md](file:///home/homebot/homelab/AGENTS.md) safety guardrails, [SCOOBY.md](file:///home/homebot/homelab/SCOOBY.md), [SERVICES_TREE.md](file:///home/homebot/homelab/SERVICES_TREE.md), `PROXMOX.md`, `OPNSENSE.md`, `TODO.md` downtime runbooks, non-secret Proxmox config mirrors, and live Home Assistant YAML/add-on code.
    when: 2026-11-27 to 2026-12-15
    evidence: homelab chat (add3b339), expanded and updated with assistant help
    confidence: high

[12] PROJECT | Proxmox VE virtualization host (`home-ve.shreyas.au`): runs Proxmox VE `8.4.14` on a fanless 4-port Intel N100 (`I226-V` 2.5GbE, 15.5 GiB RAM, 256 GB NVMe + 2 TB 2.5" SATA HDD) with PCIe VFIO NIC passthrough (`03:00.0`, `04:00.0`) to OPNsense VM `100` (8 GiB) and VLAN-trunked HAOS VM `101` (4 GiB).
    when: 2023-11 to 2026-12
    evidence: homelab chat (add3b339) live Proxmox audit
    confidence: high

[13] PROJECT | Proxmox reliability, backup, storage, and thermal remediation (with assistant): configured nightly `01:30` zstd `vzdump` backups for VM `101` (`7d/4w/3m` retention), reclaimed ~5.35 GiB from stale LVM-thin snapshot and 2,834 MB from 8 obsolete kernels, got `54°C` 24/7 HDD into standby (`udev`/`hdparm`/`smartd`), routed Postfix/PVE alerts to Gotify, deployed `n100-power-tuning.service` (`EPP=balance_power`, SATA DIPM), and diagnosed a `6.8.12-17-pve` `smaps_account` kernel oops causing phantom load `4.31`.
    when: 2026-12-13 to 2026-12-15
    evidence: homelab chat (add3b339) steps 380–874, 1025–1074, 1240–1246
    confidence: high

[14] PROJECT | OPNsense virtualized router/firewall (`home-opnsense.shreyas.au`): runs OPNsense `24.7.12_4` (FreeBSD 14.1) on Proxmox VM `100` with 802.1Q VLANs (LAN `192.168.1.x`, IoT `vlan0.20`, legacy Office `vlan0.30`), IPv6 DHCPv6-PD (`track6`), WireGuard VPN (`wg0`, 2 peers), Unbound DNS (DoT + DNSBL + 15 overrides), ISC DHCP (36 static maps), `os-mdns-repeater`, and `os-git-backup`.
    when: 2023-12 to 2026-12
    evidence: homelab chat (add3b339) live read-only OPNsense audit
    confidence: high

[15] PROJECT | OPNsense audit and hardening (with assistant): installed `os-qemu-guest-agent`, set VM `100` startup delay (`order=1,up=75`), stopped Unbound cache thrashing (`cacheflush`/`dnsallowoverride`), removed stale `wg0` IPv6, bound WebGUI/SSH to `lan`+`opt1`, re-enabled HTTP Referer check, verified `os-git-backup`, and produced a Phases 0–4 upgrade runbook.
    when: 2026-12-14
    evidence: homelab chat (add3b339) steps 875–970 (user applied router changes directly)
    confidence: high

[16] PROJECT | OPNsense custom DHCP notifier (`/root/dhcp_notify`): custom script running every 10 min via `configd` cron to push DHCP lease notifications to Gotify (`opnsense-dhcp`).
    when: 2026-12
    evidence: remote-sessions chat (acfe7295) `t1` screen; homelab chat (add3b339) OPNsense audit and Gotify apps
    confidence: high

[17] PROJECT | Scooby headless AI-agent host (`scooby.shreyas.au`): repurposed a batteryless MacBook Air (`i5-5250U`, 7.7 GiB RAM, 111 GB SSD, Linux Mint 22.3) into a 24/7 server — GUI disabled (`multi-user.target`, ~479 MiB idle RAM), lid/sleep masked, `autoboot-ac.service` via `setpci` Intel LPC register (`GEN_PMCON_3`), SSH `:2222` hardened (`Match Address` LAN/WG vs WAN), UFW, rootless Podman for `srw`/`homebot`/`workbot`.
    when: 2026-12
    evidence: homelab chat (add3b339) [SCOOBY.md](file:///home/homebot/homelab/SCOOBY.md) and live config updates
    confidence: high

[18] PROJECT | Scooby custom Cloudflare DDNS (`scooby-ddns.py`): Python script + 5-min systemd timer updating A-only DNS record `scooby.shreyas.au` (`proxied: false`, `chmod 600` `/etc/scooby-ddns.env`) to avoid `stoick`'s IPv6 `AAAA` record on `home.shreyas.au`.
    when: 2026-12
    evidence: homelab chat (add3b339) [SCOOBY.md](file:///home/homebot/homelab/SCOOBY.md) and `journalctl` logs
    confidence: high

[19] PROJECT | Scooby hard-lockup forensics and recovery (with assistant): traced a `2026-12-15` freeze via `journalctl -b -1` to Broadcom `BCM4360` `wl` errors (`@wl_dev_intvar_get`); rolled back aggressive power tuning, disabled Wi-Fi powersave (`wifi.powersave = 2`), added `options wl nompc=1`, and added `99-autoreboot-on-hang.conf` (`kernel.panic=10` on oops/lockup/hung task), verified at `2.32 W` RAPL / `47.0°C`.
    when: 2026-12-14 to 2026-12-15
    evidence: homelab chat (add3b339) steps 1075–1128, 1247–1320
    confidence: high

[20] PROJECT | Custom `SEVR Proxy` Home Assistant add-on (`v1.3` → `v1.4`): Python `asyncio` OCPP 1.6 WebSocket proxy (`:9000` → HA OCPP `:9001`) replacing legacy `Teison Proxy v1.0`; intercepts proprietary `Topband` `GridMeterValue` `DataTransfer` frames from SEVR OPTi7 EV charger's RS485 CT clamp (`SV-EVACC-CT7-SEM1`) every 10s, ACKs locally, and publishes signed grid current to MQTT (`sevr/ct/grid_current`) using Supervisor API credentials; upgraded with assistant to `v1.4` adding persistent `paho-mqtt`, LWT availability, and `expire_after: 45`.
    when: 2026-11 to 2026-12
    evidence: homelab chat (add3b339) [SEVR_MIGRATION_AND_DESIGN.md](file:///home/homebot/homelab/home-assistant/SEVR_MIGRATION_AND_DESIGN.md), [sevr_proxy/config.json](file:///home/homebot/homelab/home-assistant/sevr_proxy/config.json), and v1.4 remediation
    confidence: high

[21] PROJECT | 100% local solar EV charging and AGL tariff billing in Home Assistant: dynamic 7–32 A excess-solar EV charging, off-peak night charging (`02:30–05:58`), km-based fast-charge timer, battery-full detection, and monthly AGL Night Saver EV billing (`utility_meter` resetting 26th across `solar`/`night`/`peak`/`shoulder`) using 17+ Jinja2 template sensors and 12 EV automations; resolved 17 A ↔ 20 A oscillation and dead-zone bugs.
    when: 2026-11 to 2026-12
    evidence: homelab chat (add3b339) [INVENTORY.md](file:///home/homebot/homelab/home-assistant/INVENTORY.md), [SEVR_MIGRATION_AND_DESIGN.md](file:///home/homebot/homelab/home-assistant/SEVR_MIGRATION_AND_DESIGN.md), and audit fixes
    confidence: high

[22] PROJECT | Full Home Assistant smart-home system and 5-stage architectural overhaul (with assistant): HA OS `18.4` / Core `2026.11.3` across 10 areas, 41 integrations (GoodWe `sems`, 3-roof `forecast_solar`, `ocpp`, `mqtt`, `tuya`, `tplink`, `lg_thinq`, `cast`, `mobile_app`), 6 SPT heat-pump solar-boosting/peak-backoff automations, irrigation timers (`WX4`/`WX2`), and weekday sunrise bedroom wake-up lights (`05:40`, 15-min fade + restart-safe auto-off dimming back to `1%`); remediated `C1–C7`, `R1–R8`, `M1–M4`.
    when: 2025-12 to 2026-12
    evidence: homelab chat (add3b339) steps 16–379, 1321–1374
    confidence: high

[23] PROJECT | `bin/ha-api.py`: 66-line Python stdlib REST API CLI (`urllib.request`, subcommands `state`, `history`, `reload`, `service`) targeting Home Assistant (`192.168.20.2:8123`), designed specifically for prefix-matchable agent command approvals.
    when: 2026-12-09
    evidence: homelab chat (add3b339) [ha-api.py](file:///home/homebot/homelab/bin/ha-api.py)
    confidence: high

[24] PROJECT | Stoick main Docker and media server (`192.168.1.10`, Pop!_OS): self-hosts ~25 containers behind Caddy (`*.shreyas.au`, `*.internal`/`*.home`, Cloudflare DDNS IPv4/IPv6) and `cloudflared` — Portainer EE (Edge tunnel `:60800`), WUD, UrBackup, Vikunja (`tasks.shreyas.au`), 2FAuth (`otp.shreyas.au`), Filebrowser (`files.shreyas.au`), Jellyfin, Navidrome (+ `explo`/`metadata-remote`), Picard, MeTube, MediaMTX + `coturn` (`cam.shreyas.au`), YAMS media stack (`gluetun`, `qbittorrent`, `*arr`, `calibre-web-automated`), plus host `mitmproxy-reflutter`, Samba, and `xrdp`.
    when: 2026-12
    evidence: homelab chat (add3b339) [SERVICES_TREE.md](file:///home/homebot/homelab/SERVICES_TREE.md)
    confidence: high

[25] PROJECT | Oracle Cloud Free-Tier ARM64 VM (`arm.shreyas.au`): self-hosts Caddy + Cloudflare DDNS, LubeLogger (`ll.shreyas.au`), IT-Tools (`tools.shreyas.au`), Gotify (`gotify.shreyas.au`, 5 alert apps), Flatnotes (`notes.shreyas.au`), Beszel Hub (`status.shreyas.au`), Portainer Agent, UrBackup client, plus custom scripts (`cf-ddns`, `cf.py`, `daphne-wg-check`, `docker-update.sh`).
    when: 2021-11 to 2026-12
    evidence: homelab chat (add3b339) [SERVICES_TREE.md](file:///home/homebot/homelab/SERVICES_TREE.md) and live `arm` inspection
    confidence: high

[26] PROJECT | Beszel declarative homelab monitoring (`status.shreyas.au`): deployed Beszel Hub on `arm` and hardened `beszel-agent 0.21.2` (`User=beszel`) on `scooby` (in a separate session) and `proxmox` (with assistant, SMART blocked to preserve HDD standby), managed declaratively via `config.yml`.
    when: 2026-12-12 to 2026-12-14
    evidence: homelab chat (add3b339) steps 1129–1234
    confidence: high

[27] PROJECT | Edge Raspberry Pi and OpenWrt nodes: runs print/scan Pi 3 (`fred`: CUPS + `scanservjs` → `scan.shreyas.au`), Archer C7 v2 OpenWrt `24.10.2` IoT Wi-Fi AP (`IoT_Domain`), and offsite WireGuard Pi 3 (`daphne` via `cloudflared` SSH with Gotify UPnP/WG checks).
    when: 2026-12
    evidence: homelab chat (add3b339) [SERVICES_TREE.md](file:///home/homebot/homelab/SERVICES_TREE.md) and [AGENTS.md](file:///home/homebot/homelab/AGENTS.md)
    confidence: high

[28] PROJECT | Multi-device AI agent remote control topology (with assistant): runs `herdr-core` (`hc`) + `agy remote-control` daemons across `scooby`, `stoick`, `shreyas-tpE14`, and `yoga-s730` for both CLI and web/mobile agent control; audited and removed duplicate `/remote-control` session tunnels.
    when: 2026-12-10 to 2026-12-15
    evidence: remote-sessions chat (acfe7295)
    confidence: high

[29] PROJECT | Additional external/LAN servers in SSH config: `pg.shreyas.au` (Ubuntu host `pangolin`), `app.propmoolah.com` (`pmoolah`, Ubuntu, connection reset during sweep), and offline LAN hosts `pi`, `zero`, `hela` (`192.168.1.38`); exact role of `pangolin` and `propmoolah` not discussed.
    when: 2026-12
    evidence: remote-sessions chat (acfe7295) `~/.ssh/config` and host sweep
    confidence: medium

[30] PROJECT | Retired/abandoned homelab experiments: deleted unused `evcc` LXC on Proxmox, uninstalled legacy `Teison Proxy v1.0`, disabled unmaintained OPNsense `cloudflared`, and retired JDownloader (`:3129`) and Scrypted (`:42183`) forwards.
    when: 2026-04 to 2026-12
    evidence: homelab chat (add3b339) steps 9, 491–525, 940–960
    confidence: high

[31] SKILL | Linux systems administration and forensics: Debian, Ubuntu, Linux Mint, Pop!_OS, systemd units/timers/sandboxing, UFW, `journalctl` (`-b -1`, `-p err`), `udev`, `hdparm`, `smartd`, Postfix, `sysctl` panic/watchdog tuning, and low-level `setpci` LPC register edits; deep hands-on proficiency.
    when: 2026-12
    evidence: homelab chat (add3b339) live diagnostics and system builds across `scooby`, `proxmox`, `stoick`, `arm`
    confidence: high

[32] SKILL | Virtualization and containers: Proxmox VE (`qm`, `vzdump`, LVM-thin snapshots, VFIO PCIe passthrough, OVMF, QGA, LXC), Docker, Docker Compose, Portainer EE, and rootless Podman (`uidmap`, `slirp4netns`, `linger`); frequent production-grade personal use.
    when: 2023-11 to 2026-12
    evidence: homelab chat (add3b339) and remote-sessions chat (acfe7295)
    confidence: high

[33] SKILL | Networking and firewalls: OPNsense (FreeBSD), 802.1Q VLANs, WireGuard, Unbound DNS (DoT, DNSBL), ISC DHCP, mDNS repeater, NAT port forwarding, IPv6 DHCPv6-PD/`track6`, OpenWrt (`ash`/`uci`/`ubus`), Caddy reverse proxy, Cloudflare DDNS, and Cloudflare Tunnels (`cloudflared`); strong practical depth.
    when: 2023-12 to 2026-12
    evidence: homelab chat (add3b339) OPNsense/Proxmox/Caddy/OpenWrt configs
    confidence: high

[34] SKILL | Smart home, energy, and IoT engineering: Home Assistant OS/Core/Supervisor, OCPP 1.6 WebSockets (`SetChargingProfile`, vendor `DataTransfer` interception), RS485 CT clamps, MQTT/Mosquitto (Discovery, LWT), GoodWe SEMS, Forecast.Solar, Tuya quirks, TP-Link Tapo, and Jinja2/YAML automation design; deep mastery.
    when: 2025-12 to 2026-12
    evidence: homelab chat (add3b339) [INVENTORY.md](file:///home/homebot/homelab/home-assistant/INVENTORY.md), [SEVR_MIGRATION_AND_DESIGN.md](file:///home/homebot/homelab/home-assistant/SEVR_MIGRATION_AND_DESIGN.md)
    confidence: high

[35] SKILL | Python scripting and async services: builds practical tools using stdlib and async libraries — `asyncio` OCPP WebSocket proxy (`sevr_proxy`), `paho-mqtt`, `urllib.request` REST CLI (`ha-api.py`), and Cloudflare DDNS scripts (`scooby-ddns.py`, `cf.py`).
    when: 2026-11 to 2026-12
    evidence: homelab chat (add3b339) [ha-api.py](file:///home/homebot/homelab/bin/ha-api.py), `sevr_proxy`, `scooby-ddns.py`, `arm` scripts
    confidence: high

[36] SKILL | Security hardening and privilege isolation: multi-user Linux isolation (`srw`/`homebot`/`workbot`, `chmod 700`, non-sudo agents), SSH hardening (`sshd_config.d`, `Match Address` LAN/WG vs WAN, pubkey-only, `MaxAuthTries 3`, `IdentitiesOnly`), secret externalization (HA Supervisor API, `chmod 600` env files), and self-hosted 2FA (`2FAuth`).
    when: 2026-12
    evidence: homelab chat (add3b339) [SCOOBY.md](file:///home/homebot/homelab/SCOOBY.md), [AGENTS.md](file:///home/homebot/homelab/AGENTS.md), SSH updates
    confidence: high

[37] SKILL | Observability, alerting, and backup tooling: Beszel (declarative `config.yml` + hardened agents), Gotify multi-app alerting, Proxmox `vzdump` retention policies, UrBackup, and OPNsense `os-git-backup`.
    when: 2022 to 2026-12
    evidence: homelab chat (add3b339) `arm`, `stoick`, `proxmox`, and `opnsense` audits
    confidence: high

[38] SKILL | Hardware power/thermal tuning and driver troubleshooting: Intel N100/Broadwell C-states, RAPL, EPP, SATA ALPM/DIPM, HDD spindown, Broadcom `wl` Wi-Fi driver debugging (`nompc`, powersave), and repurposing batteryless laptop hardware into headless servers.
    when: 2026-12
    evidence: homelab chat (add3b339) steps 571–662, 1025–1128, 1247–1320
    confidence: high

[39] SKILL | Cross-platform & cloud administration: Oracle Cloud ARM64 Linux VM operations (since 2021), Windows + PowerShell + WSL (`shreyas-tpE14`), Git, Bash/Zsh (`oh-my-zsh`), SSH `ProxyCommand` tunneling; `.dotnet` and VS Code Server also installed on `arm`.
    when: 2021-11 to 2026-12
    evidence: remote-sessions chat (acfe7295) PowerShell/WSL outputs; homelab chat (add3b339) `arm` home directory
    confidence: high

[40] SKILL | AI agent infrastructure and workflow orchestration: operates Antigravity (`agy` CLI, `remote-control` daemons, model switching, `/caveman` plugin), Claude Code (`claude daemon`, `bg-pty-host`), `herdr-core` (`hc`) persistent terminals across 4 devices, and `AGENTS.md` operational guardrails.
    when: 2026-12
    evidence: remote-sessions chat (acfe7295); homelab chat (add3b339)
    confidence: high

## Part 2

[41] SKILL | Traffic-interception / reverse-engineering tooling: runs `mitmproxy-reflutter` on `stoick` (`:8083`/`:8089`), implying practical Android/Flutter HTTPS inspection experience.
    when: 2026-12
    evidence: homelab chat (add3b339) [SERVICES_TREE.md](file:///home/homebot/homelab/SERVICES_TREE.md)
    confidence: medium

[42] SKILL | Self-hosted media, productivity, and utility operations: runs Jellyfin, Navidrome, YAMS/`*arr`, MediaMTX/`coturn`, Vikunja, Flatnotes, Filebrowser, LubeLogger, IT-Tools, and CUPS/`scanservjs`.
    when: 2026-12
    evidence: homelab chat (add3b339) [SERVICES_TREE.md](file:///home/homebot/homelab/SERVICES_TREE.md)
    confidence: high

[43] SKILL | Structured systems auditing and incident forensics: writes thorough multi-area architectural audit specs (race conditions, execution modes, restart resilience, security), reads kernel/daemon logs methodically, and builds phased downtime runbooks.
    when: 2026-12
    evidence: homelab chat (add3b339) steps 16, 381, 875, 1264
    confidence: high

[44] LANGUAGE | Fluent in English (only spoken language observed across chats, docs, and code).
    when: 2026-12
    evidence: remote-sessions chat (acfe7295) and homelab chat (add3b339)
    confidence: high

[45] INTEREST | Self-hosting and homelab architecture: operates 30+ self-hosted services across 9 physical/virtual/cloud nodes.
    when: 2021-11 to 2026-12
    evidence: homelab chat (add3b339) [SERVICES_TREE.md](file:///home/homebot/homelab/SERVICES_TREE.md)
    confidence: high

[46] INTEREST | Home energy automation and optimization: rooftop solar forecasting (East/North/West roof arrays), local excess-solar EV charging, heat-pump solar boosting, and time-of-use AGL tariff tracking.
    when: 2025-12 to 2026-12
    evidence: homelab chat (add3b339) [INVENTORY.md](file:///home/homebot/homelab/home-assistant/INVENTORY.md), [SEVR_MIGRATION_AND_DESIGN.md](file:///home/homebot/homelab/home-assistant/SEVR_MIGRATION_AND_DESIGN.md)
    confidence: high

[47] INTEREST | AI coding agents and developer-tooling ergonomics: runs Antigravity, Claude Code, and `herdr-core` across 4 devices, tests plugins (`/caveman`), switches models per task, and compares agent daemon designs.
    when: 2026-12
    evidence: remote-sessions chat (acfe7295) and homelab chat (add3b339)
    confidence: high

[48] INTEREST | Hardware tinkering and power/thermal efficiency: repurposed a batteryless MacBook Air (`scooby`) with `setpci` AC autoboot, tunes N100 thermals and HDD spindown, and runs multiple Raspberry Pi nodes (`fred`, `daphne`, `pi`, `zero`).
    when: 2026-12
    evidence: homelab chat (add3b339) [SCOOBY.md](file:///home/homebot/homelab/SCOOBY.md), steps 571, 1025, 1075
    confidence: high

[49] INTEREST | EV ownership and vehicle maintenance tracking: self-hosts LubeLogger (`ll.shreyas.au`), charges an EV on a 7 kW SEVR OPTi7 (migrated from Teison), and had a `Mazda Charger Monitor P110` smart plug.
    when: 2026-12
    evidence: homelab chat (add3b339) [SERVICES_TREE.md](file:///home/homebot/homelab/SERVICES_TREE.md), [INVENTORY.md](file:///home/homebot/homelab/home-assistant/INVENTORY.md)
    confidence: medium

[50] INTEREST | Pop-culture host/device naming: Scooby-Doo (`scooby`, `fred`, `daphne`), How to Train Your Dragon (`stoick`, `nas-valka`, `hiccup`), Marvel/MCU (`ultron`, `VISION`, `friday`, `hela`), and Jujutsu Kaisen (`Auto DomainExpansion`, `IoT_Domain`).
    when: 2026-12
    evidence: homelab chat (add3b339) [SERVICES_TREE.md](file:///home/homebot/homelab/SERVICES_TREE.md), [INVENTORY.md](file:///home/homebot/homelab/home-assistant/INVENTORY.md), step 1305
    confidence: high

[51] INTEREST | PC gaming and media curation: Steam runs on Windows startup (`shreyas-tpE14`); self-hosts Jellyfin, Navidrome, MusicBrainz Picard, Calibre-Web-Automated, and YAMS media stack on `stoick`.
    when: 2026-12
    evidence: remote-sessions chat (acfe7295) `HKCU:\...\Run` output; homelab chat (add3b339) [SERVICES_TREE.md](file:///home/homebot/homelab/SERVICES_TREE.md)
    confidence: medium

[52] PERSONALITY | Consistently polite and concise: uses "please" and "thanks" even in 2–6 word replies and addresses the assistant as "Agy".
    when: 2026-12
    evidence: remote-sessions chat (acfe7295) step 0; homelab chat (add3b339) steps 0, 96, 222, 381, 806, 875, 962, 1075, 1129, 1268
    confidence: high

[53] PERSONALITY | Pragmatic and constructively skeptical: challenges security/cleanup proposals instead of rubber-stamping (questioned `:60800` risk, `:3129`, and HTTPS WebGUI behind Cloudflare Tunnel).
    when: 2026-12-14
    evidence: homelab chat (add3b339) step 943 `@[Quote]` replies
    confidence: high

[54] PERSONALITY | Dislikes UI and operational clutter: asked to remove stale offline `shreyas-tpE14` from the Remote Control switcher ("I don't like looking at it") and deleted unused `evcc` outright ("it's useless").
    when: 2026-12-11 to 2026-12-13
    evidence: remote-sessions chat (acfe7295) step 171; homelab chat (add3b339) step 491
    confidence: high

[55] PERSONALITY | Intellectually curious about tool internals: asks *why* systems behave as they do (Cloud Remote Agents vs Remote Control, Herdr daemon cache sync, Antigravity vs Claude CLI architecture, Scooby freeze recovery options).
    when: 2026-12-11 to 2026-12-15
    evidence: remote-sessions chat (acfe7295) steps 127, 134, 144, 167, 236, 239; homelab chat (add3b339) steps 1127, 1161, 1247
    confidence: high

[56] PERSONALITY | Detail-oriented about everyday ergonomics: adjusted bedroom sunrise auto-off to dim lights back to `1%` before turning off so manual switch-on later isn't glaring.
    when: 2026-12-15
    evidence: homelab chat (add3b339) step 1321
    confidence: high

[57] PERSONALITY | Prefers high signal-to-noise communication: installed and enabled the `/caveman` terse-output plugin across sessions.
    when: 2026-12-14
    evidence: homelab chat (add3b339) step 675; global rule [AGENTS.md](file:///home/homebot/.gemini/config/plugins/caveman/rules/AGENTS.md)
    confidence: high

[58] WORK_STYLE | Audit-first before mutating: explicitly mandates read-only architectural review and prioritized checklists before any edits across Home Assistant, Proxmox, and OPNsense.
    when: 2026-12-12 to 2026-12-14
    evidence: homelab chat (add3b339) steps 16, 381, 875
    confidence: high

[59] WORK_STYLE | Incremental and prioritized: enforces "one fix or service addition at a time" in [AGENTS.md](file:///home/homebot/homelab/AGENTS.md), works sequentially ("Let's go in order, C3"), and asks for "low hanging fruits" first.
    when: 2026-12-12 to 2026-12-14
    evidence: homelab chat (add3b339) [AGENTS.md](file:///home/homebot/homelab/AGENTS.md), steps 571, 941
    confidence: high

[60] WORK_STYLE | Disciplined about documentation and runbooks: asks to update repo docs and `TODO.md` after changes and requests full downtime checklists before router/hypervisor reboots.
    when: 2026-12-14
    evidence: homelab chat (add3b339) steps 875, 962, 1046
    confidence: high

[61] WORK_STYLE | Verifies operational impact and failure modes upfront: asks about historic data loss on Beszel reload, lid-close thermal risk, agent behavior during WAN outage, and tests SSH root login live.
    when: 2026-12-14 to 2026-12-15
    evidence: homelab chat (add3b339) steps 875, 1082, 1127, 1161, 1290, 1301
    confidence: high

[62] WORK_STYLE | Calibrates guardrails pragmatically: enforces strict read-only limits on OPNsense network/OpenWrt/offsite Pi and `homebot`/`workbot` separation, yet removes friction once trust/scope is clear (waived per-command prompts; allowed LAN/localhost-only pubkey root SSH while keeping WAN denied).
    when: 2026-12-12 to 2026-12-15
    evidence: homelab chat (add3b339) [AGENTS.md](file:///home/homebot/homelab/AGENTS.md), steps 222, 1268, 1290
    confidence: high

[63] WORK_STYLE | Secret-hygienic in agent workflows: forbids printing/logging/committing credentials in [AGENTS.md](file:///home/homebot/homelab/AGENTS.md), pulls MQTT creds via HA Supervisor API, and passes Beszel YAML via local file (`b.txt`) instead of pasting secrets in chat.
    when: 2026-12
    evidence: homelab chat (add3b339) [AGENTS.md](file:///home/homebot/homelab/AGENTS.md), [SEVR_MIGRATION_AND_DESIGN.md](file:///home/homebot/homelab/home-assistant/SEVR_MIGRATION_AND_DESIGN.md), step 1169
    confidence: high

[64] WORK_STYLE | Hands-on, structured collaborator: runs router, Windows, and `sudo` steps directly, shares exact logs/outputs (`journalctl -b -1`, `Get-Process`, `hc ls`), and uses `@[Quote]` inline replies to triage multi-item lists cleanly.
    when: 2026-12-11 to 2026-12-15
    evidence: remote-sessions chat (acfe7295) steps 88, 91, 165; homelab chat (add3b339) steps 943, 1264
    confidence: high

[65] WORK_STYLE | Optimizes AI tooling workflow: wrote prefix-matchable CLI helper ([ha-api.py](file:///home/homebot/homelab/bin/ha-api.py)) for auto-approvals, runs parallel sessions, and swaps models per task complexity (Hydrogen Medium, Carbon High, Orchestrator, Opus).
    when: 2026-12-12 to 2026-12-14
    evidence: homelab chat (add3b339) [ha-api.py](file:///home/homebot/homelab/bin/ha-api.py), steps 0, 16, 96, 381, 663, 675, 791, 1129
    confidence: high

[66] VALUES | Local ownership and zero-cloud reliability: engineered EV solar charging to run 100% locally via OCPP 1.6 + RS485 CT clamp rather than depending on cloud polling.
    when: 2026-11 to 2026-12
    evidence: homelab chat (add3b339) [SEVR_MIGRATION_AND_DESIGN.md](file:///home/homebot/homelab/home-assistant/SEVR_MIGRATION_AND_DESIGN.md)
    confidence: high

[67] VALUES | Operational independence over brittle coupling: refused to rely on `stoick`'s Cloudflare Tunnel to manage OPNsense because `stoick` may go offline independently, and disabled unmaintained OPNsense `cloudflared`.
    when: 2026-12-14
    evidence: homelab chat (add3b339) step 960
    confidence: high

[68] VALUES | Simplicity and declarative config: preferred managing Beszel targets and notifications through `config.yml` ("keep it simple anyway?").
    when: 2026-12-14
    evidence: homelab chat (add3b339) steps 1149, 1234
    confidence: high

[69] VALUES | Clean isolation between work and personal domains: enforces separate `srw`, `homebot`, and `workbot` Linux users with `chmod 700` homes and isolated SSH keys/configs.
    when: 2026-12
    evidence: remote-sessions chat (acfe7295) and homelab chat (add3b339) [SCOOBY.md](file:///home/homebot/homelab/SCOOBY.md)
    confidence: high

[70] GOALS | Wants clean, unified remote access to AI agents across both CLI (`herdr-core`) and web/mobile (`agy remote-control`) with zero duplicate entries.
    when: 2026-12-11
    evidence: remote-sessions chat (acfe7295) steps 0, 93, 171
    confidence: high

[71] GOALS | Actively hardening, documenting, and automating homelab reliability (scheduled backups, power/thermal tuning, Beszel monitoring, OPNsense/Proxmox upgrade readiness).
    when: 2026-12-12 to 2026-12-15
    evidence: homelab chat (add3b339)
    confidence: high

[72] CONSTRAINTS | Weekday wake-up lights run at `05:40` AEDT (previously `06:30` default); personal homelab work happens mostly early mornings (`04:30–09:30`), evenings (`18:20–23:45`), and occasional midday slots.
    when: 2026-12-11 to 2026-12-15
    evidence: remote-sessions chat (acfe7295) and homelab chat (add3b339) timestamps and HA `bedroom_wake_up_time`
    confidence: medium

[73] CONSTRAINTS | Homelab runs on a single-node fanless N100 hosting both router and HAOS (reboots drop WAN/LAN), batteryless Wi-Fi-only `scooby`, and an offsite Pi (`daphne`) where lockout requires a physical visit.
    when: 2026-12
    evidence: homelab chat (add3b339) [AGENTS.md](file:///home/homebot/homelab/AGENTS.md), steps 490, 940, 1081
    confidence: high

[74] OTHER | Device ecosystem: Google Pixel 8 Pro, Windows + WSL work laptop (`shreyas-tpE14`), Linux personal laptop (`yoga-s730`), Pop!_OS desktop (`stoick`), repurposed MacBook Air (`scooby`), Intel N100 Proxmox mini PC, Raspberry Pi 3 nodes (`fred`, `daphne`), Archer C7 v2, NVIDIA SHIELD TV, Google Nest/Home speakers.
    when: 2026-12
    evidence: remote-sessions chat (acfe7295) and homelab chat (add3b339)
    confidence: high

[75] OTHER | Windows work laptop (`shreyas-tpE14`) startup stack includes Bitwarden, Docker Desktop, Google Drive File Stream, UniGetUI/WingetUI, Brave, Edge, IDM, Steam, and Adobe Acrobat.
    when: 2026-12-11
    evidence: remote-sessions chat (acfe7295) step 165 `HKCU:\...\Run` output
    confidence: high

[76] OTHER | Previously removed an `A20 Indian` mobile app integration from Home Assistant (old phone or visiting family device; purpose unclear).
    when: 2026-11-30
    evidence: homelab chat (add3b339) [SEVR_MIGRATION_AND_DESIGN.md](file:///home/homebot/homelab/home-assistant/SEVR_MIGRATION_AND_DESIGN.md)
    confidence: low

---

## Final part

### 1. Unknown

- **Identity & work rights:** Last name, public GitHub/LinkedIn/portfolio URLs, citizenship/visa status, and any security clearance eligibility.
- **Education & credentials:** Degrees, universities, graduation dates, thesis/academic work, and formal certifications.
- **Employment history:** Employers, job titles, dates, team sizes, mentoring/leadership experience, and measurable business outcomes (only indirect SSH/workbot hints exist in these two chats).
- **Production-scale tooling:** Depth in Kubernetes, IaC (Terraform/Ansible), CI/CD pipelines, multi-account cloud (AWS/GCP/Azure), and primary backend/application languages beyond Python/Bash/YAML/Jinja2 (and `.dotnet` seen on `arm`).
- **Unexplained external hosts:** Purpose and ownership of `app.propmoolah.com` (`pmoolah`), `pg.shreyas.au` (`pangolin`), and `gp.shreyas.id.au`.
- **Job-search targets & constraints:** Target role titles, seniority, preferred company stage/industry, salary range, notice period, remote/hybrid/onsite boundaries, and spoken languages besides English.

### 2. Questions

1. What is your full employment history (employers, titles, dates, and team sizes), and which production achievements have the strongest measurable impact?
2. What are `app.propmoolah.com` (`pmoolah`) and `pg.shreyas.au` (`pangolin`) — are either of them side projects, freelance apps, or production systems worth highlighting on your CV?
3. What degrees, academic projects, or technical certifications do you hold?
4. Beyond the Python, Bash, YAML, and Jinja2 directly visible in your homelab, which programming languages, cloud services, IaC tools, and CI/CD platforms do you use professionally, and do you have production Kubernetes experience?
5. In your `workbot` workspaces (`rt-skills`, `servers`, `monitoring`, `vuln-scanning`), how much of your company's infrastructure, monitoring, and vulnerability scanning do you own end-to-end?
6. Which homelab projects — such as the custom Python `asyncio` OCPP 1.6 `SEVR Proxy`, Proxmox/OPNsense network design, or multi-device AI agent setup — are you willing to showcase publicly (for example on GitHub or a personal site) as engineering proof points?
7. What roles, seniority level, and company size are you targeting next (for example DevOps/Platform/SRE, Infrastructure Security, or Systems/Backend Engineering)?
8. What are your hard job-search constraints: Australian work rights or clearance eligibility, target salary range, notice period, and remote/hybrid/onsite preferences around Melbourne?

### 3. Patterns (my interpretation)

Based strictly on these two non-`career-ops` chats, you read like a **hands-on Linux, networking, and infrastructure engineer who writes custom software when off-the-shelf tools fall short**. Even in personal infrastructure, you apply production discipline: read-only audits before edits, strict blast-radius guardrails, declarative configuration, clean privilege/secret isolation, real failure-mode analysis (kernel lockups, HDD thermals, router boot dependencies), and zero-cloud local engineering (building a custom Python `asyncio` OCPP 1.6 proxy to intercept RS485 CT frames for dynamic solar EV charging). You question recommendations critically rather than rubber-stamping them, keep documentation current, and adopt modern AI agent workflows pragmatically. The work that appears to suit you best is **DevOps, Platform/Infrastructure Engineering, SRE, Systems Engineering, or IoT/Edge Infrastructure** where end-to-end ownership, Linux/networking depth, reliability, and practical automation are valued over narrow ticket-taking.

END OF EXPORT
