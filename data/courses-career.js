/* Job search in Germany: a career course for IT support, service desk and junior sysadmin roles.
   Part 1 (2026-12-07): where to search, the German CV (Lebenslauf), cover letter and application forms,
   the interview process from recruiter call to trial day.
   Facts checked on official pages on 2026-12-07:
   - Bundesagentur für Arbeit (ZAV, "Application: CV", 2026): CV at most two pages, sections in reverse order
     (newest first), photo "not mandatory, but still expected by most employers", end with date and signature,
     marital status and religion not needed, explain gaps in the letter or interview.
   - The General Equal Treatment Act (AGG, 2006) is why a photo cannot be demanded; career services and the BA
     disagree on how much it still matters, so the module says both and tells the learner to follow the ad.
   Part 2 (2026-12-08): the employment contract (probation, notice, fixed term, working time, Zeugnis) and salary.
   Checked 2026-12-08 on gesetze-im-internet.de: BGB 622 (notice, probation two weeks for at most six months),
   BGB 623 (written form for notice), TzBfG 14 (2 years, 3 extensions, written form), ArbZG 3/4/5, BUrlG 3,
   GewO 109 (Zeugnis, electronic form with consent), NachwG 2 (text form since 2025). Minimum wage 13.90 EUR (2026)
   and 14.60 EUR (2027) on bundesregierung.de. No salary figures are given: the learner looks them up.
   Part 3 (2026-12-11): recognition of foreign degrees and training, and the first 90 days in a new IT job.
   Checked 2026-12-11: ZAB Zeugnisbewertung fee 208 EUR, online account, not a licence for regulated professions,
   comparability needed for the Blue Card (zab.kmk.org); about 3 months when documents are complete, at least
   Bachelor level, anabin H+ and H+/- rules (anerkennung-in-deutschland.de, anabin.kmk.org); IHK FOSA rates
   foreign vocational training comparable to IHK professions, full or partial equivalence (ihk-fosa.de).
   Extra module (2026-12-11, third run): Agentur für Arbeit and Jobcenter services. Checked 2026-12-11 on arbeitsagentur.de:
   Vermittlungsbudget (no legal right, apply before costs, travel statement after the interview, flat or on receipts),
   AVGS (goal, maximum length, validity, region on the voucher; provider confirmation, Bewilligungsbescheid, no costs),
   Bildungsgutschein (SGB III 81, provider and course approved by an accredited body, costs covered, 150 EUR Weiterbildungsgeld,
   premiums 1,000 and 1,500 EUR, mein NOW), Grundsicherungsgeld replaced Buergergeld from 01.07.2026 (arbeitsagentur.de/grundsicherung),
   SGB III 38 (register three months before the end, or within three days; first talk in person or by video) on gesetze-im-internet.de.
   Eligibility by residence status is not stated: the module sends the learner to the advice talk.
   Hiring process steps come from data/market.js (75 analysed ads, aggregated). No personal data. */
