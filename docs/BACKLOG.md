# Content backlog

The daily improvement job takes the first unchecked item, builds it, tests it, publishes it and ticks it here.
Asif can reorder or add items at any time; the job always follows this file.

## Rules for every change
- Plain, simple English (B2); German content at the level it is written for.
- No text, word lists or exercises copied from Schritte plus neu or any other book. Follow the same themes and grammar order where known, write everything new.
- Facts about exams, versions and products must be checked on the vendor's website first. If sources disagree, say so in the content.
- No em dashes. No green colour. Keep the existing block formats (see data/lessons.js header).
- Every module ends with a quiz; every German unit has gap, word-order and write-your-own exercises.
- Run the validation scripts and the browser test before publishing. Bump VERSION in sw.js.

## Security (do first)
- [x] Vendor a pinned copy of @anthropic-ai/sdk 1.14.0 into js/vendor/ (npm + esbuild bundle), import it from the same origin instead of esm.sh, add it to sw.js FILES, add a CSP limiting script-src to self and connect-src to self and api.anthropic.com

## Depth programme (priority 1, his main request: "deep knowledge, not basic")
Each run: take the next course below and grow it into a full road: at least 3 Foundation, 4 Professional and 2 Senior modules, one scenario casebook (real incidents, like data/courses-cases.js), one capstone project with a lab guide, and 10 interview questions. Write in depth: why it works, how it fails, commands with real output, decisions and trade-offs. Keep the fun tone (journey stages, light humour) but never at the cost of accuracy.
- [x] Active Directory: full road done 2026-11-27 (3 Foundation, 9 Professional incl. casebook, capstone and interview, 2 Senior) in data/courses-ad-deep.js
- [x] Microsoft 365 / Exchange Online: full road done 2026-11-28 (Exchange Online road in data/courses-exo-deep.js, Microsoft 365 tenant administration road in data/courses-m365-deep.js)
- [x] Intune and Windows deployment: part 1 (Intune road, 14 modules, data/courses-intune-deep.js) done 2026-11-29; part 2 in progress: 2026-11-30 added 3 Professional modules to the "imaging" course (data/courses-imaging-deep.js: Autopilot classic vs device preparation, WinPE and offline DISM servicing, in-place upgrades and Windows 11 readiness); 2026-12-02 added 2 Foundation modules (ConfigMgr OSD task sequences, USMT and OneDrive user state). 2026-12-02 (second run) added an imaging casebook and 2 Senior modules (deployment estate design, Windows 11 migration at scale). 2026-12-02 (third run) added the capstone lab "Fahrradwerk Lindner GmbH" and 10 interview questions: item complete
- [x] Networking fundamentals + CCNA switching: part 1 done 2026-12-03 (data/courses-net-deep.js): the four original "net" modules marked Foundation, 3 new Foundation modules (ten weekly network tickets; Ethernet, MAC tables and ARP; client troubleshooting toolkit with real output) and 1 Professional module (TCP and UDP in depth). 2026-12-03 (second run) part 2 done (data/courses-switch-deep.js): ccna-switch basics marked Foundation, 3 Professional modules added (VLAN and trunk internals; Spanning Tree in depth; EtherChannel and port security with err-disabled recovery). 2026-12-04 part 3 done (data/courses-switch-deep.js): switching casebook (Professional) and 2 Senior modules (campus LAN design; running the switched network). 2026-12-04 (second run) part 4 done: capstone lab "Druckerei Hansen KG" and 10 interview questions: item complete
- [ ] CCNA routing, services, security, automation: part 1 done 2026-12-05 (data/courses-route-deep.js): the three original "ccna-route" modules marked Foundation, 1 new Foundation module (how a router forwards one packet) and 3 Professional modules (static routing with floating routes and IP SLA tracking; OSPF in depth; HSRP and VRRP in depth). 2026-12-05 (second run) part 2 done: routing casebook (Professional) and 2 Senior modules (routing and internet edge design; running the routed network). Next: capstone lab and 10 interview questions for ccna-route; then the same road for ccna-services, ccna-security and ccna-auto
- [ ] Azure administration
- [ ] Linux administration
- [ ] New: PowerShell automation course
- [ ] New: Security operations for admins
- [ ] Translate course content into German (data/*-de.js), course by course, so the app can be used fully in German

## German (priority 2)
- [x] A2.2: done 2026-12-02 (data/deutsch-a22.js, 7 units). Next step for this level: more drills per unit
- [x] B1.2: done 2026-12-02 (data/deutsch-b12.js, 7 units)
- [x] A1.1: done 2026-12-02 (data/deutsch-a1.js)
- [x] A1.2: done 2026-12-02 (data/deutsch-a1.js)
- [x] B2: done 2026-12-02 (data/deutsch-b2.js, 7 job-focused units)
- [ ] More Deutsch Arcade games: listening quiz with IT phone calls, Präpositionen-Sprint, Adjektivendungen-Duell
- [x] IT vocabulary pack: done inside Wortschatz (2000 words, data/wortschatz-*.js)
- [ ] Wortschatz: grow to 3000 words (B1.2 and B2 topics: health system, environment debate, job interview, contracts); append new topics in a new file, never reorder existing words (progress keys use the position)
- [ ] Listening practice: short dialogues read by the speech engine with comprehension questions

## IT courses (priority 3)
- [ ] Windows Server: DNS and DHCP in depth, file services (DFS, quotas), print server (Professional)
- [ ] PowerShell course: from basics to automation with Graph and AD (Foundation to Senior)
- [ ] Security for admins: Defender for Endpoint, vulnerability management, incident response (Professional/Senior)
- [ ] Intune senior module: co-management, Windows Autopatch, app protection at scale
- [ ] Cisco: wireless deep dive and IPv6 routing (Professional)
- [ ] CCNA v2.0 changes: check Cisco's official blueprint and update the six networking courses
- [ ] Virtualisation: Hyper-V clusters, VMware and Proxmox for admins (Professional)
- [ ] Monitoring: Zabbix / PRTG / Grafana basics (Professional)
- [ ] More Cisco CLI labs: OSPF, ACLs, port security, router-on-a-stick

## Career (priority 4)
- [ ] Job search in Germany course: where to search, Anschreiben and Lebenslauf rules, Bewerbungsgespräch, Arbeitsvertrag, salary ranges for IT support and sysadmin
- [ ] Interview simulator with the KI (role-play in English and German)

## Done
- [x] 2026-12-05 (second run): Routing depth, part 2: routing casebook (six incidents: MTU and EXSTART, passive-interface template, asymmetric routing through stateful firewalls, IP SLA probing the wrong target, duplicate router ID, a stale more specific static route) and 2 Senior modules (routing and internet edge design: single vs multi-area, stub and totally stubby, summarisation and address plans, redistribution with tags, one line vs tracking vs BGP vs SD-WAN, BGP minimum with prefix lists; running the routed network: adjacency logging, route count baselines, reload in, migrations by administrative distance, neighbour authentication, CoPP, provider calls, German team words); redistribution defaults, BGP timers and distances and log-adjacency-changes checked on cisco.com (release differences for the subnets keyword stated in the content); modules now ordered Foundation to Senior; "Routing and IP connectivity" now 12 modules, data/courses-route-deep.js
- [x] 2026-12-05: Routing depth, part 1: "Routing and IP connectivity" grows to 9 modules: how a router forwards one packet (two lookups, MAC rewrite, TTL, traceroute loops, return path, CEF), static routing in depth (next hop vs exit interface, recursive lookup, floating statics, IP SLA tracking with anti-flap advice, Null0 and summarisation, IPv6 statics), OSPF in depth (neighbour states and where they stick, DR/BDR election, reference bandwidth, LSA types 1/2/3/5, default-information originate, troubleshooting), first-hop redundancy in depth (HSRP defaults, states, tracking with preempt, STP alignment, split brain, VRRPv3, failover testing); OSPF, HSRP and object tracking defaults checked on cisco.com; data/courses-route-deep.js
- [x] 2026-12-04 (second run): Networking depth, part 4: capstone lab "Druckerei Hansen KG" (IP and VLAN plan with host counts, access ports with voice VLAN, trunks with nonegotiate and unused native VLAN, LACP uplinks, inter-VLAN routing with SVIs and DHCP relay, guest filter, Rapid PVST+ root, SSH/NTP/syslog, port security, client-side tests, five break-and-fix faults, deliverables) and 10 networking interview questions with model answers and German phrases; CML-Free 2.11 limits checked on developer.cisco.com, Packet Tracer access on netacad.com; "Switching, VLANs and wireless" now 11 modules, data/courses-switch-deep.js
- [x] 2026-12-04: Networking depth, part 3: "Switching, VLANs and wireless" grows to 9 modules: switching casebook (six incidents: access-port loop and MAC flapping, allowed VLAN list without add, VTP database overwrite, DHCP snooping trust and option 82, accidental root bridge, unidirectional fibre with UDLD and loop guard) and 2 Senior modules (campus LAN design: hierarchy, collapsed core, Layer 3 boundary, STP root and HSRP alignment, logical switch pairs, sizing, decision record; running the switched network: golden template, change records with reload in, IOS XE install mode upgrades, syslog, SNMPv3, config backup, source of truth, lifecycle, German team words); VTP defaults, install mode and DHCP snooping option 82 checked on cisco.com; data/courses-switch-deep.js
- [x] 2026-12-03: Networking depth, part 2: "Switching, VLANs and wireless" grows to 6 modules (3 Foundation, 3 Professional): VLAN and trunk internals (802.1Q tag fields, native VLAN and double tagging, DTP, the allowed-VLAN trap, voice VLAN, show interfaces trunk reading), Spanning Tree in depth (election, cost, show spanning-tree reading, RSTP, topology changes, PortFast/BPDU/Root/Loop Guard, loop incident handling), EtherChannel and port security (LACP modes, member mismatch, per-flow hashing, violation modes, err-disabled reasons and recovery); Catalyst 9000 defaults checked on cisco.com, Cisco's conflicting path cost defaults stated in the content; data/courses-switch-deep.js
- [x] 2026-12-03: Networking depth, part 1: "Network fundamentals" grows to 8 modules (7 Foundation, 1 Professional): ten weekly network tickets with a bottom-up method, Ethernet/MAC table/ARP with Cisco and Windows output, the client troubleshooting toolkit (ipconfig, ping, tracert, nslookup, Test-NetConnection, netstat) with output reading, TCP and UDP in depth (handshake, retransmissions, window/RTT, MTU/MSS and PMTUD black holes, Wireshark filters); ARP and MAC aging defaults checked on cisco.com, neighbor cache on Microsoft Learn; data/courses-net-deep.js
- [x] 2026-12-02: Windows imaging depth, part 2c: capstone lab "Fahrradwerk Lindner GmbH" (four deployment paths in Hyper-V: device preparation, WinPE and DISM image with USMT, in-place upgrade with a compatibility scan, classic Autopilot; build sheet, five break-and-fix exercises, deliverables) and 10 interview questions with model answers and German phrases; ADK versions, device preparation limits and device association checked on Microsoft Learn; imaging road now 12 modules, data/courses-imaging-deep.js
- [x] 2026-12-02: Windows imaging depth, part 2b: imaging casebook (six incidents: Secure Boot and PXE, missing WinPE NIC driver, hand-edited boot image, WDS hands-free hardening, blocked Windows 11 wave, classic Autopilot registration) and 2 Senior modules (deployment estate design with MDT retirement, WDS deprecation and 2023 Secure Boot boot media; Windows 11 migration at scale with Intune readiness reports, waves, ESU and metrics); facts checked on Microsoft Learn; data/courses-imaging-deep.js
- [x] 2026-12-02: Windows imaging depth, part 2a: 2 Foundation modules (Configuration Manager OSD task sequences with boot image, OS image, driver packages and distribution points; USMT and OneDrive Known Folder Move with ScanState/LoadState commands and user filters); quizzes and practice steps; data/courses-imaging-deep.js
- [x] 2026-11-30: Windows imaging depth, part 1: 3 Professional modules (classic Autopilot vs device preparation, WinPE and offline DISM servicing with a command walkthrough, in-place upgrades and Windows 11 readiness checks); quizzes and practice steps; data/courses-imaging-deep.js
- [x] 2026-11-29: Intune depth road (14 modules, Foundation to Senior): what Intune really is (MDM channel, IME, check-in), ten weekly Intune tickets, policy engine (CSPs, assignments, filters, conflicts, MDMWinsOverGP), Win32 apps end to end, Windows updates (rings, feature/quality/driver policies, Autopatch, hotpatch), troubleshooting toolkit (dsregcmd, MDM report, IME logs, remediations, Graph), a six-case casebook, Intune at scale (RBAC, scope tags, Multi Admin Approval, deployment plans, July 2026 licensing), endpoint architecture (cloud-native, co-management, Group Policy analytics), capstone lab "Werkstatt Weber GmbH", 10 interview questions
- [x] 2026-11-28: Microsoft 365 tenant administration depth road (14 modules, Foundation to Senior): what Microsoft 365 is and the sign-in chain, ten weekly admin tickets, licensing in depth (group licensing, licence errors, Teams and "no Teams" suites), Graph PowerShell (MSOnline and AzureAD retired), admin roles with PIM, administrative units and break-glass, service health, message center, mandatory MFA, audit retention and Secure Score, a six-case casebook, tenant governance, tenant hardening, capstone lab "Nordlicht Steuerberatung GmbH", 10 interview questions
- [x] 2026-11-28: Exchange Online depth road (15 modules, Foundation to Senior): what Exchange Online is, ten service desk mail tickets, how Outlook connects, SPF/DKIM/DMARC in depth, message trace and NDR codes (Get-MessageTraceV2), retention, holds, audit and eDiscovery, hybrid and migrations, a six-case casebook, hardening (legacy protocols, RBAC for Applications, EWS and SMTP AUTH retirements), mail design decisions, capstone lab "Kaffee & Co. GmbH", 10 interview questions
- [x] 2026-11-27: Active Directory depth road: new Foundation modules (what AD is, service desk tasks, sign-in chain), Professional deep dives (sites, replication and AD DNS; Kerberos, delegation and gMSA), Senior lifecycle module (DC upgrades, Windows Server 2025 functional level and 32k pages, migrations, forest recovery), capstone lab "corp.lab", 10 interview questions; modules ordered Foundation to Senior
- [x] 2026-11-27: security: @anthropic-ai/sdk 1.14.0 bundled into js/vendor/ (build notes and SHA-256 in js/vendor/README.md), KI loads it from the same origin, cached offline by sw.js; Content Security Policy in index.html (scripts only from self, connections only to self and api.anthropic.com)
- [x] 2026-11-28: speed pass, journey maps with XP/ranks/streak/badges, Deutsch Arcade (5 games), springs and ripples, EN/DE interface, store-ready manifest, AD incidents and network troubleshooting casebooks
- [x] 2026-11-27: Career tracks, 16 courses incl. Azure and Linux, Cisco CLI simulator, subnetting trainer
- [x] 2026-11-27: German A2.1 and B1.1 (14 lessons), KI tutor and German conversation partner

## Done 2026-12-02 outside the daily job
- All 40 days of the 8-week plan have detailed lessons (data/lessons-w*.js)
- New courses: macOS support and Jamf (courses-macos.js), Google Workspace administration (courses-gws.js)
- Ticket trainer priority rule implemented (js/priority.js)

## Job market feedback loop (from 2026-12-03)
- [ ] Monthly: re-count `data/market.js` from the newest analysed job ads (the private job-search repo has the raw data; only aggregated numbers go here, never company names or personal data)
- [ ] When a new tool shows up as a gap in 3+ ads, add a module for it (candidates now: Slack admin, 1Password, Kandji, VoIP desk phones)
