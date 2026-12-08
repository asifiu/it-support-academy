/* Simulations for Microsoft 365, Exchange Online, SharePoint/OneDrive and Entra ID (compact format, see data/sims-place.js). */
Object.assign(window.SIMS = window.SIMS || {}, {
  m365one: { t: "One account, every Microsoft 365 service", s: "Entra ID is the front door", a: ["User", "Entra ID", "Exchange", "Teams", "SharePoint"], p: "m365/m365intro", st: [
    [0, 1, "Sign in once", "Anna signs in with anna@firma.de. Entra ID checks password, MFA and policies.", { 1: "Token for Anna" }],
    [1, 2, "Token: mailbox", "Outlook uses the token to open her mailbox; no second password."],
    [1, 3, "Token: Teams", "Teams accepts the same identity."],
    [1, 4, "Token: files", "SharePoint and OneDrive too."],
    [1, 1, "Disable Anna", "When IT blocks Anna in Entra ID, every service stops for her at once.", { 1: "Blocked" }, true]
  ], c: ["Where is the identity for all Microsoft 365 services managed?", ["In each app separately", "In Entra ID", "On the PC"], 1] },

  m365reset: { t: "The most common ticket: password reset", s: "With identity check and session revoke", a: ["User", "Service desk", "Admin center / Entra", "User's apps"], p: "m365/m365desk", st: [
    [0, 1, "Forgot password", "A user calls: locked out of Microsoft 365."],
    [1, 0, "Verify identity", "Callback on the number in the directory (or the company's procedure)."],
    [1, 2, "Reset, force change", "The agent resets with 'change at next sign-in' (Helpdesk Administrator role is enough).", { 2: "Temp password" }],
    [2, 3, "Old sessions end", "Old sessions are revoked if the account may be compromised."],
    [0, 2, "Sign in, set new", "The user signs in and sets a new password; SSPR is offered for next time.", { 0: "Signed in" }]
  ], c: ["Which admin role is enough to reset a normal user's password?", ["Global Administrator", "Helpdesk Administrator", "Exchange Administrator"], 1] },

  tenantcenters: { t: "One ticket, the right admin center", s: "Where each kind of problem is fixed", a: ["Ticket", "Microsoft 365 admin center", "Entra admin center", "Exchange admin center", "Intune admin center"], p: "m365/tenant", st: [
    [0, 1, "New user needs licence", "Users, licences, service health: Microsoft 365 admin center."],
    [0, 2, "Sign-in blocked", "Sign-in logs, MFA, Conditional Access: Entra admin center."],
    [0, 3, "Mail did not arrive", "Message trace, mailboxes, mail flow: Exchange admin center."],
    [0, 4, "Laptop not compliant", "Devices, apps, compliance: Intune admin center."],
    [0, 0, "Bookmark them", "Senior agents jump to the right center in seconds; a bookmark folder helps."]
  ], c: ["A user's sign-in is blocked by a policy. Which center?", ["Exchange admin center", "Entra admin center", "SharePoint admin center"], 1] },

  secdefaults: { t: "Baseline security on a new tenant", s: "Security defaults or Conditional Access", a: ["Admin", "Tenant", "Users", "Attacker"], p: "m365/roles", st: [
    [0, 1, "Turn on MFA for all", "Security defaults (or CA policies on paid plans) require MFA registration for everyone.", { 1: "MFA required" }],
    [0, 1, "Block legacy auth", "Old protocols (POP/IMAP basic auth) cannot do MFA, so they are blocked."],
    [0, 1, "Few Global Admins", "2 to 4 Global Admins plus 2 emergency accounts; others get smaller roles."],
    [3, 2, "Password spray", "An attacker tries common passwords on many users.", null, true],
    [1, 3, "MFA stops it", "Even a correct password is useless without the second factor.", { 3: "Blocked" }]
  ], c: ["Why block legacy authentication?", ["It is slow", "It cannot do MFA, attackers use it", "It costs licences"], 1] },

  graphps: { t: "Microsoft Graph PowerShell: report in one minute", s: "Connect, query, export", a: ["Admin", "Graph PowerShell", "Microsoft Graph API", "CSV report"], p: "m365/m365ps", st: [
    [0, 1, "Connect-MgGraph -Scopes User.Read.All", "The admin signs in and consents only to the permission needed."],
    [1, 2, "Get-MgUser -All", "The cmdlet calls the Graph API in pages."],
    [2, 1, "Users as objects", "Results come back as objects with properties.", { 1: "1,240 users" }],
    [1, 1, "Filter disabled with licence", "Where-Object finds disabled accounts that still hold licences.", { 1: "14 found" }],
    [1, 3, "Export-Csv", "The report goes to the manager: money saved every month."]
  ], c: ["What should the -Scopes of Connect-MgGraph contain?", ["Every permission available", "Only the permissions the task needs", "No scopes"], 1] },

  pim: { t: "Just-in-time admin with PIM", s: "Eligible, activate, expire", a: ["Admin Tim", "PIM", "Approver", "Exchange Admin role"], p: "m365/m365rbac", st: [
    [1, 1, "Tim is eligible", "Tim is not permanently admin; he is 'eligible' for Exchange Administrator.", { 0: "No admin rights" }],
    [0, 1, "Activate for 2 h", "He requests activation with MFA and a reason: 'Ticket INC4711'."],
    [1, 2, "Approval", "For this role, a second person approves."],
    [1, 3, "Role active", "Tim has the role for 2 hours; everything is logged.", { 0: "Exchange Admin (2 h)" }],
    [1, 1, "Expires", "After 2 hours the role is removed automatically.", { 0: "No admin rights" }]
  ], c: ["What is the main benefit of PIM?", ["Free licences", "Admin rights only when needed, with logging", "Faster PCs"], 1] },

  svchealth: { t: "Is it us or Microsoft?", s: "Service health before troubleshooting", a: ["Users", "Service desk", "Service health", "Message center"], p: "m365/m365ops", st: [
    [0, 1, "Teams calls drop", "Several users report Teams call problems at 10:05."],
    [1, 2, "Check service health", "First check: Service health in the admin center.", { 2: "Incident TM123: active" }],
    [1, 0, "Inform users", "It is a Microsoft incident. The desk informs users and links one parent ticket."],
    [2, 1, "Resolved by Microsoft", "Microsoft posts the fix; the desk closes the parent ticket.", { 2: "Resolved" }],
    [3, 1, "Planned changes", "The message center lists upcoming changes; admins read it weekly to avoid surprises."]
  ], c: ["Many users report a Microsoft 365 problem. First check?", ["Reinstall Teams", "Service health", "Restart the router"], 1] },

  m365case: { t: "Incident: a mailbox forwards to Gmail", s: "Signs of a compromised account", a: ["Alert", "Admin", "Anna's account", "Attacker"], p: "m365/m365cases", st: [
    [0, 1, "Suspicious inbox rule", "Defender alerts: Anna's mailbox has a new rule forwarding invoices outside."],
    [3, 2, "Was signed in", "Sign-in logs show a login from an unknown country after a phishing mail.", null, true],
    [1, 2, "Contain", "Reset password, revoke sessions, remove the rule and unknown MFA methods.", { 2: "Contained" }],
    [1, 1, "Investigate", "Audit log: which mails were read or sent? Inform security and data protection."],
    [1, 1, "Prevent", "Block external auto-forwarding by policy; phishing-resistant MFA for finance."]
  ], c: ["First action for a compromised mailbox?", ["Delete the mailbox", "Reset password and revoke sessions", "Wait"], 1] },

  guestlife: { t: "A guest's life in the tenant", s: "Invite, access, review, remove", a: ["Project lead", "Entra ID", "Guest (partner)", "Access review"], p: "m365/m365gov", st: [
    [0, 1, "Invite guest", "The project lead invites a partner to a Teams team.", { 1: "Guest added" }],
    [2, 1, "Signs in with own account", "The guest uses their own company account (B2B)."],
    [1, 2, "Access to the team", "The guest sees only that team's files."],
    [3, 0, "Quarterly review", "An access review asks the lead: does the guest still need access?"],
    [0, 3, "No: project ended", "Answer no; the guest is removed automatically.", { 1: "Guest removed" }]
  ], c: ["How do you stop guests keeping access forever?", ["Access reviews and expiry", "Bigger passwords", "Nothing"], 0] },

  hardentenant: { t: "Hardening a tenant, step by step", s: "From default to secure", a: ["Senior admin", "Tenant", "Secure Score"], p: "m365/m365sec", st: [
    [2, 0, "Score 38 %", "Secure Score lists actions with impact.", { 2: "38 %" }],
    [0, 1, "Phishing-resistant MFA for admins", "Admins use passkeys or FIDO2 keys.", { 2: "52 %" }],
    [0, 1, "Restrict user consent", "Users may not give apps access to company data; admin consent workflow instead.", { 2: "60 %" }],
    [0, 1, "Block auto-forwarding, DMARC reject", "Mail can no longer leak automatically; spoofing is rejected.", { 2: "68 %" }],
    [0, 0, "Document deviations", "What is not done gets a reason; auditors read this list."]
  ], c: ["Which tool lists security improvements with their impact?", ["Secure Score", "Task Manager", "Service health"], 0] },

  nordcap: { t: "Capstone: a new tenant from zero", s: "The order that avoids rework", a: ["You", "Tenant", "DNS provider", "Users"], p: "m365/m365capstone", st: [
    [0, 1, "Add domain", "Add firma.de and verify it with a TXT record.", { 1: "Domain verified" }],
    [0, 2, "MX, SPF, DKIM, DMARC", "Mail records first, so mail flows and is trusted."],
    [0, 1, "Security baseline", "MFA, break-glass accounts, admin roles, legacy auth blocked."],
    [0, 1, "Groups + licences", "Role groups, group-based licensing, usage location.", { 1: "Licences by group" }],
    [1, 3, "Onboard users", "Users get accounts, MFA and apps.", { 3: "Working" }]
  ], c: ["Why set up security before onboarding users?", ["It is cheaper", "Users start with protection, no rework", "It is required by DNS"], 1] },

  m365intv: { t: "Interview: 'A user has no Outlook after onboarding'", s: "A model answer", a: ["Interviewer", "You"], p: "m365/m365interview", st: [
    [0, 1, "Question", "A common Microsoft 365 admin question."],
    [1, 0, "Check the licence", "'Is a licence assigned, and is the usage location set? Without it no mailbox.'"],
    [1, 0, "Check provisioning", "'In the Exchange admin center: does the mailbox exist yet? It can take minutes.'"],
    [1, 0, "Check sync", "'If hybrid: did the user sync from AD, is the UPN right?'"],
    [0, 0, "Good structure", "Cause by cause, with where to look.", { 0: "Convincing" }]
  ], c: ["A licence cannot be assigned. Common reason?", ["Usage location missing", "Too many monitors", "VPN"], 0] },

  m365scale: { t: "Running Microsoft 365 at scale", s: "Automate the boring, watch the important", a: ["HR system", "Automation", "Tenant", "Admin dashboard"], p: "m365/ops", st: [
    [0, 1, "New hire record", "HR creates the employee."],
    [1, 2, "Account + groups + licence", "Provisioning creates the account, dynamic groups add access and licences.", { 2: "Ready day 1" }],
    [1, 3, "Weekly report", "A script reports licences, inactive users, admin role members."],
    [3, 3, "Exceptions only", "Admins handle exceptions instead of routine clicks."],
    [0, 1, "Leaver", "HR end date triggers disable and licence removal."]
  ], c: ["What scales better for 2,000 users?", ["Manual clicks", "HR-driven automation and group-based licensing", "Shared accounts"], 1] },

  exojourney: { t: "One email's journey through Exchange Online", s: "From Outlook to the recipient", a: ["Outlook (Anna)", "Exchange Online", "Protection (EOP)", "Recipient's server"], p: "exchange/exointro", st: [
    [0, 1, "Send", "Anna sends a mail to a customer."],
    [1, 1, "Transport rules", "Exchange applies mail flow rules (disclaimer, DLP).", { 1: "Rules applied" }],
    [1, 2, "Outbound scan", "Exchange Online Protection scans outbound mail for spam and malware."],
    [2, 3, "DKIM-signed, delivered", "The mail is signed with DKIM and delivered to the MX of the customer."],
    [3, 3, "SPF/DKIM pass", "The customer's server checks SPF, DKIM and DMARC: pass.", { 3: "Inbox" }]
  ], c: ["Which record lets the receiver check that Exchange Online may send for your domain?", ["SPF", "MX of the receiver", "PTR of the PC"], 0] },

  sharedmb: { t: "Ticket: access to the info@ mailbox", s: "Shared mailbox permissions", a: ["User", "Service desk", "Exchange admin center", "Outlook"], p: "exchange/exodesk", st: [
    [0, 1, "Need info@", "A new colleague needs to read and answer info@firma.de."],
    [1, 1, "Approval", "The mailbox owner (team lead) approves."],
    [1, 2, "Full Access + Send As", "The agent grants both permissions.", { 2: "Granted" }],
    [2, 3, "Auto-mapping", "Outlook adds the shared mailbox automatically after a restart."],
    [0, 3, "Sends as info@", "The user chooses From: info@ and sends.", { 0: "Working" }]
  ], c: ["Which permission is needed to send as info@?", ["Full Access only", "Send As", "Read only"], 1] },

  autodisc: { t: "How Outlook finds the mailbox", s: "Autodiscover and modern authentication", a: ["Outlook", "Autodiscover (DNS)", "Entra ID", "Exchange Online"], p: "exchange/exoclients", st: [
    [0, 1, "Where is anna@firma.de?", "Outlook asks Autodiscover for the user's mailbox settings."],
    [1, 0, "Exchange Online", "The answer: the mailbox is in Exchange Online."],
    [0, 2, "Modern auth", "Outlook signs in through Entra ID (MFA, CA) and gets a token.", { 0: "Token" }],
    [0, 3, "Connect with token", "It connects to the mailbox and starts syncing the OST cache.", { 0: "Syncing" }],
    [0, 0, "Profile broken?", "A broken profile or cached credentials cause password prompts: new profile fixes it."]
  ], c: ["What tells Outlook where a mailbox is?", ["Autodiscover", "DHCP", "BitLocker"], 0] },

  recip: { t: "Mailbox types in practice", s: "User, shared, room and distribution group", a: ["Mail to 4 addresses", "User mailbox", "Shared mailbox", "Room mailbox", "Distribution group"], p: "exchange/recipients", st: [
    [0, 1, "anna@", "A user mailbox needs a licence and belongs to one person."],
    [0, 2, "info@", "A shared mailbox has no sign-in of its own; members open it with permissions."],
    [0, 3, "room-elbe@", "A room mailbox accepts or declines meeting invites automatically.", { 3: "Booked 10:00" }],
    [0, 4, "sales@", "A distribution group forwards to all members; it stores nothing."],
    [0, 0, "Pick right", "Never share one user's password for a team mailbox: use a shared mailbox."]
  ], c: ["Which type should a team use for support@?", ["A user mailbox with a shared password", "A shared mailbox", "A room mailbox"], 1] },

  outlooksafe: { t: "Outlook crashes: the fix path", s: "Web first, then the client", a: ["User", "Agent", "Outlook on the web", "Outlook app"], p: "exchange/outlook", st: [
    [0, 1, "Outlook closes", "Outlook closes right after start."],
    [1, 2, "Test OWA", "Outlook on the web works: the mailbox is fine.", { 2: "Works" }],
    [1, 3, "outlook /safe", "Safe mode starts without add-ins: it works.", { 3: "Safe mode OK" }],
    [1, 3, "Disable add-in", "A PDF add-in updated yesterday is disabled.", { 3: "Starts normally" }],
    [1, 0, "Resolved", "Note the add-in in the ticket in case more users report it."]
  ], c: ["Outlook on the web works, the app crashes. Where is the problem?", ["The mailbox", "The client (PC, profile, add-ins)", "DNS"], 1] },

  dmarc: { t: "SPF, DKIM, DMARC decide a spoofed mail", s: "A fake 'CEO' mail is rejected", a: ["Attacker", "Receiving server", "DNS of firma.de", "Inbox"], p: "exchange/exoauth", st: [
    [0, 1, "From: ceo@firma.de", "An attacker sends a mail that claims to be from the CEO."],
    [1, 2, "Check SPF", "Is the sending IP in firma.de's SPF record? No.", { 1: "SPF fail" }],
    [1, 2, "Check DKIM", "Is there a valid firma.de signature? No.", { 1: "SPF fail, DKIM fail" }],
    [1, 2, "Read DMARC", "DMARC policy p=reject, and nothing aligned.", { 1: "Reject" }],
    [1, 3, "Rejected", "The mail never reaches the inbox.", null, true]
  ], c: ["What tells receivers what to do when SPF and DKIM fail?", ["MX", "DMARC policy", "CNAME"], 1] },

  ndr: { t: "Reading a bounce message", s: "Message trace and NDR codes", a: ["Sender", "Exchange Online", "Recipient server", "Admin"], p: "exchange/exotrace", st: [
    [0, 1, "Send to max@kunde.de", "A user sends to a customer."],
    [1, 2, "Deliver", "Exchange tries to deliver."],
    [2, 1, "550 5.1.1 user unknown", "The receiving server rejects: the address does not exist.", null, true],
    [1, 0, "NDR", "The sender gets a bounce (non-delivery report) with the code.", { 0: "Bounce 5.1.1" }],
    [3, 1, "Message trace", "The admin confirms in message trace: 'Failed', with the same reason. Answer: check the address spelling."]
  ], c: ["What does a 5.x.x code mean?", ["Temporary problem, will retry", "Permanent failure", "Delivered"], 1] },

  hold: { t: "Litigation hold: nothing can be destroyed", s: "Retention and holds", a: ["Legal", "Compliance admin", "Mailbox", "User"], p: "exchange/exocomp", st: [
    [0, 1, "Case: keep everything", "Legal needs all mails of a person for a dispute."],
    [1, 2, "Hold on", "The admin places a hold on the mailbox.", { 2: "On hold" }],
    [3, 2, "Deletes mails", "The user deletes and even empties the deleted items."],
    [2, 2, "Kept hidden", "The mails are kept in a hidden folder (Recoverable Items).", { 2: "Preserved" }],
    [1, 0, "eDiscovery export", "Legal gets a search and export."]
  ], c: ["Can a user remove mails from a mailbox on hold?", ["Yes, forever", "No, they are preserved", "Only on Fridays"], 1] },

  migrate: { t: "Moving a mailbox to the cloud", s: "Hybrid migration batch", a: ["On-prem Exchange", "Migration batch", "Exchange Online", "User"], p: "exchange/exohybrid", st: [
    [1, 0, "Initial copy", "The batch copies the mailbox while the user keeps working.", { 1: "Syncing 85 %" }],
    [1, 1, "Incremental syncs", "New mails are synced every 24 hours."],
    [1, 2, "Complete (weekend)", "At the planned time the final sync runs and the mailbox switches.", { 2: "Mailbox in cloud" }],
    [3, 2, "Outlook reconnects", "Autodiscover points to the cloud; Outlook asks to restart."],
    [3, 3, "Works", "Free/busy and mail flow still work in both directions thanks to hybrid.", { 3: "OK" }]
  ], c: ["Why sync first and switch later?", ["Users can work during the big copy; the switch is short", "It is cheaper", "To delete old mail"], 0] },

  exocase: { t: "Incident: all mail to one customer bounces", s: "From symptom to the real cause", a: ["Users", "Admin", "Message trace", "Customer's server"], p: "exchange/exocases", st: [
    [0, 1, "Bounces since 09:00", "Several users get NDRs only for kunde.de."],
    [1, 2, "Trace", "The trace shows 550 5.7.1 from the customer: rejected for policy.", { 2: "5.7.1" }],
    [1, 3, "Their side", "Our DKIM signing failed after a key rotation, and the customer requires DKIM.", null, true],
    [1, 1, "Fix DKIM", "Publish the new DKIM CNAME records, re-enable signing.", { 1: "DKIM OK" }],
    [0, 3, "Mail flows", "New mails are accepted; users resend."]
  ], c: ["Where do you start with 'mail to one domain bounces'?", ["Message trace and the bounce code", "Reinstall Outlook", "Change the MX"], 0] },

  exohard: { t: "Hardening Exchange Online", s: "Stop the common attacks", a: ["Admin", "Exchange Online", "Attacker"], p: "exchange/exosec", st: [
    [0, 1, "Block auto-forwarding", "Outbound spam policy: no automatic forwarding outside.", { 1: "Forwarding off" }],
    [0, 1, "Safe Links + attachments", "Links are checked at click time, attachments in a sandbox."],
    [0, 1, "DMARC p=reject", "Spoofing of firma.de is rejected."],
    [2, 1, "Phishing attempt", "A phishing mail with a malicious link arrives.", null, true],
    [1, 1, "Blocked at click", "Safe Links blocks the page when clicked.", { 1: "Blocked" }]
  ], c: ["Which setting stops a compromised mailbox silently forwarding everything?", ["Block external auto-forwarding", "Bigger mailbox", "Room mailbox"], 0] },

  mailarch: { t: "Designing mail routing with a gateway", s: "MX to a filter in front of Exchange Online", a: ["Internet", "Mail gateway", "Exchange Online", "Mailbox"], p: "exchange/exoarch", st: [
    [0, 1, "MX points to gateway", "The company uses a third-party filter; MX points there."],
    [1, 2, "Connector", "The gateway delivers to Exchange Online through an inbound connector restricted to its IPs."],
    [2, 2, "Enhanced filtering", "Exchange looks past the gateway to see the real sender IP for SPF.", { 2: "Real IP seen" }],
    [2, 3, "Deliver", "Clean mail reaches the mailbox."],
    [0, 2, "Bypass attempt", "Direct delivery to Exchange from other IPs is rejected by the connector.", null, true]
  ], c: ["Why restrict the inbound connector to the gateway IPs?", ["To stop attackers bypassing the filter", "To save money", "For faster Outlook"], 0] },

  kaffee: { t: "Capstone: mail for a small company", s: "Domain, mailboxes, protection, test", a: ["You", "DNS", "Exchange Online", "Test mailbox outside"], p: "exchange/exocapstone", st: [
    [0, 1, "MX, SPF, DKIM, DMARC", "Records for kaffee-co.de.", { 1: "Records set" }],
    [0, 2, "Mailboxes + shared info@", "User mailboxes, a shared mailbox and a room."],
    [0, 2, "Policies", "Anti-spam, no auto-forwarding, Safe Links."],
    [3, 2, "Test inbound", "Send from an external account; check headers.", { 2: "SPF pass" }],
    [2, 3, "Test outbound", "Reply; the external side shows DKIM pass.", { 3: "DKIM pass" }]
  ], c: ["How do you prove DKIM works?", ["Look at the received message headers", "Ping the server", "Ask the user"], 0] },

  exointv: { t: "Interview: 'A mail never arrived'", s: "The model answer", a: ["Interviewer", "You"], p: "exchange/exointerview", st: [
    [0, 1, "Question", "A classic Exchange question."],
    [1, 0, "Get facts", "'Sender, recipient, time, subject.'"],
    [1, 0, "Message trace", "'Status: delivered, quarantined, failed, or never received.'"],
    [1, 0, "Act per status", "'Quarantine: release. Failed: read the code. Not received: the sender's side.'"],
    [0, 0, "Strong", "Evidence-based, no guessing.", { 0: "Good" }]
  ], c: ["Which tool answers 'where is my mail' in Exchange Online?", ["Message trace", "gpresult", "dsregcmd"], 0] },

  spperm: { t: "SharePoint: who sees the folder?", s: "Site groups and sharing links", a: ["Owner", "Site (Marketing)", "Member", "External link"], p: "collab/sp", st: [
    [0, 1, "Site with 3 groups", "Owners, Members, Visitors: the standard permission groups.", { 1: "Groups ready" }],
    [0, 2, "Add to Members", "A new colleague gets edit rights by joining the Members group.", { 2: "Can edit" }],
    [2, 3, "Anyone link", "Someone shares a file with an 'Anyone' link.", null, true],
    [0, 1, "Restrict sharing", "Admins set sharing to 'specific people' for this site.", { 1: "Specific people only" }],
    [0, 0, "Check access", "'Check access' shows exactly who has which permission."]
  ], c: ["Best way to give a colleague edit rights on a team site?", ["Share every file", "Add them to the Members group", "Send the password"], 1] },

  odsync: { t: "OneDrive sync: from red cross to green", s: "Why sync stops and how to fix it", a: ["File on PC", "OneDrive client", "OneDrive cloud"], p: "collab/onedrive", st: [
    [0, 1, "Change saved", "The user saves a file named 'Report: final?.docx'."],
    [1, 1, "Invalid characters", "':' and '?' are not allowed in names; sync pauses.", { 1: "Sync error" }, true],
    [1, 0, "Rename", "The user renames the file; the client retries.", { 0: "Report final.docx" }],
    [1, 2, "Upload", "The file uploads.", { 2: "Up to date" }],
    [1, 1, "Still stuck?", "Otherwise: sign out and in, free disk space, or onedrive.exe /reset."]
  ], c: ["A file shows a red cross. First check?", ["File name, path length and free space", "Buy a new PC", "Delete OneDrive"], 0] },

  signinlog: { t: "Reading a failed sign-in", s: "Entra sign-in logs answer most login tickets", a: ["User", "Entra ID", "Sign-in log", "Agent"], p: "entra/logs", st: [
    [0, 1, "Sign-in fails", "A user cannot sign in to Outlook on the phone."],
    [1, 2, "Event logged", "Every attempt is logged with app, device, location, result.", { 2: "Failure 53003" }],
    [3, 2, "Open the entry", "The agent filters by user and time."],
    [2, 3, "Conditional Access tab", "Policy 'Require compliant device' failed: the phone is not enrolled."],
    [3, 0, "Explain + fix", "The user enrols the phone (or uses the app protection path).", { 0: "Signed in" }]
  ], c: ["Error 53003 means...", ["Wrong password", "Blocked by Conditional Access", "Account locked"], 1] },

  zerotrustsim: { t: "Zero Trust: every request is checked", s: "Identity, device, risk, every time", a: ["User", "Policy engine (Entra)", "Device (Intune)", "Risk (Identity Protection)", "App"], p: "entra/zerotrust", st: [
    [0, 1, "Request from café Wi-Fi", "Location does not make the request trusted."],
    [1, 2, "Device compliant?", "Yes, managed and encrypted.", { 2: "Compliant" }],
    [1, 3, "Sign-in risk?", "Low.", { 3: "Low" }],
    [1, 4, "Access with limits", "Access granted, maybe with session limits (no downloads on unmanaged devices).", { 4: "Granted" }],
    [0, 1, "Same user, stolen password", "From an unknown device with high risk: blocked or step-up MFA.", null, true]
  ], c: ["In Zero Trust, is the office network trusted automatically?", ["Yes", "No, every request is verified", "Only on Mondays"], 1] }
});
