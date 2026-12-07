/* Job search in Germany: a career course for IT support, service desk and junior sysadmin roles.
   Part 1 (2026-12-07): where to search, the German CV (Lebenslauf), cover letter and application forms,
   the interview process from recruiter call to trial day.
   Facts checked on official pages on 2026-12-07:
   - Bundesagentur für Arbeit (ZAV, "Application: CV", 2026): CV at most two pages, sections in reverse order
     (newest first), photo "not mandatory, but still expected by most employers", end with date and signature,
     marital status and religion not needed, explain gaps in the letter or interview.
   - The General Equal Treatment Act (AGG, 2006) is why a photo cannot be demanded; career services and the BA
     disagree on how much it still matters, so the module says both and tells the learner to follow the ad.
   Hiring process steps come from data/market.js (75 analysed ads, aggregated). No personal data. */
window.COURSES = (window.COURSES || []).concat([
{ id: "jobsearch", title: "Job search in Germany", icon: "trophy", level: "Beginner", hours: 6,
  short: "How IT support and sysadmin jobs in Germany are really found and won: job boards and alerts, the German CV, the cover letter and application forms, and every step of the interview process up to the trial day. Each module ends with a hands-on task you do for your own search.",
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
    ["XING Jobs", "https://www.xing.com/jobs"]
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
    ["links", [["What employers ask for", "#/market"], ["Wortschatz (topic: reading German IT job ads)", "#/wort"]]],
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
    ["links", [["Interview questions", "#/interview"], ["Service desk simulator", "#/desk"], ["What employers ask for (case studies)", "#/market"], ["Hören: German IT calls", "#/hoeren"]]],
    ["done", ["My introduction is under 60 seconds in both languages", "I have two STAR stories written", "I have answered one case study out loud with a structure", "I have my two questions for the end ready"]]
  ], quiz: [
    ["What does the recruiter call mainly test?", ["Deep technical skill", "Whether the basics fit: motivation, salary, start date, languages, work permit", "Your German grammar", "Your home lab"], 1],
    ["In a STAR answer, where should most of the time go?", ["Situation", "Task", "Action", "Small talk"], 2],
    ["You do not know the answer to a technical question. What is best?", ["Guess confidently", "Say you do not know and explain how you would find out", "Change the subject", "Say it is not important"], 1],
    ["What is the first step in a case study?", ["Start with the details", "Repeat the task and ask a clarifying question", "Ask about salary", "Draw a network diagram"], 1],
    ["What does a team mainly watch on a trial day (Probetag)?", ["How fast you type", "How you work: asking, noting, documenting", "Your clothes", "Your certificates"], 1]
  ] }

  ]
}
]);