window.COURSES = (window.COURSES || []).concat([
{ id: "jobsearch", title: "Job search in Germany", icon: "trophy", level: "Beginner", hours: 12,
  short: "How IT support and sysadmin jobs in Germany are really found and won: job boards and alerts, the German CV, the cover letter and application forms, every step of the interview process up to the trial day, the employment contract, the salary question, recognition of foreign qualifications, help from the Agentur für Arbeit and the Jobcenter (travel costs, coaching vouchers, a paid IT course) and the first 90 days in the new job. Each module ends with a hands-on task you do for your own search.",
  cert: "No exam: the result is a finished CV, a letter template, a job tracker and a practised interview",
  res: [
    ["Bundesagentur für Arbeit: Jobsuche", "https://www.arbeitsagentur.de/jobsuche/"],
    ["Bundesagentur für Arbeit: how to write a CV for Germany", "https://www.arbeitsagentur.de/vor-ort/zav/working-and-living-in-germany/iss-en/issue-01-2026/application-cv"],
    ["Make it in Germany (official portal): your application", "https://www.make-it-in-germany.com/en/working-in-germany/job/application"],
    ["Europass CV editor", "https://europass.europa.eu/en"],
    ["Antidiskriminierungsstelle des Bundes (AGG)", "https://www.antidiskriminierungsstelle.de/"],
    ["Arbeitnow (English-friendly jobs in Germany)", "https://www.arbeitnow.com/"],
    ["GermanTechJobs", "https://germantechjobs.de/"],
    ["StepStone", "https://www.stepstone.de/"],
    ["LinkedIn Jobs", "https://www.linkedin.com/jobs/"],
    ["XING Jobs", "https://www.xing.com/jobs"],
    ["Entgeltatlas (Bundesagentur für Arbeit)", "https://web.arbeitsagentur.de/entgeltatlas/"],
    ["Official tax calculator (Bundesministerium der Finanzen)", "https://www.bmf-steuerrechner.de/"],
    ["BGB section 622: notice periods", "https://www.gesetze-im-internet.de/bgb/__622.html"],
    ["GewO section 109: the Zeugnis", "https://www.gesetze-im-internet.de/gewo/__109.html"],
    ["Anerkennung in Deutschland (official recognition portal)", "https://www.anerkennung-in-deutschland.de/"],
    ["anabin: foreign degrees and universities (ZAB)", "https://anabin.kmk.org/"],
    ["ZAB statement of comparability", "https://zab.kmk.org/en/statement-comparability"],
    ["IHK FOSA: recognition of vocational qualifications", "https://www.ihk-fosa.de/"],
    ["TzBfG section 14: fixed-term contracts", "https://www.gesetze-im-internet.de/tzbfg/__14.html"],
    ["Make it in Germany: the work contract", "https://www.make-it-in-germany.com/en/working-in-germany/work-contract"],
    ["Bundesregierung: minimum wage 2026", "https://www.bundesregierung.de/breg-de/aktuelles/mindestlohn-steigt-2391010"],
    ["Bundesagentur für Arbeit: Vermittlungsbudget", "https://www.arbeitsagentur.de/vermittlungsbudget"],
    ["Bundesagentur für Arbeit: AVGS", "https://www.arbeitsagentur.de/arbeitslos-arbeit-finden/aktivierungs-vermittlungsgutschein-avgs"],
    ["Bundesagentur für Arbeit: Bildungsgutschein", "https://www.arbeitsagentur.de/karriere-und-weiterbildung/bildungsgutschein"],
    ["mein NOW: search approved courses", "https://mein-now.de/weiterbildungssuche/"],
    ["Jobcenter and Grundsicherungsgeld", "https://www.arbeitsagentur.de/grundsicherung"],
    ["SGB III section 38: duty to register", "https://www.gesetze-im-internet.de/sgb_3/__38.html"]
  ],
  modules: [

  { id: "search", title: "Where IT jobs in Germany are found", level: "Foundation", blocks: [
    ["part", "1", "Big picture"],
    ["one", "A job search is a small project with a pipeline: find ads, sort them, apply with a matching CV, follow up, learn from every answer. People who treat it like a ticket queue get more interviews than people who send fifty identical PDFs."],
    ["h", "The four places jobs come from"],
    ["parts", [
      ["Job boards", "Big general boards (StepStone, Indeed, LinkedIn, XING) and the free state board of the Bundesagentur für Arbeit. Most service desk and 1st level jobs are here."],
      ["Tech and English-friendly boards", "Arbeitnow, GermanTechJobs and similar. Fewer ads, but more of them accept English as the working language."],
      ["Company career pages", "Many companies post first (or only) on their own page, through an applicant tracking system such as Personio, Ashby, Greenhouse or Teamtailor."],
      ["People", "Former colleagues, meetups, LinkedIn contacts, IT service providers (Systemhäuser) and staffing agencies. A referral often skips the first filter."]
    ]],
    ["eg", "Think of it like a ticket system. The job boards are the inbound channels, your tracker is the queue, each application is a ticket with a status (applied, call, interview, offer, rejected), and a rejection is a closed ticket with a lesson in the resolution note."],
    ["part", "2", "Go deeper"],
    ["h", "Search words that find IT support jobs"],
    ["p", "German ads use German job titles even when the team speaks English. Search for both languages, and save every search as an alert so new ads come to you."],
    ["parts", [
      ["IT-Support / IT Support Specialist", "the most common title"],
      ["Service Desk / Helpdesk / 1st Level Support", "phone, mail and ticket work"],
      ["IT-Administrator / Systemadministrator (m/w/d)", "more server and Microsoft 365 work"],
      ["Workplace / Client Engineer, End User Support", "laptops, Intune, Jamf, onboarding"],
      ["Quereinsteiger willkommen", "career changers are welcome: a good filter for you"],
      ["Englisch als Arbeitssprache / English-speaking team", "finds English-first teams"]
    ]],
    ["tip", "(m/w/d) after a job title means männlich, weiblich, divers. It is a legal habit in German ads, not part of the title. Leave it out of your searches."],
    ["h", "Read the ad before you apply"],
    ["p", "Every ad has must-haves and nice-to-haves. German ads mark them with fixed words: 'setzen wir voraus' or 'erforderlich' means required; 'von Vorteil', 'wünschenswert' or 'idealerweise' means nice to have. The Wortschatz topic on job ads has these words with examples."],
    ["steps", [
      "Find the language line first. 'Verhandlungssicheres Deutsch' or C1/C2 is a hard blocker at B1. Skip these and spend the time on ads you can win",
      "Mark each must-have: do you have it, have you built it in a lab, or not at all?",
      "If you meet most must-haves, apply. Ads describe an ideal person; many hires meet about 70 percent",
      "Note the tools named (Jira, Intune, Jamf, Okta). Your CV and letter for this ad should use the same words where they are true",
      "Check practical blockers: driving licence, on-call duty (Rufbereitschaft), travel, start date"
    ]],
    ["warn", "Never copy a tool into your CV because the ad asks for it. Interviewers ask 'tell me about a time you used Jamf'. Write only what you did, and say 'in my home lab' when that is where you did it."],
    ["h", "Applicant tracking systems"],
    ["p", "Most medium and large companies use an applicant tracking system (ATS). You fill a web form, upload a PDF, and answer a few questions. The recruiter sees your answers next to the CV. Some systems read the CV text automatically, so a CV with real text (not a picture of text) and plain section names is safer."],
    ["sum", ["Use boards, career pages and people, not only one board", "Search in German and English and save alerts", "Read must-haves and blockers before you apply", "Track every application like a ticket"]],
    ["part", "3", "Practice"],
    ["steps", [
      "Create search alerts for 'IT Support' and 'Service Desk' in your city on two boards, and one on the Bundesagentur für Arbeit Jobsuche",
      "Build a tracker (a spreadsheet is enough): date, company type, title, link, must-haves you meet, status, next step, lesson learned",
      "Read five ads and sort each one into 'apply', 'apply after a lab' or 'skip' with a one-line reason",
      "Open the What employers ask for page and compare your list with the most requested skills"
    ]],
    ["links", [["What employers ask for", "#/market"], ["Wortschatz (topic: reading German IT job ads)", "https://asifiu.github.io/deutsch-academy/#/wort"]]],
    ["done", ["I have at least three job alerts running", "My tracker has columns for status and next step", "I can tell a must-have from a nice-to-have in a German ad", "I skip ads with a hard blocker without feeling bad"]]
  ], quiz: [
    ["An ad says 'Kenntnisse in Jamf sind von Vorteil'. What does it mean?", ["Jamf is required", "Jamf is nice to have", "Jamf is not used", "You must hold a Jamf certificate"], 1],
    ["What does (m/w/d) after a job title mean?", ["Monday to Friday", "The salary band", "The job is open to all genders", "Mobile work possible"], 2],
    ["Why should your CV be a text PDF and not a scan?", ["Scans are too small", "Applicant tracking systems may read the text automatically", "Recruiters cannot print scans", "It is a legal rule"], 1],
    ["You meet most must-haves but not all. What is the usual advice?", ["Do not apply", "Apply anyway and be honest about the gap", "Add the missing skill to your CV", "Call and ask for a lower title"], 1],
    ["Which line in an ad is a hard blocker for a B1 German speaker?", ["Englisch als Arbeitssprache", "Quereinsteiger willkommen", "Verhandlungssicheres Deutsch", "Erste Erfahrung im Support von Vorteil"], 2]
  ] },

  { id: "cv", title: "The German CV (Lebenslauf)", level: "Foundation", blocks: [
    ["part", "1", "Big picture"],
    ["one", "A German CV is a clear table of your life in reverse order: newest first, every period with month and year, at most two pages. The reader decides in under a minute whether to read on, so the top half of page one has to answer 'can this person do our job?'"],
    ["h", "The usual sections, top to bottom"],
    ["steps", [
      "Name and contact: phone with country code, email, city. A full street address is common in Germany but not needed for a first contact",
      "Short profile (optional, three lines): the role you want and your two or three strongest proofs",
      "Berufserfahrung (work experience): newest first, month/year to month/year, job title, employer type and city, then three or four results",
      "Projekte / Home lab: real projects with what you built and what it shows. For a career changer this section can sit above education",
      "Ausbildung / Studium (education): degree, university, years, and the topic of a thesis if relevant",
      "Zertifikate (certificates): name, issuer, month and year. Only ones you hold; 'in preparation' only with a planned date",
      "Kenntnisse (skills): grouped (Windows and Microsoft 365, networking, scripting, ticket tools) with an honest level",
      "Sprachen (languages): with CEFR levels (Deutsch B1, Englisch C1, ...)"
    ]],
    ["part", "2", "Go deeper"],
    ["h", "The photo question"],
    ["p", "The photo is the most asked question about German CVs, and the sources do not fully agree. The Bundesagentur für Arbeit says a photo is not mandatory but still expected by most employers. Since the General Equal Treatment Act (AGG) of 2006, an employer may not demand one, and many international companies and start-ups prefer CVs without a photo."],
    ["tip", "Follow the company. A traditional German company or a Systemhaus: a professional photo is normal. An English-first start-up, or an ad that says 'without photo': leave it out. Never a holiday or selfie picture."],
    ["h", "Rules that make a CV German"],
    ["parts", [
      ["Dates", "Month and year for every entry (03/2024 to 11/2026). A year only looks like you are hiding something"],
      ["Gaps", "Short gaps are normal. Longer gaps: name them in one line (language course, family, job search with lab projects) or explain them in the letter or interview"],
      ["Length", "One page is fine for a short career; two pages is the maximum"],
      ["Not needed", "Marital status, religion, parents' jobs, primary school"],
      ["Date and signature", "The Bundesagentur für Arbeit recommends ending with place, date and signature. Many online applications skip it; it is never wrong to include it"],
      ["File", "One PDF, named clearly (Lebenslauf_Firstname_Lastname.pdf), with clean document properties"]
    ]],
    ["h", "Write results, not duties"],
    ["p", "A duty says what the job was; a result says what you did well. Recruiters remember results with a number or a concrete object."],
    ["eg", "Duty: 'Responsible for user support.' Result: 'Solved about 25 tickets per day by phone and email (password resets, Outlook profiles, printer queues), wrote 12 knowledge base articles that the team reused.' Use only numbers you can explain in the interview."],
    ["h", "A home lab is real experience if you describe it honestly"],
    ["p", "For a career changer, a lab section shows the hands-on work that an ad asks for. Write what you built, which tools, and what you can now do. Put it on GitHub with screenshots and a short README so the reader can check it."],
    ["cmd", "Home lab: Windows Server 2022 domain (AD DS, DNS, DHCP, Group Policy) in Hyper-V; Microsoft 365 developer tenant with Intune enrolment of two Windows 11 VMs; Jira Service Management free plan with an SLA and a knowledge base", "A good lab line: real product names, real tasks, and nothing you have not done"],
    ["warn", "Do not rate yourself with five stars or percent bars ('PowerShell 80 %'). They say nothing and invite hard questions. Use words: basic, good, very good, or name what you can do ('scripts for user creation and reports')."],
    ["h", "German or English CV?"],
    ["p", "Write the CV in the language of the ad. An English ad gets an English CV, even from a German company. A German ad for a role where you will speak German with users usually gets a German CV; if your German is B1, have a German speaker proofread it, and state your real level in the language section."],
    ["sum", ["Reverse order, month and year, at most two pages", "Photo: optional, follow the company", "Results with numbers you can explain", "A described home lab counts", "Language of the CV = language of the ad"]],
    ["part", "3", "Practice"],
    ["steps", [
      "Write your CV skeleton with the eight sections above and fill in dates as month/year",
      "Rewrite three duty lines into result lines, each with one concrete object or number",
      "Write your home lab section in four lines with product names, and link a GitHub repository",
      "Save as PDF, check the document properties (title and author), and open it on a phone to see if it is still readable",
      "Make a German version of the top half (Profil, Berufserfahrung, Sprachen) and ask a native speaker to check it"
    ]],
    ["done", ["My CV has month/year dates and newest first", "Every job has at least one result line", "My lab section names real products and links to proof", "I have an English and a German version of the top half"]]
  ], quiz: [
    ["In which order does a German CV list work experience?", ["Oldest first", "Newest first", "Alphabetical", "By salary"], 1],
    ["What does the Bundesagentur für Arbeit say about the CV photo?", ["It is forbidden", "It is mandatory", "Not mandatory, but still expected by most employers", "Only for public sector jobs"], 2],
    ["How should dates appear in a German CV?", ["Only the year", "Month and year", "Day, month and year", "No dates"], 1],
    ["Which line is a result, not a duty?", ["Responsible for user support", "Worked in IT", "Wrote 12 knowledge base articles the team reused", "Team player"], 2],
    ["Which item does a German CV NOT need?", ["Language levels", "Marital status", "Certificates", "Work experience"], 1]
  ] },

  { id: "letter", title: "Cover letter (Anschreiben) and application forms", level: "Foundation", blocks: [
    ["part", "1", "Big picture"],
    ["one", "The cover letter answers one question the CV cannot: why this company, and why you for this job. Many online forms no longer have a letter field and ask two or three short questions instead. Both need the same thing: a specific reason and one proof."],
    ["h", "When to write which"],
    ["parts", [
      ["Classic Anschreiben (one page)", "Traditional German companies, public sector, Systemhäuser, and every ad that asks for 'Anschreiben' or 'Motivationsschreiben'"],
      ["Short message", "When the form has a free-text field or you apply by email: five to eight sentences"],
      ["Form questions only", "Ashby, Greenhouse, Personio and similar: motivation, salary, start date, languages, work permit. Answer each one specifically"],
      ["No letter at all", "When the form has no field and the ad does not ask. Do not force a letter in as an extra file"]
    ]],
    ["part", "2", "Go deeper"],
    ["h", "The structure of a one-page letter"],
    ["steps", [
      "Header: your name and contact, the company, date, a subject line with the exact job title (Bewerbung als IT-Support Specialist (m/w/d))",
      "Opening (two sentences): the role and one reason that is true for this company only. Not 'I hereby apply'",
      "Proof (one paragraph): the two must-haves from the ad and where you did them, with one result each",
      "Fit (one paragraph): the gap the reader will notice (German level, years, a tool) and what you do about it, said plainly",
      "Practical line: earliest start date, and anything the employer must know to hire you, said in one neutral sentence",
      "Close: you look forward to a conversation; greeting; name"
    ]],
    ["eg", "Weak opening: 'Hiermit bewerbe ich mich um die Stelle.' Stronger: 'Ihre Stelle im IT-Support passt genau zu dem, was ich in den letzten zwei Jahren im Home Lab aufgebaut habe: Active Directory, Intune und ein Ticketsystem mit SLAs.'"],
    ["h", "Useful German phrases at B1 level"],
    ["parts", [
      ["Sehr geehrte Frau Name, / Sehr geehrter Herr Name,", "formal greeting when you know the name; otherwise 'Sehr geehrte Damen und Herren,'"],
      ["Mit großem Interesse habe ich Ihre Stellenanzeige gelesen.", "I read your job ad with great interest."],
      ["In meinem Home Lab habe ich ... eingerichtet.", "In my home lab I set up ..."],
      ["Meine Deutschkenntnisse liegen bei B1, und ich verbessere sie aktiv.", "My German is B1 and I am actively improving it."],
      ["Ich kann ab sofort / ab dem 1. März beginnen.", "I can start immediately / from 1 March."],
      ["Über eine Einladung zu einem Gespräch freue ich mich.", "I look forward to an invitation to an interview."],
      ["Mit freundlichen Grüßen", "the standard close, no comma after it"]
    ]],
    ["warn", "A letter that could go to any company tells the reader you sent it to every company. If you cannot name one true, specific reason for this company, spend the time on another ad."],
    ["h", "Application form questions"],
    ["p", "Forms ask the same questions again and again: motivation, salary expectation, start date, relocation, languages, a personal project, and whether you may work in Germany. Prepare answers once, then adapt them. The What employers ask for page lists the real questions and has boxes for your answers that stay on your device."],
    ["tip", "For 'Are you authorised to work in Germany?' answer truthfully. If your situation needs a sentence of explanation, write one calm, factual sentence in the free-text field. Clear facts help a recruiter more than a surprise later in the process."],
    ["h", "After you click Send"],
    ["p", "Write the application into your tracker with the date. If you hear nothing after about two weeks, a short, polite follow-up email is normal; after one follow-up, move on."],
    ["cmd", "Betreff: Nachfrage zu meiner Bewerbung als IT-Support Specialist\n\nSehr geehrte Frau Name,\n\nam 2. Dezember habe ich mich auf die Stelle als IT-Support Specialist beworben. Ich interessiere mich weiterhin sehr für die Stelle und wollte fragen, wie der aktuelle Stand ist.\n\nMit freundlichen Grüßen\nVorname Nachname", "A follow-up in German: short, friendly, with the job title and the date"],
    ["sum", ["One specific reason for this company", "Two must-haves with proof", "Name your gap and what you do about it", "Prepare form answers once, adapt each time", "One follow-up after about two weeks"]],
    ["part", "3", "Practice"],
    ["steps", [
      "Pick one real ad from your tracker. Write a one-page letter in the language of the ad using the six-part structure",
      "Underline the two must-haves from the ad in your letter. If you cannot find them, rewrite the proof paragraph",
      "Fill in the form-question boxes on the What employers ask for page",
      "Write a German follow-up email from memory, then compare it with the example above"
    ]],
    ["links", [["What employers ask for (form questions)", "#/market"], ["Interview questions", "#/interview"]]],
    ["done", ["My letter names one reason that fits only this company", "It proves two must-haves from the ad", "My form answers are prepared", "I can write a polite German follow-up email"]]
  ], quiz: [
    ["What is the main job of a cover letter?", ["Repeat the CV", "Explain why this company and why you for this job", "List all your hobbies", "Ask for the salary"], 1],
    ["The form has no letter field and the ad does not ask for one. What do you do?", ["Upload a letter as an extra CV page", "Answer the form questions well and skip the letter", "Email the letter to the CEO", "Do not apply"], 1],
    ["Which close is correct in a formal German letter?", ["Liebe Grüße", "Mit freundlichen Grüßen", "Tschüss", "Hochachtungsvoll!!"], 1],
    ["You heard nothing for two weeks. What is normal?", ["Call every day", "One short, polite follow-up email", "Apply again with a new CV", "Write a review of the company"], 1],
    ["What should you do about a gap the reader will notice (for example German level)?", ["Hide it", "Name it plainly and say what you do about it", "Write a higher level", "Leave the language section out"], 1]
  ] },

  { id: "process", title: "The interview process: from recruiter call to trial day", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "A German IT hiring process usually has three to five steps over two to six weeks. Each step tests something different. If you know what a step tests, you can prepare for exactly that instead of for everything."],
    ["svg", "cycle", "Treat each round like a ticket: prepare, do, review, improve"],
    ["h", "The steps and what each one tests"],
    ["parts", [
      ["Recruiter call (20 to 30 min)", "Motivation, salary range, start date, languages, work permit. Tests: are the basics a fit?"],
      ["Case study or technical task", "A scenario to solve or present (onboarding, a broken meeting room, a priority decision). Tests: how you think"],
      ["Team interview", "Technical questions with the team lead and colleagues, sometimes partly in German. Tests: can you do the work, and do we want to work with you?"],
      ["Final round", "IT manager or managing director. Tests: motivation, fit, salary"],
      ["Trial day (Probetag)", "Some smaller companies invite you to work with the team for a day. Tests: how you behave at a real desk"]
    ]],
    ["part", "2", "Go deeper"],
    ["h", "The recruiter call"],
    ["steps", [
      "Have your tracker entry, the ad and your CV open before the call",
      "Prepare a 60-second introduction: who you are, what you do, why this role. Practise it in English and German",
      "Know your salary range before the call; give a range you researched, not 'whatever you offer'",
      "Know your earliest start date and say it exactly",
      "End with one question: 'What are the next steps, and when can I expect to hear from you?'"
    ]],
    ["h", "Answering behaviour questions: STAR"],
    ["p", "Questions like 'Tell me about a difficult user' want a short story. STAR keeps it short: Situation, Task, Action, Result. Spend most of the time on Action, say 'I', not 'we', and end with a result or a lesson."],
    ["eg", "S: A manager could not join a customer call because Teams showed no camera. T: Fix it in five minutes. A: I checked the camera privacy setting in Windows, found camera access switched off after an update, turned it on, and tested with the Teams device settings. R: The call started on time; I wrote a knowledge base article because three more users had the same problem that week."],
    ["h", "Technical questions"],
    ["p", "Interviewers rarely want a definition only. They ask what you would do. Answer in the order you would work: first questions to the user, then the quickest checks, then the likely causes, then when you escalate. Saying 'I do not know, but this is how I would find out' is a good answer; guessing is not."],
    ["tip", "Practise out loud. The Interview page has technical and behaviour questions with hints, each deep course ends with ten interview questions with model answers, and the service desk simulator trains the priority decisions that case studies ask about."],
    ["h", "The case study"],
    ["steps", [
      "Repeat the task in your own words and ask one or two clarifying questions (how many users, which tools, what deadline)",
      "Structure first: show the three or four steps of your answer before the details",
      "Name risks and what you would check, not only the happy path",
      "Finish with what you would document and how you would know it worked"
    ]],
    ["h", "German in the interview"],
    ["p", "Many teams switch to German for a few minutes to see how you handle users. You do not need perfect grammar; you need to understand, ask back and stay calm."],
    ["parts", [
      ["Können Sie die Frage bitte noch einmal wiederholen?", "Could you repeat the question, please?"],
      ["Habe ich richtig verstanden, dass ...?", "Did I understand correctly that ...?"],
      ["Ich würde zuerst prüfen, ob ...", "I would first check whether ..."],
      ["Darf ich auf Englisch weitermachen? Dann kann ich genauer antworten.", "May I continue in English? Then I can answer more precisely."],
      ["Wie sieht ein typischer Tag in Ihrem Team aus?", "What does a typical day in your team look like?"]
    ]],
    ["h", "Your questions at the end"],
    ["p", "'Do you have any questions?' is part of the test. Two good questions show that you thought about the job."],
    ["steps", [
      "How many tickets does the team handle per day, and through which channels?",
      "Which tools do you use for tickets, devices and documentation?",
      "How is the onboarding for a new colleague organised in the first weeks?",
      "What would make someone successful in this role after six months?"
    ]],
    ["h", "The trial day"],
    ["p", "On a Probetag, the team watches how you work, not how much you know. Arrive on time, ask before you touch anything, take notes, write down what you did, and ask what you would do differently next time. Clarify before the day whether it is paid and what to bring."],
    ["warn", "After each round, write three lines in your tracker: what they asked, what went well, what you will prepare better. Rejections become useful only when you write down what you learned."],
    ["sum", ["Know what each step tests", "60-second introduction in English and German", "STAR for behaviour questions", "Structure first in case studies", "Two good questions at the end", "Three lines in the tracker after every round"]],
    ["part", "3", "Practice"],
    ["steps", [
      "Record your 60-second introduction in English and in German on your phone and listen to it once",
      "Write two STAR stories from your own work or lab: one difficult user, one technical problem you solved",
      "Take one case study prompt from the What employers ask for page and answer it in a ten-minute structured talk",
      "Do one shift in the service desk simulator and explain your priority order out loud",
      "Answer five questions from the Interview page out loud, then read the hints"
    ]],
    ["links", [["Interview questions", "#/interview"], ["Service desk simulator", "#/desk"], ["What employers ask for (case studies)", "#/market"], ["Hören: German IT calls", "https://asifiu.github.io/deutsch-academy/#/hoeren"]]],
    ["done", ["My introduction is under 60 seconds in both languages", "I have two STAR stories written", "I have answered one case study out loud with a structure", "I have my two questions for the end ready"]]
  ], quiz: [
    ["What does the recruiter call mainly test?", ["Deep technical skill", "Whether the basics fit: motivation, salary, start date, languages, work permit", "Your German grammar", "Your home lab"], 1],
    ["In a STAR answer, where should most of the time go?", ["Situation", "Task", "Action", "Small talk"], 2],
    ["You do not know the answer to a technical question. What is best?", ["Guess confidently", "Say you do not know and explain how you would find out", "Change the subject", "Say it is not important"], 1],
    ["What is the first step in a case study?", ["Start with the details", "Repeat the task and ask a clarifying question", "Ask about salary", "Draw a network diagram"], 1],
    ["What does a team mainly watch on a trial day (Probetag)?", ["How fast you type", "How you work: asking, noting, documenting", "Your clothes", "Your certificates"], 1]
  ] },

  { id: "contract", title: "The employment contract (Arbeitsvertrag), probation and the reference letter", level: "Foundation", blocks: [
    ["part", "1", "Big picture"],
    ["one", "An offer is not a job until the contract is signed. In Germany the contract, a few short laws and sometimes a collective agreement (Tarifvertrag) together decide your notice period, holidays, working time and what happens when you leave. Read every contract before you sign it, slowly, with this module open."],
    ["h", "What a German IT contract usually contains"],
    ["parts", [
      ["Tätigkeit / Position", "Job title and tasks. Check it matches the ad, for example 'IT-Support Specialist', not 'Mitarbeiter Verwaltung'."],
      ["Beginn, Befristung", "Start date, and whether the contract is permanent (unbefristet) or fixed-term (befristet)."],
      ["Probezeit", "Probation period, at most six months by law, with a short notice period."],
      ["Arbeitszeit", "Hours per week, core times, home office days, on-call duty (Rufbereitschaft)."],
      ["Vergütung", "Gross salary per year or month, number of payments (12 or 13), bonuses, overtime rule."],
      ["Urlaub", "Holiday days per year."],
      ["Kündigungsfristen", "Notice periods after probation."],
      ["Nebentätigkeit, Verschwiegenheit", "Rules for side jobs and confidentiality."],
      ["Tarifvertrag / Betriebsvereinbarung", "A line that a collective or company agreement applies. It can change the rules above, often in your favour."]
    ]],
    ["eg", "Think of the contract like a service level agreement. The law sets the minimum service level, the Tarifvertrag can raise it for a whole sector, and your own contract adds the details. When two of them disagree, the rule that protects the employee usually wins."],
    ["part", "2", "Go deeper"],
    ["h", "Probezeit: the first months"],
    ["p", "During an agreed probation period of at most six months, both sides can end the contract with two weeks' notice (BGB section 622, paragraph 3). No reason is needed. Use this time to show how you work: reliable, documented, asking good questions."],
    ["h", "Notice periods after probation"],
    ["steps", [
      "The basic notice period is four weeks, to the 15th or to the end of a calendar month (BGB section 622, paragraph 1)",
      "If the employer gives notice, the period grows with the years you worked there: one month after two years, two months after five years, up to seven months after 20 years, always to the end of a month",
      "Your contract or a Tarifvertrag can set other periods. Many IT contracts use the same longer period for both sides",
      "A notice (Kündigung) is only valid on paper with a handwritten signature (BGB section 623). Email, PDF or a chat message is not enough, in both directions",
      "Write the date the letter arrived. The notice period starts when the other side receives it"
    ]],
    ["warn", "If you get a Kündigung you do not accept, there are short legal deadlines (usually three weeks to go to the labour court). Get advice fast from a lawyer, a trade union or a counselling service. This module explains the basics; it is not legal advice."],
    ["h", "Fixed-term contracts (befristet)"],
    ["p", "A contract can be fixed-term without a reason for up to two years, with at most three extensions inside those two years, and only if you never worked for that employer before (TzBfG section 14, paragraph 2). The fixed term must be agreed in writing, signed on paper, before you start (paragraph 4). Fixed-term first contracts are common in IT service providers and public bodies; ask what usually happens at the end."],
    ["h", "Working time, breaks and holidays"],
    ["parts", [
      ["8 hours a day", "The normal maximum per working day; up to 10 hours if the average over six months stays at 8 (ArbZG section 3)."],
      ["Breaks", "At least 30 minutes after more than 6 hours, 45 minutes after more than 9 hours; can be split into blocks of at least 15 minutes (ArbZG section 4)."],
      ["Rest", "At least 11 hours without work between two working days (ArbZG section 5). A late patch night means a later start next day."],
      ["Holidays", "At least 24 working days by law (BUrlG section 3), counted on a six-day week. On a five-day week that is 20 days. Many contracts give more."],
      ["Minimum wage", "13.90 EUR gross per hour since 1 January 2026, 14.60 EUR from 1 January 2027 (Bundesregierung)."]
    ]],
    ["h", "Clauses to read twice"],
    ["steps", [
      "Overtime: 'Überstunden sind mit dem Gehalt abgegolten' means overtime is included in the salary. Ask how much overtime is normal in the team",
      "On-call duty: how many weeks a year, how it is paid, and how fast you must react",
      "Travel and on-site work: how often, and whether a driving licence or company car is expected",
      "Certificates and training: who pays, and whether you must pay it back if you leave early (Rückzahlungsklausel)",
      "Equipment and home office: which laptop and phone, which days at home",
      "Any line you do not understand: ask HR in writing before you sign. A good employer is happy to explain"
    ]],
    ["tip", "Since 1 January 2025 the employer may send the main terms of the job (Nachweisgesetz) in text form, for example as an email you can save and print. A fixed-term clause still needs a signed paper contract."],
    ["h", "The reference letter (Arbeitszeugnis)"],
    ["p", "When a job ends you have a legal right to a written reference (GewO section 109). The simple one (einfaches Zeugnis) only states the job and how long you did it. You can ask for a qualified one (qualifiziertes Zeugnis) that also rates your work and behaviour. Always ask for the qualified one. With your consent it can be issued in electronic form."],
    ["p", "The law says a Zeugnis must be clear and must not hide a second meaning. In practice German references still use a graded style, and readers know it. Learn to read the main line about performance:"],
    ["parts", [
      ["'stets zu unserer vollsten Zufriedenheit'", "very good"],
      ["'stets zu unserer vollen Zufriedenheit'", "good"],
      ["'zu unserer vollen Zufriedenheit'", "satisfactory"],
      ["'zu unserer Zufriedenheit'", "only sufficient"],
      ["'hat sich bemüht'", "a warning sign: tried, but did not succeed"]
    ]],
    ["tip", "Ask for an interim reference (Zwischenzeugnis) when your manager changes or your role changes. It is much easier to get a good text while people still remember your work. Keep a list of your results (tickets closed, projects, documentation written) and offer it to your manager as input."],
    ["h", "German phrases for contract questions"],
    ["parts", [
      ["Könnten Sie mir den Vertrag vorab per E-Mail schicken? Ich möchte ihn in Ruhe lesen.", "Could you send me the contract by email first? I would like to read it calmly."],
      ["Wie wird die Rufbereitschaft geregelt und vergütet?", "How is on-call duty organised and paid?"],
      ["Gilt ein Tarifvertrag oder eine Betriebsvereinbarung?", "Does a collective or company agreement apply?"],
      ["Wie viele Überstunden sind im Team üblich?", "How much overtime is usual in the team?"],
      ["Ich hätte gern ein qualifiziertes Zwischenzeugnis.", "I would like a qualified interim reference."]
    ]],
    ["sum", ["Probation: at most six months, two weeks' notice", "After probation: four weeks to the 15th or end of month, longer for the employer over time", "Kündigung only on signed paper", "Fixed term without reason: up to two years, signed before the start", "8 hours, breaks, 11 hours rest, at least 20 holiday days on a five-day week", "Always ask for a qualified Zeugnis"]],
    ["part", "3", "Practice"],
    ["steps", [
      "Find a sample IT contract or your next offer and mark the nine parts from the table in Go deeper",
      "Calculate: you sign a notice on 3 March during probation. When is your last day? Then the same after probation with four weeks to the 15th or end of month",
      "Write three questions you would send HR before signing, one of them in German",
      "Read the sample line 'Herr X erledigte seine Aufgaben stets zu unserer vollen Zufriedenheit' and say which grade it means",
      "Start a results list for your future Zeugnis in your tracker: one line per week"
    ]],
    ["links", [["Interview questions", "#/interview"], ["The interview process", "#/module/jobsearch/process"], ["Wortschatz", "https://asifiu.github.io/deutsch-academy/#/wort"]]],
    ["done", ["I can name the nine parts of a German IT contract", "I know probation and notice periods by heart", "I know a Kündigung must be signed on paper", "I can read the performance line in a Zeugnis", "I have three questions ready for HR"]]
  ], quiz: [
    ["What is the longest probation period that gets the short two-week notice by law?", ["Three months", "Six months", "Twelve months", "There is no limit"], 1],
    ["You want to resign after probation. Which form is valid?", ["An email to HR", "A WhatsApp message to the manager", "A signed paper letter", "A phone call"], 2],
    ["A fixed-term contract without a reason can last at most ...", ["six months", "one year", "two years, with up to three extensions", "five years"], 2],
    ["How many holiday days does the law give at least on a five-day week?", ["15", "20", "25", "30"], 1],
    ["Which Zeugnis line means 'very good'?", ["zu unserer Zufriedenheit", "hat sich bemüht", "stets zu unserer vollsten Zufriedenheit", "zu unserer vollen Zufriedenheit"], 2]
  ] },

  { id: "salary", title: "Salary: research it, name it, read the payslip", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Almost every German application form asks for your salary expectation, and the recruiter call asks again. A number that is too low costs you money for years; a number far too high can end the process. Good answers come from research with real data, not from guessing on the phone."],
    ["h", "Four words you must know"],
    ["parts", [
      ["Bruttojahresgehalt", "Gross salary per year, before tax and social insurance. This is the number Germans talk about in interviews."],
      ["Netto", "What arrives in your bank account each month."],
      ["12 oder 13 Gehälter", "Some employers pay a 13th salary or holiday and Christmas money. Compare yearly totals, not monthly numbers."],
      ["Tarifgehalt", "A salary set by a collective agreement, for example in the public sector. The tables are public."]
    ]],
    ["eg", "Salary research is like troubleshooting with logs: one source is a hint, three sources that agree are evidence. You would not close a ticket on one log line, so do not pick a salary from one website."],
    ["part", "2", "Go deeper"],
    ["h", "Where real salary data comes from"],
    ["parts", [
      ["Entgeltatlas (Bundesagentur für Arbeit)", "Median gross monthly pay by occupation, from social insurance data of full-time employees. You can filter by federal state, age group, gender and company size. The most reliable free source."],
      ["Ads with a salary range", "More and more ads state a range. Save them in your tracker: they are real offers for your city."],
      ["Tariff tables", "Public sector (TVöD, TV-L) and some industries publish their pay grades. IT support jobs at universities, cities and hospitals are often paid this way."],
      ["Salary portals", "Self-reported by users. Useful for a rough idea, but numbers differ between portals. Never use them alone."]
    ]],
    ["steps", [
      "Open the Entgeltatlas, search your job title (for example IT-Systemadministrator or Fachinformatiker) and note the median for your federal state",
      "Collect three to five ranges from current ads for the same role and city",
      "Adjust: big city or small town, large company or small IT service provider, on-call duty, English-speaking team",
      "Decide your range: your minimum, your target, and a top value you can explain",
      "Write all of it in your tracker, with the date and source"
    ]],
    ["warn", "A median from the Entgeltatlas is the middle of everyone in that job, including people with ten years of experience. As a career changer, a realistic first offer is often below the median. Know this, but do not start far below it in your answer."],
    ["h", "Answering the salary question"],
    ["p", "Give one number or a narrow range, as a yearly gross amount. Put your target at the lower end of the range, not your minimum. Then stop talking."],
    ["parts", [
      ["Meine Gehaltsvorstellung liegt bei ... Euro brutto im Jahr.", "My salary expectation is ... euros gross per year."],
      ["Je nach Aufgaben und Zusatzleistungen zwischen ... und ... Euro.", "Depending on the tasks and benefits, between ... and ... euros."],
      ["Ist eine Rufbereitschaft darin enthalten, oder wird sie extra vergütet?", "Is on-call duty included, or paid extra?"],
      ["Gibt es ein Budget für Weiterbildung und Zertifizierungen?", "Is there a budget for training and certifications?"]
    ]],
    ["tip", "If the salary cannot move, ask about other benefits: a training budget for certificates, more home office days, a public transport ticket (Jobticket or Deutschlandticket subsidy), more holidays, or a salary review after probation written into the contract."],
    ["h", "From gross to net: the payslip (Gehaltsabrechnung)"],
    ["parts", [
      ["Lohnsteuer", "Income tax, taken by the employer. The amount depends on your tax class (Steuerklasse) and income."],
      ["Solidaritätszuschlag", "An extra tax that most employees no longer pay; it only applies to higher incomes."],
      ["Kirchensteuer", "Only if you are registered as a member of a church that collects it."],
      ["Rentenversicherung", "Pension insurance; you and the employer each pay half."],
      ["Krankenversicherung", "Health insurance; also shared, plus an extra rate set by your health insurer."],
      ["Pflegeversicherung", "Long-term care insurance; people without children pay a little more."],
      ["Arbeitslosenversicherung", "Unemployment insurance; shared."]
    ]],
    ["p", "Together the four social insurances take roughly one fifth of the gross salary from the employee side, and then income tax comes on top. Use the official tax calculator of the Federal Ministry of Finance to see the tax for a given gross amount and tax class, instead of guessing."],
    ["sum", ["Talk in yearly gross", "Research with three sources: Entgeltatlas, ads with ranges, tariff tables", "One number or a narrow range, then stop", "Ask about on-call pay and the training budget", "Net is gross minus tax and four social insurances"]],
    ["part", "3", "Practice"],
    ["steps", [
      "Look up the Entgeltatlas median for two IT support or sysadmin job titles in your federal state and write them in your tracker",
      "Save three current ads for your city that state a salary range",
      "Write your minimum, target and top value, and one sentence why",
      "Say your salary answer out loud in English and in German until it takes under 15 seconds",
      "Enter your target gross amount in the official tax calculator and note the monthly tax"
    ]],
    ["links", [["Interview questions", "#/interview"], ["What employers ask for", "#/market"], ["Contract, probation and reference", "#/module/jobsearch/contract"]]],
    ["done", ["I have Entgeltatlas numbers for my job titles", "I have three ads with real ranges", "I have a researched minimum, target and top value", "I can say my salary answer in both languages"]]
  ], quiz: [
    ["Which salary number do German interviewers usually mean?", ["Net per month", "Gross per year", "Net per year", "Gross per hour"], 1],
    ["Why is the Entgeltatlas more reliable than a salary portal?", ["It is newer", "It uses social insurance data, not self-reported numbers", "It shows only high salaries", "It is in English"], 1],
    ["How should you answer the salary question?", ["Say 'whatever you offer'", "One number or a narrow yearly gross range, then stop", "Ask them to name a number first, always", "Give your current net salary"], 1],
    ["Which item is NOT a social insurance on the payslip?", ["Rentenversicherung", "Krankenversicherung", "Lohnsteuer", "Arbeitslosenversicherung"], 2],
    ["The salary cannot go higher. What is a sensible next question?", ["Ask for a company car", "Ask about a training budget and a salary review after probation", "Withdraw immediately", "Ask for cash payments"], 1]
  ] },

  { id: "recognition", title: "Foreign degrees and training: recognition for IT jobs", level: "Foundation", blocks: [
    ["part", "1", "Big picture"],
    ["one", "In Germany, a few jobs are regulated by law: doctors, teachers, and anyone who wants the protected title Ingenieur. Most IT support and sysadmin jobs are not: no law says who may do them, so an employer can hire you with a foreign degree or no degree at all. Recognition is then not required, but an official paper that says what your qualification equals in Germany makes your CV easier to trust, and some visa routes need it."],
    ["h", "Three paths, one question: what does my qualification equal here?"],
    ["parts", [
      ["University degree (Bachelor or higher)", "ZAB Zeugnisbewertung: an official statement that places your degree in the German system, for example on Bachelor level. First check anabin."],
      ["Vocational training (for example an IT training similar to Fachinformatiker)", "IHK FOSA: the recognition office of the Chambers of Industry and Commerce for foreign training comparable to an IHK profession. The result is a decision (Bescheid) of full or partial equivalence."],
      ["Regulated profession", "Formal recognition by the responsible authority is needed before you may work. This is rare in IT support."]
    ]],
    ["eg", "Recognition is like a driver signing a device: the laptop worked before, but the signature tells Windows it can be trusted without a long check. Your degree already has value; the German paper tells a recruiter that value in words they know."],
    ["part", "2", "Go deeper"],
    ["h", "Step 1: look up your university in anabin"],
    ["p", "anabin is the free database of the Central Office for Foreign Education (ZAB). Search your university and your degree. The status of the institution is the first thing to read."],
    ["parts", [
      ["H+", "The institution is state or state-recognised and is accepted in Germany."],
      ["H+/-", "Accepted only under extra conditions. Your exact degree must also be listed for the institution."],
      ["Not listed or another status", "No clear answer from the database. A ZAB statement can still give one; ask an advice centre before paying."]
    ]],
    ["h", "Step 2: the ZAB statement of comparability (Zeugnisbewertung)"],
    ["steps", [
      "Check that your degree is at least on Bachelor level; ZAB only rates higher education degrees",
      "Prepare scans: the degree certificate in the original language, the transcript with subjects and grades, and your school leaving certificate",
      "Create an account on the ZAB portal and apply online; documents and messages all go through the account",
      "Pay the fee online: 208 euros (ZAB fee page, checked December 2026); the time to pay is normally three weeks",
      "Wait: when all documents are complete it usually takes about three months (anerkennung-in-deutschland.de)",
      "Download the digital statement and put one line on your CV, for example: B.Sc. Computer Science, ZAB: comparable to a German Bachelor"
    ]],
    ["warn", "The ZAB statement is not a work licence and not an admission to study. It only tells employers and authorities which German level your degree matches. For the EU Blue Card and some visas, the comparability of a degree must be shown, and this statement is the usual proof."],
    ["h", "Step 3: vocational qualifications at IHK FOSA"],
    ["p", "If you have a foreign vocational qualification, IHK FOSA compares its content and length with the German training, for example the IHK profession Fachinformatiker. The answer is full equivalence, or partial equivalence with a list of what is missing. Partial is still useful: it shows exactly which skills to add, often through an adaptation course or work experience."],
    ["h", "Which one do I need for an IT support job?"],
    ["parts", [
      ["Applying inside Germany, non-regulated IT job", "Not required. A comparability statement still helps when the ad asks for a degree or Ausbildung."],
      ["Visa or Blue Card route", "Check the official requirements first; comparability of the degree is often part of them."],
      ["Public sector jobs (TVöD, TV-L)", "The pay grade can depend on the level of your degree, so HR often asks for the ZAB statement."],
      ["No degree, no training", "Certificates, a home lab and real tickets count more. Put them clearly on the CV."]
    ]],
    ["h", "German you will use"],
    ["parts", [
      ["Ich habe einen ausländischen Hochschulabschluss in Informatik.", "I have a foreign university degree in computer science."],
      ["Die Zeugnisbewertung der ZAB liegt vor.", "The ZAB statement of comparability is available."],
      ["Mein Abschluss ist mit einem deutschen Bachelor vergleichbar.", "My degree is comparable to a German Bachelor."],
      ["Die Anerkennung ist beantragt.", "Recognition has been applied for."]
    ]],
    ["tip", "Free advice exists before you pay anything: the Anerkennungs-Finder on anerkennung-in-deutschland.de shows the responsible office for your exact job title and the advice centres near you."],
    ["sum", ["Most IT jobs are not regulated: recognition is optional but helpful", "University degree: anabin first, then the ZAB statement (208 euros, about three months)", "Vocational training: IHK FOSA, full or partial equivalence", "Public sector and visa routes often need the paper", "One clear line on the CV says what your qualification equals"]],
    ["part", "3", "Practice"],
    ["steps", [
      "Search your university in anabin and write down its status (H+, H+/- or other) and whether your degree is listed",
      "Use the Anerkennungs-Finder with your target job title and note what it says about regulation",
      "Decide: ZAB, IHK FOSA, both, or neither yet. Write one sentence why",
      "List the documents you already have as scans and the ones you still need",
      "Write the CV line for your education, in English and in German"
    ]],
    ["links", [["The German CV", "#/module/jobsearch/cv"], ["Where IT jobs are found", "#/module/jobsearch/search"], ["Wortschatz", "https://asifiu.github.io/deutsch-academy/#/wort"]]],
    ["done", ["I know if my target job is regulated", "I know my university's anabin status", "I know which office rates my qualification", "My CV has one clear line about the German level of my education"]]
  ], quiz: [
    ["Do you need formal recognition to work as IT support in Germany?", ["Yes, always", "Usually not, because most IT jobs are not regulated", "Only in Berlin", "Only for jobs in English"], 1],
    ["Which office rates a foreign university degree?", ["IHK FOSA", "The ZAB, with a Zeugnisbewertung", "The Bundesagentur für Arbeit", "The employer's HR team"], 1],
    ["Your university shows H+/- in anabin. What does that mean?", ["Not accepted at all", "Accepted only if your exact degree is also listed", "Accepted with no conditions", "Only for medicine"], 1],
    ["What does a ZAB statement NOT do?", ["Place the degree on a German level", "Help in public sector pay grades", "Give permission to work in a regulated profession", "Support a Blue Card application"], 2],
    ["IHK FOSA finds partial equivalence. What is the useful next step?", ["Give up", "Use the list of missing parts to plan courses or experience", "Hide the result", "Apply to ZAB instead"], 1]
  ] },

  { id: "first90", title: "The first 90 days in a new IT job", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "The offer is signed, but the probation period is the real final interview. It often lasts six months, and the first 90 days decide how your team sees you. People are not looking for the person who knows everything; they look for someone who is reliable, writes good tickets, asks clear questions and does not break things."],
    ["h", "Three phases"],
    ["parts", [
      ["Days 1 to 30: learn", "Accounts, tools, people, the ticket system, the documentation. Shadow colleagues. Write everything down."],
      ["Days 31 to 60: contribute", "Take your own tickets end to end. Fix one small thing that annoys the team, for example a missing knowledge article."],
      ["Days 61 to 90: own", "Own a small area (printers, onboarding accounts, a script). Ask your manager for feedback before the end of probation, not on the last day."]
    ]],
    ["eg", "A new job is like taking over an unknown network: first you map it (who, what, where), then you make small safe changes, and only then do you redesign anything. Changing the core switch on day three is how outages start."],
    ["part", "2", "Go deeper"],
    ["h", "Week 1 checklist"],
    ["steps", [
      "Check every access: laptop, MFA, mail, ticket tool, password manager, remote tools, admin accounts kept separate from your normal account",
      "Find the documentation: wiki or knowledge base, network plan, escalation list, on-call rules",
      "Learn the ticket rules: categories, priorities, SLA times, when to escalate and to whom",
      "Ask who owns what: servers, Microsoft 365, network, phones, purchasing, HR systems",
      "Start your own notes file: commands, contacts, the questions you asked and the answers"
    ]],
    ["h", "Habits that build trust"],
    ["parts", [
      ["Close the loop", "Every ticket gets a clear last note: what you found, what you did, how the user confirmed it works."],
      ["Ask well", "Before you ask, try for 15 minutes and write what you tried. Then ask with the facts: 'I checked A and B, the log says C. Should I try D?'"],
      ["Change with care", "No change on production without the team's process: ticket, approval, a rollback plan. Even a small Group Policy can hit every PC."],
      ["Document as you go", "When an answer was hard to find, write the knowledge article. The team will remember it."],
      ["Say no to secrets in chat", "Passwords never go into chat or email. Use the password manager or a one-time link."]
    ]],
    ["warn", "In probation, either side can end the contract with a two-week notice and without a reason (BGB 622). So ask for feedback early, around week six, while there is still time to change something."],
    ["h", "The feedback talk"],
    ["p", "Prepare three things: what you have done (numbers help: tickets closed, articles written), what you want to learn next, and one question about what the manager expects by the end of probation."],
    ["parts", [
      ["Hätten Sie Zeit für ein kurzes Feedbackgespräch?", "Would you have time for a short feedback talk?"],
      ["Was kann ich in den nächsten Wochen besser machen?", "What can I do better in the next weeks?"],
      ["Was erwarten Sie bis zum Ende der Probezeit von mir?", "What do you expect from me by the end of probation?"],
      ["Ich habe dazu einen Wissensartikel geschrieben.", "I have written a knowledge article about it."],
      ["Ich kläre das und melde mich bis heute Nachmittag.", "I will clarify it and get back to you by this afternoon."]
    ]],
    ["tip", "German at work grows fastest with fixed phrases you reuse every day. Pick five phrases from your team's tickets and calls each week and add them to your Wortschatz list."],
    ["sum", ["Probation is the last interview", "Learn, contribute, own: 30, 60, 90 days", "Close every ticket with a clear last note", "Ask with facts after you tried", "Ask for feedback around week six"]],
    ["part", "3", "Practice"],
    ["steps", [
      "Write your own 30-60-90 plan for an IT support job: three goals per phase",
      "Make a week 1 checklist from the list above and add two items for your target company type",
      "Rewrite one weak question ('It doesn't work, what now?') into a question with facts",
      "Write a final ticket note for a solved printer problem in three sentences",
      "Say the five German feedback phrases out loud until they feel natural"
    ]],
    ["links", [["Contract, probation and reference", "#/module/jobsearch/contract"], ["Interview questions", "#/interview"], ["Wortschatz", "https://asifiu.github.io/deutsch-academy/#/wort"]]],
    ["done", ["I have a written 30-60-90 plan", "I have a week 1 checklist", "I can ask a question with facts", "I can ask for feedback in German"]]
  ], quiz: [
    ["What is the main goal of days 1 to 30?", ["Redesign the network", "Learn: accounts, tools, people and documentation", "Ask for a raise", "Close the most tickets in the team"], 1],
    ["What makes a good question to a colleague?", ["Asking immediately without trying", "Saying what you tried and what you found, then asking", "Asking in a private chat with a password", "Waiting until the end of the week"], 1],
    ["When is a good time to ask for feedback in a six-month probation?", ["On the last day", "Never", "Around week six", "Only after one year"], 2],
    ["What belongs in the last note of a ticket?", ["Only 'done'", "What you found, what you did, and how the user confirmed it works", "The user's password", "Nothing"], 1],
    ["A colleague asks for an admin password in Teams chat. What do you do?", ["Send it quickly", "Share it through the password manager or a one-time link", "Post it in the team channel", "Write it in the ticket"], 1]
  ] },

  { id: "agentur", title: "Agentur für Arbeit and Jobcenter: help for job seekers", level: "Foundation", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Germany has two public offices that help people find work, and both can pay for things that make a job search easier: travel to an interview, a coaching, even a full IT course with an exam at the end. None of this is automatic. You ask first, you get a written decision (Bescheid), and only then do you spend money or start a course."],
    ["h", "Who is responsible for you?"],
    ["parts", [
      ["Agentur für Arbeit (employment agency)", "For people who are looking for work, are about to lose their job or receive unemployment benefit (Arbeitslosengeld). Rules: Social Code Book III (SGB III)."],
      ["Jobcenter", "For people who need basic income support. Since 1 July 2026 this benefit is called Grundsicherungsgeld; it replaced the Bürgergeld, and you will still see the old word in some forms. Rules: SGB II."],
      ["Both", "Offer advice, the job board, and the support tools below. Which office decides depends on which one you are registered with."]
    ]],
    ["h", "Three tools worth knowing for an IT job search"],
    ["parts", [
      ["Vermittlungsbudget", "Money for costs of the search: applications, travel to an interview, commuting or moving for a new job, certified copies or translations of certificates."],
      ["AVGS (Aktivierungs- und Vermittlungsgutschein)", "A voucher for a coaching or short training at an approved provider, for example application coaching."],
      ["Bildungsgutschein", "A voucher that pays for an approved further training course, for example an IT course or a full retraining (Umschulung)."]
    ]],
    ["eg", "Think of it like a change request: you describe what you need and why, the change board approves it in writing, and only then you do the work. If you change production first and ask later, the request is rejected. Here the same rule is the law: costs you had before you asked are not paid."],
    ["part", "2", "Go deeper"],
    ["h", "Step 0: register early"],
    ["p", "If your job or contract ends, you must register as job-seeking (arbeitsuchend) at the Agentur für Arbeit at least three months before the end. If you learn about the end later than that, you have three days. This is in SGB III section 38. A late registration can reduce unemployment benefit, so do it online on the day you know."],
    ["steps", [
      "Register as arbeitsuchend online as soon as you know the end date (at least three months before, or within three days)",
      "The agency invites you to a first advice and placement talk, in person or by video",
      "On the first day without work, register as arbeitslos (unemployed) at the latest",
      "Together you agree on goals and next steps; at the Jobcenter this is written into a Kooperationsplan",
      "Upload documents and read messages in your online account (or the Jobcenter app)"
    ]],
    ["h", "Vermittlungsbudget: costs of the search"],
    ["p", "You can get it if you look for a job with social insurance (versicherungspflichtig) and are unemployed or already have a notice. There is no legal right to it: the office decides if the support is needed and how much it pays, as a flat amount or against receipts."],
    ["steps", [
      "Apply BEFORE the cost happens: online, in writing, in person or by phone. Costs from before the application are not paid",
      "For an interview: apply for travel costs before the interview, with the invitation",
      "Go to the interview and keep every ticket and receipt",
      "After the interview, fill in the travel cost statement (Reisekostenabrechnung) in your account and upload the receipts; only then is the request passed on",
      "Read the Bescheid: costs paid fully, partly or not at all"
    ]],
    ["tip", "One application per interview is normal. You can also apply for application costs (photos, printing, postage) and translations or certified copies of your certificates, which matter when you apply with foreign papers."],
    ["h", "AVGS: coaching at an approved provider"],
    ["steps", [
      "In the advice talk you agree that a coaching or short training would help, and the office does not offer a matching one itself",
      "You receive the AVGS. It states the goal, the maximum length, how long the voucher is valid and the region",
      "Find a provider (Maßnahmeträger) with an offer that matches these limits and get a written confirmation from them",
      "Show it to your placement officer, who checks that it fits",
      "You receive a Bewilligungsbescheid (written approval); only now does the course start. With this approval the course costs you nothing"
    ]],
    ["h", "Bildungsgutschein: an IT course paid for you"],
    ["p", "The office pays a further training when it is needed to end unemployment or to stop it from happening. Both the provider and the exact course must be approved by an accredited body (the usual proof is AZAV approval). The voucher is limited in time, region and training goal."],
    ["parts", [
      ["What can be paid", "Course fees with learning material and exam fees, travel, child care during the course, and housing if a daily commute is not reasonable."],
      ["Unemployment benefit", "If you receive Arbeitslosengeld and start the training, it is normally paid on."],
      ["Retraining with a German qualification", "For training that ends with a recognised qualification (for example an Umschulung as Fachinformatiker), there is an extra 150 euros per month and premiums of 1,000 euros for the intermediate exam and 1,500 euros for the final exam, under conditions."],
      ["Where to search courses", "The portal mein NOW of the Bundesagentur für Arbeit lists approved courses."]
    ]],
    ["steps", [
      "Ask for an advice appointment at the Agentur für Arbeit or the Jobcenter (online request is possible)",
      "Bring your plan: the job goal, three real job ads that ask for the skill, and why the course closes that gap",
      "If you meet the individual conditions, you get the Bildungsgutschein",
      "Search an approved course in mein NOW that matches the goal, region and time limit on the voucher",
      "Hand the voucher to the provider before the start; during the course, send the requested proofs online"
    ]],
    ["warn", "Do not sign a course contract or pay a provider before you have the voucher or approval in your hand. The office does not pay for a course you started on your own, and a course without approval cannot be paid with a voucher at all."],
    ["h", "Make your case with the job market"],
    ["p", "Placement officers decide with the labour market in mind. Your strongest argument is evidence: real job ads near you that ask for the skill. Count them, print three, and show the gap between what you have and what the ads want."],
    ["parts", [
      ["Weak", "I would like to do an IT course."],
      ["Strong", "Twelve IT support ads in my region ask for Microsoft 365 and Intune; I have the basics but no certificate. This approved course ends with the exam and fits the voucher limits."]
    ]],
    ["h", "German you will use"],
    ["parts", [
      ["Ich möchte mich arbeitsuchend melden.", "I would like to register as job-seeking."],
      ["Ich habe eine Einladung zum Vorstellungsgespräch und möchte die Reisekosten vorher beantragen.", "I have an interview invitation and want to apply for the travel costs in advance."],
      ["Ich interessiere mich für einen Bildungsgutschein für eine IT-Weiterbildung.", "I am interested in a training voucher for an IT course."],
      ["Der Kurs ist zugelassen und passt zu meinem Ziel.", "The course is approved and fits my goal."],
      ["Wann bekomme ich den Bescheid?", "When will I get the written decision?"]
    ]],
    ["sum", ["Agentur für Arbeit (SGB III) or Jobcenter (SGB II, Grundsicherungsgeld since July 2026)", "Register as arbeitsuchend three months before the job ends, or within three days", "Vermittlungsbudget: apply before the cost, settle with receipts after", "AVGS: coaching at an approved provider after written approval", "Bildungsgutschein: approved course, approved provider, voucher first, contract second", "Bring job ads as evidence"]],
    ["part", "3", "Practice"],
    ["steps", [
      "Find out which office is responsible for you and note its online account or app",
      "Search mein NOW for two approved IT courses in your region that match your target job; note the course goal, length and exam",
      "Collect three real job ads that ask for the skill the course teaches",
      "Write a five-sentence case for the advice talk: goal, gap, evidence, course, why now",
      "Practise the five German sentences out loud, then write the question you will ask about the Bescheid"
    ]],
    ["links", [["Where IT jobs are found", "#/module/jobsearch/search"], ["Foreign degrees and training", "#/module/jobsearch/recognition"], ["Deutsch Academy: Wortschatz", "https://asifiu.github.io/deutsch-academy/#/wort"]]],
    ["done", ["I know which office is responsible for me", "I know to apply before any cost happens", "I found two approved IT courses in mein NOW", "I have a written case with job ads as evidence"]]
  ], quiz: [
    ["Your contract ends in four months. When must you register as arbeitsuchend?", ["On the last working day", "At least three months before the end", "Only after one month without work", "Never, the employer does it"], 1],
    ["You paid a train ticket for an interview and apply for the costs afterwards. What happens?", ["Paid in full", "Not paid, because the application must come before the cost", "Paid twice", "Paid only in Berlin"], 1],
    ["What must be true for a course paid with a Bildungsgutschein?", ["The provider and the course are approved by an accredited body", "The course is in English", "The course is free anyway", "The employer chose it"], 0],
    ["Since 1 July 2026, what is the Jobcenter's basic income benefit called?", ["Bürgergeld", "Kurzarbeitergeld", "Grundsicherungsgeld", "Elterngeld"], 2],
    ["What is the strongest argument for a training voucher?", ["A friend did the course", "Real job ads in your region that ask for the skill", "The course has a nice website", "It is the cheapest course"], 1]
  ] }


  ]
}
]);
