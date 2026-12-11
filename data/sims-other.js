/* Simulations for cloud, Azure, Linux, IAM, ticketing, macOS, Google Workspace, workplace tools and job search
   (compact format, see data/sims-place.js). */
Object.assign(window.SIMS = window.SIMS || {}, {
  azcore: { t: "A web app on Azure: the pieces", s: "Region, resource group, VM or App Service, storage", a: ["Admin", "Resource group", "App Service", "Storage account", "Users"], p: "cloud/azure", st: [
    [0, 1, "Create rg-web (West Europe)", "Everything for one app lives in one resource group in one region.", { 1: "rg-web" }],
    [0, 2, "Deploy the app", "A managed App Service runs the website; no OS to patch."],
    [0, 3, "Files in Blob storage", "Images go to a storage account."],
    [4, 2, "HTTPS request", "Users reach the app over HTTPS.", { 2: "Serving" }],
    [0, 1, "Delete the group", "At the end of a test, deleting the resource group removes everything and stops the costs."]
  ], c: ["What is a resource group?", ["A container for related Azure resources", "A user group", "A VLAN"], 0] },

  awsmap: { t: "AWS in Azure words", s: "The same ideas, other names", a: ["Task", "Azure", "AWS"], p: "cloud/aws", st: [
    [0, 1, "Virtual server", "Azure: Virtual Machine.", { 1: "VM" }],
    [0, 2, "Virtual server", "AWS: EC2 instance.", { 2: "EC2" }],
    [0, 1, "Object storage", "Azure: Blob storage. AWS: S3.", { 1: "Blob", 2: "S3" }],
    [0, 1, "Private network", "Azure: VNet. AWS: VPC.", { 1: "VNet", 2: "VPC" }],
    [0, 1, "Identity", "Azure: Entra ID and RBAC. AWS: IAM users, roles and policies.", { 1: "Entra + RBAC", 2: "IAM" }]
  ], c: ["The AWS name for object storage is...", ["EC2", "S3", "VPC"], 1] },

  blob: { t: "Azure storage: a file is uploaded and shared safely", s: "Redundancy and access with SAS", a: ["App", "Storage account (ZRS)", "3 zones", "Partner"], p: "azure/storage", st: [
    [0, 1, "Upload invoice.pdf", "The app writes the file into a blob container.", { 1: "Stored" }],
    [1, 2, "Copies in 3 zones", "Zone-redundant storage keeps copies in three datacentres of the region.", { 2: "3 copies" }],
    [0, 3, "SAS link, 24 h, read only", "Instead of making the container public, the app gives a time-limited SAS link."],
    [3, 1, "Download", "The partner downloads within 24 hours."],
    [3, 1, "After 24 h", "The link expires; access is denied.", null, true]
  ], c: ["How do you share one blob safely for a limited time?", ["Make the container public", "A SAS token with expiry and read only", "Email the storage key"], 1] },

  vmss: { t: "Scale out under load", s: "A VM scale set adds instances", a: ["Users", "Load balancer", "Scale set", "Autoscale rule"], p: "azure/compute", st: [
    [0, 1, "Normal traffic", "Two instances handle the load.", { 2: "2 VMs" }],
    [0, 1, "Lunch peak", "Requests triple; CPU goes over 70 %."],
    [3, 2, "Scale out +2", "The autoscale rule adds two instances.", { 2: "4 VMs" }],
    [1, 2, "Spread traffic", "The load balancer sends traffic to all healthy instances."],
    [3, 2, "Scale in at night", "Under 30 % CPU, instances are removed to save money.", { 2: "2 VMs" }]
  ], c: ["What adds instances automatically when CPU is high?", ["An autoscale rule", "A DNS record", "A backup"], 0] },

  nsg: { t: "Azure networking: an NSG checks traffic", s: "VNet, subnets, rules by priority", a: ["Internet", "NSG (web subnet)", "Web VM", "DB subnet"], p: "azure/vnet", st: [
    [0, 1, "TCP 443", "Rule 100: allow 443 from Internet.", { 1: "Allowed" }],
    [1, 2, "To web VM", "The request reaches the web server."],
    [0, 1, "TCP 3389 (RDP)", "No allow rule: the default deny blocks it.", null, true],
    [2, 3, "SQL 1433", "Web subnet may reach the DB subnet on 1433 only."],
    [0, 0, "Admin access", "Admins use Azure Bastion or VPN instead of open RDP."]
  ], c: ["How should admins reach VMs instead of public RDP?", ["Open 3389 to all", "Bastion or VPN", "Email"], 1] },

  azmon: { t: "Monitor, alert, restore", s: "Azure Monitor and Backup", a: ["VM", "Azure Monitor", "Admin", "Recovery Services vault"], p: "azure/monitor", st: [
    [0, 1, "Metrics + logs", "CPU, disk and event logs flow into Azure Monitor / Log Analytics."],
    [1, 2, "Alert: disk 95 %", "An alert rule notifies the admin by email/Teams.", { 2: "Alerted" }],
    [3, 0, "Nightly backup", "The VM is backed up every night with retention."],
    [0, 0, "Bad update", "A wrong change breaks the app.", null, true],
    [2, 3, "Restore", "Restore the VM or files from last night's recovery point.", { 0: "Restored" }]
  ], c: ["Where are Azure VM backups stored?", ["Recovery Services vault", "The VM's own disk", "DNS"], 0] },

  fhs: { t: "Moving around the Linux filesystem", s: "Paths and where things live", a: ["You", "/home/anna", "/etc", "/var/log"], p: "linux/shell", st: [
    [0, 1, "cd ~", "Your home folder: personal files.", { 0: "pwd: /home/anna" }],
    [0, 2, "cd /etc", "Configuration files (ssh, network, services)."],
    [0, 3, "cd /var/log", "Logs; tail -f follows a log live."],
    [0, 3, "grep -i error syslog", "Search inside a file for a word."],
    [0, 0, "Tab + history", "Tab completes paths, arrow-up repeats commands."]
  ], c: ["Where are most configuration files?", ["/etc", "/home", "/tmp"], 0] },

  sudo: { t: "Permissions and sudo", s: "Who may read, write, run", a: ["anna", "report.txt (rw-r-----)", "group sales", "sudo"], p: "linux/users", st: [
    [0, 1, "Owner: read + write", "anna owns the file: rw-.", { 1: "anna rw" }],
    [2, 1, "Group: read", "Members of sales may read: r--."],
    [0, 0, "Others: nothing", "Everyone else: ---. Numeric: 640."],
    [0, 3, "sudo systemctl restart nginx", "Admin tasks run with sudo; anna must be in the sudo group."],
    [3, 3, "Logged", "Every sudo command is logged in auth.log.", { 3: "Logged" }]
  ], c: ["What does chmod 640 give to the group?", ["Read only", "Read and write", "Nothing"], 0] },

  systemd: { t: "A service fails and comes back", s: "systemctl and journalctl", a: ["Admin", "systemd", "nginx", "Journal"], p: "linux/services", st: [
    [1, 2, "Start nginx", "At boot systemd starts enabled services."],
    [2, 3, "Error: port 80 in use", "nginx fails: another program uses port 80.", { 2: "failed" }, true],
    [0, 3, "journalctl -u nginx", "The admin reads the exact error."],
    [0, 1, "Stop the other service, restart", "systemctl restart nginx.", { 2: "active (running)" }],
    [0, 1, "enable", "systemctl enable nginx keeps it starting after reboots."]
  ], c: ["Which command shows the logs of one service?", ["journalctl -u name", "ls -la", "chmod"], 0] },

  lvm: { t: "A disk fills up: extend with LVM", s: "Add a disk, grow the volume", a: ["Admin", "New disk", "Volume group", "Logical volume /data"], p: "linux/storage", st: [
    [3, 3, "95 % full", "df -h shows /data almost full.", { 3: "95 %" }, true],
    [0, 1, "pvcreate", "A new disk becomes a physical volume."],
    [1, 2, "vgextend", "It is added to the volume group.", { 2: "+100 GB free" }],
    [2, 3, "lvextend -r", "The logical volume and its filesystem grow online.", { 3: "48 %" }],
    [0, 0, "No downtime", "Users kept working."]
  ], c: ["Which LVM command grows a logical volume?", ["lvextend", "pvremove", "mkfs"], 0] },

  cronscript: { t: "A script runs every night", s: "Bash + cron + log", a: ["cron", "backup.sh", "Backup folder", "Log file"], p: "linux/scripting", st: [
    [0, 1, "02:30", "cron starts the script on schedule.", { 0: "30 2 * * *" }],
    [1, 2, "tar /etc", "The script archives /etc with today's date."],
    [1, 2, "Delete > 7 days", "find ... -mtime +7 -delete keeps a week."],
    [1, 3, "Write result", "It logs 'OK' or the error.", { 3: "OK 02:31" }],
    [3, 3, "Check the log", "Without checking the log, a silent failure is worse than no script."]
  ], c: ["Which tool runs a script on a schedule on Linux?", ["cron", "ping", "chmod"], 0] },

  harden: { t: "Hardening a Linux server", s: "Close what you do not need", a: ["Admin", "Server", "Attacker"], p: "linux/hardening", st: [
    [0, 1, "Keys only", "SSH: PasswordAuthentication no, root login off.", { 1: "Keys only" }],
    [0, 1, "Firewall", "ufw: allow 22 from admin network, 443 from all; deny the rest."],
    [0, 1, "Updates", "Automatic security updates."],
    [2, 1, "Password spray on SSH", "An attacker tries passwords.", null, true],
    [1, 2, "Refused", "No password login exists: the attack has nothing to guess.", { 1: "Safe" }]
  ], c: ["Most effective SSH hardening?", ["Longer banner", "Keys only, no passwords, no root login", "Change the hostname"], 1] },

  fourA: { t: "The four A's at work", s: "Identify, authenticate, authorise, account", a: ["Anna", "Entra ID", "Finance share", "Audit log"], p: "iam/basics", st: [
    [0, 1, "I am anna@", "Identification: she claims an identity."],
    [0, 1, "Password + passkey", "Authentication: she proves it.", { 1: "Authenticated" }],
    [0, 2, "Open finance folder", "Authorisation: her groups decide; she may read, not write.", { 2: "Read only" }],
    [2, 3, "Logged", "Accounting: who opened what, when.", { 3: "Entry written" }],
    [0, 2, "Try to delete", "Not authorised: denied and logged.", null, true]
  ], c: ["Checking her group membership for the folder is...", ["Authentication", "Authorisation", "Identification"], 1] },

  agdlp: { t: "AGDLP: access through nested groups", s: "Account, Global, Domain local, Permission", a: ["Anna (account)", "GG-Sales (global)", "DL-Share-Sales-RW (domain local)", "Sales folder (permission)"], p: "iam/authz", st: [
    [0, 1, "Member of role group", "Anna is in GG-Sales because she works in sales."],
    [1, 2, "Nested", "GG-Sales is a member of DL-Share-Sales-RW."],
    [2, 3, "Permission on folder", "Only the domain local group has Modify on the folder.", { 3: "DL has Modify" }],
    [0, 3, "Anna can write", "Her token contains both groups: access works.", { 0: "Modify" }],
    [0, 1, "Moves to HR", "Remove her from GG-Sales: access is gone, no folder change needed."]
  ], c: ["In AGDLP, permissions are given to...", ["Users", "Global groups", "Domain local groups"], 2] },

  phs: { t: "Hybrid identity: a password change syncs", s: "AD to Entra ID with password hash sync", a: ["Anna", "Active Directory", "Entra Connect", "Entra ID"], p: "iam/hybrid", st: [
    [0, 1, "Change password", "Anna changes her password on her domain PC."],
    [1, 2, "Hash of the hash", "Entra Connect reads it and sends a hash of the hash.", { 2: "PHS cycle" }],
    [2, 3, "Synced in ~2 min", "Password hash sync runs about every 2 minutes.", { 3: "Updated" }],
    [0, 3, "Sign in to Teams", "The new password works in the cloud too."],
    [1, 1, "Name changed in Entra?", "For synced users, attributes are mastered in AD: change them there.", null, true]
  ], c: ["Where do you change the department of a synced user?", ["In Entra ID", "In Active Directory", "In Teams"], 1] },

  mfafatigue: { t: "Case: MFA prompts at night", s: "Contain an attacker who knows the password", a: ["Attacker", "Entra ID", "User's phone", "Admin"], p: "iam/iamcases", st: [
    [0, 1, "Correct password", "The attacker has the password and tries to sign in.", null, true],
    [1, 2, "Approve?", "Push requests arrive at 03:00; number matching makes blind approval hard.", { 2: "Denied" }],
    [2, 3, "User reports", "The user reports the prompts in the morning."],
    [3, 1, "Reset + revoke", "Password reset, sessions revoked, sign-in logs checked.", { 1: "Contained" }],
    [3, 3, "Upgrade MFA", "Phishing-resistant methods for this group."]
  ], c: ["Unexpected MFA prompts mean...", ["A glitch", "Someone knows the password", "Low battery"], 1] },

  itsmflow: { t: "Why companies use a ticket system", s: "Every request is recorded, routed and measured", a: ["Email / phone / portal", "Ticket system", "Right team", "Report"], p: "itsm/why", st: [
    [0, 1, "3 channels, 1 queue", "All contacts become tickets in one place.", { 1: "Logged" }],
    [1, 2, "Routing", "Category and location send it to the right group."],
    [2, 1, "History", "The next agent sees everything already tried."],
    [1, 3, "Numbers", "Reports show volume, SLA, top problems.", { 3: "Dashboard" }],
    [0, 2, "Email to a colleague directly", "Bypassing the system: no record, no SLA, lost knowledge.", null, true]
  ], c: ["Main value of a ticket system?", ["Nicer emails", "Record, route, track and measure work", "Faster Wi-Fi"], 1] },

  escalnote: { t: "A good escalation note", s: "So the next team needs no call", a: ["1st level agent", "Ticket work note", "2nd level"], p: "itsm/writing", st: [
    [0, 1, "Symptom + scope", "'VPN error 809 for 6 home users since 07:30; office fine.'"],
    [0, 1, "Checks with results", "'Internet OK, client reinstalled on one laptop: same error.'"],
    [0, 1, "Evidence + theory", "'Firewall change CHG0031 last night 22:00; IPsec ports?'"],
    [1, 2, "Clear ask", "'Please check UDP 500/4500 on the edge firewall. Users reachable on Teams.'", { 2: "Starts at once" }],
    [0, 2, "'VPN broken pls check'", "A bad note costs an hour of calls.", null, true]
  ], c: ["What must an escalation note contain?", ["Only 'please check'", "Symptom, scope, checks, evidence, the ask", "The user's password"], 1] },

  problemflow: { t: "From incidents to a permanent fix", s: "Incident, problem, known error, change", a: ["Incidents", "Problem record", "Known error", "Change"], p: "itsm/processes", st: [
    [0, 1, "Same symptom x 12", "Twelve 'slow logon on Monday' incidents are linked to one problem."],
    [1, 1, "Root cause (5 Whys)", "A logon script maps a drive to a retired server.", { 1: "Cause found" }],
    [1, 2, "Workaround", "Known error article for the desk: disconnect the old drive."],
    [1, 3, "Normal change", "Remove the mapping from the GPO; tested, with rollback.", { 3: "Implemented" }],
    [3, 0, "No new incidents", "The next Monday has no tickets; the problem closes."]
  ], c: ["What does problem management look for?", ["The quickest restart", "The root cause", "A new user"], 1] },

  kbloop: { t: "Knowledge-centred service loop", s: "Search, use, improve, publish", a: ["Agent", "Knowledge base", "Self-service portal", "Users"], p: "itsm/knowledge", st: [
    [0, 1, "Search first", "The agent searches the KB for 'Outlook password prompt'."],
    [1, 0, "Article found", "Steps work but one is outdated."],
    [0, 1, "Fix the article", "The agent updates it while working.", { 1: "Updated" }],
    [1, 2, "Publish to portal", "The user version goes to the portal."],
    [3, 2, "Users solve it", "Next time users fix it themselves: fewer tickets.", { 3: "Self-service" }]
  ], c: ["In KCS, when do you update an article?", ["Once a year", "While working the ticket", "Never"], 1] },

  jsmsetup: { t: "Your own service desk lab", s: "From empty site to working queue", a: ["You", "Jira Service Management", "Test customer", "Agent view"], p: "itsm/itsmlab", st: [
    [0, 1, "Request types", "Incident, hardware, software, access, change.", { 1: "5 types" }],
    [0, 1, "SLAs + calendar", "Response and resolution times, business hours Europe/Berlin."],
    [2, 1, "Portal request", "A test customer reports 'printer offline'."],
    [1, 3, "Queue + SLA timer", "It appears in the queue with a running SLA.", { 3: "SLA 1 h" }],
    [3, 2, "Resolve with note", "You answer, resolve, and add a KB article: proof for your CV."]
  ], c: ["What makes this lab good CV proof?", ["Screenshots of configured SLAs, queues and worked tickets", "Only the login page", "Nothing"], 0] },

  macfirst: { t: "First evening on a Mac", s: "Where the Windows things are", a: ["You", "Finder", "System Settings", "Activity Monitor"], p: "macos/plan", st: [
    [0, 1, "File Explorer?", "Finder: files and folders.", { 1: "Found" }],
    [0, 2, "Control Panel?", "System Settings.", { 2: "Found" }],
    [0, 3, "Task Manager?", "Activity Monitor; Force Quit: Cmd+Option+Esc.", { 3: "Found" }],
    [0, 0, "Spotlight", "Cmd+Space opens anything by name."],
    [0, 0, "About This Mac", "Model, chip, macOS version: the first fact in every Mac ticket."]
  ], c: ["The Mac version of Task Manager is...", ["Finder", "Activity Monitor", "Keychain"], 1] },

  tcc: { t: "Privacy permission: screen sharing is black", s: "macOS asks before apps may record the screen", a: ["Teams", "macOS privacy (TCC)", "User", "System Settings"], p: "macos/settings", st: [
    [0, 1, "Share screen", "Teams asks for Screen Recording permission."],
    [1, 2, "Allow?", "The user clicked 'Don't Allow' weeks ago.", { 1: "Denied" }, true],
    [2, 3, "Privacy & Security", "Settings > Privacy & Security > Screen & System Audio Recording: turn Teams on."],
    [2, 0, "Quit and reopen", "Cmd+Q, start Teams again.", { 1: "Allowed" }],
    [0, 0, "Sharing works", "The other side sees the screen."]
  ], c: ["Screen share black on a Mac. Where to fix?", ["Displays", "Privacy & Security > Screen Recording", "Users & Groups"], 1] },

  securetoken: { t: "Secure Token and bootstrap token", s: "Why the MDM can add new users to FileVault", a: ["First user", "Mac", "MDM (Jamf/Intune)", "New user"], p: "macos/users", st: [
    [0, 1, "Gets Secure Token", "The first account created gets a Secure Token: it can unlock FileVault.", { 1: "Token: user 1" }],
    [1, 2, "Escrow bootstrap token", "The Mac escrows a bootstrap token to the MDM.", { 2: "Bootstrap stored" }],
    [3, 1, "Signs in later", "A second user signs in (for example via Platform SSO)."],
    [2, 1, "Grant token", "The bootstrap token lets the Mac give the new user a Secure Token too.", { 1: "Token: user 2" }],
    [3, 1, "Unlocks FileVault", "Now user 2 can unlock the disk at startup."]
  ], c: ["What lets the MDM give Secure Tokens to new accounts?", ["APNs", "The bootstrap token", "Keychain"], 1] },

  fvrecover: { t: "FileVault recovery call", s: "Verify, read, rotate", a: ["User", "Agent", "Jamf / Intune", "Mac"], p: "macos/filevault", st: [
    [0, 1, "Forgot password, FileVault on", "The user cannot unlock the Mac."],
    [1, 0, "Verify identity", "Company procedure; serial number from the user."],
    [1, 2, "Read recovery key", "The escrowed personal recovery key is read (and logged).", { 2: "Read logged" }],
    [0, 3, "Unlock", "The user enters the key and sets a new password.", { 3: "Unlocked" }],
    [1, 2, "Rotate key", "Issue a new recovery key afterwards.", { 2: "New key" }]
  ], c: ["After using a FileVault recovery key you should...", ["Turn FileVault off", "Rotate the key", "Nothing"], 1] },

  keychainsync: { t: "Keychain prompt after a password change", s: "Login keychain still has the old password", a: ["IT", "Account password", "Login keychain", "User"], p: "macos/keychain", st: [
    [0, 1, "Password reset", "IT resets the account password.", { 1: "New" }],
    [3, 2, "Keychain still old", "The login keychain is locked with the old password.", { 2: "Old password" }, true],
    [2, 3, "Prompts", "Apps keep asking for the keychain password."],
    [3, 2, "Update or reset", "Knows old password: update it. Otherwise: Reset Default Keychains (local saved passwords are lost).", { 2: "Synced" }],
    [3, 3, "Prompts stop", "Ask before resetting: saved passwords may be gone."]
  ], c: ["Why do keychain prompts appear after an admin reset?", ["Wi-Fi", "Keychain still uses the old password", "FileVault off"], 1] },

  macterm: { t: "Mac Terminal: facts in seconds", s: "Commands support uses", a: ["You", "Terminal", "Answer"], p: "macos/terminal", st: [
    [0, 1, "sw_vers", "macOS version and build.", { 2: "macOS 26.x" }],
    [0, 1, "system_profiler SPHardwareDataType", "Model, chip, memory, serial.", { 2: "Serial C02..." }],
    [0, 1, "df -h", "Free disk space.", { 2: "12 GB free" }],
    [0, 1, "sudo profiles list", "Installed configuration profiles from the MDM.", { 2: "9 profiles" }],
    [0, 1, "sudo jamf policy", "On Jamf Macs: run policies now."]
  ], c: ["Which command shows the macOS version?", ["sw_vers", "ver", "uname -win"], 0] },

  maccase: { t: "Case study: Macs stop getting profiles", s: "Answer like a senior", a: ["You", "Many Macs", "Jamf", "Apple APNs"], p: "macos/casestudy", st: [
    [0, 1, "Scope", "Many Macs at once, since today."],
    [0, 3, "APNs certificate?", "Many devices at once points to the push certificate.", { 3: "Expired" }, true],
    [0, 3, "Renew with same Apple ID", "Renew it with the SAME Apple ID; otherwise devices must re-enrol.", { 3: "Renewed" }],
    [2, 1, "Push works", "Devices check in again and get profiles.", { 1: "Profiles OK" }],
    [0, 0, "Prevent", "Calendar reminder and a shared team Apple ID."]
  ], c: ["Many Apple devices stop checking in at once. First suspect?", ["One user's keychain", "The APNs push certificate", "Wi-Fi"], 1] },

  gwsmap: { t: "Google Workspace for Microsoft people", s: "Same jobs, other names", a: ["Task", "Microsoft 365", "Google Workspace"], p: "gws/overview", st: [
    [0, 1, "Mail", "Exchange Online / Outlook.", { 2: "Gmail" }],
    [0, 1, "Team files", "SharePoint / Teams files.", { 2: "Shared drives" }],
    [0, 1, "Admin console", "Microsoft 365 admin center.", { 2: "admin.google.com" }],
    [0, 1, "Policies", "AD OUs + Group Policy / Intune.", { 2: "OUs with inherited settings" }],
    [0, 1, "Legal hold", "Purview.", { 2: "Vault" }]
  ], c: ["The Google Workspace place for team-owned files is...", ["My Drive", "Shared drives", "Gmail"], 1] },

  gwsou: { t: "OU inheritance in Google Workspace", s: "A setting flows down the tree", a: ["Root OU", "Staff", "Staff/Sales", "Contractors"], p: "gws/users", st: [
    [0, 0, "External sharing: off", "Set at the top: nobody may share outside.", { 0: "Off" }],
    [0, 1, "Inherited", "Staff inherits 'off'.", { 1: "Off (inherited)" }],
    [1, 2, "Override: allowlisted domains", "Sales may share with partner domains only.", { 2: "Allowlist" }],
    [0, 3, "Inherited", "Contractors stay at 'off'.", { 3: "Off" }],
    [2, 2, "One user, one OU", "A user is in exactly one OU; groups are for mail and access."]
  ], c: ["How many OUs can a Google Workspace user be in?", ["One", "Many", "None"], 0] },

  drivelost: { t: "A leaver's files in My Drive", s: "Why shared drives matter", a: ["Leaver", "My Drive", "Admin", "Manager"], p: "gws/drive", st: [
    [0, 1, "Team files in My Drive", "Customer folders live in the leaver's personal drive.", null, true],
    [2, 1, "Before deleting", "Admin transfers ownership to the manager.", { 1: "Transferred" }],
    [1, 3, "Manager owns them", "The manager has the files."],
    [2, 2, "Better: shared drive", "Team files move to a shared drive owned by the organisation."],
    [3, 2, "Leavers do not matter", "Next time nothing has to be rescued."]
  ], c: ["Where should team files live in Google Workspace?", ["My Drive", "Shared drives", "Gmail drafts"], 1] },

  apiaccess: { t: "A third-party app wants Gmail access", s: "API controls decide", a: ["User", "Unknown app", "Google Workspace API controls", "Admin"], p: "gws/security", st: [
    [0, 1, "Sign in with Google", "A user tries an AI note app."],
    [1, 2, "Wants read all Gmail", "The app requests broad Gmail scopes."],
    [2, 1, "Blocked: not trusted", "Admin policy allows only trusted apps for high-risk scopes.", null, true],
    [0, 3, "Request", "The user asks IT to review the app."],
    [3, 2, "Trust or decline", "After review, the app is trusted with limited scopes or declined.", { 2: "Reviewed" }]
  ], c: ["What controls which third-party apps may read Gmail?", ["API controls (app access)", "Shared drives", "Vault"], 0] },

  accountwipe: { t: "Lost personal phone with Workspace mail", s: "Account wipe vs device wipe", a: ["User", "Admin", "Phone (BYOD)"], p: "gws/devices", st: [
    [0, 1, "Phone lost", "A user lost their personal phone."],
    [1, 2, "Account wipe", "Removes only the work account and its data.", { 2: "Work data gone" }],
    [1, 2, "Device wipe?", "Would erase the whole personal phone: only for company devices.", null, true],
    [1, 1, "Reset sign-in cookies", "Signs the user out of all sessions."],
    [0, 0, "Back to work", "On a new phone, the user signs in again."]
  ], c: ["Lost BYOD phone in Google Workspace: right action?", ["Device wipe", "Account wipe", "Nothing"], 1] },

  vaulthold: { t: "Vault hold before deleting a user", s: "Keep data for a legal case", a: ["HR / Legal", "Admin", "Vault", "User account"], p: "gws/vaultgam", st: [
    [0, 1, "Keep mails", "Legal needs a leaver's mail and files."],
    [1, 2, "Create hold", "A Vault hold on the user's Gmail and Drive.", { 2: "Hold active" }],
    [1, 3, "Suspend, later delete", "The account can be deleted; held data stays in Vault."],
    [0, 2, "Search + export", "Legal searches and exports."],
    [1, 1, "GAM report", "gam print users with suspended status for the monthly check."]
  ], c: ["What preserves a user's data even after deletion?", ["A Vault hold", "Shared drive", "Calendar"], 0] },

  gwsleaver: { t: "Leaver in Google Workspace", s: "The order of steps", a: ["HR", "Admin", "Account", "Manager"], p: "gws/gwscases", st: [
    [0, 1, "Last day 17:00", "HR confirms the time."],
    [1, 2, "Suspend + reset cookies", "Blocks sign-in and ends sessions.", { 2: "Suspended" }],
    [1, 2, "Revoke app tokens", "Third-party app access is removed."],
    [1, 3, "Transfer Drive + Calendar", "Ownership to the manager; mail routed or delegated.", { 3: "Has the files" }],
    [1, 2, "Delete after retention", "Licence freed later."]
  ], c: ["First step at the exit time?", ["Delete the user", "Suspend and reset sign-in cookies", "Change the logo"], 1] },

  oktaassign: { t: "Okta: why a user cannot see an app", s: "Assignments and the System Log", a: ["User", "Okta dashboard", "App assignments", "Admin"], p: "workplace/okta", st: [
    [0, 1, "Where is Slack?", "The app tile is missing."],
    [3, 2, "Check assignments", "Slack is assigned to group 'Sales', the user is in 'Support'.", null, true],
    [3, 2, "Add correct group", "Assign Slack to 'Support' (with approval).", { 2: "Assigned" }],
    [2, 1, "Tile appears", "The tile shows; provisioning creates the Slack account.", { 1: "Slack visible" }],
    [3, 3, "System Log", "The log shows the assignment and the provisioning event."]
  ], c: ["A user cannot see an app in Okta. First check?", ["The laptop", "The app's assignments", "DNS"], 1] },

  confkb: { t: "From a ticket to a Confluence article", s: "Documentation people use", a: ["Agent", "Confluence (IT Help)", "JSM portal", "User"], p: "workplace/confluence", st: [
    [0, 1, "Write how-to", "Title in user words, steps, screenshots, label 'vpn'.", { 1: "Published" }],
    [1, 2, "Linked to portal", "The JSM portal searches the IT Help space."],
    [3, 2, "Types 'vpn'", "The user starts a request and sees the article."],
    [3, 3, "Solves it", "Self-service: no ticket needed.", { 3: "Solved" }],
    [0, 1, "Review date", "Owner and review date keep it current."]
  ], c: ["What makes users find articles in Confluence?", ["Titles in user words and labels", "Long PDFs", "Passwords inside"], 0] },

  assetlife: { t: "A laptop's life in Snipe-IT", s: "Tag, check out, check in, re-issue", a: ["Warehouse", "Snipe-IT", "Employee", "Next employee"], p: "workplace/assets", st: [
    [0, 1, "Receive + tag", "Asset tag, serial, model recorded.", { 1: "Ready to deploy" }],
    [1, 2, "Check out", "Assigned to Anna with signed handover.", { 1: "Deployed: Anna" }],
    [2, 1, "Check in at offboarding", "Returned on her last day.", { 1: "Pending: wipe" }],
    [1, 1, "Wipe + update", "Data wiped, OS updated.", { 1: "Ready to deploy" }],
    [1, 3, "Re-issue", "Goes to a new hire; history keeps every owner."]
  ], c: ["Where do laptops get lost most often?", ["At purchase", "At offboarding without check-in", "During updates"], 1] },

  roomfix: { t: "Meeting room black: 2 minutes left", s: "Fast fix routine", a: ["Reception", "Display", "Room system", "IT"], p: "workplace/rooms", st: [
    [0, 3, "Screen black!", "Customers are waiting."],
    [3, 1, "Input?", "Remote: input on HDMI 2, should be HDMI 1.", { 1: "Wrong input" }, true],
    [3, 1, "Switch input", "Picture appears.", { 1: "OK" }],
    [3, 2, "No sound?", "USB cable to the speaker bar loose; reseat it.", { 2: "Audio OK" }],
    [3, 3, "Weekly room walk", "Prevent with a weekly test call."]
  ], c: ["First check for a black meeting-room screen?", ["Re-image", "Display input and power", "Call Microsoft"], 1] },

  jobfunnel: { t: "Where IT jobs are found", s: "From job portals to an interview", a: ["You", "Job portals + alerts", "Company career page", "Recruiter"], p: "jobsearch/search", st: [
    [1, 0, "Daily alerts", "Bundesagentur, StepStone, LinkedIn, Indeed alerts with your keywords."],
    [0, 0, "Filter", "Skip ads that need C1 German or a driving licence you lack; note the blocker."],
    [0, 2, "Apply on the company page", "The company's own career page is often faster and more reliable."],
    [3, 0, "Recruiter message", "A good LinkedIn profile brings recruiters to you."],
    [0, 0, "Track", "A tracker with date, status, follow-up."]
  ], c: ["Where is applying often most reliable?", ["The company's own career page", "Random emails", "Social media comments"], 0] },

  cvread: { t: "How a German CV is read", s: "ATS first, then a person in 30 seconds", a: ["CV (PDF)", "ATS parser", "Recruiter", "Hiring manager"], p: "jobsearch/cv", st: [
    [0, 1, "Parsed", "The applicant tracking system reads text, so a clean layout matters.", { 1: "Keywords found" }],
    [1, 2, "Shortlist", "Keywords from the ad (Microsoft 365, ticket, Windows) put it on the list."],
    [2, 0, "30-second scan", "Name, title, profile, latest job, skills, German level."],
    [2, 3, "Forward", "Clear, truthful, one or two pages: forwarded.", { 3: "Interview?" }],
    [1, 1, "Image-only CV", "A CV saved as an image cannot be read by the ATS.", null, true]
  ], c: ["Why should a CV be text, not an image?", ["So the ATS can read it", "It looks nicer", "It is smaller"], 0] },

  formflow: { t: "An application form without a cover letter", s: "Typical fields and good answers", a: ["You", "Application form", "Saved answers"], p: "jobsearch/letter", st: [
    [1, 0, "Salary expectation", "One clear number researched for role and city."],
    [1, 0, "Earliest start", "A date or 'immediately'."],
    [1, 0, "Motivation (free text)", "3 to 4 sentences: company, role, one proof."],
    [0, 2, "Reuse answers", "Keep good answers saved; tailor them per company.", { 2: "Updated" }],
    [0, 1, "Submit", "Check spelling and upload the right CV."]
  ], c: ["What belongs in a short motivation answer?", ["Company, role and one proof", "Your life story", "Nothing"], 0] },

  hiring: { t: "The interview process", s: "From recruiter call to offer", a: ["Recruiter call", "Case study", "Team interview", "Final round", "Offer"], p: "jobsearch/process", st: [
    [0, 1, "Pass", "Motivation, salary, start date, German and English checked."],
    [1, 2, "Present your solution", "Clarify, quick win, diagnose, fix, prevent."],
    [2, 3, "Technical + team fit", "Real examples from your lab and work."],
    [3, 4, "Offer", "Contract, salary, probation.", { 4: "Offer received" }],
    [0, 0, "No answer in 2 weeks?", "Follow up politely once."]
  ], c: ["A good structure for a case study answer?", ["Clarify, quick win, diagnose, fix, prevent", "Talk about salary", "Ask for the answer"], 0] },

  contractlife: { t: "A contract from offer to Zeugnis", s: "Probation, notice and the reference letter", a: ["You", "Employer (HR)", "Contract"], p: "jobsearch/contract", st: [
    [1, 0, "Offer + draft contract", "HR sends the draft. Ask for it by email first so you can read it calmly.", { 2: "Draft" }],
    [0, 1, "Questions before signing", "On-call pay, overtime, Tarifvertrag: asked in writing, answered in writing."],
    [0, 2, "Signed, 6 months probation", "During probation either side can end the job with two weeks notice.", { 2: "Probezeit" }],
    [0, 2, "Probation passed", "Now four weeks to the 15th or end of month, longer for the employer after years.", { 2: "Unbefristet" }],
    [0, 1, "Notice by email", "An email Kündigung is not valid: the law needs a signed paper letter.", { 1: "Not valid" }, true],
    [0, 1, "Signed paper letter", "Delivered and the date noted. The notice period starts on receipt.", { 1: "Received" }],
    [1, 0, "Qualified Zeugnis", "You asked for the qualified version that rates performance and behaviour.", { 0: "Zeugnis in hand" }]
  ], c: ["Which resignation is valid in Germany?", ["An email with a PDF", "A signed paper letter", "A Teams message"], 1] },

  salaryanswer: { t: "Answering the salary question", s: "From research to one clear number", a: ["You", "Entgeltatlas + ads", "Recruiter", "Tax calculator"], p: "jobsearch/salary", st: [
    [0, 1, "Research", "Median for the job title in your state, plus three ads with ranges for your city.", { 0: "Data collected" }],
    [0, 0, "Decide the range", "Minimum, target and top value, as yearly gross.", { 0: "Target set" }],
    [0, 3, "Check the net", "The official calculator shows tax for that gross amount and tax class."],
    [2, 0, "Your expectation?", "Asked in the recruiter call, or as a form field."],
    [0, 2, "Whatever you offer", "No number gives away your position and sounds unprepared.", null, true],
    [0, 2, "One yearly gross range", "Target at the lower end, then stop talking.", { 2: "Within budget" }],
    [0, 2, "Training budget?", "If the salary is fixed, ask about certificates, home office or a review after probation."]
  ], c: ["Which answer is best for the salary question?", ["Net per month", "A researched yearly gross range", "Whatever you offer"], 1] },

  zabcheck: { t: "A foreign degree gets a German level", s: "anabin, the ZAB statement and the CV line", a: ["You", "anabin", "ZAB portal", "Recruiter"], p: "jobsearch/recognition", st: [
    [0, 1, "Search university", "Look up the institution and the exact degree.", { 1: "Searching" }],
    [1, 0, "Status H+/-", "Accepted only if the exact degree is listed too. It is listed.", { 1: "H+/-, degree listed" }],
    [0, 2, "Apply online", "Degree certificate, transcript and school certificate as scans in your account.", { 2: "Documents in" }],
    [0, 2, "Pay 208 euros", "Paid online in time; the check starts.", { 2: "In review" }],
    [2, 0, "Statement ready", "After about three months: comparable to a German Bachelor.", { 0: "Statement received", 2: "Done" }],
    [0, 3, "CV line", "B.Sc. Computer Science, ZAB: comparable to a German Bachelor.", { 3: "Level clear" }]
  ], c: ["What does the ZAB statement tell an employer?", ["Which German level the degree matches", "That you may work in a regulated profession", "Your German language level"], 0] },

  first90q: { t: "A good question in week two", s: "Try first, then ask with facts", a: ["You", "Knowledge base", "Senior admin", "User"], p: "jobsearch/first90", st: [
    [3, 0, "Printer offline", "A user on the second floor cannot print.", { 0: "Ticket open" }],
    [0, 2, "It doesn't work, what now?", "A question with no facts costs the senior time and shows no effort.", null, true],
    [0, 1, "Search 'printer offline'", "The article lists the print server, the queue and the steps.", { 1: "Article found" }],
    [0, 0, "Try for 15 minutes", "Ping works, the queue is paused on the print server.", { 0: "Facts collected" }],
    [0, 2, "Queue paused: may I resume?", "I pinged the printer and found the queue paused. Should I resume it?", { 2: "Approves" }],
    [0, 3, "Fixed, please test", "The user prints a test page and confirms.", { 3: "Printing" }],
    [0, 1, "Update the article", "Add the paused queue case so the next person finds it.", { 0: "Ticket closed", 1: "Updated" }]
  ], c: ["What makes the second question better than the first?", ["It is shorter", "It says what was tried and found, then asks", "It is in German"], 1] },

  vbtravel: { t: "Travel costs for an interview", s: "Apply first, settle with receipts after", a: ["You", "Online account", "Agentur", "Employer"], p: "jobsearch/agentur", st: [
    [3, 0, "Interview invitation", "An IT support interview in another city next week.", { 0: "Invited" }],
    [0, 1, "Buy ticket, apply later", "Costs that happened before the application are not paid.", null, true],
    [0, 1, "Apply for travel costs", "Before the interview and before buying anything, with the invitation attached.", { 1: "Application in" }],
    [0, 3, "Attend interview", "Keep the train tickets and every receipt.", { 3: "Interview done" }],
    [0, 1, "Reisekostenabrechnung", "Fill in the travel statement and upload the receipts. Only now is the request passed on.", { 1: "Statement in" }],
    [2, 0, "Bescheid", "The written decision says what is paid: fully, partly or not at all.", { 0: "Decision received", 2: "Decided" }]
  ], c: ["When must you apply for interview travel costs?", ["Before the interview and before the costs happen", "After the interview with the receipts only", "Never, they are always paid"], 0] },

  bgsflow: { t: "A Bildungsgutschein for an IT course", s: "Case, voucher, approved course, then the contract", a: ["You", "Placement officer", "mein NOW", "Provider"], p: "jobsearch/agentur", st: [
    [0, 1, "Advice appointment", "Bring the job goal and three ads that ask for Microsoft 365 skills.", { 1: "Listening" }],
    [1, 0, "Conditions met", "The training is needed to end unemployment. The voucher states goal, time limit and region.", { 0: "Voucher in hand" }],
    [0, 2, "Search approved courses", "Filter by goal and region; only courses approved by an accredited body appear.", { 2: "2 matches" }],
    [0, 3, "Hand over voucher", "Before the start, the provider checks the voucher limits.", { 3: "Checks limits" }],
    [3, 0, "Course confirmed", "Fees and exam are paid by the office. No contract was signed before the voucher.", { 0: "Course starts", 3: "Enrolled" }]
  ], c: ["What comes first?", ["The voucher from the office", "The course contract with the provider", "Paying the course fee"], 0] }

});
