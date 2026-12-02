/* Google Workspace administration and support, written for people who know Microsoft 365.
   Block format as in lessons.js; every "h" starts a new step in the player. */
window.COURSES = (window.COURSES || []).concat([
{ id: "gws", title: "Google Workspace administration", icon: "grid", level: "Beginner", hours: 12,
  short: "Gmail, Drive, Meet and the Admin console: users, organisational units, groups, mail flow with SPF/DKIM/DMARC, sharing, security, devices, Vault and GAM. Explained for Microsoft 365 people, with leaver and migration cases.",
  cert: "Prepares for the Google Workspace Administrator certification (Google Cloud)",
  res: [
    ["Google Workspace Admin Help", "https://support.google.com/a"],
    ["Google Workspace Learning Center (end-user guides)", "https://support.google.com/a/users"],
    ["Set up Google Workspace for your organisation", "https://support.google.com/a/answer/6365252"],
    ["Set up DKIM (Google)", "https://support.google.com/a/answer/174124"],
    ["Set up DMARC (Google)", "https://support.google.com/a/answer/2466580"],
    ["Google Admin Toolbox: Check MX, message header analyzer", "https://toolbox.googleapps.com/apps/main/"],
    ["Google Workspace Status Dashboard", "https://www.google.com/appsstatus/dashboard/"],
    ["Google Workspace Updates blog (what changed this week)", "https://workspaceupdates.googleblog.com"],
    ["Google Skills (formerly Cloud Skills Boost): Workspace admin courses and labs", "https://www.cloudskillsboost.google"],
    ["Google Workspace Administrator certification", "https://cloud.google.com/learn/certification/workspace-administrator"],
    ["GAM: command-line admin tool (open source)", "https://github.com/GAM-team/GAM"],
    ["Admin SDK documentation (APIs for automation)", "https://developers.google.com/admin-sdk"]
  ],
  modules: [

  { id: "overview", title: "Google Workspace for Microsoft 365 people", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Google Workspace is Google's cloud office suite: mail, files, documents, meetings and chat, managed from one web console. Start-ups, schools, agencies and many tech companies use it instead of Microsoft 365. The ideas are the same; the names differ."],
    ["h", "Translation table"],
    ["parts", [["Exchange Online / Outlook", "Gmail"], ["OneDrive", "My Drive"], ["SharePoint document libraries / Teams files", "Shared drives"],
      ["Word, Excel, PowerPoint", "Docs, Sheets, Slides (in the browser, real-time co-editing)"], ["Teams meetings", "Google Meet"], ["Teams chat", "Google Chat"],
      ["Microsoft 365 admin center", "Google Admin console (admin.google.com)"], ["Entra ID", "Google's directory (Cloud Identity)"],
      ["AD OUs + Group Policy", "Organisational units (OUs): settings are inherited down the OU tree"], ["Microsoft 365 groups / distribution lists", "Google Groups"],
      ["Conditional Access", "Context-Aware Access (higher editions)"], ["Purview eDiscovery and retention", "Google Vault"], ["Intune", "Google endpoint management"]]],
    ["h", "Editions"],
    ["parts", [["Business Starter / Standard / Plus", "Up to 300 users; Plus adds Vault and advanced endpoint management"],
      ["Enterprise editions", "More security: data regions, DLP, Context-Aware Access, security center"],
      ["Education / Nonprofits", "Schools and NGOs"], ["Cloud Identity", "Only the directory and device management, without Gmail and Drive"]]],
    ["part", "2", "Go deeper"],
    ["h", "Where things live"],
    ["parts", [["admin.google.com", "Admin console for admins"], ["Gmail, Drive, Calendar...", "Apps for users at google.com"],
      ["Google Workspace Status Dashboard", "Is Google down? Check before troubleshooting a single user"], ["Workspace Updates blog", "Weekly feature changes; read it like the Microsoft 365 message center"]]],
    ["eg", "Ticket: 'Gmail is not loading for me.' First check the Status Dashboard and a second user. If only this user: try an incognito window (extensions, cache), then another browser. Most Gmail tickets are browser problems, because everything runs in the browser."],
    ["warn", "German companies ask about data protection (DSGVO/GDPR) and where data is stored. Know the words: data processing agreement (Auftragsverarbeitung), data regions (Enterprise), and that the works council may want to review audit and reporting features."],
    ["links", [["Google Workspace Admin Help", "https://support.google.com/a"], ["Google Workspace Status Dashboard", "https://www.google.com/appsstatus/dashboard/"]]],
    ["part", "3", "Practice"],
    ["steps", ["Copy the translation table and add the Microsoft 365 admin centre for each line", "Open the Status Dashboard and the Updates blog; read this week's three changes", "Write the first five troubleshooting steps for 'Gmail is not loading'"]],
    ["done", ["I can translate 10 Microsoft 365 terms into Workspace terms", "I know the editions and what Business Plus adds", "I check the status dashboard first"]],
    ["sum", ["Gmail, Drive, Shared drives, Meet, Chat, Admin console", "OUs carry settings by inheritance", "Most user problems are browser problems"]]
  ], quiz: [
    ["The SharePoint-like place for team files owned by the organisation:", ["My Drive", "Shared drives", "Gmail labels", "Google Keep"], 1],
    ["Settings in the Admin console are inherited through...", ["Groups only", "Organisational units", "Labels", "Calendars"], 1],
    ["Legal hold and retention in Google Workspace:", ["Google Vault", "Google Sites", "Drive for desktop", "Meet"], 0],
    ["Before troubleshooting 'Gmail is down' for many users, check...", ["The user's monitor", "Google Workspace Status Dashboard", "BIOS", "DHCP"], 1]
  ]},

  { id: "users", title: "Users, organisational units, groups and admin roles", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Every person is a user in the directory, placed in one organisational unit (OU) that decides their settings and apps, and in any number of groups that decide their mail lists and access."],
    ["h", "OUs vs groups"],
    ["parts", [["Organisational unit", "One per user. Turns services on or off and applies settings (Drive sharing, Chrome policies, 2SV)"],
      ["Group", "Many per user. Email lists, shared mailboxes (collaborative inbox), sharing files, access to apps, some settings"],
      ["Inheritance", "A child OU inherits from its parent unless you override it there"]]],
    ["part", "2", "Go deeper"],
    ["h", "Daily user tasks"],
    ["steps", ["Create a user: Directory > Users > Add new user (or bulk upload a CSV)", "Put the user in the right OU and groups; assign the licence", "Reset password: user page > Reset password; tick 'ask for a password change at next sign-in'", "Sign the user out of all sessions: user page > Security > Sign-in cookies > Reset", "Show 2-Step Verification backup codes when a user lost the phone (after identity check)"]],
    ["h", "Suspend vs delete"],
    ["parts", [["Suspend", "Blocks sign-in, keeps all data; the licence may still be used. Normal first step for leavers"],
      ["Delete", "Removes the user. Before deleting, transfer Drive and Calendar data to the manager. A deleted user can be restored for a limited time (about 20 days)"],
      ["Archived user (some editions)", "Keeps data for retention at a lower price"]]],
    ["h", "Groups in practice"],
    ["parts", [["Email list", "sales@firma.de reaches all members"], ["Collaborative inbox", "Shared support mailbox: members assign and mark conversations done"],
      ["Access group", "Share a folder or shared drive with the group, not with people one by one"], ["Who can post / join", "Set carefully: external posting off for internal groups"]]],
    ["h", "Admin roles"],
    ["parts", [["Super Admin", "Everything. Keep to 2-3 people with security keys"], ["User Management Admin", "Users except admins"], ["Help Desk Admin", "Reset passwords of non-admins"],
      ["Groups Admin", "Manage groups"], ["Services Admin", "Settings of apps like Gmail and Drive"], ["Custom roles", "Pick exact privileges for your team"]]],
    ["tip", "Same rule as Microsoft 365: give the service desk the Help Desk Admin or a custom role, never Super Admin."],
    ["part", "3", "Practice"],
    ["steps", ["Draw an OU tree for a 60-person company: Staff > Sales, Tech, Office; Contractors; Suspended users", "Decide per OU: which apps on, Drive external sharing on or off", "Design three groups (one email list, one collaborative inbox, one access group)", "Write the joiner steps for Workspace in your KB"]],
    ["done", ["I can explain OU vs group", "I know suspend vs delete and data transfer", "I can choose the smallest admin role"]],
    ["sum", ["One OU per user for settings, many groups for mail and access", "Suspend first, transfer data, then delete", "Reset sign-in cookies to log a user out everywhere"]]
  ], quiz: [
    ["A user can be in how many OUs?", ["One", "Any number", "Two", "None"], 0],
    ["Shared support mailbox in Workspace:", ["Collaborative inbox (Google Group)", "Shared drive", "Calendar resource", "Vault"], 0],
    ["Log a user out of all devices now:", ["Delete the user", "Reset sign-in cookies", "Change the OU", "Remove from groups"], 1],
    ["Before deleting a leaver you should...", ["Nothing", "Transfer Drive and Calendar data", "Reset 2SV", "Rename the user"], 1]
  ]},

  { id: "gmail", title: "Gmail administration and mail flow", blocks: [
    ["part", "1", "Big picture"],
    ["one", "For mail to arrive in Gmail and leave it trusted, DNS must be right: MX records point to Google, and SPF, DKIM and DMARC prove that mail from your domain is genuine."],
    ["parts", [["MX", "Where mail for firma.de is delivered: Google's mail servers (new setups use smtp.google.com)"],
      ["SPF", "TXT record listing who may send: v=spf1 include:_spf.google.com ~all"], ["DKIM", "Digital signature; generate the key in Admin console > Apps > Gmail > Authenticate email, publish it as TXT (google._domainkey)"],
      ["DMARC", "Policy for failing mail: start with p=none and reports, then quarantine, then reject"]]],
    ["part", "2", "Go deeper"],
    ["h", "Tools for mail tickets"],
    ["parts", [["Email Log Search", "Admin console > Reporting > Email log search: did the message arrive, was it delivered, spam, rejected?"],
      ["Message header analyzer", "Admin Toolbox: paste the header, see delays and SPF/DKIM/DMARC results"], ["Check MX", "Admin Toolbox: tests MX, SPF, DKIM, DMARC of a domain"],
      ["Quarantine", "Admin quarantine for messages held by rules"]]],
    ["h", "Rules admins use"],
    ["parts", [["Routing", "Send copies, change routes, add a smart host (for example a mail filter in front of Gmail)"],
      ["Content compliance", "Act on messages with certain words or patterns"], ["Attachment compliance", "Block risky file types"],
      ["Spam settings and allowlists", "Approved senders, inbound gateway"], ["Delegation", "Another user reads and sends from a mailbox (like 'Send as')"]]],
    ["eg", "Ticket: 'A customer's mail never arrived.' Ask for sender, time and subject. Email Log Search: the message was rejected because the sender's domain fails DMARC. That is the sender's problem: send them a short note to fix SPF/DKIM, and offer a temporary allowlist only if the business needs it."],
    ["warn", "Gmail requires bulk senders to authenticate with SPF, DKIM and DMARC. If marketing tools (newsletters, CRM) send as firma.de, they must be included in SPF and sign with DKIM, or their mail lands in spam."],
    ["links", [["Set up DKIM", "https://support.google.com/a/answer/174124"], ["Set up DMARC", "https://support.google.com/a/answer/2466580"], ["Google Admin Toolbox", "https://toolbox.googleapps.com/apps/main/"]]],
    ["part", "3", "Practice"],
    ["steps", ["Run Check MX in the Toolbox against a domain you know and read every result", "Paste the header of an email you received into the message header analyzer", "Write a DMARC rollout plan: none, quarantine, reject, with what you check in between", "Write the KB 'external mail did not arrive' with Email Log Search steps"]],
    ["done", ["I can explain MX, SPF, DKIM, DMARC", "I can trace a message with Email Log Search", "I can read a message header with the Toolbox"]],
    ["sum", ["MX to Google, SPF include:_spf.google.com, DKIM key from the Admin console, DMARC step by step", "Email Log Search answers 'where is my mail?'", "Third-party senders must be in SPF and sign DKIM"]]
  ], quiz: [
    ["Where do you check if a message reached a user?", ["Drive audit", "Email Log Search", "Vault", "Meet logs"], 1],
    ["SPF include for Google Workspace:", ["include:spf.protection.outlook.com", "include:_spf.google.com", "include:google.com", "include:gmail.com"], 1],
    ["Safe DMARC rollout starts with...", ["p=reject", "p=none with reports", "No DMARC ever", "p=quarantine for all"], 1]
  ]},

  { id: "drive", title: "Drive, shared drives and sharing", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Files in My Drive belong to the person; files in shared drives belong to the organisation. Most data-loss and access tickets come from people keeping team files in My Drive."],
    ["parts", [["My Drive", "Personal files; if the owner leaves, files must be transferred"], ["Shared drive", "Team files owned by the company; members have roles (Manager, Content manager, Contributor, Commenter, Viewer)"],
      ["Sharing", "Share with people, groups, the whole company, or anyone with the link"], ["Drive for desktop", "Sync client for Windows and Mac: stream files (on demand) or mirror them"]]],
    ["part", "2", "Go deeper"],
    ["h", "Sharing settings admins control"],
    ["parts", [["External sharing", "Off, on with warning, or only to allowlisted domains (per OU)"], ["Default link sharing", "Restricted by default is safest"],
      ["Who can create shared drives", "Usually managers or IT"], ["Data loss prevention (DLP)", "Rules that detect IBANs or ID numbers and block external sharing (higher editions)"]]],
    ["h", "Common Drive tickets"],
    ["parts", [["'You need access'", "The user asks the owner with Request access; or share with the right group"],
      ["Files of a leaver", "Admin console > Apps > Drive and Docs > Transfer ownership to the manager, or move to a shared drive"],
      ["'I deleted a file'", "Trash for 30 days; after that admins can restore a user's Drive data for a limited time"],
      ["Drive for desktop not syncing", "Sign out and in, check free space, check that the account is the work account, pause and resume sync"],
      ["Who opened or shared this file?", "Admin console > Reporting > Audit and investigation > Drive log events"]]],
    ["eg", "A sales lead leaves and the customer folder was in her My Drive. Because of the leaver checklist, ownership is transferred to her manager before the account is deleted. Better long-term fix: the Sales shared drive, so ownership never depends on a person."],
    ["part", "3", "Practice"],
    ["steps", ["Design shared drives for a 60-person company and who manages each", "Write the external-sharing policy per OU and explain why", "Write the KB 'Restore a deleted file' for users and for admins"]],
    ["done", ["I can explain My Drive vs shared drives", "I know where to transfer ownership and find Drive audit events", "I can fix common sync problems"]],
    ["sum", ["Team files belong in shared drives", "Restrict default link sharing, allowlist partner domains", "Audit and investigation shows who shared what"]]
  ], quiz: [
    ["Team files that stay when people leave belong in...", ["My Drive", "Shared drives", "Gmail", "Keep"], 1],
    ["Find out who shared a confidential file externally:", ["Email log search", "Audit and investigation: Drive log events", "Vault holds", "Meet quality tool"], 1],
    ["Safest default for link sharing:", ["Anyone with the link can edit", "Restricted", "Public on the web", "Company can edit"], 1]
  ]},

  { id: "security", title: "Security: 2-Step Verification, SSO and app access", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Protect sign-in with 2-Step Verification (2SV) or passkeys, control which third-party apps may read company data, and watch the alert center. Many companies sign in to Workspace with Microsoft Entra ID (SSO)."],
    ["parts", [["2-Step Verification", "Enforce per OU; security keys and passkeys are phishing-resistant"], ["Login challenges", "Google asks extra questions for suspicious sign-ins"],
      ["Context-Aware Access", "Allow apps only from managed devices or certain countries (higher editions)"], ["Alert center", "Suspicious logins, leaked passwords, phishing campaigns, device compromise"],
      ["API controls (app access)", "Which third-party apps may access Google data: trusted, limited, blocked"], ["Advanced Protection Program", "Strongest protection for admins and executives"]]],
    ["part", "2", "Go deeper"],
    ["h", "Identity with Microsoft in the picture"],
    ["parts", [["SSO from Entra ID", "Workspace is a SAML app in Entra ID: users sign in with their Microsoft account"],
      ["Provisioning from Entra ID", "Entra creates and suspends Workspace users automatically"], ["Google Cloud Directory Sync (GCDS)", "Syncs users and groups from on-premises AD or LDAP to Workspace"],
      ["Password Sync", "Sends AD password changes to Workspace when Google handles sign-in"]]],
    ["warn", "Keep at least one Super Admin that signs in with Google directly (not through SSO) and a security key, as a break-glass account in case the identity provider fails."],
    ["h", "Security tickets"],
    ["steps", ["'I approved a strange app': check Security > API controls > app access, revoke the token, reset password if needed", "Alert 'suspicious login': check the user's login audit, reset password, reset sign-in cookies, review forwarding and filters in Gmail", "Lost phone with 2SV: verify identity, give backup codes or temporarily allow sign-in without 2SV for a short time, then re-enrol"]],
    ["part", "3", "Practice"],
    ["steps", ["Write the 2SV rollout plan: pilot OU, enforcement date, user guide, help for lost phones", "List three third-party apps you would trust, limit or block, and why", "Explain SSO from Entra ID to Workspace with a drawing"]],
    ["done", ["I can plan 2SV enforcement", "I know API controls for third-party apps", "I can explain Entra ID SSO and provisioning to Workspace"]],
    ["sum", ["Enforce 2SV, prefer security keys and passkeys", "Control third-party app access", "Break-glass Super Admin outside SSO"]]
  ], quiz: [
    ["Control which third-party apps can read Gmail and Drive data:", ["API controls (app access control)", "Email log search", "Shared drive roles", "Calendar resources"], 0],
    ["Sync users from on-premises AD to Workspace:", ["Google Cloud Directory Sync", "Vault", "Drive for desktop", "GAM only"], 0],
    ["Why keep one Super Admin outside SSO?", ["Cheaper", "Break-glass if the identity provider fails", "Faster Gmail", "Required for Meet"], 1]
  ]},

  { id: "devices", title: "Devices, Meet, Calendar and Chat support", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Google endpoint management covers phones, Windows PCs, Macs and Chromebooks, and the Chrome browser. Meet and Calendar tickets are mostly permissions and settings."],
    ["parts", [["Basic mobile management", "Screen lock, account wipe, device list; no agent"], ["Advanced mobile management", "Android work profile, iOS management, app control, full device wipe"],
      ["Windows device management", "Google Credential Provider for Windows (GCPW): sign in to Windows with the Google account, push settings"],
      ["Chrome browser cloud management", "Policies and extensions for Chrome on every OS"], ["ChromeOS devices", "Chromebooks enrolled to the company"]]],
    ["part", "2", "Go deeper"],
    ["h", "Wipe options"],
    ["parts", [["Account wipe", "Removes only company data from a phone (BYOD)"], ["Device wipe", "Factory reset (company devices)"], ["Block device", "Stops sync until it is approved again"]]],
    ["h", "Meet tickets"],
    ["steps", ["Camera or microphone not working: browser permission (lock icon > camera, microphone), then the OS privacy setting (Windows or macOS)", "Bad quality: check network, close other video apps, test at meet.google.com with the green room preview", "Cannot join an external meeting: admin settings for external participants", "Admins: Meet quality tool shows per-meeting details"]],
    ["h", "Calendar and rooms"],
    ["parts", [["Resources", "Rooms and equipment as calendars; book them in events"], ["Delegation", "An assistant manages a manager's calendar"], ["Sharing", "Free/busy only vs details, set per OU"], ["Interop", "Calendar interop shows free/busy between Workspace and Exchange during migrations"]]],
    ["part", "3", "Practice"],
    ["steps", ["Write a KB 'Camera not working in Google Meet' covering browser and OS permissions on Windows and Mac", "Design meeting room resources for one floor (names, capacity, equipment)", "Decide: which devices get basic vs advanced management"]],
    ["done", ["I know account wipe vs device wipe", "I can fix Meet camera and mic issues", "I can explain calendar resources and delegation"]],
    ["sum", ["Basic vs advanced mobile management, GCPW for Windows", "Account wipe for BYOD", "Meet problems: browser permission first"]]
  ], quiz: [
    ["Remove only company data from a personal phone:", ["Device wipe", "Account wipe", "Delete the user", "Block Gmail"], 1],
    ["Sign in to Windows with the Google account uses...", ["GCDS", "GCPW", "Vault", "GAM"], 1],
    ["Meet camera not working in Chrome. First check:", ["DNS", "The browser's camera permission for meet.google.com", "MX records", "Shared drive roles"], 1]
  ]},

  { id: "vaultgam", title: "Vault, reports and automation with GAM", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Vault keeps or deletes data according to company rules and finds it for legal cases. Reports and the audit log answer 'who did what'. GAM is the command-line tool admins use to do bulk work in seconds."],
    ["parts", [["Retention rule", "Keep mail and files for X years, or delete after X years"], ["Hold", "Preserve all data of a person for a legal case, even if they delete it"],
      ["Search and export", "Find data for legal or HR requests"], ["Audit and investigation", "Login, admin, Drive, Gmail, device events"], ["Reports", "Usage and adoption of apps, security posture"]]],
    ["part", "2", "Go deeper"],
    ["h", "GAM: the admin's PowerShell for Workspace"],
    ["p", "GAM (GAM7) is an open-source command-line tool that talks to the Admin SDK. Install it, authorise it once for your domain, then run commands. Test on one user before you run bulk commands."],
    ["cmd", "gam info user anna@firma.de", "Everything about one user: OU, groups, aliases, last login, 2SV"],
    ["cmd", "gam print users fields primaryemail,suspended,lastlogintime > users.csv", "Export all users to a CSV, for example to find inactive accounts"],
    ["cmd", "gam update user anna@firma.de suspended on", "Suspend a user"],
    ["cmd", "gam update group sales@firma.de add member user anna@firma.de", "Add a member to a group"],
    ["cmd", "gam print groups > groups.csv", "Export all groups"],
    ["warn", "GAM can change thousands of users in one line. Keep its credentials safe, log what you ran in the ticket, and test with one user first."],
    ["links", [["GAM on GitHub (wiki with all commands)", "https://github.com/GAM-team/GAM"], ["Admin SDK documentation", "https://developers.google.com/admin-sdk"]]],
    ["part", "3", "Practice"],
    ["steps", ["Design retention rules: mail 6 years, Drive 10 years (check your country's rules, for example German commercial law retention periods), Chat 1 year", "Write the steps to put a leaver under a legal hold before deletion", "Write five GAM commands for a weekly 'inactive users' report and explain each"]],
    ["done", ["I can explain retention vs hold", "I know where audit events are", "I can read and explain basic GAM commands"]],
    ["sum", ["Vault: retention, holds, search and export", "Audit and investigation for who-did-what", "GAM for bulk work, tested on one user first"]]
  ], quiz: [
    ["Keep a person's data for a legal case even if they delete it:", ["Retention rule", "Hold in Vault", "Account wipe", "Suspend"], 1],
    ["Export all users with GAM:", ["gam print users", "Get-MgUser", "gam delete all", "gam info domain"], 0],
    ["Before running a GAM bulk command you should...", ["Run it on all users first", "Test it on one user", "Disable 2SV", "Delete logs"], 1]
  ]},

  { id: "gwscases", title: "Workspace casebook: leaver, migration and incidents", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Four real situations worked like a professional, for the job and for the interview case study."],
    ["h", "Case 1: the leaver in Google Workspace"],
    ["steps", ["Before the last day: Vault hold if HR or legal need it", "At the agreed time: suspend the user (or reset password), reset sign-in cookies", "Revoke app passwords and third-party app tokens; account wipe on mobile devices", "Set an auto-reply or route new mail to the manager (routing or delegation)", "Transfer Drive and Calendar to the manager; move team files to a shared drive", "Remove from groups; after the retention period delete or archive the user, freeing the licence"]],
    ["part", "2", "Go deeper"],
    ["h", "Case 2: the company moves from Microsoft 365 to Google Workspace"],
    ["steps", ["Inventory: users, mailboxes, shared mailboxes, OneDrive and SharePoint data, Teams, devices, third-party apps with Microsoft SSO", "Decide identity: Google as identity provider or SSO from Entra ID", "Pilot group, then waves; migrate mail, calendar and files with Google's migration tools", "Set calendar interop so free/busy works during the move", "Cut-over: change MX to Google; keep the old tenant read-only for a while", "Training: Gmail labels instead of folders, Drive sharing, Meet"]],
    ["h", "Case 3: 'Mails from our newsletter tool land in customers' spam'"],
    ["p", "Check with the Toolbox: the newsletter tool sends as firma.de but is not in SPF and does not sign with DKIM, so DMARC fails. Fix: add the tool's include to SPF (watch the 10-lookup limit), set up its DKIM, keep DMARC monitoring, then retest."],
    ["h", "Case 4: alert 'Leaked password' for the CFO"],
    ["steps", ["Reset password and sign-in cookies immediately, confirm with the CFO by phone", "Check login audit for unknown sign-ins and Gmail for new forwarding rules and filters", "Check third-party app access granted recently", "Move executives to security keys or Advanced Protection", "Document the time line and report to the security owner"]],
    ["part", "3", "Practice"],
    ["steps", ["Answer each case out loud in 4 minutes: clarify, quick win, diagnose, fix, prevent", "Write Case 1 as a checklist for your KB", "Compare the Workspace leaver with the Microsoft 365 leaver from the IAM course"]],
    ["done", ["I can run a Workspace leaver", "I can outline a migration plan", "I can fix SPF/DKIM for third-party senders", "I can respond to a leaked password alert"]],
    ["sum", ["Leaver: hold, suspend, cookies, tokens, wipe, transfer, delete later", "Migrations: identity first, pilot, interop, MX cut-over", "Security alerts: contain, investigate, harden, document"]]
  ], quiz: [
    ["During a migration, free/busy between Exchange and Workspace works with...", ["Calendar interop", "Vault", "GAM", "Shared drives"], 0],
    ["Newsletter mail fails DMARC. Typical fix:", ["Delete DMARC", "Add the tool to SPF and set up its DKIM signing", "Change MX", "Suspend the sender"], 1],
    ["First action on a leaked password alert for an executive:", ["Wait for more alerts", "Reset password and sign-in cookies, then investigate", "Delete the account", "Turn off 2SV"], 1]
  ]}
  ]}
]);
