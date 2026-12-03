/* Workplace tools that German IT support job ads keep asking for, beyond Microsoft: Okta, Confluence,
   asset management (Snipe-IT), meeting rooms (Teams Rooms, Zoom Rooms) and the onboarding/offboarding journey.
   Chosen from an analysis of 75 real job ads (Nov to Dec 2026), where these were the most frequent gaps. */
window.COURSES = (window.COURSES || []).concat([
{ id: "workplace", title: "Workplace tools from real job ads", icon: "target", level: "Beginner", hours: 9,
  short: "The tools that real IT support ads ask for and many candidates lack: Okta, Confluence, Snipe-IT asset management, meeting rooms and the onboarding/offboarding journey. Each module ends with a free hands-on path.",
  cert: "Okta Certified Professional (later); Atlassian and Microsoft Teams Rooms learning paths",
  res: [
    ["Okta documentation", "https://help.okta.com"], ["Okta Learning (free courses)", "https://learning.okta.com"], ["Okta trial", "https://www.okta.com/free-trial/"],
    ["Confluence Cloud support", "https://support.atlassian.com/confluence-cloud/"], ["Confluence free plan", "https://www.atlassian.com/software/confluence/free"], ["Atlassian University", "https://university.atlassian.com"],
    ["Snipe-IT (free open-source asset management)", "https://snipeitapp.com"], ["Snipe-IT documentation", "https://snipe-it.readme.io/docs"], ["Snipe-IT on GitHub", "https://github.com/grokability/snipe-it"],
    ["Microsoft Teams Rooms documentation", "https://learn.microsoft.com/en-us/microsoftteams/rooms/"], ["Zoom support (Zoom Rooms)", "https://support.zoom.com/hc/en"]
  ],
  modules: [

  { id: "okta", title: "Okta: identity for companies that are not all-Microsoft", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Okta is an identity provider: users sign in once to Okta and get single sign-on to Slack, Google Workspace, Zoom, Jira, Salesforce and hundreds of other apps. Start-ups and tech companies use it where others use Entra ID."],
    ["svg", "signin", "Okta plays the identity provider role in this picture"],
    ["h", "Okta words and their Entra ID twins"],
    ["parts", [["Okta Universal Directory", "Entra ID users and groups"], ["Okta Verify", "Microsoft Authenticator"], ["Sign-on policies / authentication policies", "Conditional Access"],
      ["App integrations (OIN catalogue)", "Enterprise applications gallery"], ["Lifecycle Management (provisioning)", "Provisioning with SCIM"], ["Okta dashboard (end-user portal)", "My Apps portal"],
      ["Workflows", "Automation for joiner/mover/leaver, like Logic Apps"], ["HR as a source (Workday, Personio, BambooHR)", "HR-driven provisioning"]]],
    ["part", "2", "Go deeper"],
    ["h", "Daily Okta tickets"],
    ["parts", [["Locked out / forgot password", "Admin console > Directory > People > user > Reset password or Unlock; or self-service recovery"],
      ["New phone, Okta Verify gone", "Verify identity, Reset authenticators (factors), user enrols again"],
      ["'I cannot see the app'", "User or group not assigned to the app; check the app's Assignments tab"],
      ["'SSO error' in one app", "Check the app's System Log entries, SAML/OIDC settings and certificate expiry"],
      ["New hire has no Slack account", "Provisioning: is the user in the group assigned to Slack? Check the provisioning tasks/errors"]]],
    ["h", "The System Log"],
    ["p", "Reports > System Log shows every sign-in, MFA challenge, policy decision and provisioning event with the reason. Filter by the user and the time of the problem: it answers most 'I cannot sign in' tickets, like Entra sign-in logs."],
    ["h", "Okta and Microsoft together"],
    ["p", "Many companies use Okta as the identity provider and federate Microsoft 365 to it: users sign in to Okta, and Microsoft 365 trusts Okta. Others do the reverse. In an interview, say you understand both models: one system is the source of identity, the other trusts it."],
    ["warn", "Never reset MFA factors without verifying the caller. Social engineering of the help desk for MFA resets is a known attack path against Okta customers."],
    ["links", [["Okta Learning (free)", "https://learning.okta.com"], ["Okta documentation", "https://help.okta.com"]]],
    ["part", "3", "Practice"],
    ["steps", ["Start an Okta trial (test data only) or do the free Okta Learning fundamentals path", "Create two users, a group 'Sales', and assign a bookmark or SAML test app to the group", "Enrol Okta Verify on your phone and sign in", "Find your own sign-in in the System Log and read every field", "Write the KB 'New phone, Okta Verify gone' with the identity check first"]],
    ["done", ["I can map Okta terms to Entra ID terms", "I can troubleshoot 'I cannot see the app' and MFA resets", "I can read the System Log"]],
    ["sum", ["Okta = identity provider with SSO to many SaaS apps", "Assignments decide who sees an app; provisioning creates accounts", "System Log answers sign-in questions", "Verify identity before every factor reset"]]
  ], quiz: [
    ["Okta's equivalent of Conditional Access:", ["Universal Directory", "Sign-on / authentication policies", "System Log", "OIN"], 1],
    ["A user cannot see Slack on the Okta dashboard. First check:", ["Their laptop", "Assignments of the Slack app (user or group)", "DNS", "The printer"], 1],
    ["Where do you see why a sign-in failed in Okta?", ["System Log", "Workflows", "Groups", "Dashboard"], 0],
    ["Biggest risk when resetting MFA factors on a call:", ["Licences", "Social engineering: an attacker pretending to be the user", "Slow internet", "Wrong language"], 1]
  ]},

  { id: "confluence", title: "Confluence: documentation that people actually use", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Confluence is Atlassian's wiki, usually next to Jira. IT teams keep their knowledge base, runbooks, onboarding guides and network documentation there. Many job ads say 'document in Confluence'."],
    ["parts", [["Space", "A big section, for example 'IT' or 'IT Knowledge Base'"], ["Page and page tree", "Pages nested under parents, like folders"], ["Templates", "How-to article, troubleshooting article, meeting notes, decision"],
      ["Labels", "Tags that build lists and help search ('vpn', 'printer', 'onboarding')"], ["Permissions", "Space and page restrictions: who can view or edit"], ["Jira link", "JSM shows Confluence articles to users on the portal and to agents in tickets"]]],
    ["part", "2", "Go deeper"],
    ["h", "A knowledge base structure that works"],
    ["steps", ["Space 'IT Help' for users: how-to articles, short, with screenshots, linked to the JSM portal", "Space 'IT Internal' for the team: runbooks, network diagrams, vendor contacts, change notes", "Page tree by topic: Accounts, Devices, Network, Software, Meeting rooms, Onboarding", "Labels on every article; an index page that lists by label", "Owner and 'review by' date at the top of each article"]],
    ["h", "Writing rules"],
    ["parts", [["Title", "The user's words: 'VPN does not connect from home'"], ["First line", "Who it is for and what it solves"], ["Steps", "Numbered, one action each, exact menu paths, screenshots"],
      ["Expand macros", "Hide long details so the page stays short"], ["No secrets", "Passwords belong in the password manager, never in Confluence"]]],
    ["eg", "The 'IT onboarding checklist' page is a template. For each new hire, IT creates a copy, ticks the steps (account, laptop, licences, access), and links it from the Jira onboarding ticket. Auditors and new colleagues can see what was done."],
    ["links", [["Confluence free plan", "https://www.atlassian.com/software/confluence/free"], ["Confluence Cloud support", "https://support.atlassian.com/confluence-cloud/"]]],
    ["part", "3", "Practice"],
    ["steps", ["Create a free Atlassian site with Confluence (it can share the site with your Jira Service Management lab)", "Build the two spaces and the page tree above", "Write five how-to articles from the app's Office handbook in your own words, with labels", "Connect the user space to your JSM portal as the knowledge base and search for an article from the portal"]],
    ["done", ["I can explain spaces, pages, templates, labels, permissions", "I built a knowledge base with five articles", "I linked Confluence to Jira Service Management"]],
    ["sum", ["Spaces for audiences, page trees for topics, labels for search", "Short, titled in user words, owned and reviewed", "Confluence + JSM = self-service for users"]]
  ], quiz: [
    ["Tags that group articles across the page tree in Confluence:", ["Spaces", "Labels", "Macros", "Restrictions"], 1],
    ["Where do passwords for admin accounts belong?", ["A restricted Confluence page", "The password manager", "The KB article", "A Jira comment"], 1],
    ["JSM shows Confluence articles to users on the...", ["Admin console", "Customer portal", "System Log", "Asset register"], 1]
  ]},

  { id: "assets", title: "IT asset management: inventory, loaners and the device lifecycle", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Every laptop, phone, monitor and licence has a life: bought, given to a person, repaired, moved, returned, wiped and retired. Asset management tracks each step, so IT knows who has what and nothing gets lost."],
    ["h", "The asset lifecycle"],
    ["steps", ["Plan and buy (budget, standard models)", "Receive: asset tag, serial number, record in the asset system", "Prepare: enrol in Intune/Jamf, update, label", "Check out to a person (signed handover, date)", "Use: repairs, warranty cases, moves between people", "Check in: leaver or replacement returns it", "Wipe and re-issue, or retire: certified data wipe and recycling (WEEE in the EU)"]],
    ["part", "2", "Go deeper"],
    ["h", "Snipe-IT, the free tool many companies use"],
    ["parts", [["Assets", "Hardware with asset tag, serial, model, status (Ready to deploy, Deployed, Pending, Archived)"], ["Check out / check in", "Assign to a user or location; history is kept"],
      ["Models and categories", "MacBook Pro 14 M3 in category Laptops"], ["Licenses", "Software seats and who uses them"], ["Accessories and consumables", "Headsets, docks, cables, toner"],
      ["Audits", "Due dates to physically check assets"], ["Integrations", "Import from CSV, API, sync with Jamf or Intune via scripts"]]],
    ["h", "Loaner pools and the IT warehouse"],
    ["p", "Keep a few ready-to-go loaner laptops (enrolled, updated, labelled 'LOANER'). Check them out in the asset tool like any device, with a return date. Count the stock weekly: laptops ready, docks, headsets, cables. When stock falls below a minimum, order."],
    ["eg", "A leaver's MacBook comes back. Check it in in Snipe-IT, confirm Activation Lock is off and it is still in Apple Business Manager, wipe it, update it, set status 'Ready to deploy'. Two days later it goes to a new hire with a signed handover. The history shows every owner."],
    ["warn", "A device that leaves without being checked in is a security and money problem. Make 'collect devices' a step in the offboarding checklist and in the HR exit process."],
    ["links", [["Snipe-IT documentation", "https://snipe-it.readme.io/docs"], ["Snipe-IT (free, open source)", "https://snipeitapp.com"]]],
    ["part", "3", "Practice"],
    ["steps", ["Try the Snipe-IT online demo, or run Snipe-IT with Docker in your lab", "Create 3 models, 10 assets with tags, and check 2 out to users", "Import 20 assets from a CSV you write", "Write the 'device return at offboarding' runbook"]],
    ["done", ["I can explain the asset lifecycle in 7 steps", "I used Snipe-IT check out, check in and import", "I can run a loaner pool"]],
    ["sum", ["Tag, record, check out, check in, wipe, re-issue or retire", "Snipe-IT is free and common", "Offboarding is where assets get lost"]]
  ], quiz: [
    ["A laptop came back from a leaver. Before re-issuing it you must...", ["Give it directly to the next person", "Check it in, wipe it, update it, then mark it ready to deploy", "Delete it from the asset system", "Change the asset tag"], 1],
    ["Snipe-IT status for a device in stock and prepared:", ["Archived", "Ready to deploy", "Pending", "Lost"], 1],
    ["Where do devices most often get lost?", ["Purchase", "Offboarding without a return step", "Enrolment", "Repairs"], 1]
  ]},

  { id: "rooms", title: "Meeting rooms: Teams Rooms, Zoom Rooms and AV support", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Meeting rooms are where IT problems are most visible: ten people and a customer wait while the screen stays black. Rooms need a standard setup, daily checks and a fast fix routine."],
    ["parts", [["Microsoft Teams Rooms (MTR)", "A room PC or appliance with a touch console; signs in with a room resource account"], ["Zoom Rooms", "The same idea for Zoom, managed in the Zoom admin portal"],
      ["Room parts", "Display or projector, camera, microphones/speaker (often one bar), touch console, HDMI/USB-C input, network"], ["BYOD rooms", "Users plug in their laptop by USB-C; the room's camera and speaker work as USB devices"],
      ["Wireless sharing", "Share the screen without a cable (Teams casting, Zoom share, ClickShare)"]]],
    ["part", "2", "Go deeper"],
    ["h", "Fast fix routine (in this order)"],
    ["steps", ["Is the display on and on the right input?", "Restart the room system from the console or the admin portal", "Check cables at the room system and the display (HDMI, USB to camera and audio)", "Is the room account signed in and licensed (Teams Rooms Pro/Basic)?", "Network: is the room VLAN up, does the device have an IP?", "Give the users a workaround: laptop with cable and their own Teams/Zoom"]],
    ["h", "Managing rooms centrally"],
    ["parts", [["Teams Rooms Pro Management portal", "Health of every room: offline devices, peripheral problems, updates"], ["Teams admin center > Teams devices", "Device list, restart, update, configuration profiles"],
      ["Room resource accounts", "Exchange room mailbox that accepts bookings automatically"], ["Zoom Rooms in the Zoom portal", "Room status, alerts, remote restart"]]],
    ["tip", "A weekly room walk (10 minutes per floor: join a test call, check the camera, the sound and the cables) prevents most Monday-morning emergencies."],
    ["links", [["Microsoft Teams Rooms documentation", "https://learn.microsoft.com/en-us/microsoftteams/rooms/"], ["Zoom support", "https://support.zoom.com/hc/en"]]],
    ["part", "3", "Practice"],
    ["steps", ["Read the Teams Rooms planning and management pages and draw a room with every part and cable", "Write the room checklist for your weekly walk", "Write the 'screen black in meeting room' runbook with the workaround first", "Practise the German sentence for a waiting customer: 'Ich bin gleich bei Ihnen, wir starten den Raum kurz neu.'"]],
    ["done", ["I can name the parts of a room system", "I have a fast fix routine and a workaround", "I know where rooms are managed centrally"]],
    ["sum", ["Display input, restart, cables, account, network, workaround", "Rooms are managed centrally and checked weekly", "Room accounts are Exchange room mailboxes with a licence"]]
  ], quiz: [
    ["Meeting starts in 2 minutes, room screen is black. Best first step:", ["Re-image the room PC", "Check the display is on the right input, then restart the room system, and offer a laptop workaround", "Open a ticket with Microsoft", "Cancel the meeting"], 1],
    ["A Teams Room signs in with a...", ["Personal user account", "Room resource account", "Guest account", "Local admin"], 1],
    ["Prevent Monday-morning room problems with...", ["A weekly room walk with a test call", "More HDMI cables only", "Disabling updates", "Nothing"], 0]
  ]},

  { id: "journey", title: "Onboarding and offboarding: the employee journey", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Job ads keep asking for onboarding and offboarding. It joins everything: identity, devices, licences, access, assets and documentation. A smooth Day 1 is the best advertisement for IT; a clean last day is the best security."],
    ["svg", "jml", "HR triggers every step"],
    ["h", "Onboarding: the zero-touch Day 1"],
    ["steps", ["T-10 days: HR record arrives (Personio, Workday) with role, team, start date, manager", "Identity: account created (Entra ID or Okta) from HR, groups by role, licences by group", "Device: Autopilot or Apple ADE laptop shipped or prepared, asset checked out to the person", "Access: apps assigned by group (SSO), special access requested by the manager in JSM", "Day 1: Temporary Access Pass or Okta activation; user sets MFA and Windows Hello or Touch ID; welcome guide in Confluence", "Day 5: check-in: anything missing? Ticket closed"]],
    ["part", "2", "Go deeper"],
    ["h", "Offboarding: the last day"],
    ["steps", ["HR sets the exit date; IT gets a ticket automatically", "At the agreed time: disable sign-in, revoke sessions and tokens (Entra or Okta)", "Mail: convert to shared or forward to the manager as HR decides; auto-reply", "Data: OneDrive/Drive files transferred to the manager", "Apps: SCIM removes accounts; manual list for apps without SSO", "Devices: collected, checked in, wiped; phone retired from MDM", "Licences freed after retention; account deleted per policy; checklist stored"]],
    ["h", "Make it repeatable"],
    ["parts", [["Templates", "JSM request type 'New employee' and 'Leaver' with sub-tasks for each team"], ["Checklists", "Confluence page template per person"], ["Automation", "HR-driven provisioning, dynamic groups, Okta Workflows or Entra lifecycle workflows"], ["Measure", "Was everything ready on Day 1? How long did offboarding take?"]]],
    ["eg", "Case study question: 'Design the onboarding of 15 new people next month in a Mac-heavy company with Okta and Jamf.' Answer with the timeline above, name the systems, the owner of each step, the Day 1 experience, and what you measure."],
    ["part", "3", "Practice"],
    ["steps", ["Write the onboarding timeline for your lab company with owners", "Build the 'New employee' request type with sub-tasks in your JSM lab", "Write the leaver checklist as a Confluence template", "Answer the case study question above out loud in 5 minutes"]],
    ["done", ["I can design a zero-touch Day 1", "I can run a complete offboarding", "I can present onboarding as a case study answer"]],
    ["sum", ["HR is the trigger; identity, device, access, documentation follow", "Day 1 works without IT touching the laptop", "Offboarding protects data, licences and assets"]]
  ], quiz: [
    ["What should trigger account creation for a new hire?", ["An email from the new hire", "The HR record (HR-driven provisioning)", "The first login", "A colleague"], 1],
    ["New hire's first sign-in without a password set up yet:", ["Shared password by SMS", "Temporary Access Pass or Okta activation link", "Disable MFA", "Use a colleague's account"], 1],
    ["Apps without SSO in offboarding need...", ["Nothing", "A manual removal list", "A new licence", "A firewall rule"], 1]
  ]}
  ]}
]);
