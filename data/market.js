/* What German employers ask for in IT support / junior sysadmin job ads.
   Aggregated from 75 real ads analysed in detail (Nov to Dec 2026) and about 2,800 IT listings from the
   Bundesagentur für Arbeit, GermanTechJobs, Arbeitnow and job alerts. No company names, no personal data.
   Refresh: re-count when a new batch of ads has been analysed (see docs/BACKLOG.md). */
window.MARKET = {
  basis: "75 IT support and junior sysadmin ads read in full, plus about 2,800 IT listings, Germany, November to December 2026",
  ads: 75,
  /* [skill, ads that mention it (of 75), where to learn it in this app] */
  demand: [
    ["Documentation / knowledge base", 51, "#/module/itsm/knowledge"],
    ["Networking: LAN, Wi-Fi, DNS, DHCP", 42, "#/course/net"],
    ["Windows 10/11 client support", 42, "#/plan"],
    ["Ticket handling", 40, "#/course/itsm"],
    ["Hardware and peripherals", 35, "#/handbook"],
    ["Microsoft 365", 35, "#/course/m365"],
    ["English at work", 34, "#/interview"],
    ["Security basics", 34, "#/course/iam"],
    ["Travel / on-site support", 30, "#/day/7/5"],
    ["Firewall and VPN", 26, "#/module/ccna-security/acl"],
    ["Intune", 20, "#/course/intune"],
    ["ITIL", 18, "#/itil"],
    ["Scripting: PowerShell, Python, Bash", 18, "#/day/5/1"],
    ["Asset and inventory management", 17, "#/module/workplace/assets"],
    ["Entra ID", 16, "#/course/entra"],
    ["Printers", 14, "#/handbook"],
    ["Onboarding / offboarding", 14, "#/module/workplace/journey"],
    ["macOS", 13, "#/course/macos"],
    ["Windows Server", 12, "#/course/ad"],
    ["Jira / Jira Service Management", 11, "#/course/itsm"],
    ["Linux", 9, "#/course/linux"],
    ["Meeting rooms / AV", 7, "#/module/workplace/rooms"],
    ["Virtualisation", 7, "#/day/6/4"],
    ["Confluence", 6, "#/module/workplace/confluence"],
    ["Okta", 4, "#/module/workplace/okta"],
    ["ServiceNow", 4, "#/course/itsm"],
    ["Jamf", 3, "#/module/macos/jamf"],
    ["Google Workspace", 2, "#/course/gws"]
  ],
  /* Most frequent gaps between a candidate's CV and the ad, in order */
  gaps: [
    ["macOS and Jamf", "The most common gap in Mac-heavy companies (start-ups, agencies, tech). Some ads say macOS is 80% of the work.", "#/course/macos"],
    ["Entra ID and Intune hands-on", "Asked as admin experience, not only as user knowledge.", "#/course/intune"],
    ["Okta", "Used instead of Entra ID in many international companies.", "#/module/workplace/okta"],
    ["Jira, Confluence, ServiceNow", "Named ticket and documentation tools. A self-built lab gives you something true to say.", "#/module/itsm/itsmlab"],
    ["Asset and inventory management", "Snipe-IT, loaner pools, IT warehouse.", "#/module/workplace/assets"],
    ["Meeting rooms / Teams Rooms", "Rooms, AV and video systems in offices.", "#/module/workplace/rooms"],
    ["Google Workspace", "In start-ups and schools.", "#/course/gws"]
  ],
  /* Why ads were skipped (of 44 skipped ads) and what helps */
  blockers: [
    ["German level", 21, "The biggest blocker: about one in five IT listings asks for fluent German (C1/C2 or 'verhandlungssicher'). B1 opens many more doors than A2.", "Follow the German course to B1, take a telc or Goethe B1 exam, and write the level honestly with 'actively improving'. Target English-first companies (start-ups, international teams) meanwhile.", "https://asifiu.github.io/deutsch-academy/"],
    ["Specific tool as a must-have", 5, "A named tool (for example a BI tool, SAP, Okta, Jamf) is listed as required.", "Learn the free version or the vendor's free course and build a small lab, then say exactly what you did.", "#/course/workplace"],
    ["Driving licence", 4, "Field and on-site roles with a company car ask for licence class B.", "Filter these ads out until you have it; say it honestly when asked.", ""],
    ["Years of experience", 4, "3 to 6 years asked.", "Apply anyway if the rest fits; many ads say 'or comparable'. Count relevant work, projects and labs, and be specific.", "#/day/8/5"],
    ["Ausbildung (Fachinformatiker) required", 3, "German vocational IT training asked.", "Many ads accept 'oder vergleichbare Qualifikation': a degree plus practical IT work counts. Say it in the letter.", "#/day/8/5"]
  ],
  /* What the hiring process looked like */
  process: [
    ["Application through a form (Ashby, Greenhouse, Personio, Teamtailor)", "Often NO cover letter field. Instead: salary, start date, relocation, a free-text question."],
    ["Recruiter / talent acquisition call (20 to 30 min)", "Motivation, salary, start date, German and English level, work permit."],
    ["Case study or technical task", "A scenario to solve or present: onboarding new hires, a broken meeting room, a Mac that does not get profiles, a priority decision."],
    ["Team interview", "Technical questions with the team lead and colleagues; sometimes part in German."],
    ["Final round", "IT manager or managing director: fit, motivation, salary."],
    ["Trial day (Probetag / Probeschicht)", "Some smaller companies invite you to work a day with the team."]
  ],
  /* Questions that real application forms asked. The answers belong to the user and stay on this device. */
  forms: [
    ["What is your salary expectation per year (gross, EUR)?", "One number or a narrow range. Research the role and city first."],
    ["What is your earliest possible start date / notice period?", "A date or 'immediately'; short and exact."],
    ["Are you willing to relocate?", "Yes / No / already living there; name the city."],
    ["What is your primary motivation for applying?", "3 to 4 sentences: the company, the role, one proof from your experience."],
    ["Tell us about your most passionate personal project.", "A real project with a problem, what you built, a result. Your homelab counts."],
    ["Are you authorised to work in Germany? / Do you need sponsorship?", "Answer truthfully; if there is a free-text field, explain your situation in one clear sentence."],
    ["How did you hear about us?", "The real source: job board, LinkedIn, referral."],
    ["Do you speak German? At what level?", "Your real level (A2, B1...) and that you are actively improving."],
    ["Do you have a driving licence?", "Yes / No, honestly."]
  ],
  /* Case study prompts seen in the hiring process, for practice */
  cases: [
    ["Design the onboarding of 15 new employees next month in a Mac-heavy company (Okta, Jamf, Google Workspace).", "#/module/workplace/journey"],
    ["A meeting room is black two minutes before a customer meeting. Walk us through what you do.", "#/module/workplace/rooms"],
    ["Ten Macs stopped receiving profiles and apps. How do you find the cause?", "#/module/macos/casestudy"],
    ["You get five tickets at 08:30: VPN down for home users, CEO printer, new hire laptop, password reset, software request. In which order and why?", "#/desk"],
    ["Our inventory is a spreadsheet and devices go missing when people leave. What would you change?", "#/module/workplace/assets"],
    ["A user says they clicked a link and entered their password. What happens in the next 30 minutes?", "#/module/iam/iamcases"]
  ]
};
