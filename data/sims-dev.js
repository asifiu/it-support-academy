/* Simulations for Intune, Active Directory, Windows imaging and MDM (compact format, see data/sims-place.js). */
Object.assign(window.SIMS = window.SIMS || {}, {
  inplane: { t: "Intune: the device checks in", s: "Cloud control plane, device does the work", a: ["Admin", "Intune service", "Windows device"], p: "intune/inintro", st: [
    [0, 1, "Assign a policy", "The admin assigns a BitLocker policy to a device group.", { 1: "Policy queued" }],
    [1, 2, "Push notification", "Intune nudges the device (WNS push) to check in."],
    [2, 1, "Check-in (OMA-DM)", "The device connects and asks: what should I have?"],
    [1, 2, "Policy (CSP settings)", "Intune sends the settings; Windows applies them through CSPs.", { 2: "BitLocker on" }],
    [2, 1, "Report status", "The device reports success or error back to the portal.", { 1: "Succeeded" }]
  ], c: ["Who applies the settings: Intune or the device?", ["Intune in the cloud", "The device, after it checks in", "The admin's PC"], 1] },

  intix: { t: "Ticket: an app is missing on a new laptop", s: "The usual Intune desk path", a: ["User", "Agent", "Intune portal", "Laptop"], p: "intune/indesk", st: [
    [0, 1, "Where is Visio?", "A user misses an app."],
    [1, 2, "Device > Managed apps", "The agent sees the app is 'Available', not 'Required', for this user group."],
    [1, 0, "Company Portal", "Answer: install it yourself from Company Portal."],
    [0, 3, "Install", "The user installs it; the IME downloads and runs it.", { 3: "Visio installed" }],
    [1, 1, "Improve", "If many users need it: make it Required for their group."]
  ], c: ["An 'Available' app shows up where?", ["Installs silently", "In Company Portal for the user to install", "Nowhere"], 1] },

  compliance: { t: "From non-compliant to compliant", s: "Grace period, notification, access", a: ["Laptop", "Intune compliance", "User", "Conditional Access"], p: "intune/policies", st: [
    [0, 1, "Report: Defender off", "The laptop reports real-time protection off.", { 1: "Non-compliant (grace 1 day)" }],
    [1, 2, "Email", "Intune emails the user how to fix it."],
    [2, 0, "Turn Defender on", "The user follows the steps (or a remediation script does it)."],
    [0, 1, "Re-check", "On the next check-in the device is compliant.", { 1: "Compliant" }],
    [3, 2, "Access OK", "Conditional Access never had to block, because it was fixed inside the grace period."]
  ], c: ["What gives users time to fix a compliance problem before being blocked?", ["A grace period in the non-compliance actions", "A bigger disk", "A new licence"], 0] },

  wipe: { t: "Lost phone: retire or wipe?", s: "Remote actions with care", a: ["User", "Agent", "Intune", "Phone"], p: "intune/apps", st: [
    [0, 1, "Phone lost", "A user lost a phone."],
    [1, 1, "Company or personal?", "The agent checks ownership in Intune: personal (BYOD)."],
    [1, 2, "Retire", "Retire removes company apps and data only, personal photos stay.", { 3: "Company data removed" }],
    [1, 2, "Not wipe", "A full wipe would delete private data: only for company devices.", null, true],
    [1, 0, "Revoke sessions", "Also revoke sign-in sessions and document."]
  ], c: ["Lost BYOD phone: right action?", ["Wipe", "Retire", "Nothing"], 1] },

  filters: { t: "Assignment with a filter", s: "Only the right devices get the policy", a: ["Policy", "Group: All users", "Filter: corporate + Windows 11", "Devices"], p: "intune/inpolicy", st: [
    [0, 1, "Assigned to all users", "A strict policy is assigned to all users."],
    [1, 2, "Filter evaluated", "At check-in Intune evaluates the filter on each device.", { 2: "ownership=corporate, os=11" }],
    [2, 3, "Company Windows 11: applies", "Company laptops on Windows 11 get the policy."],
    [2, 3, "Personal PC: skipped", "A personal device is excluded; it shows 'Not applicable'.", null, true],
    [0, 0, "Conflict?", "If two policies set the same setting differently, the report shows 'Conflict': one setting, one profile."]
  ], c: ["What shows when two profiles set one setting differently?", ["Succeeded", "Conflict", "Pending forever"], 1] },

  win32: { t: "Win32 app: from package to installed", s: "IntuneWinAppUtil, detection, IME", a: ["Packager", "Intune", "IME on the PC", "Detection rule"], p: "intune/inwin32", st: [
    [0, 1, "Upload .intunewin", "The installer is packed with IntuneWinAppUtil and uploaded with install command and detection rule."],
    [1, 2, "Assignment", "The IME (Intune Management Extension) on the PC gets the app."],
    [2, 2, "Download + install", "It downloads the content and runs the silent install command.", { 2: "Exit code 0" }],
    [2, 3, "Detect", "The detection rule checks the product code or file.", { 3: "Detected" }],
    [3, 1, "Report Installed", "Status 'Installed'. A wrong detection rule shows 'failed' even after a good install."]
  ], c: ["The installer ran but Intune shows 'failed, not detected'. Fix what?", ["The detection rule", "The licence", "DNS"], 0] },

  rings: { t: "Windows updates in rings", s: "Pilot first, everyone later", a: ["Patch Tuesday", "Ring 0 IT", "Ring 1 early", "Ring 2 broad"], p: "intune/inupdate", st: [
    [0, 1, "Day 0", "The update installs on IT pilot devices first.", { 1: "Installed" }],
    [1, 1, "Problem found?", "IT tests apps and printers for 3 days."],
    [0, 2, "Day 3", "Early users (10 %) get it.", { 2: "Installed" }],
    [0, 3, "Day 7 + deadline", "Everyone else, with a deadline to force the restart.", { 3: "Installed" }],
    [2, 3, "Pause if broken", "If a ring breaks something, the admin pauses the following rings.", null, true]
  ], c: ["Why use update rings?", ["Find problems on a few devices before all", "Skip security updates", "Save licences"], 0] },

  mdmlog: { t: "Troubleshooting with the device's own logs", s: "Portal, MDM diagnostics, event logs", a: ["Agent", "Intune portal", "Device", "Logs"], p: "intune/introuble", st: [
    [0, 1, "Profile: Error", "The portal shows a profile in error for one laptop."],
    [0, 2, "Sync", "Agent syncs the device to rule out an old state."],
    [2, 3, "Export logs", "Settings > Access work or school > Export management log files (MDM diagnostic report)."],
    [3, 0, "Event 404", "DeviceManagement-Enterprise-Diagnostics-Provider shows the exact CSP error.", { 3: "CSP error found" }],
    [0, 1, "Fix setting", "The setting is not supported on this edition: assign a filter.", { 1: "Not applicable" }]
  ], c: ["Which Windows log shows MDM policy errors?", ["DeviceManagement-Enterprise-Diagnostics-Provider", "PrintService", "DNS Server"], 0] },

  espcase: { t: "Incident: new laptops hang on the ESP", s: "One app blocks the setup", a: ["New laptops", "Enrollment Status Page", "Big CAD app", "Admin"], p: "intune/incases", st: [
    [0, 1, "Setup starts", "New hires unbox laptops; the ESP waits for required apps."],
    [1, 2, "Waiting for CAD (6 GB)", "The large app downloads slowly on hotel Wi-Fi.", { 1: "Identifying apps..." }, true],
    [3, 1, "ESP: block only critical", "Admin changes the ESP to wait only for security agent, VPN and Office."],
    [1, 0, "Desktop sooner", "Users reach the desktop; CAD installs in the background.", { 0: "Working" }],
    [3, 3, "Post-incident note", "Rule written: big apps never block the ESP."]
  ], c: ["What should block the ESP?", ["Every app", "Only critical apps", "Nothing ever"], 1] },

  scope: { t: "Scope tags: each team sees its devices", s: "RBAC in Intune", a: ["Berlin desk agent", "Intune RBAC", "Berlin devices", "Hamburg devices"], p: "intune/inscale", st: [
    [1, 1, "Role + scope tag", "The Berlin desk has role 'Help Desk Operator' with scope tag 'Berlin'."],
    [0, 2, "Sync / restart", "The agent can act on Berlin devices.", { 2: "Allowed" }],
    [0, 3, "Wipe Hamburg?", "Hamburg devices are not even visible.", null, true],
    [1, 1, "Audit log", "Every action is logged with the admin's name."],
    [0, 0, "Least privilege", "Big estates use small roles plus scope tags instead of Global Admin."]
  ], c: ["What limits which devices an Intune admin sees?", ["Scope tags", "Wallpaper", "DHCP"], 0] },

  comgmt: { t: "Co-management: moving workloads", s: "ConfigMgr to Intune, one slider at a time", a: ["ConfigMgr", "Co-management slider", "Intune", "Device"], p: "intune/indesign", st: [
    [0, 3, "Manages everything", "Today ConfigMgr manages compliance, updates and apps."],
    [1, 1, "Compliance to Intune", "The admin moves the compliance workload to Intune for a pilot collection.", { 1: "Compliance: Intune (pilot)" }],
    [2, 3, "Policies from Intune", "Pilot devices now get compliance from Intune; the rest stays."],
    [1, 1, "Updates next", "Then Windows Update policies, then apps."],
    [2, 3, "Cloud-native", "Over time devices need ConfigMgr less and less."]
  ], c: ["How are workloads moved in co-management?", ["All at once", "Workload by workload with pilot collections", "Never"], 1] },

  werkstatt: { t: "Capstone: build a device estate", s: "From empty tenant to compliant fleet", a: ["You", "Intune", "Autopilot", "Laptops"], p: "intune/incapstone", st: [
    [0, 1, "Groups + filters", "Dynamic device groups by group tag and filters for corporate Windows 11."],
    [0, 1, "Baseline policies", "BitLocker, Defender, firewall, LAPS, compliance with grace period."],
    [0, 2, "Autopilot profile + ESP", "User-driven profile, ESP with only critical apps."],
    [2, 3, "Deploy 3 test laptops", "Unbox, sign in, ready.", { 3: "Compliant" }],
    [0, 0, "Document", "Write the design and the runbooks in the repo."]
  ], c: ["What should the ESP wait for?", ["All apps", "Only critical apps", "No apps"], 1] },

  inintv: { t: "Interview: 'A device is not compliant'", s: "A model answer", a: ["Interviewer", "You"], p: "intune/ininterview", st: [
    [0, 1, "Question", "Common endpoint question."],
    [1, 0, "Portal first", "'Device > Device compliance: which setting failed? When was the last check-in?'"],
    [1, 0, "Device side", "'Sync from Company Portal; check the event log if needed.'"],
    [1, 0, "Fix cause", "'Turn on the missing setting or update the OS; explain to the user.'"],
    [0, 0, "Strong", "Shows tool knowledge and method.", { 0: "Good" }]
  ], c: ["A device last checked in 40 days ago. Likely compliance result?", ["Compliant", "Non-compliant (validity period expired)", "Wiped"], 1] },

  adwhy: { t: "Why AD exists: one login for everything", s: "Central accounts instead of one per PC", a: ["Anna", "PC 1", "Domain controller", "File share"], p: "ad/adintro", st: [
    [0, 1, "Log on with FIRMA\\anna", "Anna logs on to any company PC with her domain account."],
    [1, 2, "Check with DC", "The PC asks the domain controller, not a local user list.", { 2: "Anna OK" }],
    [1, 3, "Open share", "Her group membership decides which shares she can open."],
    [2, 2, "Disable once", "When Anna leaves, IT disables her account once, everywhere.", { 2: "Disabled" }],
    [0, 1, "Logon refused", "Every PC now refuses her.", null, true]
  ], c: ["What is the main benefit of a domain?", ["Faster Wi-Fi", "Central accounts and policies for all PCs", "Free software"], 1] },

  unlock: { t: "Service desk: unlock and reset in AD", s: "With identity check", a: ["User", "Agent", "Active Directory", "User's PC"], p: "ad/addesk", st: [
    [0, 1, "Locked out", "User calls: account locked."],
    [1, 0, "Verify", "Callback or company procedure."],
    [1, 2, "Unlock-ADAccount", "Agent unlocks (and resets with change at next logon if asked).", { 2: "Unlocked" }],
    [1, 2, "Find cause", "Lockout source from event 4740: an old password on a phone."],
    [0, 3, "Log on", "User logs on and updates the phone.", { 3: "Logged on" }]
  ], c: ["Which event shows where a lockout came from?", ["4740", "4624", "1102"], 0] },

  adbuild: { t: "How a domain is built", s: "Forest, domain, DCs, OUs", a: ["Admin", "First DC", "DNS", "Second DC"], p: "ad/structure", st: [
    [0, 1, "Promote first DC", "Install AD DS and create a new forest corp.lab.", { 1: "Forest root" }],
    [1, 2, "AD-integrated DNS", "DNS zone with SRV records so clients can find DCs."],
    [0, 1, "OUs", "Create OUs for users, computers, groups, service accounts."],
    [0, 3, "Second DC", "A second DC joins and replicates: no single point of failure.", { 3: "Replicating" }],
    [3, 1, "Replication", "Changes on either DC replicate to the other."]
  ], c: ["Why at least two DCs?", ["Licence rules", "No single point of failure for logons", "Faster internet"], 1] },

  delegate: { t: "Delegation: helpdesk may reset, nothing else", s: "Least privilege in AD", a: ["Domain Admin", "OU 'Users-Berlin'", "Group 'Helpdesk-Berlin'", "Agent"], p: "ad/objects", st: [
    [0, 1, "Delegate control", "On the OU, grant the helpdesk group 'Reset password' and 'Unlock'.", { 1: "Delegated" }],
    [0, 2, "Agent in group", "The agent joins Helpdesk-Berlin."],
    [3, 1, "Reset Berlin user", "Works.", { 3: "Allowed" }],
    [3, 1, "Change a Domain Admin", "Not allowed: outside the OU and protected.", null, true],
    [0, 0, "No Domain Admin for desk", "The desk works without Domain Admin rights."]
  ], c: ["How do you let the helpdesk reset passwords without Domain Admin?", ["Delegate control on the OU", "Share the admin password", "Disable passwords"], 0] },

  repl: { t: "AD replication and health", s: "Why a change does not show on another DC", a: ["DC Berlin", "DC Hamburg", "Admin"], p: "ad/health", st: [
    [2, 0, "Create user", "Admin creates a user on DC Berlin."],
    [0, 1, "Replicate", "Changes replicate (within a site in seconds, between sites on a schedule)."],
    [1, 1, "Replication error", "Hamburg reports error 1722 (RPC unavailable): a firewall blocks RPC.", { 1: "Error 1722" }, true],
    [2, 1, "repadmin /replsummary", "Admin sees the failing link and fixes the firewall rule."],
    [0, 1, "Replicated", "Now the user exists in Hamburg too.", { 1: "OK" }]
  ], c: ["Which tool shows AD replication health?", ["repadmin /replsummary", "ping", "ipconfig"], 0] },

  sitelink: { t: "Sites: a branch user finds the nearest DC", s: "Subnets, sites and DC locator", a: ["Branch PC 10.20.x", "DNS", "DC Branch", "DC HQ"], p: "ad/sites", st: [
    [0, 1, "Which site am I in?", "The PC's subnet 10.20.0.0/16 is mapped to site 'Branch'."],
    [1, 0, "SRV for site Branch", "DNS returns DCs registered for that site first."],
    [0, 2, "Logon locally", "Logon goes to the local DC: fast.", { 2: "Serving branch" }],
    [2, 2, "Local DC down", "If the branch DC fails...", null, true],
    [0, 3, "Fallback to HQ", "...the PC uses a DC in another site, slower but working."]
  ], c: ["What maps a client to a site?", ["Its subnet", "Its hostname", "Its wallpaper"], 0] },

  kcd: { t: "Kerberos delegation: a web app acts for the user", s: "Constrained delegation", a: ["User", "Web app (svc account)", "KDC", "SQL server"], p: "ad/kerb", st: [
    [0, 1, "Open web app", "The user signs in to an intranet app with Kerberos."],
    [1, 2, "Ticket for SQL on behalf", "The app's service account asks for a ticket to SQL in the user's name."],
    [2, 2, "Allowed?", "Constrained delegation says this account may delegate only to MSSQLSvc/sql01.", { 2: "Allowed: sql01 only" }],
    [1, 3, "Query as the user", "SQL sees the real user and applies their permissions."],
    [1, 2, "To file server?", "Not in the list: refused.", null, true]
  ], c: ["Constrained delegation limits...", ["Which services an account may delegate to", "Password length", "DHCP scope"], 0] },

  adinc: { t: "Incident: Monday 08:05, nobody can log on in one site", s: "DC down, clients fall back", a: ["Users Hamburg", "DC Hamburg", "Admin", "DC Berlin"], p: "ad/incidents", st: [
    [0, 1, "Slow logons", "Hamburg logons take minutes or fail."],
    [2, 1, "Check DC", "The Hamburg DC rebooted for updates and NETLOGON did not start (disk full).", { 1: "Unhealthy" }, true],
    [0, 3, "Fallback", "Some clients fall back to Berlin over the slow link."],
    [2, 1, "Free disk, restart", "Admin frees space, NETLOGON starts, dcdiag passes.", { 1: "Healthy" }],
    [2, 2, "Prevent", "Disk monitoring and staggered DC patching."]
  ], c: ["Which tool checks a DC's health?", ["dcdiag", "notepad", "ping only"], 0] },

  tier: { t: "Tier model: admin creds never touch user PCs", s: "Why attackers get stuck", a: ["Attacker on a user PC", "Tier 2 (workstations)", "Tier 0 (DCs)", "Domain Admin"], p: "ad/tiering", st: [
    [0, 1, "Malware on PC", "An attacker controls one user PC.", null, true],
    [0, 0, "Look for admin creds", "They hunt for cached admin credentials in memory."],
    [3, 2, "DA logs on only to Tier 0", "Domain Admins sign in only on DCs and privileged access workstations, never on user PCs."],
    [0, 2, "Nothing to steal", "No Tier 0 credentials on the PC: the attacker cannot reach the DCs.", { 2: "Protected" }],
    [3, 3, "Separate accounts", "Each admin has separate accounts per tier."]
  ], c: ["Where may a Domain Admin account sign in?", ["Any PC", "Only Tier 0 systems (DCs, PAWs)", "Home laptops"], 1] },

  dcupgrade: { t: "Upgrading the domain: new DCs in, old out", s: "Functional level raised at the end", a: ["Old DCs (2016)", "New DCs (2025)", "Admin", "Functional level"], p: "ad/lifecycle", st: [
    [2, 1, "Add new DCs", "Promote new DCs and let them replicate.", { 1: "Replicating" }],
    [2, 1, "Move FSMO roles", "Transfer FSMO roles to a new DC; update DNS/DHCP settings."],
    [2, 0, "Demote old DCs", "Old DCs are demoted cleanly, one by one.", { 0: "Removed" }],
    [2, 3, "Raise level", "Only when all DCs are new, raise the functional level.", { 3: "Raised" }],
    [2, 2, "Test", "dcdiag, repadmin, logons from all sites."]
  ], c: ["When do you raise the functional level?", ["Before adding new DCs", "After all old DCs are gone", "Never"], 1] },

  corplab: { t: "Capstone: corp.lab from zero", s: "The build order", a: ["You", "DC01", "DC02", "Clients"], p: "ad/adcapstone", st: [
    [0, 1, "Forest + DNS", "Promote DC01, create corp.lab with DNS.", { 1: "Up" }],
    [0, 1, "OUs, groups, users", "Structure and AGDLP groups."],
    [0, 2, "Second DC", "DC02 for redundancy.", { 2: "Replicating" }],
    [3, 1, "Join + GPOs", "Clients join; drive maps and security GPOs apply.", { 3: "Joined" }],
    [0, 0, "Health + docs", "dcdiag and documentation in the repo."]
  ], c: ["Which comes first?", ["GPOs", "Forest and DNS", "Clients"], 1] },

  adintv: { t: "Interview: 'A GPO does not apply'", s: "A model answer", a: ["Interviewer", "You"], p: "ad/adinterview", st: [
    [0, 1, "Question", "Classic AD question."],
    [1, 0, "Scope", "'Linked to the right OU? Is the object in that OU? Computer or user part?'"],
    [1, 0, "Filtering", "'Security filtering and WMI filters; Authenticated Users needs read.'"],
    [1, 0, "Evidence", "'gpresult /r on the client, gpupdate /force, check replication.'"],
    [0, 0, "Strong", "Clear order, real commands.", { 0: "Good" }]
  ], c: ["Which command shows filtered-out GPOs?", ["gpresult /r", "whoami", "ipconfig"], 0] },

  wim: { t: "Servicing an image offline with DISM", s: "Mount, add, commit", a: ["Admin", "install.wim", "Mount folder", "Updated image"], p: "imaging/images", st: [
    [0, 1, "Mount image", "DISM /Mount-Image mounts index 1 to C:\\mount.", { 2: "Mounted" }],
    [0, 2, "Add update + driver", "DISM /Add-Package and /Add-Driver into the mounted image."],
    [0, 2, "Cleanup", "Component cleanup makes the image smaller."],
    [2, 3, "Commit", "DISM /Unmount-Image /Commit writes the changes.", { 3: "Patched" }],
    [0, 0, "Discard if wrong", "/Discard throws the changes away instead."]
  ], c: ["What saves changes when unmounting?", ["/Commit", "/Discard", "/Mount"], 0] },

  tasksq: { t: "A ConfigMgr task sequence runs", s: "Bare metal to domain-joined PC", a: ["PC (PXE)", "Distribution point", "Task sequence", "Domain"], p: "imaging/osd", st: [
    [0, 1, "PXE boot", "The PC boots from network and loads WinPE.", { 0: "WinPE" }],
    [2, 0, "Partition + apply image", "Disk is formatted; the Windows image is applied."],
    [2, 0, "Drivers + setup", "Model drivers are applied; Windows setup runs."],
    [0, 3, "Join domain", "The PC joins the domain and installs the client.", { 0: "Joined" }],
    [2, 0, "Apps + updates", "Apps and updates install; the PC is ready.", { 0: "Ready" }]
  ], c: ["What does PXE do?", ["Boots the PC from the network", "Encrypts the disk", "Sends email"], 0] },

  usmtsim: { t: "Moving a user to a new PC", s: "USMT and OneDrive", a: ["Old PC", "USMT store", "New PC", "OneDrive"], p: "imaging/usmt", st: [
    [0, 3, "Known folders already synced", "Desktop and Documents are in OneDrive (Known Folder Move)."],
    [0, 1, "scanstate", "USMT captures profile settings and local data to a store.", { 1: "Captured" }],
    [1, 2, "loadstate", "On the new PC the settings are restored.", { 2: "Settings restored" }],
    [3, 2, "Files come back", "OneDrive brings back the files after sign-in."],
    [2, 2, "User checks", "The user confirms everything is there before the old PC is wiped."]
  ], c: ["Which USMT tool captures the old profile?", ["scanstate", "loadstate", "sysprep"], 0] },

  apchoose: { t: "Classic Autopilot vs device preparation", s: "Two paths to the same desktop", a: ["Classic", "Hardware hash", "Device preparation", "Group of user"], p: "imaging/imgauto", st: [
    [0, 1, "Needs the hash", "Classic Autopilot needs the device registered (hardware hash) beforehand."],
    [1, 0, "Profile + ESP", "Then profile, branding and ESP."],
    [2, 3, "No hash needed", "Device preparation works from the user's group: the device is added during setup."],
    [2, 2, "Fewer options", "It has fewer pre-provisioning options than classic.", { 2: "Simpler" }],
    [0, 2, "Choose", "Choose by needs: pre-provisioning and self-deploying need classic."]
  ], c: ["Which Autopilot path needs the hardware hash beforehand?", ["Classic Autopilot", "Device preparation", "Neither"], 0] },

  winpe: { t: "WinPE rescue: fix a PC that does not boot", s: "Offline tools", a: ["Technician", "WinPE USB", "Broken Windows", "Fixed"], p: "imaging/imgwinpe", st: [
    [0, 1, "Boot from USB", "The PC starts into WinPE."],
    [1, 2, "Unlock BitLocker", "manage-bde -unlock with the recovery key.", { 2: "Unlocked" }],
    [1, 2, "DISM offline", "Remove a bad driver or package from the offline image."],
    [1, 2, "bcdboot", "Rebuild boot files if they are broken."],
    [2, 3, "Boots", "Windows starts again.", { 3: "OK" }]
  ], c: ["What is needed to access a BitLocker disk in WinPE?", ["The recovery key", "A new licence", "Nothing"], 0] },

  inplace: { t: "In-place upgrade to Windows 11", s: "Readiness check first", a: ["PC", "Readiness check", "Upgrade", "User"], p: "imaging/imgupgrade", st: [
    [0, 1, "TPM 2.0, Secure Boot, CPU", "Check the hardware requirements.", { 1: "Ready" }],
    [1, 2, "App compatibility", "Pilot group tests important apps."],
    [2, 0, "Upgrade keeps data", "In-place upgrade keeps apps, files and settings.", { 0: "Windows 11" }],
    [0, 3, "User works", "Next morning the user works as before."],
    [1, 1, "Not ready PC", "Unsupported hardware is planned for replacement, not forced.", null, true]
  ], c: ["What does an in-place upgrade keep?", ["Nothing", "Apps, files and settings", "Only the wallpaper"], 1] },

  imgcase: { t: "Incident: deployments fail on one model", s: "Missing storage driver", a: ["New model", "Task sequence", "Driver package", "Admin"], p: "imaging/imgcases", st: [
    [0, 1, "Deploy", "A new laptop model starts deployment."],
    [1, 1, "No disk found", "WinPE cannot see the NVMe disk.", { 1: "Failed" }, true],
    [3, 2, "Add driver to boot image", "Admin adds the storage driver to the boot image and the driver package."],
    [1, 0, "Retry", "Deployment succeeds.", { 0: "Ready" }],
    [3, 3, "Model checklist", "Every new model is tested before rollout."]
  ], c: ["WinPE does not see the disk. Usual cause?", ["Missing storage driver in the boot image", "Wrong wallpaper", "DNS"], 0] },

  estate: { t: "One estate, three deployment paths", s: "Choosing per device type", a: ["New laptop", "Lab PC", "Kiosk", "Deployment service"], p: "imaging/imgestate", st: [
    [0, 3, "Autopilot", "Employee laptops: Autopilot user-driven."],
    [1, 3, "Task sequence", "Lab PCs with special software: ConfigMgr OSD."],
    [2, 3, "Self-deploying", "Kiosks: Autopilot self-deploying, no user."],
    [3, 3, "One documentation", "Each path is documented with owner and tests.", { 3: "3 paths" }],
    [3, 3, "Review yearly", "Paths are reviewed as tools change."]
  ], c: ["Kiosk with no user: which path?", ["User-driven", "Self-deploying", "Manual"], 1] },

  waves: { t: "Windows 11 migration in waves", s: "Pilot, waves, tracking", a: ["Project", "Pilot (IT)", "Wave 1", "Wave 2"], p: "imaging/imgmigrate", st: [
    [0, 1, "Pilot", "IT devices first; issues logged.", { 1: "Done" }],
    [0, 2, "Wave 1: 20 %", "Departments with simple apps.", { 2: "Done" }],
    [0, 3, "Wave 2: rest", "Complex departments after fixes.", { 3: "In progress" }],
    [0, 0, "Dashboard", "Track readiness, success rate, tickets per wave."],
    [3, 3, "Stop if tickets spike", "A wave pauses if issues rise.", null, true]
  ], c: ["Why migrate in waves?", ["Limit risk and learn before the big groups", "It is slower on purpose", "Licences"], 0] },

  fahrrad: { t: "Capstone: deploy the PCs of a small factory", s: "Plan to handover", a: ["You", "Autopilot + Intune", "Office PCs", "Shop-floor kiosks"], p: "imaging/imgcapstone", st: [
    [0, 1, "Register devices", "Hashes uploaded; group tags 'office' and 'kiosk'."],
    [0, 1, "Profiles", "User-driven for office, self-deploying for kiosks."],
    [1, 2, "Office PCs", "Users sign in; apps install.", { 2: "Ready" }],
    [1, 3, "Kiosks", "Kiosks start in single-app mode.", { 3: "Kiosk mode" }],
    [0, 0, "Handover", "Runbooks and a test report."]
  ], c: ["How do you tell office PCs and kiosks apart in Autopilot?", ["Group tags", "Colour", "Serial ending"], 0] },

  imgintv: { t: "Interview: 'Autopilot fails, what do you do?'", s: "A model answer", a: ["Interviewer", "You"], p: "imaging/imginterview", st: [
    [0, 1, "Question", "Typical deployment question."],
    [1, 0, "Read the code", "'The error code first: 0x80180018 licence, 0x801c03ed device object.'"],
    [1, 0, "Check registration", "'Is the device registered and the profile assigned?'"],
    [1, 0, "Collect logs", "'mdmdiagnosticstool -area Autopilot.'"],
    [0, 0, "Strong", "Codes, checks, logs.", { 0: "Good" }]
  ], c: ["Which tool collects Autopilot logs?", ["mdmdiagnosticstool", "ping", "regedit"], 0] },

  mdmmam: { t: "MDM vs MAM on a phone", s: "Whole device or only company data", a: ["Company phone", "Private phone", "Intune", "Company data"], p: "mdm/concepts", st: [
    [2, 0, "MDM", "Company phone: fully managed; IT can wipe it.", { 0: "Managed device" }],
    [2, 1, "MAM only", "Private phone: only Outlook and Teams are protected by app policies.", { 1: "Apps protected" }],
    [1, 3, "Copy blocked", "Copying company text into a private app is blocked.", null, true],
    [2, 1, "Selective wipe", "If the person leaves, only company data in those apps is wiped."],
    [1, 1, "Photos stay", "Private data is never touched."]
  ], c: ["Which approach fits BYOD best?", ["Full MDM wipe", "MAM app protection", "No protection"], 1] },

  cfgca: { t: "Configuration, compliance, access", s: "Three parts working together", a: ["Configuration profile", "Device", "Compliance policy", "Conditional Access"], p: "mdm/config", st: [
    [0, 1, "Set BitLocker", "The profile turns encryption on.", { 1: "Encrypted" }],
    [2, 1, "Check", "Compliance checks encryption and OS version.", { 2: "Compliant" }],
    [3, 2, "Ask: compliant?", "At sign-in, Conditional Access asks for the compliance result."],
    [3, 1, "Grant", "Access to company data is granted."],
    [2, 2, "Old OS", "If the OS falls below the minimum, the device becomes non-compliant and access is blocked.", null, true]
  ], c: ["Which part BLOCKS access?", ["Configuration profile", "Conditional Access", "The user"], 1] },

  appupd: { t: "App and update management on all platforms", s: "One portal, many device types", a: ["Admin", "Intune", "Windows", "iPhone", "Mac"], p: "mdm/appsupd", st: [
    [0, 1, "Assign Teams to all", "One app assignment per platform."],
    [1, 2, "Win32 / Store", "Windows gets it through the IME or the Store."],
    [1, 3, "App Store (VPP)", "iPhones install it silently if supervised."],
    [1, 4, "PKG", "Macs install the package."],
    [1, 1, "Updates", "OS updates are enforced with rings (Windows) and update policies / DDM (Apple).", { 1: "Patched" }]
  ], c: ["How do supervised iPhones get apps without the user's Apple ID?", ["Apps and Books (VPP)", "Email", "Bluetooth"], 0] },

  laps: { t: "LAPS: a unique local admin password", s: "Rotate, read when needed, rotate again", a: ["Device", "Entra ID / AD", "Technician", "Audit log"], p: "mdm/endsec", st: [
    [0, 1, "Set + back up", "The device sets a random local admin password and stores it in Entra ID.", { 1: "Password stored" }],
    [2, 1, "Read password", "A technician with permission reads it for one device.", { 3: "Read logged" }],
    [2, 0, "Use it", "Local admin work on that PC only."],
    [0, 0, "Rotate after use", "After use (or on schedule) the password rotates.", { 1: "New password" }],
    [0, 0, "Others safe", "Every PC has a different password: one stolen PC exposes nothing else."]
  ], c: ["Why LAPS?", ["Same password everywhere", "Unique, rotating local admin passwords", "Faster boot"], 1] },

  mdmcase: { t: "Incident: personal iPhones blocked after a policy change", s: "Report-only would have caught it", a: ["Admin", "CA policy", "Personal iPhones", "Users"], p: "mdm/mdmcases", st: [
    [0, 1, "Require compliant device for all", "A policy meant for Windows targets all platforms."],
    [1, 2, "Not enrolled = not compliant", "Personal iPhones are not enrolled.", { 2: "Blocked" }, true],
    [3, 0, "200 tickets", "Users cannot open Outlook on their phones."],
    [0, 1, "Split policy", "Windows: compliant device. Mobile: app protection policy.", { 2: "Working" }],
    [0, 0, "Lesson", "Every CA change: report-only first, pilot group, rollback plan."]
  ], c: ["How should new Conditional Access policies start?", ["Enforced for all", "Report-only", "Disabled forever"], 1] }
});
