/* Microsoft Intune depth road (backlog: Depth programme, item "Intune and Windows deployment", part 1 of 2: Intune).
   Adds 2 Foundation modules, 4 Professional deep dives, a casebook, 2 Senior modules, a capstone lab and 10 interview questions
   to the "intune" course, marks the existing modules with their level and puts everything in road order.
   Progress keys use the module id, so reordering keeps everyone's progress.
   Facts checked on Microsoft Learn, 29 Nov 2026:
   - Check-in: maintenance sync about every 8 hours (max one per 6.5 h); new Windows devices every 3 min for 15 min, then every
     15 min for 2 h. Config Refresh re-applies Policy CSP settings every 90 min by default (30 min possible), can be paused.
   - Conflicts: compliance beats configuration for the same setting; several compliance policies = most restrictive; two
     configuration policies with different values = "Conflict", resolve by hand. MDMWinsOverGP only covers the Policy CSP
     (not Windows Hello for Business); for update settings Microsoft recommends IgnoreWindowsUpdateGroupPolicies instead.
   - Win32 apps: max 30 GB per app; IME checks for new Win32 assignments every hour; logs in
     C:\ProgramData\Microsoft\IntuneManagementExtension\Logs (IntuneManagementExtension.log, AppWorkload.log, AgentExecutor.log,
     HealthScripts.log ...); a missing required app is offered again within about 24 h; interactive installs are not supported.
   - Remediations: Windows Enterprise E3/E5 (in Microsoft 365 F3/E3/E5), Education A3/A5 or VDA; detection exit 1 = run fix;
     200 script packages; output max 2,048 characters.
   - Hotpatch: Windows 11 24H2 or later, VBS running, current baseline, x64 (Arm64 needs CHPE off), licences incl. Windows
     Enterprise E3/E5, Microsoft 365 F3, Education A3/A5, Business Premium, Windows 365 Enterprise; through Autopatch quality
     update policy. About 8 hotpatch months and 4 baseline months per year.
   - Licensing: from July 2026 Microsoft 365 E3 includes Intune Plan 2, Remote Help and Advanced Analytics; E5 (and E7) add
     Endpoint Privilege Management, Cloud PKI and Enterprise App Management, rolling out gradually. Others buy the Suite or
     single add-ons. Microsoft Learn now calls these "advanced capabilities (formerly Intune Suite)".
   - RBAC: permissions from several role assignments are merged (can give more than intended); "Scoped permissions" opt-in
     preview since March 2026, cannot be reversed. Multi Admin Approval also covers RBAC changes. Deployment plans (staged
     rollout of apps and policies in rings) arrived in September 2026.
   - Client-driven compliance evaluation for Windows (September 2026): device asks for re-evaluation when firewall, AV,
     BitLocker, Defender, OS build, real-time protection or Secure Boot state changes.
   - Exam: MD-102 continues; skills outline updated 27 Oct 2026 (prepare infrastructure 20-25%, manage and maintain 25-30%,
     protect 15-20%, apps 15-20%, automation/monitoring 10-15%).
   - Windows 11 26H2: press (not Microsoft) reports the phased release started 29 Sep 2026 as an enablement package for 24H2/25H2;
     content tells the learner to confirm versions on Windows release health. */
