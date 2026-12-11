/* Detailed "Teach me" lessons for weeks 6, 7 and 8 of the 8-week quick start. Same block format as lessons.js. */
Object.assign(window.LESSONS = window.LESSONS || {}, {

"6-1": [
  ["part", "1", "Big picture"],
  ["one", "Support staff are the first line of security: they reset passwords, see phishing first, and decide whether a strange ticket is an attack. Know the threats and the safe habits."],
  ["parts", [["Phishing", "Fake mails or pages that steal passwords or install malware"], ["Ransomware", "Encrypts files and asks for money; often starts with phishing or a weak remote access"], ["Social engineering", "A caller pretends to be the boss or IT to get a reset"], ["Password spraying", "Trying common passwords on many accounts"], ["Unpatched systems", "Known holes that attackers scan for"]]],
  ["part", "2", "Go deeper"],
  ["h", "Safe habits on the service desk"],
  ["steps", ["Verify identity before resets and MFA changes (callback, manager, ID check)", "Never ask users for their password; never send passwords by mail or chat", "Treat urgency and authority ('the CEO needs this now') as a warning sign", "Report suspected phishing to the security team; do not just delete it", "Least privilege: standard user accounts, separate admin accounts"]],
  ["eg", "A caller says he is the CFO, travelling, phone lost, needs MFA removed now. The safe answer: verify through his assistant or a callback to the number in the directory, then issue a Temporary Access Pass. Attackers count on helpful support staff."],
  ["h", "The CIA triad"],
  ["parts", [["Confidentiality", "Only the right people see the data (permissions, encryption)"], ["Integrity", "Data is not changed without permission (hashes, logging)"], ["Availability", "Systems are there when needed (backups, redundancy)"]]],
  ["part", "3", "Practice"],
  ["steps", ["Write your identity verification procedure for password resets", "Find three signs of phishing in a real spam mail in your inbox (do not click)", "Explain ransomware to a manager in four sentences"]],
  ["links", [["Course: Identity and Access Management", "#/course/iam"]]],
  ["sum", ["Verify identity, never take passwords", "Urgency plus authority is a red flag", "Confidentiality, integrity, availability"]]
],

"6-2": [
  ["part", "1", "Big picture"],
  ["one", "Most attacks use holes that already have a fix. Patching quickly and keeping endpoint protection healthy closes most doors."],
  ["part", "2", "Go deeper"],
  ["h", "Patching Windows the managed way"],
  ["steps", ["Patch Tuesday: Microsoft releases security updates on the second Tuesday of each month", "Pilot ring (IT) gets updates first, then early users, then everyone", "Deadlines force the install and restart", "Report: which devices are behind? Chase them", "Third-party apps (browsers, PDF readers, Java) need patching too"]],
  ["cmd", "Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 5", "Last installed updates on a PC"],
  ["cmd", "winget upgrade --all", "Update apps installed with winget"],
  ["h", "Endpoint protection"],
  ["parts", [["Microsoft Defender Antivirus", "Built in; must be on and updated"], ["Defender for Endpoint (EDR)", "Detects attacks, isolates devices, records what happened"], ["BitLocker", "Disk encryption against theft"], ["Windows LAPS", "Unique local admin password per PC"], ["Attack surface reduction rules", "Block common malware tricks (for example Office starting scripts)"]]],
  ["cmd", "Get-MpComputerStatus | Select-Object AMServiceEnabled, AntivirusSignatureLastUpdated, RealTimeProtectionEnabled", "Is Defender running and updated?"],
  ["warn", "Do not let users postpone restarts forever. A patch that is installed but waiting for a restart does not protect the PC."],
  ["part", "3", "Practice"],
  ["steps", ["Check your PC's last updates and Defender status with the commands above", "Design three update rings for a 100-PC company", "Write the monthly patch report: devices, missing updates, actions"]],
  ["links", [["Course module: Endpoint security (MDM)", "#/module/mdm/endsec"]]],
  ["sum", ["Patch fast, in rings, with deadlines", "Defender, BitLocker, LAPS on every PC", "Restarts finish the job"]]
],

"6-3": [
  ["part", "1", "Big picture"],
  ["one", "A backup is only real if you have restored from it. The 3-2-1 rule keeps data safe from hardware failure, mistakes and ransomware."],
  ["parts", [["3 copies", "The original plus two backups"], ["2 media types", "For example disk and cloud"], ["1 off-site", "Away from the office; ideally one copy offline or immutable (cannot be changed)"]]],
  ["part", "2", "Go deeper"],
  ["h", "Backup types and words"],
  ["parts", [["Full", "Everything, slow, simple restore"], ["Incremental", "Only changes since the last backup; fast, restore needs the chain"], ["Differential", "Changes since the last full"], ["RPO", "How much data may be lost (for example 24 hours)"], ["RTO", "How fast it must be back (for example 4 hours)"]]],
  ["h", "What to back up"],
  ["steps", ["File servers and SharePoint/OneDrive (Microsoft 365 is not a backup by itself; retention helps but has limits)", "Domain controllers (system state)", "Databases and line-of-business apps", "Configurations of firewalls and switches", "Virtual machines (Hyper-V, VMware) with the hypervisor's backup tool"]],
  ["eg", "Ransomware encrypts the file server. The nightly backup on a NAS in the same network is encrypted too. Only the immutable cloud copy survives. That is why one copy must be off-site and protected."],
  ["cmd", "wbadmin start backup -backupTarget:E: -include:C: -quiet", "Windows Server Backup from the command line"],
  ["warn", "Test restores every month: one file, one folder, and once a year a whole server in an isolated network."],
  ["part", "3", "Practice"],
  ["steps", ["Back up a folder of your lab server with Windows Server Backup and restore one file", "Write RPO and RTO for three systems of a small company", "Write the restore test checklist"]],
  ["sum", ["3-2-1, with one copy offline or immutable", "RPO = data loss, RTO = downtime", "Only tested restores count"]]
],

"6-4": [
  ["part", "1", "Big picture"],
  ["one", "Virtualisation runs many servers on one physical host. Admins must know how to create, snapshot, move and monitor virtual machines."],
  ["svg", "hyperv", "One host, several VMs, virtual switches"],
  ["parts", [["Hyper-V", "Microsoft; built into Windows Server and Windows Pro"], ["VMware vSphere (ESXi + vCenter)", "Long-time market leader in companies"], ["Proxmox VE", "Open source, popular in smaller companies and labs"], ["Cloud VMs", "Azure, AWS: someone else's hypervisor"]]],
  ["part", "2", "Go deeper"],
  ["h", "Key concepts"],
  ["parts", [["vCPU / RAM / virtual disk", "Resources given to a VM; do not overcommit memory blindly"], ["Virtual switch", "External (real network), internal (host and VMs), private (VMs only)"], ["Checkpoint / snapshot", "Point-in-time state for quick rollback; NOT a backup, delete soon"], ["Live migration / vMotion", "Move a running VM to another host"], ["High availability cluster", "If a host dies, VMs restart on another"]]],
  ["cmd", "Get-VM | Select-Object Name, State, MemoryAssigned, Uptime", "Hyper-V: list VMs"],
  ["cmd", "Checkpoint-VM -Name DC01 -SnapshotName \"before-update\"", "Snapshot before a risky change"],
  ["warn", "Old snapshots grow and slow the VM down, and can fill the datastore. Never keep them for weeks, and never use them instead of backups."],
  ["part", "3", "Practice"],
  ["steps", ["Create a checkpoint, break something in the VM, revert", "Compare Hyper-V, VMware and Proxmox in a small table (cost, where used)", "Explain why a snapshot is not a backup"]],
  ["sum", ["Hosts run VMs; vSwitches connect them", "Snapshots are short-term undo, not backups", "Clusters and live migration keep services up"]]
],

"6-5": [
  ["part", "1", "Big picture"],
  ["one", "A firewall decides which traffic may pass between networks; a VPN connects remote users and sites safely. Both cause many 'it does not connect' tickets."],
  ["part", "2", "Go deeper"],
  ["h", "Firewall rules"],
  ["parts", [["Source", "Who: an IP, a network, a user group"], ["Destination", "Where: server, network, internet"], ["Service / port", "What: 443, 3389, 445"], ["Action", "Allow or deny; rules are checked top to bottom, first match wins"], ["Default", "Deny everything not allowed"], ["NAT", "Translates private addresses to the public one"]]],
  ["h", "VPN types"],
  ["parts", [["Remote access VPN", "Laptop to company (IPsec, SSL/TLS, WireGuard)"], ["Site-to-site VPN", "Branch office to head office, always on"], ["ZTNA", "Modern alternative: access to single apps after identity and device checks"]]],
  ["h", "Lab: OPNsense"],
  ["steps", ["Create an OPNsense VM with two network cards: WAN (external switch) and LAN (lab network)", "Set LAN to 10.10.10.1/24 and enable DHCP or keep it on the DC", "Create a rule: LAN to any, allow 80/443 and DNS to the DC only", "Turn on WireGuard or OpenVPN and connect from the host"]],
  ["eg", "After a firewall change at night, home office users get VPN error 809. The change calendar shows the IPsec ports (UDP 500, 4500) were closed by mistake. Escalate to the network team with the evidence."],
  ["part", "3", "Practice"],
  ["steps", ["Build the OPNsense lab", "Write three rules with source, destination, port, action and a comment", "Write the KB 'VPN error checklist'"]],
  ["links", [["Course module: Access control lists", "#/module/ccna-security/acl"]]],
  ["sum", ["Rules: source, destination, port, action; first match wins", "Default deny", "Check the change calendar when VPN breaks for many"]]
],

"7-1": [
  ["part", "1", "Big picture"],
  ["one", "Employers want to hear that you have used a real ticket tool. Set up a free Jira Service Management or ServiceNow developer instance and configure it like a small company's service desk."],
  ["svg", "ticket", "Where your tickets move during the day"],
  ["part", "2", "Go deeper"],
  ["steps", ["Create the free instance (Jira Service Management free plan or ServiceNow Personal Developer Instance)", "Request types: Incident, Hardware, Software, Access, Change", "Queues: Open P1/P2, Unassigned, My tickets", "SLAs: response and resolution per priority, business hours Mo-Fr 8-18 Europe/Berlin", "A customer portal and a test customer account"]],
  ["tip", "Take screenshots of each step for your GitHub portfolio; it turns a lab into proof."],
  ["part", "3", "Practice"],
  ["steps", ["Do the five setup steps", "Log three test tickets as the customer", "Check the SLA timers start"]],
  ["links", [["Course: Ticketing systems", "#/course/itsm"], ["Course module: Run your own service desk for a week", "#/module/itsm/itsmlab"]]],
  ["sum", ["Real tool, configured by you", "Request types, queues, SLAs, portal", "Screenshots for your portfolio"]]
],

"7-2": [
  ["part", "1", "Big picture"],
  ["one", "Today you work a full shift: 20 tickets from triage to resolution, with notes a colleague could follow."],
  ["part", "2", "Go deeper"],
  ["h", "Per ticket"],
  ["steps", ["Triage: incident or request, category, impact, urgency, priority", "Good short description: what + symptom + scope", "First reply to the user within the response SLA", "Work notes for each check with the result", "Escalate with the template, or resolve with cause and fix", "Link duplicates to a parent incident"]],
  ["tip", "Warm up in the Service desk simulator in this app, then enter the same kind of tickets in your real tool."],
  ["part", "3", "Practice"],
  ["steps", ["Play one live shift in the simulator and read the report", "Log and work 20 tickets in your Jira/ServiceNow instance", "Count: how many met the SLA, how many solved at 1st level"]],
  ["links", [["Service desk simulator", "#/desk"], ["Ticket trainer", "#/tickets"]]],
  ["sum", ["Triage, reply, notes, escalate or resolve", "Parent and child for outages", "Measure SLA and first-level resolution"]]
],

"7-3": [
  ["part", "1", "Big picture"],
  ["one", "An incident restores service fast, a problem finds the cause so it does not happen again, and a change makes the fix safely. Know how they connect."],
  ["steps", ["Many incidents with the same symptom", "Problem record: root cause analysis (5 Whys)", "Known error with a workaround for the service desk", "Change request for the permanent fix", "Close the problem; resolve the linked incidents"]],
  ["part", "2", "Go deeper"],
  ["h", "A real example"],
  ["p", "Every Monday morning 20 users report slow logons. Incident: give workarounds. Problem: 5 Whys finds a logon script mapping a drive to a retired server, waiting for timeouts. Change: remove the old mapping from the GPO (normal change, tested on a pilot OU, rollback = re-link the old GPO). Monday after: no tickets."],
  ["parts", [["Standard change", "Pre-approved, low risk"], ["Normal change", "Assessed, approved, scheduled"], ["Emergency change", "Fix a P1 now; document afterwards"]]],
  ["part", "3", "Practice"],
  ["steps", ["Write the 5 Whys for the slow logon example", "Write the change request with risk, test, rollback", "Create the problem and change in your ticket tool and link the incidents"]],
  ["links", [["Course module: Major incidents, problems, changes", "#/module/itsm/processes"], ["ITIL Foundation", "#/itil"]]],
  ["sum", ["Incident = restore, problem = cause, change = safe fix", "Known errors help the service desk", "Every change has a rollback plan"]]
],

"7-4": [
  ["part", "1", "Big picture"],
  ["one", "Good documentation means the next person (or you, in six months) fixes it in five minutes. Knowledge articles turn single fixes into team knowledge."],
  ["parts", [["KB article", "Title in user words, environment, cause, numbered steps, screenshots, owner, review date"], ["Runbook", "Step-by-step for IT tasks (monthly patching, onboarding)"], ["Network and system documentation", "Diagrams, IP plans, server lists, contacts, passwords in a password manager"], ["Change log", "What changed, when, by whom, why"]]],
  ["part", "2", "Go deeper"],
  ["h", "How to write a KB article"],
  ["steps", ["Title like the user would search: 'Outlook asks for password again and again'", "Applies to: Windows 11, new Outlook, Microsoft 365", "Cause in one or two sentences", "Fix in numbered steps, one action per step, with the exact menu path", "How to check it worked", "Owner and next review date"]],
  ["warn", "Never put passwords or personal data in KB articles or tickets. Use the password manager and link to it."],
  ["part", "3", "Practice"],
  ["steps", ["Write five KB articles from tickets you worked this week", "Draw your lab network with IPs (draw.io / diagrams.net)", "Put both in your homelab repo"]],
  ["links", [["Office handbook in this app (examples)", "#/handbook"]]],
  ["sum", ["Write for the next reader", "Titles in user words, steps with exact paths", "No secrets in documents"]]
],

"7-5": [
  ["part", "1", "Big picture"],
  ["one", "Support is not only tickets on a screen: phones, Teams Phone, desk moves, new hires and hardware swaps on site. Field support needs good preparation and good manners."],
  ["parts", [["Teams Phone", "Calling plans or Direct Routing; numbers assigned to users; call queues and auto attendants for the hotline"], ["Desk phones and headsets", "Firmware, pairing, sign-in"], ["On-site visit", "Prepare spare parts, tell the user when you come, leave the desk tidy"], ["Hardware swap", "Back up data (OneDrive), wipe and return the old device, update the inventory"]]],
  ["part", "2", "Go deeper"],
  ["h", "Common phone tickets"],
  ["parts", [["'My number does not work'", "Phone number assigned? Licence (Teams Phone)? Emergency address set?"], ["'Calls drop'", "Network quality (Call Quality Dashboard), Wi-Fi vs cable, headset"], ["'Hotline calls do not reach us'", "Call queue members, opening hours, holiday schedule"]]],
  ["h", "On-site checklist"],
  ["steps", ["Read the ticket and the device history before you go", "Bring adapters, cables, a spare mouse and keyboard", "Introduce yourself, explain what you will do and how long", "Test with the user before you leave", "Update the ticket and the asset inventory immediately"]],
  ["tip", "Field support is where users meet IT in person. Friendly, clear, on time: that is what they remember."],
  ["part", "3", "Practice"],
  ["steps", ["Write the hardware swap runbook (old laptop to new Autopilot laptop)", "List the questions for a 'calls drop' ticket", "Role-play an on-site visit in German with the phrases from the handbook"]],
  ["sum", ["Teams Phone: number, licence, call queues", "On-site: prepare, explain, test, document", "Update the inventory every time"]]
],

"8-1": [
  ["part", "1", "Big picture"],
  ["one", "Your homelab GitHub repo is your proof. A recruiter spends two minutes on it: make those two minutes show real skills, clearly."],
  ["part", "2", "Go deeper"],
  ["h", "What a strong repo contains"],
  ["parts", [["README", "Who you are, what the lab shows, a diagram, a table of contents"], ["Network diagram", "VMs, IPs, VLANs, firewall"], ["Scripts", "PowerShell and Bash with comments and a short explanation each"], ["Runbooks and KB articles", "Five to ten, written like at work"], ["Ticket tool screenshots", "Request types, SLAs, worked tickets"], ["What I learned", "Short notes on problems you solved"]]],
  ["warn", "Remove all real personal data, passwords, internal company names and IPs of real employers before you publish anything."],
  ["part", "3", "Practice"],
  ["steps", ["Rewrite the README with a diagram and a contents table", "Add one sentence per script: what problem it solves", "Ask a friend to read it for two minutes and tell you what they remember"]],
  ["sum", ["README, diagram, scripts, runbooks, screenshots", "Clean of secrets and personal data", "Two minutes to impress"]]
],

"8-2": [
  ["part", "1", "Big picture"],
  ["one", "Technical interviews for support roles test method more than memory: how you troubleshoot, how you explain, and whether you know when to escalate."],
  ["part", "2", "Go deeper"],
  ["h", "Questions you will get"],
  ["parts", [["'A user cannot print'", "Scope, queue, driver, network, server; show the method"], ["'Explain DNS'", "Names to IPs, records, what breaks without it"], ["'What happens when you type a URL?'", "DNS, TCP, TLS, HTTP"], ["'A user is locked out every morning'", "Saved old password, event 4740, the device"], ["'Difference between incident and problem?'", "Restore vs root cause"], ["'How do you prioritise?'", "Impact and urgency"]]],
  ["h", "The answer pattern"],
  ["steps", ["Repeat the question in your words", "Ask one or two clarifying questions", "Walk through your steps from simple to complex", "Say what you would document and when you would escalate"]],
  ["part", "3", "Practice"],
  ["steps", ["Answer ten questions from the Interview section out loud with a timer", "Record two answers and listen back", "Prepare one real story from your lab for each main topic"]],
  ["links", [["Interview practice", "#/interview"]]],
  ["sum", ["Method over memory", "Clarify, steps, document, escalate", "Real lab stories make answers believable"]]
],

"8-3": [
  ["part", "1", "Big picture"],
  ["one", "Behaviour questions check how you work with people. German companies also check your German, often with a few minutes of small talk or one question in German."],
  ["part", "2", "Go deeper"],
  ["h", "STAR method"],
  ["parts", [["Situation", "Where and when"], ["Task", "What was your job"], ["Action", "What YOU did, step by step"], ["Result", "What changed; numbers if possible"]]],
  ["h", "Prepare these stories"],
  ["steps", ["A difficult user or customer", "A problem you solved with a methodical approach", "A mistake you made and what you learned", "Working under pressure or with a deadline", "Learning something new quickly (your career change!)"]],
  ["h", "German you will need"],
  ["parts", [["Vorstellen", "Ich heiße ... und habe einen Master in ... Seit ... lerne ich IT-Administration."], ["Motivation", "Ich möchte im IT-Support arbeiten, weil ich gern Probleme löse und Menschen helfe."], ["Deutschniveau", "Mein Deutsch ist auf A2/B1-Niveau, und ich lerne jeden Tag weiter."], ["Nachfragen", "Könnten Sie die Frage bitte noch einmal wiederholen?"]]],
  ["part", "3", "Practice"],
  ["steps", ["Write five STAR stories in 6-8 sentences each", "Practise your German self-introduction until it takes 60 seconds", "Do a mock interview with a friend in English with one German question"]],
  ["links", [["Interview practice", "#/interview"], ["Deutsch Academy (German)", "https://asifiu.github.io/deutsch-academy/"]]],
  ["sum", ["STAR: situation, task, action, result", "Five stories ready", "A 60-second German introduction"]]
],

"8-4": [
  ["part", "1", "Big picture"],
  ["one", "Take the ITIL mock exam under exam conditions, then decide which certificate brings you closest to a job offer."],
  ["part", "2", "Go deeper"],
  ["h", "Mock exam rules"],
  ["steps", ["40 questions, 60 minutes, no notes", "Pass mark 26 of 40 (65%)", "Mark questions you were unsure about, even if right", "Review every wrong and unsure answer the same day"]],
  ["h", "Which certificate first?"],
  ["parts", [["ITIL Foundation", "Service desk and ITSM language; many German job ads mention ITIL"], ["Cisco CCST IT Support", "Entry-level, hands-on support skills"], ["Microsoft MD-102", "Endpoint administrator: Intune, Windows; strong for Microsoft shops"], ["AZ-900", "Cloud basics; cheap and quick"], ["Jamf 100 / Apple Device Support", "Free; useful if the target jobs use Macs"]]],
  ["tip", "Pick the certificate that the job ads you want actually ask for. Count them in 20 ads; the numbers decide."],
  ["part", "3", "Practice"],
  ["steps", ["Take the ITIL mock exam in this app", "Count certificate mentions in 20 job ads", "Book the exam date that fits your plan"]],
  ["links", [["ITIL Foundation in this app", "#/itil"]]],
  ["sum", ["Mock exam under real conditions", "Review unsure answers too", "Job ads decide the next certificate"]]
],

"8-5": [
  ["part", "1", "Big picture"],
  ["one", "Apply with proof: every application gets a CV and letter tailored to the ad, and links to evidence of the skills the ad asks for."],
  ["part", "2", "Go deeper"],
  ["h", "One application, done well"],
  ["steps", ["Read the ad: underline the five most important skills", "Match each skill to proof: course, lab, script, ticket tool, certificate", "Tailor the CV: those five skills near the top, truthful and specific", "Cover letter: why this company, two pieces of proof, your German level stated honestly", "Link the GitHub repo", "Track the application: date, contact, status, follow-up date"]],
  ["eg", "Ad: 'Microsoft 365, Intune, ticket system, German B1.' Proof: Intune course and lab with screenshots, Jira Service Management lab, Microsoft 365 trial tenant work, German level stated with 'actively improving'."],
  ["warn", "Never claim experience you do not have. Interviews and case studies find out quickly; truthful and specific beats impressive and vague."],
  ["part", "3", "Practice"],
  ["steps", ["Pick three real ads and do the matching table for each", "Write one tailored CV and letter", "Set up your tracking sheet and send the first application"]],
  ["sum", ["Five skills from the ad, each with proof", "Truthful, specific, tailored", "Track and follow up"]]
]
});
