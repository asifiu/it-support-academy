/* Microsoft 365 tenant administration depth road (backlog: Depth programme, item "Microsoft 365 / Exchange Online", part 2 of 2).
   Adds 2 Foundation modules, 4 Professional deep dives, a casebook, 2 Senior modules, a capstone lab and 10 interview questions
   to the "m365" course, marks the existing modules with their level and puts everything in road order.
   Progress keys use the module id, so reordering keeps everyone's progress.
   Facts checked on Microsoft Learn / Microsoft Tech Community / microsoft.com licensing news, 28 Nov 2026:
   - MSOnline PowerShell: retirement started early April 2025, stopped working for all tenants by late May 2025.
     AzureAD PowerShell: support ended 30 Mar 2025, retired (stops working) from mid-October 2025. Replacements: Microsoft Graph
     PowerShell SDK, or Microsoft Entra PowerShell (high compatibility with AzureAD scripts).
   - Mandatory MFA (Microsoft): phase 1 for admin portals (Microsoft 365 admin center from February 2025); phase 2 from 1 Oct 2025
     for create/update/delete through Azure CLI, Azure PowerShell, the Azure app, IaC tools and REST; postponement possible until
     1 Jul 2026. Workload identities (managed identities, service principals) are not in scope.
   - Audit (Standard) keeps records 180 days (90 days for records before 17 Oct 2023). Audit (Premium, E5 or add-on) keeps Exchange,
     SharePoint and Entra records 1 year by default, custom policies up to 1 year, 10 years with an add-on.
   - Group-based licensing: needs Entra ID P1 (or a qualifying E3/A3/G3 class licence; Microsoft pages differ slightly, so the content
     says "P1 or a suite that includes it"). No nested groups. Administrative units: P1 for each AU admin, members Free.
   - Emergency access: Microsoft recommends two or more cloud-only break-glass accounts with permanent Global Administrator, excluded
     from blocking CA, tested regularly. No official "maximum five Global Admins" rule found; the cloud security benchmark example
     alerts above 8, many guides say under 5. The content says "as few as possible, typically 2 to 4 plus break-glass".
   - Teams licensing: EEA and Switzerland "no Teams" suites from 1 Oct 2023, worldwide from 1 Apr 2024; from 1 Nov 2025 the suites
     with Teams are available again worldwide. Business plans: up to 300 users. */