(function () {
  const c = (window.COURSES || []).find((x) => x.id === "intune");
  if (!c) return;
  c.hours = 22;
  c.short = "From the first 'my laptop is not compliant' ticket to running Intune like a senior endpoint admin: how the MDM channel and the agent work, enrolment, policies and conflicts, Win32 apps, Windows updates and Autopatch, the troubleshooting toolkit, RBAC and safe change, cloud-native design, a casebook, a capstone lab and interview practice.";
  c.cert = "Main topic of MD-102 (Endpoint Administrator); skills outline updated 27 Oct 2026";

  const lvl = { enrol: "Foundation", policies: "Foundation", apps: "Foundation" };
  c.modules.forEach((m) => { if (lvl[m.id] && !m.level) m.level = lvl[m.id]; });

  const mods = [

  { id: "inintro", title: "What Intune really is: a cloud control plane for every device", level: "Foundation", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Intune is a cloud service that keeps a list of devices, the settings and apps each one should have, and a report of what each one really has. Devices check in, pull their instructions, apply them and report back. Entra ID gives every device an identity; Conditional Access uses Intune's report to decide who gets to company data."],
    ["eg", "Think of a car rental company. Every car (device) is registered at head office (Entra ID). The workshop manual (policies) says which tyres, which radio settings and which safety checks each car needs. Once a day each car drives past the service station (check-in), gets what is missing and gets a sticker: roadworthy or not (compliance). The gate at the car park (Conditional Access) only opens for cars with a good sticker."],
    ["svg", "intune", "Intune reports device health; Conditional Access decides"],
    ["h", "The four parts you always meet"],
    ["parts", [["Device identity", "The device object in Entra ID: Entra joined, hybrid joined or registered. No identity, no Intune"],
      ["MDM channel", "Built into Windows, iOS, Android and macOS. Windows uses the OMA-DM protocol to set CSP values (configuration service providers): small 'switches' like Policy/Config/Update/... or BitLocker"],
      ["Intune Management Extension (IME)", "An extra Windows agent that Intune installs when you assign a Win32 app, a PowerShell script or a remediation. It does what the MDM channel cannot: run installers and scripts"],
      ["Reports and compliance", "The device's answer: settings applied, apps installed, compliant or not. Entra ID copies the compliance flag so Conditional Access can use it"]]],
    ["h", "What Microsoft runs and what you run"],
    ["p", "Microsoft runs the service, the portal (intune.microsoft.com), the push notification services and the content delivery network. You decide which devices may enrol, which policies and apps they get, who can administer what, and how fast changes roll out. If you push a bad policy to 'All devices', Intune will deliver it perfectly, everywhere."],
    ["part", "2", "Go deeper"],
    ["h", "One check-in, step by step"],
    ["steps", ["Something triggers a sync: a schedule, a push notification after you change an assignment, the user clicking Sync, or a sign-in",
      "The device authenticates to Intune with its certificate (issued at enrolment, valid about a year and renewed automatically)",
      "Intune sends the list of what this device and its current user should have: CSP values, certificates, Wi-Fi, apps, compliance rules",
      "Windows writes the values; the IME separately asks for Win32 apps and scripts (it checks every hour)",
      "The device reports status per setting: succeeded, error, conflict, not applicable",
      "Compliance is calculated; the result goes to Entra ID; Conditional Access uses it at the next sign-in"]],
    ["h", "How often?"],
    ["parts", [["Normal devices", "About every 8 hours (at most one maintenance sync per 6.5 hours)"], ["Freshly enrolled Windows", "Every 3 minutes for 15 minutes, then every 15 minutes for 2 hours, then about every 8 hours"],
      ["After you change something", "Intune sends a push notification; online devices usually sync within minutes, sometimes hours"], ["Config Refresh (Windows)", "Re-applies Policy CSP settings every 90 minutes by default, so local changes drift back"]]],
    ["tip", "Users always want 'now'. The fastest honest answer: 'Settings > Accounts > Access work or school > your account > Info > Sync, then wait a few minutes.' For apps, a restart of the IME service or of the PC also starts an app check."],
    ["warn", "The portal is not live. A device report can be hours old. Before you say 'the policy applied', look on the device itself or check the last check-in time."],
    ["part", "3", "Practice"],
    ["steps", ["In a trial tenant open intune.microsoft.com and find: All devices, Configuration, Compliance, Apps, Tenant administration", "Enrol one Windows VM (Access work or school > Connect > Join this device to Microsoft Entra ID)",
      "Note the time of the first check-in and watch the device appear in Entra ID and in Intune", "On the VM open the MDM diagnostic report (Access work or school > Export your management log files) and find one policy you assigned"]],
    ["done", ["I can explain identity, MDM channel, IME and compliance in two sentences each", "My VM shows up in Intune with a recent check-in", "I found an Intune setting in the MDM report"]],
    ["sum", ["Device identity first, then management", "MDM channel sets CSPs; the IME runs apps and scripts", "Check-in about every 8 hours, faster after changes", "Compliance goes to Entra ID, Conditional Access uses it"]]
  ], quiz: [
    ["Which part installs Win32 apps and runs PowerShell scripts on Windows?", ["The OMA-DM channel alone", "Intune Management Extension", "Group Policy", "WSUS"], 1],
    ["A normal enrolled device checks in about every...", ["5 minutes", "8 hours", "7 days", "30 days"], 1],
    ["Who uses the compliance result to allow or block access to company data?", ["Conditional Access in Entra ID", "The BIOS", "Exchange transport rules", "DNS"], 0],
    ["A setting on the device was changed locally. What brings Policy CSP values back on Windows?", ["Nothing ever", "Config Refresh (every 90 minutes by default)", "Only a wipe", "Windows Update"], 1]
  ]},

  { id: "indesk", title: "The ten Intune tickets you will handle every week", level: "Foundation", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Most Intune work at the service desk is the same ten tickets. Each one has a quick check, a usual cause and a safe fix. Learn them and you can solve most device tickets in the first call."],
    ["eg", "Monday 08:10: 'Outlook says my device is not compliant.' You open the device in Intune, see 'BitLocker: Not compliant', see the laptop was re-imaged on Friday and encryption is at 40%. You tell the user to keep it plugged in and on, and check again at 10:00. Ticket solved in four minutes because you knew where to look."],
    ["part", "2", "Go deeper"],
    ["h", "The ten tickets"],
    ["parts", [
      ["1. 'Not compliant, I cannot open Outlook'", "Devices > the device > Device compliance: which rule failed? Typical: BitLocker still encrypting, OS too old, Defender off, no recent check-in. Fix the cause, then Sync"],
      ["2. 'App X did not install'", "Apps > the app > Device install status: error code. Check assignment (required or available, which group), detection rule, IME log AppWorkload.log"],
      ["3. 'New laptop setup is stuck'", "Autopilot / Enrollment Status Page: which app or policy blocks? Check the ESP timeout and the 'blocking apps' list"],
      ["4. 'I need admin rights to install a driver'", "Never give permanent local admin. Use the Company Portal, a Win32 package, or Endpoint Privilege Management if licensed"],
      ["5. 'My BitLocker recovery key screen'", "Devices > the device > Recovery keys (role needed). Verify the user's identity first. Rotate the key afterwards"],
      ["6. 'Lost or stolen device'", "Remote lock; for company devices wipe, for BYOD retire. Note who approved it. Check sign-in logs for misuse"],
      ["7. 'Wi-Fi or VPN does not connect'", "Is the Wi-Fi/VPN profile and its certificate profile applied? Is the trusted root there? Certificate errors are the usual cause"],
      ["8. 'Settings I changed keep coming back'", "That is a policy plus Config Refresh. Find which policy sets it; if a change is needed it goes through a change request"],
      ["9. 'Phone enrolment fails'", "Enrolment restrictions (platform, personal devices blocked), device limit per user (default 5), Apple MDM push certificate expired?"],
      ["10. 'Leaver's laptop must be reused'", "Wipe or Autopilot reset, check the Autopilot record and primary user, remove from groups, check the device returns as 'corporate'"]]],
    ["h", "The first two minutes of any device ticket"],
    ["steps", ["Find the device: serial number or device name, not only the user name (users have several devices)", "Look at Last check-in. Older than 24 hours means the device is not talking to Intune; fix that first",
      "Look at Ownership (Corporate or Personal) and Primary user: they decide which actions are allowed", "Open the per-policy status for compliance, configuration and apps", "Only then change something"]],
    ["tip", "Write the device name, serial number, last check-in time and the failing setting into every ticket. The next level can continue without calling the user again."],
    ["warn", "Wipe deletes everything and cannot be undone. Double-check the serial number, and on BYOD use Retire or app protection wipe, never full wipe."],
    ["h", "Useful German at the desk"],
    ["parts", [["Ihr Gerät ist nicht konform.", "Your device is not compliant."], ["Bitte lassen Sie den Laptop eingeschaltet und am Strom.", "Please leave the laptop switched on and plugged in."],
      ["Ich synchronisiere das Gerät jetzt aus der Ferne.", "I am syncing the device remotely now."], ["Wurde das Gerät gestohlen oder verloren?", "Was the device stolen or lost?"]]],
    ["part", "3", "Practice"],
    ["steps", ["Make your VM non-compliant on purpose (for example require BitLocker on a VM without it) and solve ticket 1", "Assign an app with a wrong detection rule and solve ticket 2 from the logs",
      "Write a short KB article for tickets 1 and 6 in English and one in German", "Play the service desk simulator and look for device tickets"]],
    ["done", ["I solved tickets 1 and 2 in my lab", "I can say which actions are safe for BYOD and which only for company devices", "Two KB articles written"]],
    ["sum", ["Find the device, check last check-in, then the failing setting", "Compliance tickets: fix the cause, then Sync", "Wipe for company devices, retire for BYOD", "No permanent local admin rights"]]
  ], quiz: [
    ["First thing to check on any device ticket:", ["The user's password", "Last check-in time of the device", "The printer queue", "Exchange mail flow"], 1],
    ["A personal phone is lost. Which action is right?", ["Full wipe", "Retire (remove company data only)", "Fresh start", "Nothing"], 1],
    ["The user needs to install a driver. Best answer:", ["Make them local admin forever", "Package it, offer it in Company Portal, or use Endpoint Privilege Management", "Turn off UAC", "Tell them to use a private PC"], 1],
    ["A setting keeps coming back after the user changes it. Why?", ["A virus", "An Intune policy re-applied by Config Refresh or check-in", "The monitor driver", "DNS cache"], 1]
  ]},

  { id: "inpolicy", title: "The policy engine in depth: CSPs, assignments, filters and conflicts", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Every Intune setting on Windows ends as a value in a CSP. The skill of an endpoint admin is deciding which policy type sets it, who it targets, and making sure no two policies fight over the same setting."],
    ["h", "Policy types and when to use them"],
    ["parts", [["Settings catalog", "The default today. Thousands of settings, searchable, per-setting reporting. Use it first"],
      ["Templates", "Grouped settings for one job: Wi-Fi, VPN, certificates (SCEP/PKCS), kiosk, custom. Use for these special profiles"],
      ["Endpoint security", "Antivirus, firewall, disk encryption, ASR, EDR, account protection, LAPS. Owned by the security team"],
      ["Security baselines", "Microsoft's recommended set. Good start, but they overlap with everything else: plan who owns each setting"],
      ["Custom OMA-URI", "Raw CSP path and value. Only when the setting is not in the catalog. Intune does not check what you write"],
      ["Imported ADMX", "For third-party apps that only have Group Policy templates"]]],
    ["part", "2", "Go deeper"],
    ["h", "Assignments: user or device?"],
    ["p", "Assign to a user group and the setting follows the user to every device they sign in to. Assign to a device group and it applies before anyone signs in, whoever uses it. Device settings (BitLocker, firewall, updates) normally go to device groups. Settings that belong to a person (OneDrive known folders, browser home page) can go to user groups."],
    ["steps", ["Include groups say who gets it; exclude groups take people out", "Exclusions win over inclusions, but do not mix a user group and a device group in include/exclude of the same policy: results are hard to predict",
      "Dynamic groups are evaluated by Entra ID and can take time to update; for setup speed use enrollment time grouping (an assigned device group filled at enrolment)",
      "Assignment filters (rules on device properties like model, OS version, ownership, enrolment profile) run on the device side at check-in and are fast. Use 'All devices' plus a filter instead of hundreds of groups"]],
    ["cmd", "(device.deviceOwnership -eq \"Corporate\") and (device.osVersion -startsWith \"10.0.26\")", "An assignment filter rule: only company-owned devices on Windows 11 24H2 or later builds (build numbers 26xxx). Preview the filter before using it: the admin center shows which devices match"],
    ["h", "Conflicts and who wins"],
    ["parts", [["Compliance vs configuration", "For the same setting, the compliance policy value wins"], ["Two compliance policies", "The most restrictive value applies"],
      ["Two configuration policies, different values", "Status 'Conflict'. The setting may not apply at all. You must fix it by hand"],
      ["App protection policies", "Most restrictive value; the first policy delivered stays"], ["Intune vs Group Policy on hybrid devices", "Both can set the same thing. MDMWinsOverGP makes Policy CSP settings win, but only those; for update settings Microsoft recommends IgnoreWindowsUpdateGroupPolicies"]]],
    ["warn", "The classic outage: the security team's baseline and your settings catalog profile both set the same Defender option with different values. Half the fleet shows 'Conflict' and the setting does not apply. Agree one owner per setting area and write it down."],
    ["h", "Reading the result"],
    ["steps", ["Policy > Device and user check-in status, then View report and per-setting status", "Devices > Monitor > Assignment failures: every policy with errors or conflicts",
      "On the device: MDM diagnostic report (HTML) lists every policy, its source and the current value; also the list of Group Policy settings blocked because MDM sets them",
      "Event Viewer: Applications and Services Logs > Microsoft > Windows > DeviceManagement-Enterprise-Diagnostics-Provider > Admin, errors show the CSP path that failed"]],
    ["tip", "Error 0x87d1fde8 means 'remediation failed', a generic error that tells you the device could not set the value. Read the event log entry to find the exact CSP node."],
    ["part", "3", "Practice"],
    ["steps", ["Build a settings catalog profile with 5 settings for a test device group", "Create a second profile that sets one of them differently; watch the Conflict status, then fix it",
      "Create a filter for corporate Windows 11 devices and use it on an 'All devices' assignment", "Find your settings in the MDM diagnostic report and in the registry under HKLM\\SOFTWARE\\Microsoft\\PolicyManager\\current\\device"]],
    ["done", ["I produced and fixed a conflict", "I used a filter instead of a new group", "I can find a setting on the device and say where it came from"]],
    ["sum", ["Settings catalog first; OMA-URI last", "Device settings to device groups", "Filters are fast and cheap; dynamic groups are slow", "One owner per setting area, or conflicts will find you"]]
  ], quiz: [
    ["Two configuration profiles set the same setting to different values. Result:", ["The newest wins", "Status Conflict; you must resolve it", "The oldest wins", "Both values merge"], 1],
    ["Fastest way to target only corporate Windows 11 devices without new groups:", ["Assignment filter", "A new dynamic group per model", "Group Policy WMI filter", "Exclude everybody"], 0],
    ["Where on the device do you see every MDM policy, its source and value?", ["Task Manager", "MDM diagnostic report from Access work or school", "msconfig", "Device Manager"], 1],
    ["MDMWinsOverGP applies to...", ["All settings including Windows Hello for Business", "Only settings in the Policy CSP", "Only Apple devices", "Nothing on Windows 11"], 1]
  ]},

  { id: "inwin32", title: "Win32 apps end to end: package, detect, deploy, debug", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "A Win32 app is any installer (EXE, MSI, script) wrapped in a .intunewin file. Intune stores it encrypted; the IME on the device downloads it, checks requirements and detection, runs your silent install command as SYSTEM or as the user, and reads the exit code."],
    ["h", "Which app type?"],
    ["parts", [["Microsoft 365 Apps", "Built-in type for Office; channel and languages set in the wizard"], ["Microsoft Store (new)", "Store apps through winget, updated by the Store"],
      ["Enterprise App Catalog", "Ready-made Win32 packages with install, detection and requirements pre-filled; part of the advanced capabilities (in E5 from July 2026, otherwise an add-on)"],
      ["Win32 (.intunewin)", "Everything else, and the safe choice for Autopilot because mixing Win32 and MSI line-of-business apps during classic Autopilot can clash on the installer service"]]],
    ["part", "2", "Go deeper"],
    ["h", "Packaging"],
    ["cmd", "IntuneWinAppUtil.exe -c C:\\Pkg\\7zip -s 7z2409-x64.msi -o C:\\Out", "The Microsoft Win32 Content Prep Tool. -c is the folder with all files, -s the main setup file, -o the output folder. Result: 7z2409-x64.intunewin. Up to 30 GB per app"],
    ["parts", [["Install command", "msiexec /i \"7z2409-x64.msi\" /qn  (always silent; Intune does not support installs that need a click)"],
      ["Uninstall command", "msiexec /x {ProductCode} /qn"], ["Install behaviour", "System for machine-wide apps; User only when the app installs into the profile"],
      ["Return codes", "0 success, 1707 success, 3010 soft reboot, 1641 hard reboot, 1618 retry (another install running). Add the vendor's own codes"]]],
    ["h", "Detection: the part that breaks most deployments"],
    ["p", "After the install, the IME asks: is the app there? It uses your detection rule: MSI product code, a file or folder (exists, version, date), a registry value, or a custom PowerShell script (detected when it exits 0 and writes something to STDOUT). All rules must be true. If detection is wrong, Intune reports 'failed' even if the app installed, or reinstalls it every day."],
    ["warn", "A 32-bit app on 64-bit Windows lives in Program Files (x86) and WOW6432Node in the registry. Set 'Associated with a 32-bit app on 64-bit clients' correctly, or detection looks in the wrong place."],
    ["h", "Requirements, dependencies, supersedence"],
    ["parts", [["Requirements", "Architecture, minimum OS, disk space, RAM, or a script. Not met = 'Not applicable', not 'Failed'"], ["Dependencies", "Install app B before app A (a runtime before the app). Can auto-install"],
      ["Supersedence", "Version 2 replaces version 1: update in place or uninstall the old one first"], ["Assignment intent", "Required (installs by itself), Available (Company Portal), Uninstall"]]],
    ["h", "The flow in the IME log"],
    ["steps", ["IME gets the policy list (IntuneManagementExtension.log)", "Checks dependencies, then detection: already there? Then skip", "Checks requirements", "Downloads the content to Program Files (x86)\\Microsoft Intune Management Extension\\Content, verifies the hash, decrypts",
      "Unpacks to C:\\Windows\\IMECache\\<app id> and runs your install command", "Reads the exit code, runs detection again, reports. Details in AppWorkload.log"]],
    ["cmd", "Get-Content \"C:\\ProgramData\\Microsoft\\IntuneManagementExtension\\Logs\\AppWorkload.log\" -Tail 60 -Wait", "Watch app processing live. Better: open the logs with CMTrace, which colours errors. Restarting the 'Microsoft Intune Management Extension' service makes it check for apps now"],
    ["tip", "Test every package on a clean VM with PsExec -s (runs as SYSTEM) before you upload it: most 'works on my PC' installs fail because SYSTEM has no user profile and no mapped drives."],
    ["part", "3", "Practice"],
    ["steps", ["Package 7-Zip MSI and Notepad++ EXE; deploy both as Required to a test group", "Make the Notepad++ detection rule wrong on purpose; read AppWorkload.log and fix it",
      "Create version 2 with supersedence and watch the update", "Add a dependency (for example a VC++ runtime) and check the order in the log"]],
    ["done", ["Two apps deployed and detected correctly", "I found and fixed a detection error from the log", "Supersedence tested"]],
    ["sum", ["Silent install, correct exit codes, correct detection", "Detection decides success, not the installer", "Logs: IntuneManagementExtension.log and AppWorkload.log", "Test as SYSTEM on a clean VM first"]]
  ], quiz: [
    ["The installer finished, but Intune shows Failed. Most likely cause:", ["The detection rule does not match", "The licence expired", "DNS is down", "The user is not admin"], 0],
    ["Exit code 3010 means...", ["Fatal error", "Success, soft reboot needed", "Another install is running", "App not found"], 1],
    ["Main log for Win32 app processing:", ["AppWorkload.log", "setupact.log", "WindowsUpdate.log", "dhcp.log"], 0],
    ["App version 2 should replace version 1. You use...", ["Dependencies", "Supersedence", "A requirement rule", "A filter"], 1]
  ]},

  { id: "inupdate", title: "Windows updates with Intune: rings, feature, quality, drivers, Autopatch and hotpatch", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Intune does not host updates. Devices get them from Windows Update; Intune only tells each device when, which version and how hard to push. Your job is a safe rollout: small rings first, watch, then everyone, with a way to pause."],
    ["h", "The policy types"],
    ["parts", [["Update rings", "Deferral days for quality and feature updates, deadlines, grace period, restart behaviour, pause and uninstall"],
      ["Feature update policy", "Keeps devices on a chosen Windows version (for example 25H2) until you move them; also used for Windows 10 to 11 upgrades"],
      ["Quality update policy", "Expedite one urgent security update past the ring deferral; with Autopatch also hotpatch"],
      ["Driver update policy", "Approve or pause driver and firmware updates from Windows Update"], ["Windows Autopatch", "Microsoft's service on top: groups devices into rings, moves them forward and reports; included with Windows Enterprise E3/E5, Business Premium and some others"]]],
    ["part", "2", "Go deeper"],
    ["h", "A ring design that works"],
    ["parts", [["Ring 0: IT (about 1%)", "Quality deferral 0 days, deadline 2 days"], ["Ring 1: pilot (about 9%, one person per department)", "Deferral 3 days, deadline 3 days"],
      ["Ring 2: broad (about 60%)", "Deferral 7 days, deadline 3 days"], ["Ring 3: critical and VIP (about 30%)", "Deferral 10 to 14 days, deadline 3 days, grace period 2 days"]]],
    ["p", "Deferral says when the device may see the update; the deadline says when it must install and restart. Without a deadline, some laptops never restart and stay unpatched for months. The grace period protects users who come back from holiday from a forced restart in the first minutes."],
    ["h", "Hotpatch: security updates without restart"],
    ["p", "With hotpatch most monthly security updates take effect without a restart. A year has about 8 hotpatch months and 4 baseline months, when a normal cumulative update with a restart is needed. Requirements: Windows 11 24H2 or later on x64 (Arm64 only with CHPE turned off), virtualization-based security running, the current baseline installed, an eligible licence (for example Windows Enterprise E3/E5 or Microsoft 365 Business Premium) and an Autopatch quality update policy with hotpatch allowed."],
    ["h", "Windows 10 and version moves"],
    ["steps", ["Windows 10 support ended on 14 October 2025. Devices that cannot move yet need Extended Security Updates (paid for companies, up to three years)", "Use the Windows 11 readiness report in Intune to find hardware that fails (TPM 2.0, CPU, Secure Boot)",
      "Move versions with a feature update policy per ring. New versions like 26H2 arrive as small enablement packages for 24H2/25H2 devices; check Windows release health for dates and known issues before you move a ring",
      "Delivery Optimization lets PCs share update content in the LAN, so 300 laptops do not each download 4 GB through the office line"]],
    ["warn", "A pause in an update ring lasts at most 35 days and then resumes by itself. Pausing is for an emergency, not a strategy. Write a calendar reminder and an end date into the change."],
    ["cmd", "Get-WindowsUpdateLog\nGet-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 5", "First command builds a readable WindowsUpdate.log on the desktop from the event traces. Second lists the last installed updates. For policy problems check Settings > Windows Update > Advanced options > Configured update policies"],
    ["tip", "Never mix WSUS or Group Policy update settings with Intune rings on the same device. A GPO pointing to an old WSUS server is the number one reason 'Intune updates do nothing'."],
    ["part", "3", "Practice"],
    ["steps", ["Create four rings for four test groups using the table above", "Create a feature update policy that holds devices on your current version", "Expedite last month's security update to ring 0 and watch the report",
      "Write the one-page update plan: rings, who is in them, how to pause, who decides"]],
    ["done", ["Four rings and a feature policy exist", "I can explain deferral, deadline and grace period", "Update plan written"]],
    ["sum", ["Small rings first, deadlines always", "Feature policy holds the version", "Expedite for emergencies; pause is temporary", "Hotpatch: 24H2+, VBS, baseline, licence, Autopatch"]]
  ], quiz: [
    ["A device never restarts and stays unpatched. Which setting fixes it?", ["Longer deferral", "A deadline in the update ring", "A new Wi-Fi profile", "BitLocker"], 1],
    ["A critical security update must go out now, past the ring deferral:", ["Expedite with a quality update policy", "Delete all rings", "Wipe devices", "Pause updates"], 0],
    ["Hotpatch needs, among others...", ["Windows 10 22H2", "Virtualization-based security running", "WSUS", "Local admin rights"], 1],
    ["Most common reason Intune update rings seem to do nothing on hybrid devices:", ["Old WSUS or update GPO still applied", "The monitor is off", "Too many users", "MFA"], 0]
  ]},

  { id: "introuble", title: "The Intune troubleshooting toolkit: portal, device, logs and Graph", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Intune problems sit in one of five layers: identity (is the device and user known), enrolment (is it managed), delivery (did the policy or app reach it), apply (did Windows accept it) and report (is the portal up to date). Find the layer first, then use the tool for that layer."],
    ["parts", [["Identity", "Entra ID device object, dsregcmd /status, sign-in logs"], ["Enrolment", "Intune device record, enrolment restrictions, MDM certificate, Access work or school"],
      ["Delivery", "Assignments, filters, group membership, last check-in"], ["Apply", "MDM diagnostic report, event logs, IME logs, registry PolicyManager"], ["Report", "Check-in time, report refresh delay, client-driven compliance"]]],
    ["part", "2", "Go deeper"],
    ["h", "On the device"],
    ["cmd", "dsregcmd /status", "Identity check. Look for AzureAdJoined : YES (or DomainJoined plus AzureAdJoined for hybrid), AzureAdPrt : YES (the user has a valid Primary Refresh Token) and the TenantName. PRT NO means single sign-on and often Conditional Access fail"],
    ["cmd", "mdmdiagnosticstool.exe -area \"DeviceEnrollment;DeviceProvisioning;Autopilot\" -cab C:\\Temp\\mdm.cab", "Collects enrolment, provisioning and Autopilot logs into one CAB file for second level or Microsoft support"],
    ["parts", [["Event Viewer", "Microsoft > Windows > DeviceManagement-Enterprise-Diagnostics-Provider > Admin (policy errors); ModernDeployment-Diagnostics-Provider (Autopilot)"],
      ["IME logs", "C:\\ProgramData\\Microsoft\\IntuneManagementExtension\\Logs: IntuneManagementExtension.log, AppWorkload.log (apps), AgentExecutor.log (scripts), HealthScripts.log (remediations)"],
      ["Registry", "HKLM\\SOFTWARE\\Microsoft\\PolicyManager\\current\\device shows current MDM policy values; HKLM\\SOFTWARE\\Microsoft\\Enrollments shows enrolments"],
      ["Company Portal", "Check status / Sync from the user side; shows the user why the device is not compliant"]]],
    ["h", "In the admin center"],
    ["steps", ["Troubleshooting + support > Troubleshoot: pick the user; see their devices, assignments, app and policy failures in one view", "Devices > the device > Collect diagnostics: pulls logs and event logs from a Windows device remotely into a zip",
      "Device query (with the advanced capabilities) runs KQL on a single device live: processes, files, registry", "Apps > Monitor and Devices > Monitor > Assignment failures for the wide view", "Tenant administration > Audit logs: who changed which policy and when"]],
    ["h", "Remediations: fix it before the ticket"],
    ["p", "A remediation is a pair of scripts. The detection script checks for a problem and ends with exit 1 if it found one; only then the remediation script runs. Intune runs them on a schedule and shows the results. Licence: Windows Enterprise E3/E5 (included in Microsoft 365 F3, E3, E5), Education A3/A5 or VDA. Up to 200 packages; output up to 2,048 characters."],
    ["cmd", "# Detection: is the print spooler stopped?\n$s = Get-Service -Name Spooler\nif ($s.Status -ne 'Running') { Write-Output 'Spooler stopped'; exit 1 }\nWrite-Output 'OK'; exit 0", "Detection script. The remediation script would contain Start-Service -Name Spooler. Never put passwords or personal data in these scripts, and never restart the PC from them"],
    ["h", "Graph PowerShell for many devices"],
    ["cmd", "Connect-MgGraph -Scopes \"DeviceManagementManagedDevices.Read.All\"\nGet-MgDeviceManagementManagedDevice -All | Where-Object { $_.LastSyncDateTime -lt (Get-Date).AddDays(-7) } |\n  Select-Object DeviceName, UserPrincipalName, OperatingSystem, LastSyncDateTime", "All devices that have not checked in for 7 days. These are your stale or broken devices. Use the least scope that does the job"],
    ["tip", "When the portal and the device disagree, believe the device and look at the time: report data is often hours behind. For Windows compliance, client-driven evaluation (since September 2026) now updates faster when firewall, antivirus, BitLocker or Secure Boot state changes."],
    ["part", "3", "Practice"],
    ["steps", ["Run dsregcmd /status on your VM and explain every YES/NO line in the device and SSO state sections", "Collect diagnostics remotely and find the IME logs in the zip",
      "Build the spooler remediation (if you have the licence in your trial) or run the detection script locally", "Run the Graph query for stale devices"]],
    ["done", ["I can name the five layers and one tool for each", "I read dsregcmd output without help", "My Graph query returns devices"]],
    ["sum", ["Identity, enrolment, delivery, apply, report", "dsregcmd, MDM report, event logs, IME logs", "Remediations: detect with exit 1, then fix", "Graph for fleet-wide questions"]]
  ], quiz: [
    ["dsregcmd shows AzureAdPrt : NO. What is affected?", ["Nothing", "Single sign-on and often Conditional Access", "Only printing", "Only the screen resolution"], 1],
    ["A remediation script runs only when the detection script...", ["Ends with exit 0", "Ends with exit 1", "Prints nothing", "Restarts the PC"], 1],
    ["Fleet view of devices not seen for 7 days:", ["Graph PowerShell query on managed devices", "ipconfig", "Task Scheduler", "Disk Cleanup"], 0],
    ["Where are the Intune Management Extension logs?", ["C:\\Windows\\Temp", "C:\\ProgramData\\Microsoft\\IntuneManagementExtension\\Logs", "C:\\Users\\Public", "In Exchange"], 1]
  ]},

  { id: "incases", title: "Intune casebook: six real endpoint incidents", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Real incidents rarely look like the textbook. Each case: what users saw, what the admin checked, the real cause, the fix and what changed afterwards. Read each case, stop at 'Your move' and decide before you read on."],
    ["part", "2", "Go deeper"],
    ["h", "Case 1: Monday morning, 120 laptops 'not compliant'"],
    ["p", "Symptom: from 07:30 sales staff cannot open Outlook or Teams. All show 'Device not compliant'. Your move? The admin checks one device: the failing rule is 'Minimum OS version'. On Friday a colleague raised the minimum to the newest build in the compliance policy, but the update ring for sales has a 7-day deferral. Fix: set the minimum back to the build the ring actually delivers, add a grace period to the non-compliance action. Lesson: compliance rules must match what your update rings can deliver, and compliance changes are changes."],
    ["h", "Case 2: the app that installs every day"],
    ["p", "Symptom: users see 'Installing Adobe Reader' every morning. Your move? AppWorkload.log shows the install ends with 0, then detection says 'not detected'. The detection rule checks a file version in Program Files, but the new installer is 64-bit and lives elsewhere; the old rule was written for the 32-bit version. Fix: use the MSI product code or the correct path. Lesson: re-check detection whenever the vendor changes the package."],
    ["h", "Case 3: Autopilot stuck at 'Apps (identifying)'"],
    ["p", "Symptom: new laptops hang in the Enrollment Status Page for 60 minutes and fail. Your move? The ESP blocks on 'all required apps'; one of 25 required apps is an MSI line-of-business app, the rest are Win32. They fight over the installer service. Fix: convert the MSI to Win32, block the ESP only on 4 essential apps. Lesson: keep the ESP short; deliver the rest after the desktop appears."],
    ["h", "Case 4: Wi-Fi gone after certificate renewal"],
    ["p", "Symptom: a whole floor loses corporate Wi-Fi on the same day. Your move? The Wi-Fi profile uses SCEP certificates. The intermediate CA certificate was renewed, but the trusted certificate profile in Intune still contains only the old one, so the new SCEP certificates chain to an unknown CA. Fix: deploy the new intermediate as a trusted certificate profile, then reissue. Lesson: certificate lifetimes go in the operations calendar."],
    ["h", "Case 5: someone wiped 40 devices"],
    ["p", "Symptom: 40 laptops in one department reset at once. Your move? Tenant administration > Audit logs shows a bulk wipe by a helpdesk account whose password was phished. Fix: block the account, revoke sessions, re-provision devices with Autopilot (data was in OneDrive, so loss was small). Changes afterwards: Multi Admin Approval for wipe and scripts, helpdesk role without bulk wipe, phishing-resistant MFA for all admins. Lesson: destructive actions need two people."],
    ["h", "Case 6: settings fall back on hybrid devices"],
    ["p", "Symptom: on hybrid joined PCs the screen lock time switches between 5 and 15 minutes. Your move? The MDM report shows the Intune value; gpresult shows an old GPO with another value. Both channels fight. Fix: remove the setting from the GPO (the cleaner fix) and set MDMWinsOverGP for the rest during migration. Lesson: one setting, one channel. Use Group Policy analytics to plan the move."],
    ["h", "Patterns across all six"],
    ["parts", [["Change without check", "Cases 1 and 6: a change nobody tested on a pilot ring"], ["Detection and dependencies", "Cases 2 and 3: the device did what it was told, the logic was wrong"],
      ["Expiring things", "Case 4: certificates, Apple push certificate, VPP tokens, all in a calendar"], ["Admin security", "Case 5: least privilege and approval for destructive actions"]]],
    ["part", "3", "Practice"],
    ["steps", ["Rebuild case 1 in your lab with a test compliance policy", "Rebuild case 2 with a wrong detection rule", "Write a post-incident review for case 5 (timeline, cause, impact, actions)", "Explain case 6 in German in three sentences"]],
    ["done", ["Two cases rebuilt in the lab", "One post-incident review written", "I can name the four patterns"]],
    ["sum", ["Compliance rules must match your rings", "Detection is logic: re-check it", "Short ESP, Win32 everywhere", "Two people for destructive actions"]]
  ], quiz: [
    ["After raising the minimum OS version, many devices became non-compliant. Root cause:", ["The rule demanded a build the rings had not delivered yet", "A broken monitor", "DNS", "Too many licences"], 0],
    ["An app reinstalls every day although installed. Check first:", ["The detection rule", "The Wi-Fi profile", "The time zone", "The printer"], 0],
    ["Protection against one stolen helpdesk account wiping many devices:", ["Multi Admin Approval and least-privilege roles", "Longer passwords only", "Turning off Intune", "A new logo"], 0],
    ["Settings fight on hybrid devices. Cleanest fix:", ["Remove the setting from the GPO, one channel per setting", "Restart daily", "Delete Intune", "Disable Config Refresh forever"], 0]
  ]},

  { id: "inscale", title: "Running Intune at scale: RBAC, scope tags, approvals and safe rollout", level: "Senior", blocks: [
    ["part", "1", "Big picture"],
    ["one", "In a small company one admin does everything. In a company with 10,000 devices, six countries and an outsourced service desk, the hard part is not a policy: it is making sure each admin can only touch what they own, every risky change is seen by a second person, and changes reach devices in stages."],
    ["part", "2", "Go deeper"],
    ["h", "Intune RBAC in three pieces"],
    ["parts", [["Role (what)", "Built-in (Help Desk Operator, Policy and Profile Manager, Application Manager, Endpoint Security Manager, Read Only Operator...) or custom with exact permissions"],
      ["Assignment: admin and scope groups (who, on whom)", "Admin group = the admins; scope groups = the users and devices they may manage"],
      ["Scope tags (which objects they see)", "Free text tags on policies, apps and devices, for example 'DE', 'AT'. Admins only see objects with their tags"]]],
    ["warn", "By default Intune merges permissions across one admin's role assignments: read-only in Germany plus full rights in Austria can end as full rights in both. Since March 2026 there is an opt-in preview called 'Scoped permissions' that keeps each assignment in its own scope. Run the Permissions Assessment Report first: the switch cannot be reversed."],
    ["tip", "Intune RBAC does not limit Entra roles. A Global Administrator or Intune Administrator sees everything, whatever scope tags say. Keep these roles few and behind PIM; daily work happens in Intune roles."],
    ["h", "Multi Admin Approval (MAA)"],
    ["p", "An access policy says: changes to this object type (apps, scripts, device wipe, compliance, RBAC roles and more) need a second admin to approve. The requester writes a business reason; an approver from another group approves or rejects; only then the change happens. Use it for everything that can hurt many devices at once: scripts, wipe, retire, role changes."],
    ["h", "Deployment plans: rings for policies and apps"],
    ["p", "Since September 2026 Intune can roll out Win32 and Enterprise App Catalog apps, settings catalog and endpoint security policies through deployment plans: several rings, timing between them, and optional MAA. This is the same idea as update rings, now for your own changes."],
    ["h", "A change process that people actually follow"],
    ["steps", ["Every policy has an owner, a description with the ticket number and a naming rule like 'WIN-SC-Defender-ASR-Pilot'", "Changes go to the IT ring first, then pilot, then broad; each ring waits until the reports are clean",
      "Exports of all policies run weekly (Graph or a backup tool) so you can compare and restore", "Audit logs and the Intune 'what changed' review are part of the weekly ops meeting", "Destructive and fleet-wide actions need MAA"]],
    ["h", "Licensing you must know as a senior"],
    ["parts", [["Intune Plan 1", "Core MDM/MAM. In Microsoft 365 E3/E5, Business Premium, EMS"], ["From July 2026, Microsoft 365 E3", "Adds Intune Plan 2, Remote Help and Advanced Analytics"],
      ["From July 2026, Microsoft 365 E5 (and E7)", "Adds Endpoint Privilege Management, Microsoft Cloud PKI and Enterprise App Management on top of E3"], ["Everyone else", "Intune Suite or single add-ons. The rollout is gradual, Microsoft posts a notice 30 days before; check the tenant, not a blog"]]],
    ["part", "3", "Practice"],
    ["steps", ["Create scope tags DE and AT and a custom role 'Helpdesk DE' that can sync, restart and see BitLocker keys only for DE devices", "Test with a second admin account that it cannot see AT policies",
      "Create an MAA access policy for scripts and try to change a script", "Write a one-page RBAC design: roles, groups, tags, who approves what"]],
    ["done", ["Scoped helpdesk role works and is tested", "MAA blocked my change until approved", "RBAC design written"]],
    ["sum", ["Role = what, scope groups = on whom, tags = which objects", "Permissions merge by default; check before opting in to scoped permissions", "MAA for destructive actions", "Rings for your own changes too"]]
  ], quiz: [
    ["Scope tags decide...", ["Which Intune objects an admin can see", "The Wi-Fi password", "The Windows version", "The licence price"], 0],
    ["A Global Administrator with a scope tag 'DE' sees...", ["Only DE objects", "Everything: Intune RBAC does not limit Entra roles", "Nothing", "Only phones"], 1],
    ["Two admins must agree before a script reaches devices. Feature:", ["Multi Admin Approval", "Update ring", "Assignment filter", "Company Portal"], 0],
    ["From July 2026, which licence adds Endpoint Privilege Management?", ["Microsoft 365 E3", "Microsoft 365 E5", "Exchange Online Plan 1", "Windows Home"], 1]
  ]},

  { id: "indesign", title: "Endpoint architecture: cloud-native, co-management and moving off Group Policy", level: "Senior", blocks: [
    ["part", "1", "Big picture"],
    ["one", "The senior question is not 'how do I set this policy' but 'where should our devices live in three years'. Most companies move from domain-joined PCs with Group Policy and Configuration Manager to Entra joined, Intune-managed PCs. The art is moving step by step without breaking the business."],
    ["h", "The three device models"],
    ["parts", [["Domain joined + ConfigMgr + GPO", "Classic. Needs line of sight to DCs (VPN), imaging, WSUS. Strong for complex app packaging and servers"],
      ["Hybrid joined + co-managed", "In AD and Entra ID at once; ConfigMgr and Intune share the work. A bridge, but two systems to run, and Autopilot hybrid join is fragile"],
      ["Entra joined + Intune only (cloud-native)", "No domain join, no VPN needed for management, Autopilot, Windows Hello for Business with cloud Kerberos trust for file shares. Microsoft's recommended target for new devices"]]],
    ["part", "2", "Go deeper"],
    ["h", "Co-management workloads"],
    ["p", "With co-management you move workloads one at a time from Configuration Manager to Intune with a slider (Configuration Manager, Pilot Intune, Intune): compliance policies, device configuration, endpoint protection, Windows Update policies, Office Click-to-Run apps, client apps. Start with compliance (it unlocks Conditional Access), then updates and endpoint protection, keep complex apps in ConfigMgr longest."],
    ["h", "Moving from Group Policy"],
    ["steps", ["Export the GPOs (XML from the GPMC) and import them into Group Policy analytics: it shows which settings have an MDM equivalent", "Drop what you no longer need: many old GPOs exist for Windows 7 problems",
      "Migrate the rest into settings catalog profiles (the import flags conflicting values from several GPOs)", "Test on new Entra joined devices first, not on hybrid ones, to avoid double management",
      "Things that do not map: drive mappings (use OneDrive/SharePoint or a script), logon scripts (Win32 app or remediation), printers (Universal Print or a package)"]],
    ["h", "Classic Autopilot or Autopilot device preparation?"],
    ["parts", [["Classic Autopilot (profiles + ESP)", "Needs hardware hash registration; user-driven, pre-provisioning, self-deploying, existing devices; Entra or hybrid join; up to 100 tracked apps in the ESP"],
      ["Autopilot device preparation", "No pre-registration needed (optional device association), Entra join only, enrollment time grouping, up to 25 apps and 10 scripts during setup, near real-time report; Windows 11 22H2 with a 2024 update or later"],
      ["Rule", "A device registered for classic Autopilot gets the classic profile; deregister it to use device preparation. Choose per scenario, not per fashion"]]],
    ["h", "Local admin rights: the long fight"],
    ["p", "Users without admin rights are the single biggest win against malware. The design: Autopilot makes users standard users; Windows LAPS rotates the built-in admin password into Entra ID; Endpoint Privilege Management lets approved tasks run elevated (automatic, user-confirmed or support-approved) with a full audit trail; developers get a separate, tightly watched device group."],
    ["h", "Decision record template"],
    ["parts", [["Context", "800 PCs, hybrid joined, ConfigMgr, 40 GPOs, VPN required"], ["Decision", "New devices Entra joined via Autopilot; existing devices co-managed until refresh"],
      ["Why", "No VPN dependency, faster setup, fewer systems by 2028"], ["Risks", "Legacy apps with Kerberos to old servers; mitigation: cloud Kerberos trust, app testing"], ["Review", "Every 6 months; exit criteria: under 5% hybrid devices"]]],
    ["part", "3", "Practice"],
    ["steps", ["Export two GPOs from your lab domain and run them through Group Policy analytics", "Write the decision record for your lab: cloud-native or hybrid, and why",
      "Draw the co-management workload plan as a timeline", "Explain the difference between classic Autopilot and device preparation in two minutes"]],
    ["done", ["Group Policy analytics report read", "Decision record written", "I can defend cloud-native vs hybrid with trade-offs"]],
    ["sum", ["Target: Entra joined, Intune only, Autopilot", "Co-management moves workloads one by one, compliance first", "Group Policy analytics before migration", "Standard users + LAPS + EPM"]]
  ], quiz: [
    ["Microsoft's recommended target for new Windows devices:", ["Workgroup PCs", "Entra joined, managed by Intune", "Domain joined only", "Unmanaged"], 1],
    ["Which co-management workload is usually moved first?", ["Compliance policies", "Complex client apps", "Office add-ins", "Printers"], 0],
    ["Tool that shows which GPO settings exist in MDM:", ["Group Policy analytics", "Event Viewer", "DISM", "Wireshark"], 0],
    ["Autopilot device preparation supports...", ["Hybrid join", "Entra join only", "Workgroup only", "Windows 7"], 1]
  ]},

  { id: "incapstone", title: "Capstone lab: build the device estate of 'Werkstatt Weber GmbH'", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "A fictional machine workshop with 40 staff (office in Bremen, workshop floor with shared tablets) wants cloud-managed devices. You build the Intune estate from zero, run it for a week, break it on purpose, fix it and hand it over with documentation. This is the project you show in interviews."],
    ["tip", "Use a Microsoft 365 or Intune trial tenant and Hyper-V VMs. Never use a real company's name, data or devices in a lab."],
    ["part", "2", "Go deeper"],
    ["h", "Stage 1: foundation (day 1)"],
    ["steps", ["Groups: users per department, device groups for IT, pilot and broad rings; naming rule written down", "Enrolment restrictions: block personal Windows devices, device limit 3 per user",
      "Automatic enrolment (MDM user scope) for a pilot group; Company Portal branding", "Enrol two Windows 11 VMs, one with classic Autopilot (hardware hash upload), one with device preparation"]],
    ["cmd", "Install-Script -Name Get-WindowsAutopilotInfo -Force\nGet-WindowsAutopilotInfo -OutputFile C:\\HWID\\vm01.csv", "Run as admin inside the VM to export its hardware hash for classic Autopilot, then import the CSV under Devices > Enrollment > Windows > Devices. (On a real device the vendor or reseller does this.)"],
    ["h", "Stage 2: security baseline (day 2)"],
    ["steps", ["Compliance: BitLocker, Secure Boot, Defender, minimum OS build that your rings deliver; mark non-compliant after 1 day grace", "Endpoint security: BitLocker with recovery key in Entra ID, firewall, Defender AV, Windows LAPS",
      "Conditional Access (Report-only first): require compliant device for Office apps", "Settings catalog profile with 10 settings; one owner per area noted in a table"]],
    ["h", "Stage 3: apps and updates (day 3)"],
    ["steps", ["Microsoft 365 Apps, 7-Zip (Win32 MSI) and one EXE app with a script detection rule", "Four update rings, one feature update policy, a driver policy in manual approval",
      "A remediation (if licensed) or a scheduled script that fixes a stopped spooler", "Shared tablet scenario: one VM as a kiosk or shared multi-user device for the workshop floor"]],
    ["h", "Stage 4: operate and break (days 4 and 5)"],
    ["steps", ["Cause a policy conflict and fix it", "Break an app's detection rule and fix it from AppWorkload.log", "Make a device non-compliant and walk through the user's experience end to end",
      "Rotate a BitLocker key and a LAPS password", "Create a 'Helpdesk Bremen' role with scope tags, test it with a second account", "Export all policies with a script and write the handover document"]],
    ["cmd", "Connect-MgGraph -Scopes \"DeviceManagementConfiguration.Read.All\"\nGet-MgDeviceManagementConfigurationPolicy -All | Select-Object Name, Platforms, LastModifiedDateTime |\n  Export-Csv .\\policies.csv -NoTypeInformation", "A simple inventory of settings catalog policies for the handover. Real backups also export the settings themselves (Graph JSON or an open-source backup tool)"],
    ["h", "Deliverables"],
    ["parts", [["Handover document", "Groups, enrolment, compliance, CA, profiles with owners, apps, rings, roles; and why"], ["Runbooks", "New laptop, lost device, non-compliant device, app failed, BitLocker recovery"],
      ["Scripts", "In a GitHub repo, without tenant IDs, secrets or real names"], ["Lessons learned", "Three things that went wrong and what you changed"]]],
    ["warn", "Before you push to GitHub: no tenant IDs, app secrets, hardware hashes, serial numbers or recovery keys. Use placeholders."],
    ["part", "3", "Practice"],
    ["steps", ["Do the four stages over five lab days", "Record a 3-minute video: 'how a new laptop gets ready in Werkstatt Weber'", "Ask the KI tutor to review your handover like a senior endpoint admin",
      "Add the project to your CV as 'Intune device management lab: enrol, secure, deploy, operate'"]],
    ["done", ["All four stages done and documented", "Both Autopilot styles tested", "Conflict and detection errors fixed from logs", "Repo pushed without secrets"]],
    ["sum", ["Foundation, baseline, apps and updates, operate", "Report-only before enforcing Conditional Access", "Break it on purpose, fix it from logs", "Document owners and reasons"]]
  ], quiz: [
    ["Before turning on 'require compliant device' you first...", ["Run the CA policy in Report-only", "Wipe all devices", "Delete all groups", "Turn off MFA"], 0],
    ["Hardware hash export is needed for...", ["Classic Autopilot registration", "Device preparation (always)", "Printing", "Teams"], 0],
    ["What must never go into the lab repo?", ["Recovery keys, secrets, tenant IDs", "A README", "Generic scripts", "Diagrams"], 0],
    ["The helpdesk role in Bremen is limited with...", ["Scope tags and scope groups", "A Wi-Fi profile", "An update ring", "A filter only"], 0]
  ]},

  { id: "ininterview", title: "Intune and endpoint interview: 10 questions with model answers", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Interviewers for endpoint and modern workplace roles test three things: do you understand how Intune works under the hood, can you troubleshoot calmly in layers, and do you change things safely. Every answer below follows: how it works, how you check, what you change, how you prevent it next time."],
    ["part", "2", "Go deeper"],
    ["h", "1. What happens when a Windows device enrols in Intune?"],
    ["p", "The device gets an identity in Entra ID (join or registration), enrols into MDM and receives a management certificate, then checks in often in the first hours. Policies arrive as CSP values over the MDM channel; Win32 apps and scripts come through the Intune Management Extension. Compliance is calculated and written to Entra ID for Conditional Access."],
    ["h", "2. A user's device is not compliant. Walk me through it."],
    ["p", "Check last check-in, then which rule failed in Device compliance. Fix the cause (BitLocker, OS build, Defender), sync, and confirm the Entra compliance flag changes. If many devices fail the same rule after a change, I suspect the policy, not the devices."],
    ["h", "3. How do you deploy an EXE application?"],
    ["p", "Package it as Win32 with the Content Prep Tool, use a silent install and uninstall command, set the right return codes and a reliable detection rule, add requirements and dependencies, test as SYSTEM on a clean VM, then assign to a pilot group before everyone."],
    ["h", "4. Two policies set the same value differently. What happens?"],
    ["p", "Between configuration policies Intune shows a conflict and the setting may not apply, so I resolve it by hand. Compliance beats configuration for the same setting, and between compliance policies the most restrictive wins. I prevent it by giving each setting area one owner."],
    ["h", "5. How do you design Windows updates?"],
    ["p", "Rings: IT, pilot, broad and critical, with deferrals growing and deadlines always set. A feature update policy holds the version; expedite for emergencies. Autopatch if licensed, hotpatch where devices qualify. Reports reviewed weekly, and a clear pause procedure."],
    ["h", "6. Wipe, retire, fresh start, Autopilot reset: differences?"],
    ["p", "Wipe resets the device to factory state; retire removes company data and management but keeps personal data; fresh start reinstalls Windows and removes OEM apps; Autopilot reset returns the device to a business-ready state keeping enrolment. BYOD: retire. Company device for a new user: Autopilot reset or wipe."],
    ["h", "7. How do you troubleshoot a Win32 app that fails?"],
    ["p", "Read the error code in the install status, then the IME logs: AppWorkload.log for download, install command, exit code and detection. Most failures are detection rules, wrong install context or a missing dependency. I reproduce with PsExec as SYSTEM."],
    ["h", "8. How do you stop admins causing mass damage?"],
    ["p", "Least privilege Intune roles with scope tags, PIM for Intune Administrator, Multi Admin Approval for wipe, scripts and role changes, staged rollout through rings or deployment plans, and regular policy backups."],
    ["h", "9. Cloud-native or hybrid join for new PCs?"],
    ["p", "Cloud-native with Autopilot where possible: no VPN for management, fewer moving parts. Hybrid only when an app really needs it; cloud Kerberos trust covers most on-premises file share access. I write it as a decision record with risks and exit criteria."],
    ["h", "10. How do you remove local admin rights without stopping work?"],
    ["p", "Make users standard during Autopilot, rotate the local admin password with Windows LAPS, offer software through Company Portal and elevation through Endpoint Privilege Management with rules and audit, and handle exceptions with a separate managed group."],
    ["h", "German phrases for the interview"],
    ["parts", [["Ich prüfe zuerst den letzten Check-in des Geräts.", "First I check the device's last check-in."], ["Neue Richtlinien verteile ich zuerst an eine Pilotgruppe.", "I deploy new policies to a pilot group first."],
      ["Die Erkennungsregel war falsch.", "The detection rule was wrong."], ["Für gefährliche Aktionen brauchen wir die Freigabe eines zweiten Admins.", "For dangerous actions we need approval from a second admin."]]],
    ["part", "3", "Practice"],
    ["steps", ["Answer each question out loud in under 2 minutes; record yourself", "Add one example from your capstone lab to every answer", "Ask the KI tutor to interview you with these questions", "Answer questions 2 and 6 in German"]],
    ["done", ["I can answer all 10 without reading", "Each answer has a lab example", "I practised two answers in German"]],
    ["sum", ["How it works, how you check, what you change, how you prevent", "Layers: identity, enrolment, delivery, apply, report", "Pilot first, always", "Least privilege and two-person approval"]]
  ], quiz: [
    ["Right action for a company laptop going to a new employee:", ["Retire", "Autopilot reset or wipe", "Nothing", "Delete the user"], 1],
    ["'Erkennungsregel' means...", ["Detection rule", "Update ring", "Licence", "Firewall"], 0],
    ["Most common cause of Win32 app failures:", ["Detection rule or install context", "Monitor brand", "Keyboard layout", "Mailbox size"], 0],
    ["Good answer shape for troubleshooting questions:", ["How it works, check, change, prevent", "Restart and hope", "Call Microsoft first", "Say 'it depends' and stop"], 0]
  ]}
  ];

  mods.forEach((m) => { if (!c.modules.some((x) => x.id === m.id)) c.modules.push(m); });
  const order = ["inintro", "indesk", "enrol", "policies", "apps", "inpolicy", "inwin32", "inupdate", "introuble", "incases", "inscale", "indesign", "incapstone", "ininterview"];
  const rank = (m) => { const i = order.indexOf(m.id); return i < 0 ? order.length : i; };
  c.modules.sort((a, b) => rank(a) - rank(b));
})();