(function () {
  const c = (window.COURSES || []).find((x) => x.id === "m365");
  if (!c) return;
  c.hours = 22;
  c.short = "From the first licence ticket to running a tenant like a senior admin: tenant and admin centres, users, licences and groups, Graph PowerShell, admin roles, PIM and administrative units, service health and audit, governance and hardening, a casebook, a capstone lab and interview practice.";

  const lvl = { tenant: "Foundation", users: "Foundation", roles: "Professional" };
  c.modules.forEach((m) => { if (lvl[m.id] && !m.level) m.level = lvl[m.id]; });

  const mods = [

  { id: "m365intro", title: "What Microsoft 365 really is: one tenant, one identity, many services", level: "Foundation", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Microsoft 365 is a bundle of cloud services (Exchange Online, SharePoint, OneDrive, Teams, Intune, Defender, Purview, the Office apps) that all trust one directory: Microsoft Entra ID. As an admin you mostly manage three things: who the people are, what they are licensed for, and what they are allowed to do."],
    ["eg", "Think of a big office building. The tenant is the building, Entra ID is the reception desk that checks every badge, licences are the keys to rooms (mail room, file archive, meeting rooms), and admin roles decide who may hand out keys. Microsoft owns the building and keeps the lights on; you run the reception."],
    ["svg", "m365", "Entra ID in the middle; every service asks it who you are"],
    ["h", "The shared responsibility split"],
    ["parts", [["Microsoft does", "Data centres, servers, patching, backups of the platform, service availability (the SLA)"],
      ["You do", "Users and licences, sign-in security (MFA, Conditional Access), permissions and sharing, retention of your data, devices, what users click"],
      ["Grey zone", "Deleted data: Microsoft keeps deleted items only for limited times (for example 30 days for deleted users and 93 days for SharePoint recycle bins). Long-term protection is your job (retention policies, or a third-party backup)"]]],
    ["h", "Why this matters on day one"],
    ["p", "Almost every Microsoft 365 ticket falls into one of four boxes: identity (cannot sign in, MFA), licence (feature missing, no mailbox), permission (cannot open, cannot share) or service (Microsoft has an outage). If you put the ticket in the right box in the first two minutes, you already know which admin centre to open."],
    ["part", "2", "Go deeper"],
    ["h", "What happens when a user opens Outlook on the web"],
    ["steps", ["The browser goes to outlook.office.com; the service sees no session and sends it to login.microsoftonline.com (Entra ID)",
      "Entra ID finds the user by UPN (anna@contoso.de), checks the password or passkey, and Conditional Access decides: allow, require MFA, require a compliant device, or block",
      "Entra ID issues a token that says who Anna is and which app she may use",
      "Exchange Online accepts the token, then checks: does Anna have an Exchange licence, so does a mailbox exist? Is it not on hold for sign-in?",
      "The mailbox opens. Every step leaves a log entry: the sign-in log in Entra, the audit log in Purview"]],
    ["tip", "This chain explains most tickets. 'Wrong password' is step 2, 'MFA loop' is step 2 or 3, 'no mailbox' is step 4, 'Outlook is down for everybody' is the service itself."],
    ["h", "Licences switch on service plans"],
    ["p", "A licence like Microsoft 365 Business Premium is a package of service plans: Exchange Online Plan 1, SharePoint Plan 1, Intune, Entra ID P1, Defender for Business and more. You can turn single service plans off per user. When a service plan is on, the service creates the user's object: the mailbox, the OneDrive, the Teams account. When you remove the licence, the data is kept for a grace period (for a mailbox, about 30 days) and then deleted."],
    ["warn", "Removing a licence 'to save money for a week' can delete a mailbox after the grace period. Always check what the user still needs before you remove a licence."],
    ["part", "3", "Practice"],
    ["steps", ["Get a Microsoft 365 trial or developer tenant (check the current offer on Microsoft's site; the free developer programme has changed over the years)",
      "Draw the four ticket boxes (identity, licence, permission, service) and write two example tickets in each",
      "Open one user in admin.microsoft.com > Users > Active users > Licences and apps and list which service plans are on",
      "Explain the Outlook sign-in chain out loud in 60 seconds"]],
    ["done", ["I can explain tenant, Entra ID, licence and role in one sentence each", "I can sort a ticket into identity, licence, permission or service", "I know what Microsoft does and what I must do"]],
    ["sum", ["One tenant, one directory, many services", "Identity, licence, permission, service", "Licences contain service plans", "Microsoft runs the platform, you run the configuration"]]
  ], quiz: [
    ["Which service do all Microsoft 365 workloads trust for sign-in?", ["Exchange Online", "Microsoft Entra ID", "SharePoint", "Intune"], 1],
    ["A new user signs in fine but has no mailbox. Which box?", ["Identity", "Licence", "Service outage", "Network"], 1],
    ["Who is responsible for long-term retention of your company's data?", ["Microsoft", "Your company", "The user", "Nobody"], 1],
    ["A licence contains several...", ["Tenants", "Service plans", "Domains", "Admin roles"], 1]
  ]},

  { id: "m365desk", title: "The ten Microsoft 365 admin tickets you will do every week", level: "Foundation", blocks: [
    ["part", "1", "Big picture"],
    ["one", "On a service desk most Microsoft 365 work is the same ten tickets. Learn them well, with the right admin centre and the right checks, and you are useful from week one."],
    ["h", "The ten"],
    ["parts", [["1. New starter", "Create user, usage location, licence (via group), groups, MFA registration, welcome note"],
      ["2. Leaver", "Block sign-in, revoke sessions, convert mailbox, move OneDrive, remove licence, delete later"],
      ["3. Password reset", "Verify the caller first, then reset; check SSPR registration for next time"],
      ["4. MFA reset / new phone", "Delete old methods, require re-register, check the sign-in log after"],
      ["5. Licence missing", "Feature not there: check the licence and service plan, check group licence errors"],
      ["6. Shared mailbox access", "Full Access and Send As; wait for automapping"],
      ["7. Guest access", "Invite a partner to a Team or site; check external sharing settings"],
      ["8. Rename (marriage, typo)", "Display name, UPN, email alias; in hybrid, change it in on-premises AD"],
      ["9. Restore deleted user", "Within 30 days: Deleted users > Restore"],
      ["10. 'Microsoft is down'", "Service health first, then scope, then single PC"]]],
    ["part", "2", "Go deeper"],
    ["h", "New starter, done properly"],
    ["steps", ["Check the HR request: name, start date, department, manager, location", "Create the user with the naming rule (vorname.nachname@contoso.de); set usage location DE",
      "Add to the department security group: the group gives the licence and the access", "Give a temporary password with 'must change at next sign-in', or better a Temporary Access Pass for passwordless onboarding",
      "Check after a few minutes: licence state 'Active', mailbox exists, groups correct", "Ticket note: what was created, which groups, how the password was given"]],
    ["warn", "Never send the first password in the same email as the username, and never to the user's private address without your company's process. Give it by phone after verification, or use a Temporary Access Pass."],
    ["h", "Verify the caller"],
    ["p", "Password and MFA resets are the favourite door for attackers: they call the service desk and pretend to be the CFO. Follow the company's verification rule every time, for example a call-back to the number in the HR system, or a check by the manager. A friendly voice is not a verification."],
    ["h", "Rename, the hybrid trap"],
    ["p", "If the user is synced from Active Directory (the admin centre shows 'Synced from on-premises'), the cloud fields are read-only. Change the name in AD (and the proxyAddresses there), then wait for the next Entra Connect sync (default every 30 minutes) or start a delta sync."],
    ["cmd", "Start-ADSyncSyncCycle -PolicyType Delta\n\nResult\n------\nSuccess", "Run on the Entra Connect server: starts a delta sync now instead of waiting"],
    ["h", "MFA reset, step by step"],
    ["steps", ["Verify the caller", "Entra admin center > Users > Anna > Authentication methods: delete the old phone method, or choose 'Require re-register multifactor authentication'",
      "Optionally create a Temporary Access Pass (one-time, for example 1 hour) so she can register the new phone", "Ask her to go to aka.ms/mysignins and register Microsoft Authenticator",
      "Check the sign-in log: success with MFA from her usual location"]],
    ["part", "3", "Practice"],
    ["steps", ["In your test tenant do tickets 1, 2, 4, 6 and 9 completely", "Write each one as a ticket note: request, action, check, result",
      "Write the German sentence you say to the user for each ticket, for example 'Ich habe Ihr Konto angelegt, Ihr Kennwort bekommen Sie gleich telefonisch.'"]],
    ["done", ["I always verify the caller before resets", "I can onboard and offboard a user in under 15 minutes", "I know when a user is synced and where to change it", "I wrote five ticket notes"]],
    ["sum", ["Ten tickets are most of the work", "Usage location before licence", "Verify before reset", "Synced users are changed in AD"]]
  ], quiz: [
    ["A synced user needs a new surname. Where do you change it?", ["Microsoft 365 admin center", "On-premises Active Directory", "Exchange admin center", "Teams admin center"], 1],
    ["The safest way to give a new starter first access without a password:", ["Email the password", "Temporary Access Pass", "Tell them to guess", "Disable MFA"], 1],
    ["A caller says 'I am the CFO, reset my MFA now'. First:", ["Reset it, she is the CFO", "Follow the verification process", "Disable her account", "Ignore the call"], 1],
    ["Deleted users can be restored for...", ["7 days", "30 days", "1 year", "Never"], 1]
  ]},

  { id: "m365lic", title: "Licensing in depth: service plans, group licensing and errors", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Licences are money and features at the same time. A good admin knows which plan gives which feature, assigns licences by group so nothing is forgotten, and finds licence errors before users notice."],
    ["h", "The families you will meet in Germany"],
    ["parts", [["Business Basic / Standard / Premium", "Small and mid-size companies, up to 300 users per plan. Premium is the common 'secure SMB' plan: Intune, Entra ID P1, Defender for Business"],
      ["Office 365 E1 / E3 / E5", "Office and collaboration without Windows and Intune"],
      ["Microsoft 365 E3 / E5", "Office 365 plus Windows Enterprise, Intune and Entra ID P1 (E5: P2, Defender XDR, advanced Purview)"],
      ["Frontline F1 / F3", "Shop and factory staff with shared devices and small mailboxes"],
      ["Add-ons", "Entra ID P2, Teams Phone, Exchange Online Archiving, Copilot, Visio, Project"]]],
    ["h", "Teams and the 'no Teams' suites"],
    ["p", "In the EEA (including Germany) and Switzerland Microsoft sold suites without Teams from 1 October 2023, and worldwide from 1 April 2024, with Teams as a separate licence. From 1 November 2025 the suites with Teams can be bought again everywhere. Result for you: in a German tenant you can find both kinds side by side. If a new user has no Teams, check if their suite is a 'no Teams' version and if a Teams Enterprise licence is missing."],
    ["warn", "Prices and plan contents change often. Before you advise a customer, check the current Microsoft product page and the service description, not a blog from two years ago."],
    ["part", "2", "Go deeper"],
    ["h", "Group-based licensing and its rules"],
    ["steps", ["It needs Entra ID P1 (or a suite that includes it, such as Business Premium or Microsoft 365 E3) for the users who benefit", "Nested groups do not work: only direct members of the licensed group get the licence",
      "One user can get the same licence from several groups; it is counted once", "You can turn single service plans off at group level (for example a 'no Copilot' group)",
      "Users must have a usage location, otherwise assignment fails"]],
    ["h", "Licence errors and what they mean"],
    ["parts", [["CountViolation", "Not enough licences left. Buy more, or free some from leavers"],
      ["MutuallyExclusiveViolation", "Two plans that cannot live together, for example two Exchange plans"],
      ["DependencyViolation", "A plan needs another plan that is off or missing"],
      ["ProhibitedInUsageLocationViolation", "The service is not offered in the user's usage location"],
      ["Missing usage location", "The user has no country set; set it, then reprocess"]]],
    ["cmd", "Connect-MgGraph -Scopes \"Organization.Read.All\",\"Group.Read.All\",\"User.ReadWrite.All\"\nGet-MgSubscribedSku | Select-Object SkuPartNumber, ConsumedUnits, @{n='Bought';e={$_.PrepaidUnits.Enabled}}\n\nSkuPartNumber      ConsumedUnits Bought\n-------------      ------------- ------\nSPB                           48     50\nFLOW_FREE                     12  10000", "How many licences you bought and use. SPB is the SKU name of Business Premium"],
    ["cmd", "Get-MgGroup -Filter \"hasMembersWithLicenseErrors eq true\" | Select-Object DisplayName, Id", "Which licensing groups have members with errors"],
    ["cmd", "Update-MgUser -UserId anna@contoso.de -UsageLocation DE\n$sku = Get-MgSubscribedSku | Where-Object SkuPartNumber -eq 'SPB'\nSet-MgUserLicense -UserId anna@contoso.de -AddLicenses @(@{SkuId = $sku.SkuId}) -RemoveLicenses @()", "Direct assignment by script, for exceptions. Normal users get licences through groups"],
    ["h", "Licence hygiene, the money part"],
    ["steps", ["Monthly: list licensed users who did not sign in for 60 days (sign-in activity needs Entra ID P1)", "Check leavers still holding licences", "Check duplicates: direct and group assignment of the same licence (no extra cost, but confusing)",
      "Know the renewal date and the contract type: with the newer subscription terms you often cannot reduce seats in the middle of an annual term"]],
    ["tip", "A licence report that saves five Business Premium seats per month pays for a lot of coffee. Managers remember the admin who saved money."],
    ["part", "3", "Practice"],
    ["steps", ["Create a group Lic-M365-Standard, assign a licence, add a user without usage location and read the error", "Fix it and reprocess the user",
      "Run the Get-MgSubscribedSku report and write the result as a short table for a manager", "Find one user with a direct and a group assignment and clean it up"]],
    ["done", ["I can read every licence error and fix it", "I assign licences by group", "I can produce a licence count report with Graph PowerShell"]],
    ["sum", ["Usage location first", "No nested groups for licensing", "CountViolation means buy or free seats", "Check current plan contents on Microsoft's site"]]
  ], quiz: [
    ["Group licence error 'CountViolation' means...", ["The user is disabled", "Not enough licences", "Wrong country", "Two Exchange plans"], 1],
    ["A user in a nested group gets no licence because...", ["Nested groups are not supported for licensing", "The licence is broken", "MFA is missing", "The group is too big"], 0],
    ["What must be set before a licence can be assigned?", ["Phone number", "Usage location", "Manager", "Office location"], 1],
    ["New German user has no Teams but has a mailbox. Likely cause:", ["Teams is down", "A 'no Teams' suite without a Teams licence", "DNS problem", "Wrong password"], 1]
  ]},

  { id: "m365ps", title: "Administering Microsoft 365 with PowerShell and Microsoft Graph", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Clicks are fine for one user; for fifty users, a report or a monthly check you need PowerShell. Today that means the Microsoft Graph PowerShell SDK, plus the Exchange Online and Teams modules for their workloads."],
    ["h", "Which module for what"],
    ["parts", [["Microsoft.Graph (Graph PowerShell SDK)", "Users, groups, licences, roles, devices, sign-in logs, service health"],
      ["Microsoft.Entra (Entra PowerShell)", "Built on Graph, with command names close to the old AzureAD module, for easier script migration"],
      ["ExchangeOnlineManagement", "Mailboxes, permissions, mail flow, message trace, audit search"],
      ["MicrosoftTeams", "Teams policies, phone numbers, meeting settings"],
      ["Retired: MSOnline and AzureAD", "MSOnline stopped working in spring 2025, AzureAD from mid-October 2025. Old scripts with Connect-MsolService or Connect-AzureAD must be rewritten"]]],
    ["warn", "Many blog posts and old KB articles still show Get-MsolUser. If you copy them, they fail. Translate them to Graph (Get-MgUser) or Entra PowerShell (Get-EntraUser)."],
    ["part", "2", "Go deeper"],
    ["h", "How Graph permissions work"],
    ["p", "Graph uses scopes. When you run Connect-MgGraph -Scopes \"User.Read.All\", you sign in and the app 'Microsoft Graph Command Line Tools' gets that permission for you (delegated). You can only do what both the scope and your admin role allow. For scheduled scripts you use an app registration with a certificate (app-only permissions) or a managed identity in Azure Automation: no user, no password, no MFA prompt."],
    ["cmd", "Install-Module Microsoft.Graph -Scope CurrentUser\nConnect-MgGraph -Scopes \"User.Read.All\"\nGet-MgContext | Select-Object Account, Scopes\n\nAccount            Scopes\n-------            ------\nadmin-asif@contoso.de {User.Read.All, openid, profile, offline_access}", "Check who you are and what you may do before you run anything"],
    ["cmd", "Get-MgUser -All -Property DisplayName,UserPrincipalName,AccountEnabled,AssignedLicenses |\n  Where-Object { $_.AccountEnabled -eq $false -and $_.AssignedLicenses.Count -gt 0 } |\n  Select-Object DisplayName, UserPrincipalName", "Disabled users who still hold licences: money waiting to be saved"],
    ["tip", "Graph returns only a few properties by default. If a column is empty, you probably forgot -Property. And use -All, otherwise you get only the first page (100 objects)."],
    ["h", "Leaver script, the safe way"],
    ["cmd", "$u = 'max.muster@contoso.de'\nUpdate-MgUser -UserId $u -AccountEnabled:$false\nRevoke-MgUserSignInSession -UserId $u\nGet-MgUserMemberOf -UserId $u | ForEach-Object { $_.AdditionalProperties.displayName }", "Block, revoke sessions, then list the groups before you remove them, so the ticket documents what he had"],
    ["h", "Rewrite an old MSOnline line"],
    ["parts", [["Get-MsolUser -UnlicensedUsersOnly", "Get-MgUser -All -Property UserPrincipalName,AssignedLicenses | Where-Object { $_.AssignedLicenses.Count -eq 0 }"],
      ["Set-MsolUserLicense -AddLicenses", "Set-MgUserLicense -AddLicenses @(@{SkuId=...}) -RemoveLicenses @()"],
      ["Get-MsolRoleMember", "Get-MgRoleManagementDirectoryRoleAssignment -Filter \"roleDefinitionId eq '<id>'\""],
      ["Connect-MsolService", "Connect-MgGraph -Scopes ... (or Connect-Entra)"]]],
    ["h", "Rules for scripts in production"],
    ["steps", ["Read-only first: run the Get part, look at the result, then add the Set part", "Use -WhatIf where the cmdlet supports it, and test on one user", "Least scopes: do not connect with Directory.ReadWrite.All for a report",
      "Log what the script changed (Start-Transcript or a CSV)", "Keep scripts in Git without secrets; use certificates or managed identities, never passwords in the file"]],
    ["part", "3", "Practice"],
    ["steps", ["Install the Graph SDK and connect with a read-only scope", "Write a report: all users with DisplayName, UPN, licence SKUs and AccountEnabled, exported to CSV with UTF8",
      "Take one old MSOnline script from the internet and rewrite it for Graph", "Run the leaver script on a test user and document the output"]],
    ["done", ["I can connect to Graph with the right scope", "I can rewrite MSOnline and AzureAD commands", "I produced a CSV report", "My scripts contain no passwords"]],
    ["sum", ["Graph PowerShell SDK is the standard", "MSOnline and AzureAD are retired", "-Property and -All", "Read first, change second, log always"]]
  ], quiz: [
    ["An old script uses Connect-MsolService. What happens today?", ["It works", "It fails: MSOnline is retired", "It asks for a licence", "It converts itself"], 1],
    ["Your Graph query shows empty columns. Most likely you forgot...", ["-Property", "-Force", "-Confirm", "-Verbose"], 0],
    ["For a nightly unattended script the best sign-in is...", ["An admin's password in the script", "An app registration with a certificate or a managed identity", "A shared admin account", "No sign-in"], 1],
    ["Graph returns only 100 users. Add...", ["-Top 5", "-All", "-Filter", "-Search"], 1]
  ]},

  { id: "m365rbac", title: "Admin roles in depth: least privilege, PIM, administrative units and break-glass", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "In Microsoft 365, a stolen Global Administrator account means the attacker owns the company: every mailbox, every file, every device. Good role design makes sure that one stolen account can do little, and that the really powerful roles are used rarely, briefly and with strong proof."],
    ["h", "Three layers of admin rights"],
    ["parts", [["Entra directory roles", "Tenant-wide: Global Administrator, User Administrator, Helpdesk Administrator, Exchange Administrator, Intune Administrator and about 100 more"],
      ["Workload RBAC", "Inside one service: Exchange role groups, Intune roles, Defender and Purview roles. Often finer than directory roles"],
      ["Azure RBAC", "Subscriptions and resources in Azure: Owner, Contributor, Reader. Separate from Entra roles"]]],
    ["h", "How many Global Administrators?"],
    ["p", "As few as possible. Microsoft's guidance is two or more cloud-only emergency (break-glass) accounts with permanent Global Administrator, plus a small number of named admins who activate the role only when needed. Microsoft does not give one fixed maximum: many guides say fewer than five, and the Microsoft cloud security benchmark example alerts when there are more than eight. In a small company a common setup is 2 to 4 named admins plus 2 break-glass accounts."],
    ["part", "2", "Go deeper"],
    ["h", "Choosing the smallest role"],
    ["parts", [["Reset passwords of normal users", "Helpdesk Administrator (or Password Administrator)"],
      ["Create users and groups, assign licences", "User Administrator plus License Administrator"],
      ["Manage mailboxes", "Exchange Administrator, or an Exchange role group like Recipient Management"],
      ["Read everything for an audit", "Global Reader"],
      ["Approve app consent", "Cloud Application Administrator, or a custom role"],
      ["Manage Conditional Access", "Conditional Access Administrator (plus Security Reader to see logs)"]]],
    ["h", "Privileged Identity Management (PIM)"],
    ["steps", ["Needs Entra ID P2 (or Entra ID Governance) for the users who use it", "Admins are 'eligible' instead of 'active' for a role", "To activate, they give a reason, pass MFA and optionally wait for approval",
      "The role ends after the chosen time, for example 2 hours", "Every activation is logged; access reviews remove eligibility that nobody uses"]],
    ["eg", "Anna is eligible for Exchange Administrator. On Tuesday she activates it for 1 hour with the reason 'Ticket 4711 mailbox permissions', fixes it and the role disappears. If her account is phished on Wednesday, the attacker has only a normal user."],
    ["h", "Administrative units: admin rights for one part of the company"],
    ["p", "An administrative unit (AU) is a container of users, groups or devices, for example 'Branch Hamburg'. You give the Hamburg IT person Helpdesk Administrator only for that AU. They can reset passwords in Hamburg, nowhere else. The AU admin needs Entra ID P1; members only need Free. Restricted management AUs go further: even tenant-wide admins cannot change the protected objects, useful for executives' accounts."],
    ["h", "Break-glass accounts done right"],
    ["steps", ["Two cloud-only accounts on the .onmicrosoft.com domain, not synced from AD, not tied to one person", "Permanent Global Administrator", "Excluded from Conditional Access policies that could lock everyone out, but protected with phishing-resistant MFA such as a FIDO2 key stored in a safe (Microsoft's mandatory MFA also applies to them)",
      "An alert on every sign-in of these accounts", "Test them regularly, for example every quarter, and document the test"]],
    ["cmd", "$ga = '62e90394-69f5-4237-9190-012177145e10'\nGet-MgRoleManagementDirectoryRoleAssignment -Filter \"roleDefinitionId eq '$ga'\" -ExpandProperty Principal |\n  ForEach-Object { $_.Principal.AdditionalProperties.userPrincipalName }", "List who holds Global Administrator (62e90394... is the fixed template ID of that role). Active assignments only; PIM eligible ones are listed separately"],
    ["warn", "Do not give admin roles to the daily account that reads email. Phishing hits mailboxes. Use separate admin accounts without a mailbox and without a licence for Office apps."],
    ["part", "3", "Practice"],
    ["steps", ["Create admin-<name> accounts for yourself and give them roles; remove roles from your mail account", "Create an AU 'Test-Filiale' with 3 users and give a test admin Helpdesk Administrator for it; prove they cannot reset a user outside",
      "Create two break-glass accounts in your lab and write the test procedure", "If your trial has P2, make one role eligible in PIM and activate it"]],
    ["done", ["I can pick the smallest role for a task", "I can explain PIM and its licence", "I set up an AU and tested its limits", "My lab has two documented break-glass accounts"]],
    ["sum", ["Few Global Admins, two break-glass", "Smallest role that does the job", "PIM: eligible, activate, expire", "AUs scope admin rights to a part of the company"]]
  ], quiz: [
    ["Hamburg IT should reset passwords only for Hamburg users. Use...", ["Global Administrator", "Helpdesk Administrator scoped to an administrative unit", "Exchange Administrator", "A shared password"], 1],
    ["PIM needs which licence for its users?", ["Entra ID Free", "Entra ID P1", "Entra ID P2 or Entra ID Governance", "Exchange Online Plan 2"], 2],
    ["Break-glass accounts should be...", ["Synced from AD", "Cloud-only, with an alert on every sign-in", "Used daily", "Shared by the whole team with SMS MFA"], 1],
    ["Read-only role for an auditor:", ["Global Reader", "User Administrator", "Global Administrator", "Helpdesk Administrator"], 0]
  ]},

  { id: "m365ops", title: "Running the tenant: service health, message center, audit log and Secure Score", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "A tenant is never finished. Microsoft changes something every week, attackers try every day, and auditors ask questions every year. Running a tenant means four habits: watch service health, read the message center, search the audit log, and improve Secure Score."],
    ["h", "The four tools"],
    ["parts", [["Service health", "admin.microsoft.com > Health: incidents and advisories Microsoft is working on right now"],
      ["Message center", "Announcements of changes and retirements, often months ahead"],
      ["Audit log (Purview)", "Who did what: admin changes, file access, mailbox actions, sign-in related events"],
      ["Secure Score (Defender portal)", "A score for your security settings with a list of improvement actions"]]],
    ["part", "2", "Go deeper"],
    ["h", "Service health in a real outage"],
    ["steps", ["Many users, same symptom, same time: open Service health before you touch a single PC", "Find the incident ID (for example EX123456) and its status", "Post one message to users: what is affected, that Microsoft is working on it, when you update next",
      "Link all tickets to one major incident in your ticket tool", "If nothing is listed, report it yourself (Health > Service health > Report an issue) and open a support request"]],
    ["cmd", "Connect-MgGraph -Scopes \"ServiceHealth.Read.All\"\nGet-MgServiceAnnouncementIssue -Filter \"isResolved eq false\" | Select-Object Id, Service, Title, Status", "The same information by script, for a dashboard or an alert"],
    ["h", "The message center as change management"],
    ["p", "Each week, read the posts tagged 'Major update', 'Admin impact' or 'Retirement'. Put the ones that hit your users into your change calendar with an owner. Examples from recent years: retirement of old PowerShell modules, mandatory MFA for admin portals, EWS retirement in Exchange Online. You can get a weekly digest by email and sync the posts to Microsoft Planner."],
    ["h", "Mandatory MFA from Microsoft"],
    ["p", "Microsoft itself now enforces MFA for admin work. Phase 1 covers admin portals; for the Microsoft 365 admin center it started in February 2025. Phase 2 started on 1 October 2025 for create, update and delete actions through Azure CLI, Azure PowerShell, the Azure mobile app, infrastructure as code tools and REST APIs; tenants could ask to postpone it until 1 July 2026. Scripts that sign in as a user break; scripts that use a managed identity or a service principal are not affected."],
    ["h", "The audit log"],
    ["parts", [["Audit (Standard)", "Included in most business and enterprise plans. Keeps records 180 days"],
      ["Audit (Premium)", "E5 or add-on. Exchange, SharePoint and Entra records kept 1 year by default, custom retention policies, up to 10 years with an extra add-on, plus important events like MailItemsAccessed"],
      ["Longer than that", "Export to a SIEM such as Microsoft Sentinel through the Office 365 Management Activity API"]]],
    ["cmd", "Connect-ExchangeOnline\nSearch-UnifiedAuditLog -StartDate (Get-Date).AddDays(-7) -EndDate (Get-Date) -Operations \"Add member to role.\" -ResultSize 100 |\n  Select-Object CreationDate, UserIds, Operations", "Who added someone to an admin role in the last 7 days. Check the operation name in the audit portal first, names are exact"],
    ["warn", "Audit data that is older than the retention period is gone and cannot be recovered. If your company needs a year of logs for investigations, plan Premium or a SIEM before the incident, not after."],
    ["h", "Secure Score without tunnel vision"],
    ["p", "Secure Score suggests actions such as 'Require MFA for admins', 'Turn on user risk policy' or 'Do not allow users to grant consent to unreliable apps'. Do the high-impact, low-user-impact actions first. Some actions need licences you do not have; mark them as 'risk accepted' or 'planned' with a reason, so the score shows a true picture. A score is a tool for a conversation with management, not a goal in itself."],
    ["part", "3", "Practice"],
    ["steps", ["Set up the weekly message center digest and read three posts; write one change ticket for one of them", "Search the audit log for your own admin actions of the last week",
      "Open Secure Score, pick three improvement actions and write for each: impact on users, licence needed, plan", "Write a one-page 'Major incident: Microsoft 365 outage' template for user communication in German and English"]],
    ["done", ["I check service health before single PCs", "I know Standard and Premium audit retention", "I turned three Secure Score actions into a plan"]],
    ["sum", ["Service health first in outages", "Message center = change calendar", "Audit Standard 180 days, Premium 1 year and more", "Secure Score is a plan, not a trophy"]]
  ], quiz: [
    ["How long does Audit (Standard) keep records?", ["30 days", "90 days", "180 days", "10 years"], 2],
    ["Where does Microsoft announce retirements months ahead?", ["Service health", "Message center", "Secure Score", "The sign-in log"], 1],
    ["Which scripts are not affected by mandatory MFA phase 2?", ["Scripts that sign in as a user", "Scripts that use a managed identity or service principal", "All scripts", "None"], 1],
    ["You need audit logs for 3 years. Plan...", ["Nothing, Standard keeps them", "Audit Premium with the long-term add-on, or a SIEM export", "Screenshots", "A shared mailbox"], 1]
  ]},

  { id: "m365cases", title: "Microsoft 365 casebook: six real tenant incidents", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Each case is built from incidents that happen in real tenants. Read the symptom, stop, and think about your first three checks before you read on. That is how seniors train their instinct."],
    ["h", "Case 1: the new starter without a mailbox"],
    ["p", "Symptom: Monday 08:15, three new trainees have accounts but Outlook says no mailbox. Checks: licence state shows an error on all three. The licensing group shows CountViolation: Business Premium seats were used up last week. Cause: leavers still held licences. Fix: remove licences from four disabled leavers (after converting their mailboxes), reprocess the group. Prevention: a monthly licence report and a minimum stock of free seats."],
    ["h", "Case 2: everybody locked out by Conditional Access"],
    ["p", "Symptom: after a new policy 'Require compliant device for all users, all apps', all admins get 'You cannot access this right now'. Checks: the policy was set to On, not Report-only, and nobody was excluded. Fix: sign in with a break-glass account (excluded from the policy), set the policy to Report-only. Lesson: every new CA policy starts in Report-only, you read the What If tool and the report for a week, and break-glass accounts are always excluded. Companies without working break-glass accounts need Microsoft support to get back in, which can take days."],
    ["h", "Case 3: the friendly app that read everybody's mail"],
    ["p", "Symptom: users report strange replies sent in their name. Checks: sign-in logs look normal, no password attack. Enterprise applications show a new app 'Docs Viewer' with delegated Mail.ReadWrite and Mail.Send, consented by 12 users after a phishing mail. This is consent phishing: no password stolen, the app holds tokens. Fix: disable the app's sign-in, remove its permissions and the app, revoke users' sessions, search the audit log for what it sent. Prevention: users may not consent to apps, or only to low-risk permissions from verified publishers; an admin consent workflow for everything else."],
    ["h", "Case 4: the script that died in May"],
    ["p", "Symptom: the nightly licence report has been empty since late May 2025. Checks: the script log says Connect-MsolService failed. Cause: MSOnline PowerShell was retired, announced months before in the message center. Fix: rewrite with Microsoft Graph PowerShell, run it with an app registration and certificate. Prevention: an inventory of all scripts and the modules they use, and owners who read the message center."],
    ["h", "Case 5: the licence that never applied"],
    ["p", "Symptom: a user created by a script from the HR system never gets a licence, all others do. Checks: the licensing group shows an error for this user: usage location missing. The HR import did not fill the country field. Fix: set UsageLocation DE, reprocess. Prevention: the provisioning script sets usage location, and a weekly check for users without it."],
    ["h", "Case 6: the deleted CEO"],
    ["p", "Symptom: a junior admin deleted the wrong 'M. Schmidt', the CEO. Checks: Deleted users shows him, deleted 2 hours ago. Fix: restore the user within 30 days; licences, mailbox and OneDrive come back with him. Check group memberships and Teams ownership after the restore. Prevention: restricted management AU for executives, deletes need a second person, and a naming rule that makes duplicates visible."],
    ["part", "2", "Go deeper"],
    ["h", "The pattern behind all six"],
    ["steps", ["Scope: one user, a group, everybody?", "Look at the logs before you change anything: licence state, sign-in log, audit log, enterprise apps", "Contain first in security cases", "Fix the cause, not only the symptom", "Prevention: a check, a process or a policy so it does not come back"]],
    ["part", "3", "Practice"],
    ["steps", ["Reproduce cases 1, 2 (with a test policy, in Report-only first!) and 5 in your lab", "Write a short post-incident report for case 3: timeline, impact, cause, actions, prevention",
      "Explain case 6 to a manager in German in three sentences"]],
    ["done", ["I can name the first three checks for each case", "I reproduced three cases", "I wrote one post-incident report"]],
    ["sum", ["Logs before changes", "Report-only before On", "Consent phishing steals tokens, not passwords", "Most incidents have a prevention that is a simple check"]]
  ], quiz: [
    ["A new CA policy locked out all admins. Your way back in:", ["Call the users", "A break-glass account excluded from the policy", "Reinstall Windows", "Wait 24 hours"], 1],
    ["Consent phishing gives the attacker...", ["The user's password", "Tokens through an app with permissions", "The MFA phone", "Nothing"], 1],
    ["The nightly report broke in May 2025 with Connect-MsolService. Cause:", ["Licence expired", "MSOnline was retired", "DNS failure", "Wrong time zone"], 1],
    ["The CEO was deleted by mistake 2 hours ago. You...", ["Create a new account", "Restore him from Deleted users", "Call Microsoft for a backup", "Nothing can be done"], 1]
  ]},

  { id: "m365gov", title: "Tenant governance: lifecycle, guests, apps and many tenants", level: "Senior", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Governance is the set of rules that keeps a tenant clean when a thousand people use it every day: who may create Teams, how long guests stay, which apps may read data, what happens when a company is bought or sold. Without it every tenant becomes a junk room in two years."],
    ["h", "The five governance questions"],
    ["parts", [["Creation", "Who may create Microsoft 365 groups, Teams and sites? Everyone, or a request process?"],
      ["Naming and classification", "Prefixes like 'PRJ-' or 'DEP-', sensitivity labels for confidential content"],
      ["Lifecycle", "Group expiration, ownership rules (at least two owners), archiving old Teams"],
      ["External access", "Guests, external sharing levels, cross-tenant access settings"],
      ["Apps", "User consent rules, admin consent workflow, review of app permissions"]]],
    ["part", "2", "Go deeper"],
    ["h", "Groups and Teams lifecycle"],
    ["steps", ["Expiration policy: groups not used for, for example, 180 days ask the owners to renew; unused ones are soft-deleted (restore within 30 days)", "Naming policy with prefixes and blocked words (needs Entra ID P1)",
      "At least two owners per Team; a monthly report of ownerless groups", "Restrict creation to a security group only if you also offer a fast request process; otherwise users go to unmanaged tools"]],
    ["h", "Guests and external collaboration"],
    ["steps", ["External collaboration settings: who may invite guests (admins only, members, or also guests)", "Cross-tenant access settings: default inbound and outbound rules, plus specific rules per partner tenant; you can trust the partner's MFA so guests are not asked twice",
      "Access reviews (Entra ID Governance) every quarter: owners confirm guests still need access", "SharePoint sharing level per site: the tenant sets the maximum, sites can only be stricter"]],
    ["h", "App governance"],
    ["p", "Every enterprise app with Graph permissions is a door into your data. The senior setup: users may consent only to low-risk permissions from verified publishers, or not at all; an admin consent workflow sends other requests to reviewers; a quarterly review lists apps with high permissions (Mail.ReadWrite, Files.ReadWrite.All, Directory.ReadWrite.All), their owners and when they were last used. Apps without an owner or without sign-ins in 90 days get disabled first, deleted later."],
    ["h", "More than one tenant"],
    ["parts", [["Mergers", "Two companies, two tenants. Short term: cross-tenant access and B2B. Long term: a tenant-to-tenant migration (mailboxes, OneDrive, Teams), which is a project of months"],
      ["Cross-tenant synchronization", "Automatically creates B2B users of tenant A in tenant B (needs Entra ID P1), for groups of companies"],
      ["Multitenant organization", "A Microsoft feature to group tenants so Teams and people search work across them"],
      ["Divestiture", "A part of the company is sold: plan a carve-out of users, data and domains; a domain can live in only one tenant at a time"]]],
    ["h", "Data residency and the EU"],
    ["p", "German customers often ask where data is stored. Microsoft has the EU Data Boundary for its cloud services, and a tenant's core data location is shown in the admin center under Settings > Org settings > Organization profile > Data location. For exact promises per service, read Microsoft's current data residency documentation; do not promise more than it says."],
    ["part", "3", "Practice"],
    ["steps", ["Write a governance one-pager for a 200-person company: creation, naming, lifecycle, guests, apps", "In your lab, set an expiration policy and a naming policy and test them",
      "List all enterprise apps with their permissions (Entra admin center > Enterprise applications) and mark three you would review", "Configure cross-tenant access defaults and one partner rule in your lab"]],
    ["done", ["I can explain the five governance questions", "I wrote a governance one-pager", "I reviewed app permissions in a tenant"]],
    ["sum", ["Creation, naming, lifecycle, external, apps", "Two owners per Team", "Admin consent workflow for risky permissions", "One domain, one tenant"]]
  ], quiz: [
    ["Users may only consent to low-risk apps; others go to...", ["Nobody", "The admin consent workflow", "Microsoft support", "The firewall"], 1],
    ["A verified domain can be in how many tenants at the same time?", ["One", "Two", "Unlimited", "Three with a licence"], 0],
    ["Which feature asks owners to renew unused groups?", ["Naming policy", "Group expiration policy", "Secure Score", "PIM"], 1],
    ["To trust a partner tenant's MFA for its guests you use...", ["Cross-tenant access settings", "A mail flow rule", "Intune", "DNS"], 0]
  ]},

  { id: "m365sec", title: "Hardening a Microsoft 365 tenant like a senior admin", level: "Senior", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Attackers rarely break Microsoft's data centres. They break your configuration: weak sign-in, too many admins, trusted apps, old protocols, nobody watching. Hardening means closing these doors in an order that does not stop the business."],
    ["h", "The order that works"],
    ["steps", ["Protect admins: separate accounts, PIM, phishing-resistant MFA, break-glass", "Protect sign-in for everyone: MFA via Conditional Access (or security defaults on small tenants without P1), block legacy authentication",
      "Protect devices: require compliant or hybrid-joined devices for sensitive apps", "Protect data: sharing limits, sensitivity labels, DLP", "Watch: alerts, audit, risky sign-ins, regular reviews"]],
    ["part", "2", "Go deeper"],
    ["h", "A Conditional Access baseline"],
    ["parts", [["CA001", "All users, all apps: require MFA (exclude break-glass)"],
      ["CA002", "Admin roles: require phishing-resistant MFA (authentication strength)"],
      ["CA003", "Block legacy authentication clients"],
      ["CA004", "Office 365 on Windows and macOS: require compliant device"],
      ["CA005", "Guests: require MFA, limit session length"],
      ["CA006 (P2)", "High user risk: require secure password change; high sign-in risk: require MFA"],
      ["CA007", "Block countries you never work from (a weak but useful filter, not a real control)"]]],
    ["tip", "Name policies with a number and a clear purpose, start each in Report-only, use the What If tool, and keep a table of every policy, its owner and its exclusions. Exclusions are where attackers live."],
    ["h", "Phishing-resistant MFA"],
    ["p", "Push and SMS codes can be phished with adversary-in-the-middle kits that relay the sign-in and steal the session cookie. Passkeys (FIDO2 security keys or passkeys in Microsoft Authenticator) and Windows Hello for Business are bound to the real website, so a fake site cannot use them. Start with admins, then high-risk groups like finance and HR."],
    ["h", "Token theft and what helps"],
    ["steps", ["Require compliant devices: a stolen cookie used from the attacker's PC fails the device check", "Short sign-in frequency for admin portals", "Continuous Access Evaluation: supported apps react quickly to a disabled account or a password change",
      "Token protection in Conditional Access (where supported) binds tokens to the device", "Revoke sessions as the first step of every account compromise"]],
    ["h", "Tenant compromise: the first hour"],
    ["steps", ["Use a clean admin device and a break-glass or untouched admin account", "Find the attacker's footholds: new admins, new app registrations and secrets, new federation or custom domains, CA policy changes, new MFA methods on admins",
      "Remove them, reset and revoke for affected accounts", "Preserve evidence: export audit and sign-in logs before they age out", "Report it: management, the data protection officer (GDPR: notification to the authority within 72 hours if personal data is at risk), Microsoft support"]],
    ["warn", "Attackers who become Global Administrator often add their own app secret or federated domain so they can come back after a password reset. Removing the user is not enough; check apps, domains and federation settings."],
    ["h", "Tools that help you measure"],
    ["parts", [["Secure Score", "Built in, shows actions and their impact"], ["CISA SCuBA / ScubaGear", "Free assessment tool from the US agency CISA that compares a tenant to a baseline"],
      ["Maester", "Community test framework (PowerShell, Pester) to test your tenant configuration again and again"], ["Microsoft 365 DSC", "Configuration as code: export a tenant's settings and detect drift"]]],
    ["part", "3", "Practice"],
    ["steps", ["Build CA001 to CA005 in your lab in Report-only and read the results for a few days", "Register a passkey for your admin account and require it with an authentication strength",
      "Run one assessment tool (for example ScubaGear or Maester) against your lab tenant and fix three findings", "Write the first-hour tenant compromise checklist for your runbook"]],
    ["done", ["I have a numbered CA baseline with exclusions documented", "My admin account uses phishing-resistant MFA", "I ran a tenant assessment and fixed findings", "I know the first-hour compromise steps"]],
    ["sum", ["Admins first, then everyone, then devices, then data", "Report-only, What If, then On", "Passkeys beat push and SMS", "After a compromise check apps, domains and federation"]]
  ], quiz: [
    ["Why are passkeys called phishing-resistant?", ["They are long", "They are bound to the real website, so a fake site cannot use them", "They change every minute", "They need no device"], 1],
    ["A stolen session cookie is used from the attacker's PC. Which control helps most?", ["Requiring a compliant device", "A longer password", "A naming policy", "Group expiration"], 0],
    ["After a Global Admin compromise you must also check...", ["Only the user's password", "App registrations, secrets, domains and federation", "The printer", "Teams backgrounds"], 1],
    ["A new CA policy should first run in...", ["On", "Report-only", "Off forever", "Only for guests"], 1]
  ]},

  { id: "m365capstone", title: "Capstone lab: set up and run the tenant of 'Nordlicht Steuerberatung GmbH'", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "A fictional tax office with 30 staff in two locations (Kiel and Lübeck) moves to Microsoft 365. You build the tenant from zero, secure it, run it for a week and hand it over with documentation. This is the project you show in interviews."],
    ["tip", "Use a trial or developer tenant and a test domain. Never use a real company's name, domain or data in a lab."],
    ["part", "2", "Go deeper"],
    ["h", "Stage 1: foundation (day 1)"],
    ["steps", ["Add and verify your test domain; set the right DNS records", "Create 12 test users with a script from a CSV (UPN, name, department, location, usage location DE)",
      "Create security groups per department and per location; dynamic groups if you have P1", "Assign licences only through groups; produce a licence report"]],
    ["h", "Stage 2: admin model (day 2)"],
    ["steps", ["Separate admin accounts; two break-glass accounts with an alert and a documented test", "Administrative unit 'Lübeck' with a local helpdesk admin",
      "PIM for Exchange and User Administrator if you have P2; otherwise document how you would do it", "A role table: role, who, why, review date"]],
    ["h", "Stage 3: security baseline (day 3)"],
    ["steps", ["CA001 to CA005 in Report-only, then On after checking", "Passkey for admins; authentication strength for admin roles",
      "User consent limited, admin consent workflow on", "Run an assessment tool and fix three findings"]],
    ["h", "Stage 4: operate and break (days 4 and 5)"],
    ["steps", ["Onboard one new starter and offboard one leaver with your scripts; write both ticket notes", "Cause a CountViolation and fix it",
      "Lock yourself out with a test CA policy (only in the lab!) and recover with a break-glass account", "Search the audit log for all your role changes of the week",
      "Write the governance one-pager and the handover document"]],
    ["cmd", "Import-Csv .\\users.csv | ForEach-Object {\n  $pw = @{ Password = (New-Guid).Guid + 'Aa1!'; ForceChangePasswordNextSignIn = $true }\n  New-MgUser -DisplayName $_.Name -UserPrincipalName $_.UPN -MailNickname $_.Alias `\n    -AccountEnabled -UsageLocation 'DE' -Department $_.Department -PasswordProfile $pw\n}", "A start for stage 1: users from a CSV. Add group membership yourself. Give first passwords by a safe channel, never in the CSV"],
    ["h", "Deliverables"],
    ["parts", [["Handover document", "Domains, users, groups, licences, roles, CA policies with exclusions, and why"], ["Runbooks", "New starter, leaver, MFA reset, licence error, outage communication"],
      ["Scripts", "In a GitHub repo, without tenant IDs, secrets or real names"], ["Lessons learned", "Three things that went wrong and what you changed"]]],
    ["warn", "Before you push: no tenant IDs, client secrets, certificates, passwords or real people's data. Use placeholders like <tenant-id>."],
    ["part", "3", "Practice"],
    ["steps", ["Do the four stages over five lab days", "Record a 3-minute video explaining your CA baseline", "Ask the KI tutor to review your handover like a senior admin",
      "Add the project to your CV as 'Microsoft 365 tenant lab: build, secure, operate'"]],
    ["done", ["All stages done and documented", "Licences only via groups", "Break-glass recovery tested", "Repo pushed without secrets"]],
    ["sum", ["Foundation, admin model, baseline, operate", "Scripts plus documentation", "Test the recovery, not only the setup", "No secrets in Git"]]
  ], quiz: [
    ["Where do licences come from in the capstone design?", ["Direct per user", "Group-based licensing", "Trial only", "Nowhere"], 1],
    ["The Lübeck helpdesk admin's rights are limited by...", ["An administrative unit", "A mail flow rule", "A DNS record", "A Team"], 0],
    ["The safe place for first passwords is...", ["The CSV in Git", "A safe channel after verification, not the file", "The ticket title", "A Teams chat with everyone"], 1],
    ["Why test the break-glass recovery?", ["For fun", "An untested emergency account may fail when you need it", "Microsoft requires daily tests", "To raise Secure Score only"], 1]
  ]},

  { id: "m365interview", title: "Microsoft 365 administration interview: 10 questions with model answers", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Interviewers in Germany for IT support and sysadmin jobs ask Microsoft 365 questions in two styles: 'what is' and 'what do you do when'. For the second style use one shape: scope, check, cause, fix, prevent, and give an example from your lab."],
    ["part", "2", "Go deeper"],
    ["h", "1. What is a tenant?"],
    ["p", "The company's own isolated instance of Microsoft 365, with its own Entra ID directory, domains, users, data and settings. All services trust its Entra ID for sign-in."],
    ["h", "2. A new user has no mailbox. What do you check?"],
    ["p", "Licence state in the admin centre: is an Exchange service plan assigned and active? If it comes from a group, check group licence errors such as CountViolation or a missing usage location. After fixing, give it some minutes and check the mailbox exists."],
    ["h", "3. Direct or group-based licensing?"],
    ["p", "Group-based for normal users, because onboarding and offboarding become group changes and nothing is forgotten. It needs Entra ID P1 or a suite that includes it, and it does not support nested groups. Direct assignment only for exceptions, documented."],
    ["h", "4. How do you offboard a user?"],
    ["p", "Block sign-in, revoke sessions, remove MFA methods if needed, convert the mailbox to shared or put it on hold depending on policy, hand over OneDrive, remove licences and groups, document, delete after the retention period. In hybrid, disable in AD first."],
    ["h", "5. Which role would you give a service desk colleague?"],
    ["p", "Helpdesk Administrator for password resets of non-admins, maybe scoped to an administrative unit; plus specific workload roles if needed. Never Global Administrator. With PIM, roles are eligible and activated only when needed."],
    ["h", "6. What are break-glass accounts?"],
    ["p", "Two or more cloud-only emergency accounts with Global Administrator, excluded from Conditional Access policies that could lock everyone out, protected by phishing-resistant MFA, watched by an alert on every sign-in, and tested regularly."],
    ["h", "7. Users say Teams is down. What do you do?"],
    ["p", "Check scope (many users, same symptom), then Service health in the admin centre. If there is an incident, link tickets to one major incident and inform users with the next update time. If nothing is listed, test from another network and report the issue to Microsoft."],
    ["h", "8. Your old scripts use Connect-MsolService. What now?"],
    ["p", "MSOnline was retired in 2025 and AzureAD later the same year. I rewrite them with Microsoft Graph PowerShell or Entra PowerShell, run them with least scopes, and use an app registration with a certificate or a managed identity for scheduled jobs."],
    ["h", "9. How do you secure a new tenant?"],
    ["p", "Admins first: separate accounts, PIM, phishing-resistant MFA, break-glass. Then MFA for everyone via Conditional Access, block legacy authentication, device compliance for sensitive apps, limited app consent, sharing limits, then monitoring with audit, alerts and Secure Score. Every CA policy starts in Report-only."],
    ["h", "10. Where do you find who changed something?"],
    ["p", "The Purview audit log: Audit Standard keeps records for 180 days, Premium one year by default and longer with add-ons. For sign-ins, the Entra sign-in logs. For long-term needs, export to a SIEM."],
    ["h", "German phrases for the interview"],
    ["parts", [["Ich habe die Lizenzen über Gruppen zugewiesen.", "I assigned the licences through groups."], ["Zuerst habe ich den Dienststatus im Admin Center geprüft.", "First I checked the service health in the admin center."],
      ["Neue Richtlinien teste ich immer zuerst im Nur-Bericht-Modus.", "I always test new policies in report-only mode first."], ["Für Notfälle haben wir zwei Break-Glass-Konten.", "For emergencies we have two break-glass accounts."]]],
    ["part", "3", "Practice"],
    ["steps", ["Answer each question out loud in under 2 minutes; record yourself", "Add an example from your capstone lab to every answer", "Ask the KI tutor to interview you with these questions", "Answer questions 2 and 7 in German"]],
    ["done", ["I can answer all 10 without reading", "Each answer has a lab example", "I practised two answers in German"]],
    ["sum", ["Scope, check, cause, fix, prevent", "Group licensing, least privilege, break-glass", "Graph replaced MSOnline and AzureAD", "Logs tell you who did what"]]
  ], quiz: [
    ["Good answer shape for 'what do you do when' questions:", ["Scope, check, cause, fix, prevent", "Restart everything", "Call Microsoft first", "Say 'it depends' and stop"], 0],
    ["Right role for a service desk colleague who resets passwords:", ["Global Administrator", "Helpdesk Administrator", "Billing Administrator", "Owner"], 1],
    ["'Nur-Bericht-Modus' means...", ["Report-only mode", "Off mode", "Read-only user", "Audit Premium"], 0],
    ["Replacement for MSOnline scripts:", ["Microsoft Graph PowerShell", "Batch files", "Excel macros", "Nothing, it still works"], 0]
  ]}
  ];

  mods.forEach((m) => { if (!c.modules.some((x) => x.id === m.id)) c.modules.push(m); });
  const order = ["m365intro", "m365desk", "tenant", "users", "roles", "m365lic", "m365ps", "m365rbac", "m365ops", "m365cases", "m365gov", "m365sec", "m365capstone", "m365interview"];
  const rank = (m) => { const i = order.indexOf(m.id); return i < 0 ? order.length : i; };
  c.modules.sort((a, b) => rank(a) - rank(b));
})();
