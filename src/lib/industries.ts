// Content for the /solutions/industries pages. Same template and the same honesty rules as the team
// pages (see the note at the top of lib/teams.ts): only features the ToteDrive app really has.
// Creative and Construction / Architecture are covered by the existing /solutions pages.

import type { TeamPage } from "@/lib/teams";

const SHARE = { label: "How sharing works", href: "/product/share-files" };
const ORGANIZE = { label: "How organizing works", href: "/product/organize" };
const COLLABORATE = { label: "How teams work together", href: "/product/collaborate" };

export const INDUSTRIES: TeamPage[] = [
  {
    slug: "technology",
    section: "industries",
    name: "Technology",
    audience: "technology companies",
    summary: "Company files that keep up with a fast-growing team, contractors and clients.",
    metaTitle: "Cloud Storage for Technology Companies | ToteDrive",
    metaDescription:
      "File storage for software and tech companies: company-wide roles, single sign-on, client and contractor sharing you can revoke, and a bill that follows usage.",
    heading: "File storage for tech companies that keep growing",
    intro:
      "New hires every month, contractors on every project, clients who need files today. ToteDrive keeps company files in order while everything around them changes, and bills only for the space they take.",
    answer:
      "ToteDrive is pay-as-you-go file storage for software and technology companies. Super admins set everyone's company-wide role from one Members page, people sign in with single sign-on, and files can be shared with contractors and clients by email or link and taken back at any time. Files are encrypted in transit and at rest, and the bill follows how much you store.",
    facts: ["Company-wide roles", "Single sign-on", "Pay per GB used"],
    weekHeading: "A week at a growing tech company",
    week: [
      {
        day: "Monday",
        moment: "Four new starters across three teams, and each needs different folders on day one.",
        usual: "Give everyone access to everything and tidy it later",
        feature: "Roles and folders, set in minutes",
        body: "Set each person's company-wide role, then share the folders their team works in. It all appears under Shared with me.",
        icon: "roles",
      },
      {
        day: "Tuesday",
        moment: "A contractor joins for six weeks. They should see one project, and never upload anywhere else.",
        usual: "Give them staff access and keep an eye on it",
        feature: "One folder, nothing more",
        body: "Invite them to that project folder only, as viewer or editor. The rest of the company's files stay out of sight.",
        icon: "users",
      },
      {
        day: "Wednesday",
        moment: "A customer's security team asks for your policies and certificates before they sign.",
        usual: "Attach the PDFs to a long email thread",
        feature: "A link they can open",
        body: "Send a view-only link. They open and download it without an account, and you turn it off after signing.",
        icon: "link",
      },
      {
        day: "Thursday",
        moment: "The board pack, the demo video and the release build all need to go out today.",
        usual: "Three tools, three different upload limits",
        feature: "Big files, one link each",
        body: "Files up to 5 GB each, and whole folders download as a ZIP of up to 20 GB.",
        icon: "zip",
      },
      {
        day: "Friday",
        moment: "The contractor's six weeks are up, and finance wants next quarter's storage cost.",
        usual: "Remember to remove access, then guess the bill",
        feature: "Access back, costs forecast",
        body: "Remove the contractor in a click. Use the calculator to forecast storage, billed per GB used.",
        icon: "shield",
      },
    ],
    featuresHeading: "Features technology companies rely on",
    features: [
      {
        icon: "roles",
        title: "Company-wide roles",
        body: "Make each person a viewer, editor or super admin from one Members page. View-only accounts can never upload or change files.",
      },
      {
        icon: "key",
        title: "Single sign-on",
        body: "People sign in once with Tezzeract SSO instead of juggling another password.",
      },
      {
        icon: "share",
        title: "Share with contractors and clients",
        body: "Invite by email or send a link, as viewer or editor, and take access back when the work ends.",
        link: SHARE,
      },
      {
        icon: "shield",
        title: "Encrypted in transit and at rest",
        body: "Files are encrypted on the way in and while stored, and only the people you share with can open them.",
      },
      {
        icon: "browser",
        title: "Nothing to install",
        body: "ToteDrive runs in the browser on any computer, tablet or phone.",
      },
      {
        icon: "bill",
        title: "A bill that follows usage",
        body: "You pay per GB stored, with nothing to pay for space you don't use.",
      },
    ],
    example: { gb: 750, scenario: "750 GB of company files" },
    faqIntro: "What founders, ops leads and IT managers at tech companies ask us.",
    faqs: [
      {
        q: "What's the best file storage for a fast-growing tech company?",
        a: "One that makes access easy to set and easy to take back. ToteDrive gives you company-wide roles, single sign-on, folder-by-folder sharing and per-GB billing, so storage keeps up with hiring without a bigger plan.",
      },
      {
        q: "How do we give contractors access to only one project?",
        a: "Share that project's folder with them, as viewer or editor. They see nothing else, and you remove them when the contract ends.",
      },
      {
        q: "Can customers open files we share without an account?",
        a: "Yes. Anyone with a link can open and download what you shared, and you can turn the link off at any time.",
      },
      {
        q: "Does ToteDrive support single sign-on?",
        a: "Yes. People sign in with Tezzeract SSO.",
      },
      {
        q: "Is company data encrypted?",
        a: "Yes, in transit and at rest.",
      },
    ],
    related: ["professional-services", "media", "education"],
  },

  {
    slug: "media",
    section: "industries",
    name: "Media",
    audience: "media companies",
    summary: "Photo and video archives, freelance contributors and deadlines that don't move.",
    metaTitle: "Cloud Storage for Media & Publishing | ToteDrive",
    metaDescription:
      "Storage for publishers, newsrooms and podcast teams: freelancers upload to one folder, partners download by link, and the back catalogue stays in one place.",
    heading: "Storage for media teams with a deadline every day",
    intro:
      "Photos from the field, video from three time zones and an archive that goes back years. ToteDrive gets contributions in, content out to partners, and keeps the back catalogue within reach.",
    answer:
      "ToteDrive is pay-as-you-go storage for publishers, newsrooms, podcast teams and other media companies. Freelancers can upload straight into the folder they're invited to, partners download by link without an account, and images and videos preview in the browser. The Vault holds the back catalogue you keep for the long run, apart from this week's work.",
    facts: ["Contributors upload to one folder", "Image and video previews", "A Vault for the back catalogue"],
    weekHeading: "A week in a media team",
    week: [
      {
        day: "Monday",
        moment: "The photographer files 300 images from the field. The picture desk needs them in an hour.",
        usual: "Wait for an email with a dozen attachments",
        feature: "Contributors upload straight in",
        body: "Invite freelancers as editors on one folder. They upload there, and see nothing else.",
        icon: "upload",
      },
      {
        day: "Tuesday",
        moment: "The picture editor has to choose six shots without downloading 300.",
        usual: "Download all 300 and look through them",
        feature: "Previews in the browser",
        body: "Images and videos open in a preview, so choosing takes minutes, not a download.",
        icon: "eye",
      },
      {
        day: "Wednesday",
        moment: "A partner outlet licenses the story with photos and video.",
        usual: "Send the photos and the video as separate transfers",
        feature: "One link for the package",
        body: "Share the package by link. They download it as one ZIP, no account needed.",
        icon: "link",
      },
      {
        day: "Thursday",
        moment: "Someone needs a photo from a story that ran three years ago.",
        usual: "Search old email and hope the file's still there",
        feature: "Search with date and type filters",
        body: "Search by name and filter to images from the right period.",
        icon: "search",
      },
      {
        day: "Friday",
        moment: "Ten years of archive, and nobody can say what it costs to keep.",
        usual: "Keep paying for a plan and hope it's enough",
        feature: "An archive with a clear price",
        body: "Keep the archive in the Vault and pay for the space it takes. The calculator tells you how much.",
        icon: "archive",
      },
    ],
    featuresHeading: "Features media companies rely on",
    features: [
      {
        icon: "upload",
        title: "A drop folder for contributors",
        body: "Invite freelancers as editors on one folder, and their uploads land in the right place.",
        link: COLLABORATE,
      },
      {
        icon: "eye",
        title: "Preview images and video",
        body: "Check shots and clips in the browser before anyone downloads anything.",
      },
      {
        icon: "link",
        title: "Packages for partners",
        body: "Partners open a link without an account and download the whole package as a ZIP of up to 20 GB.",
        link: SHARE,
      },
      {
        icon: "search",
        title: "Find it in the archive",
        body: "Filter search by type (images, videos, documents) and by date.",
        link: ORGANIZE,
      },
      {
        icon: "archive",
        title: "A Vault for the back catalogue",
        body: "Keep years of published work in its own space, apart from what you're working on now.",
      },
      {
        icon: "bill",
        title: "One price for every file",
        body: "You pay for how much you store, not for how old a file is or how often you open it.",
      },
    ],
    example: { gb: 3000, scenario: "3 TB of published photos, video and audio" },
    faqIntro: "What editors, producers and publishers ask us.",
    faqs: [
      {
        q: "How can freelancers send us large photo and video files?",
        a: "Invite each freelancer by email as an editor on one folder. They upload straight into it, with files up to 5 GB each, and they can't see the rest of your drive.",
      },
      {
        q: "Can partners download content without an account?",
        a: "Yes. Send a link and they can open it, pick files or download the whole folder as a ZIP.",
      },
      {
        q: "How much does it cost to keep a media archive?",
        a: "It depends only on its size. There's one price list, for new work and old. Use the calculator on this page to estimate yours.",
      },
      {
        q: "Can we preview images and video?",
        a: "Yes, in the browser, without downloading.",
      },
      {
        q: "What if we need something back from the archive?",
        a: "It's still in your drive. Search for it, preview it in the browser, and download the file or the whole folder.",
      },
    ],
    related: ["av-production", "technology", "education"],
  },

  {
    slug: "av-production",
    section: "industries",
    name: "AV Production",
    audience: "AV production companies",
    summary: "Show files, footage and client deliverables for events and productions.",
    metaTitle: "Cloud Storage for AV & Event Production | ToteDrive",
    metaDescription:
      "Storage for AV and event production: show files in one place, crew access per event, client delivery by link, and a bill that shrinks when you clear out.",
    heading: "Every show file, crew member and delivery in one place",
    intro:
      "Show files, stage plans, playback content and the footage you capture on the day. ToteDrive gets it all to the right crew before the event, to the client after it, and keeps it safe once the show is over.",
    answer:
      "ToteDrive is pay-as-you-go storage for AV and event production companies. Keep each event's show files, content and footage in its own folder, share it with crew and freelancers for that event only, and deliver to clients by link with no account needed. Files up to 5 GB each, folder ZIPs up to 20 GB, and you pay only for what you keep after the show.",
    facts: ["A folder per event", "Files up to 5 GB each", "Pay only for what you keep"],
    weekHeading: "Show week",
    week: [
      {
        day: "Monday",
        moment: "The client sends final playback content, three days late and twelve gigabytes big.",
        usual: "Wait for the transfer, and hope it hasn't expired",
        feature: "Big files, straight in",
        body: "Upload files up to 5 GB each, or drag in the whole folder and keep its structure.",
        icon: "upload",
      },
      {
        day: "Tuesday",
        moment: "Freelance crew need the stage plans and run sheet, but only for this event.",
        usual: "Add them to the shared drive and remember to remove them",
        feature: "Access for one event",
        body: "Share the event folder with each crew member as view-only. Nothing else in the drive is visible.",
        icon: "users",
      },
      {
        day: "Wednesday",
        moment: "Load-in. The technician needs the latest stage plan on their phone, at the venue.",
        usual: "Print it, and hope nothing changes",
        feature: "Open it in any browser",
        body: "ToteDrive runs in the browser, so crew open files on a phone without installing anything.",
        icon: "browser",
      },
      {
        day: "Thursday",
        moment: "Show day is done. The client wants the recordings and photos by Monday.",
        usual: "Copy everything onto a drive and post it",
        feature: "Delivery by link",
        body: "Share the delivery folder by link. The client downloads it as one ZIP, no account needed.",
        icon: "link",
      },
      {
        day: "Friday",
        moment: "The freelancers move on to the next job. The footage has to be kept.",
        usual: "Keep paying for access and storage nobody is using",
        feature: "Access back, costs down",
        body: "Remove the crew from the folder, then delete the takes you don't need. The bill drops with them.",
        icon: "bill",
      },
    ],
    featuresHeading: "Features AV production companies rely on",
    features: [
      {
        icon: "palette",
        title: "A folder for every event",
        body: "Give each event its own folder and colour, so this week's show is easy to spot.",
        link: ORGANIZE,
      },
      {
        icon: "users",
        title: "Crew access per event",
        body: "Share an event folder with the people working it, and remove them when the job's done.",
        link: COLLABORATE,
      },
      {
        icon: "upload",
        title: "Built for heavy content",
        body: "Files up to 5 GB each, and whole folders uploaded in one go.",
      },
      {
        icon: "link",
        title: "Client delivery by link",
        body: "Clients open a link without an account and download everything as a ZIP of up to 20 GB.",
        link: SHARE,
      },
      {
        icon: "eye",
        title: "Check footage in the browser",
        body: "Video and image previews mean nobody downloads a whole recording to check one moment.",
      },
      {
        icon: "bill",
        title: "Smaller bill after the show",
        body: "Delete the takes and test files you don't need, and you stop paying for the space.",
      },
    ],
    example: { gb: 1500, scenario: "1.5 TB of show files and event footage" },
    faqIntro: "What AV and event production companies ask us.",
    faqs: [
      {
        q: "How do we share show files with freelance crew?",
        a: "Keep each event in its own folder and share it with the crew working that event, as view-only or editor. Remove them when the event is over.",
      },
      {
        q: "Can crew open files on a phone at the venue?",
        a: "Yes. ToteDrive runs in the web browser on any phone, tablet or computer, with nothing to install.",
      },
      {
        q: "How do we deliver recordings to the client?",
        a: "Share the delivery folder by link. The client opens it without an account and downloads everything as a ZIP of up to 20 GB.",
      },
      {
        q: "What's the file size limit?",
        a: "Each file can be up to 5 GB.",
      },
      {
        q: "What does it cost to keep footage from past events?",
        a: "You pay for the space it takes, the same way as active work. Delete what you don't need to keep and the bill comes down.",
      },
    ],
    related: ["media", "technology", "professional-services"],
  },

  {
    slug: "professional-services",
    section: "industries",
    name: "Professional Services",
    audience: "professional services firms",
    summary: "Client folders, careful sharing and records kept for years, for firms that bill by trust.",
    metaTitle: "Cloud Storage for Professional Services Firms | ToteDrive",
    metaDescription:
      "Secure file storage for consulting, accounting and legal firms: a folder per client, sharing you can take back, records kept in the Vault.",
    heading: "Client files, shared carefully and kept for years",
    intro:
      "Every client trusts you with their documents. ToteDrive keeps each client's files in their own folder, shares them only with the people who should see them, and holds finished engagements for as long as you need them.",
    answer:
      "ToteDrive is pay-as-you-go file storage for consulting, accounting, legal and other professional services firms. Keep a folder per client, share it by email or link as view-only or editable, and take access back when the engagement ends. Files are encrypted in transit and at rest, search filters by type, date and owner, and records you must keep go in the Vault, apart from live client work.",
    facts: ["A folder per client", "Encrypted in transit and at rest", "A Vault for records"],
    weekHeading: "A week at the firm",
    week: [
      {
        day: "Monday",
        moment: "A new client signs. Their documents can't sit next to anyone else's.",
        usual: "One big shared drive, and careful folder names",
        feature: "A folder per client",
        body: "Create the client's folder, colour it, and share it only with the people on the engagement.",
        icon: "palette",
      },
      {
        day: "Tuesday",
        moment: "The client needs to send you their records, and email attachments won't do.",
        usual: "Accept twenty email attachments",
        feature: "Invite them to their folder",
        body: "Invite the client's contact by email as an editor on their folder. They upload there, and see nothing else.",
        icon: "users",
      },
      {
        day: "Wednesday",
        moment: "A partner asks for every document from last year's engagement, before a meeting at 3.",
        usual: "Search inboxes and old drives",
        feature: "Search with date and type filters",
        body: "Filter to PDFs, spreadsheets or documents from the last year. Done before lunch.",
        icon: "search",
      },
      {
        day: "Thursday",
        moment: "The final report goes to the client's board, who are spread across three companies.",
        usual: "Email the PDF and lose track of where it goes",
        feature: "A view-only link",
        body: "Send a view-only link. They open and download it without an account, and you can turn it off later.",
        icon: "link",
      },
      {
        day: "Friday",
        moment: "The engagement closes. The records have to be kept, but nobody needs access.",
        usual: "Leave access open, because removing it is a job",
        feature: "Close access, keep the record",
        body: "Remove the client's access and move the folder to the Vault, out of the way of live work.",
        icon: "archive",
      },
    ],
    featuresHeading: "Features professional services firms rely on",
    features: [
      {
        icon: "shield",
        title: "Confidential by default",
        body: "Only the people you share a folder with (and your firm's super admins) can open it. Files are encrypted in transit and at rest.",
      },
      {
        icon: "share",
        title: "Sharing you can take back",
        body: "Share by email or link, as view-only or editable, and remove access when an engagement ends.",
        link: SHARE,
      },
      {
        icon: "users",
        title: "Clients upload to their own folder",
        body: "Invite a client as an editor on their folder so documents arrive in the right place.",
        link: COLLABORATE,
      },
      {
        icon: "search",
        title: "Find any document by date",
        body: "Filter by type, by owner, and by date: the last 7 days, the last 30 days or the last year.",
        link: ORGANIZE,
      },
      {
        icon: "archive",
        title: "A Vault for closed engagements",
        body: "Keep the records you must hold in their own space, apart from live client work.",
      },
      {
        icon: "trash",
        title: "Nothing lost by mistake",
        body: "Deleted files and folders go to the trash first, where you can restore them.",
      },
    ],
    example: { gb: 300, scenario: "300 GB of client files and records" },
    faqIntro: "What partners, managers and practice leads ask us.",
    faqs: [
      {
        q: "How should a professional services firm share files with clients?",
        a: "Give each client their own folder and share it only with the client's contacts and your engagement team. Use view-only for final documents, and remove access when the engagement ends.",
      },
      {
        q: "Can clients upload documents to us?",
        a: "Yes. Invite the client's contact by email as an editor on their folder, and they can upload straight into it.",
      },
      {
        q: "Who can see a client's folder?",
        a: "The people you share it with, and your firm's super admins, who manage the drive. Nobody else.",
      },
      {
        q: "Where do we keep records from closed engagements?",
        a: "In the Vault, a separate space for files you must keep but rarely open.",
      },
      {
        q: "Are client files encrypted?",
        a: "Yes, in transit and at rest.",
      },
    ],
    related: ["technology", "education", "media"],
  },

  {
    slug: "education",
    section: "industries",
    name: "Education",
    audience: "schools, colleges and training providers",
    summary: "Course materials and recordings for learners, staff files kept apart, past terms kept in the Vault.",
    metaTitle: "Cloud Storage for Schools & Training Providers | ToteDrive",
    metaDescription:
      "Share course materials and lecture recordings view-only, keep staff files separate, and keep past terms in the Vault. Pay per GB, nothing to install.",
    heading: "Course materials for learners, staff files kept apart",
    intro:
      "Slides, readings, recordings and the paperwork behind every course. ToteDrive gets materials to learners without letting them change anything, keeps staff files to staff, and holds past terms for as long as you need them.",
    answer:
      "ToteDrive is pay-as-you-go file storage for schools, colleges, universities and training providers. Share course materials and lecture recordings view-only, by email or link, and give learners view-only accounts that can never upload or change files. Staff folders are shared only with staff, videos preview in the browser, and past terms can sit in the Vault, apart from current ones.",
    facts: ["View-only accounts for learners", "Video previews", "A Vault for past terms"],
    weekHeading: "A week in term",
    week: [
      {
        day: "Monday",
        moment: "Term starts. Two hundred learners need this week's slides and readings, and nobody should be able to change them.",
        usual: "Upload to a shared drive and hope nobody edits anything",
        feature: "View-only, by design",
        body: "Share the course folder view-only. Learners can open and download, never edit or delete.",
        icon: "eye",
      },
      {
        day: "Tuesday",
        moment: "Yesterday's lecture recording is 3 GB, and learners want to watch it on the bus.",
        usual: "Tell them to download it on campus Wi-Fi",
        feature: "Watch in the browser",
        body: "Upload recordings up to 5 GB each. Learners watch them in the browser, on any device.",
        icon: "upload",
      },
      {
        day: "Wednesday",
        moment: "The teaching team is writing next week's assessment. It must stay out of learners' sight.",
        usual: "Keep it in someone's personal drive",
        feature: "Staff folders stay with staff",
        body: "Share the assessment folder only with the teaching team, as editors.",
        icon: "shield",
      },
      {
        day: "Thursday",
        moment: "A visiting tutor needs this term's materials for two weeks only.",
        usual: "Give them a staff account and remember to close it",
        feature: "Access that ends",
        body: "Invite them to the course folder, and remove them when their two weeks are up.",
        icon: "users",
      },
      {
        day: "Friday",
        moment: "Last year's courses still have to be kept, but nobody's opened them in months.",
        usual: "Leave them mixed in with this year's",
        feature: "Past terms in the Vault",
        body: "Move past courses to the Vault. They stay easy to find, and out of the way of this year's.",
        icon: "archive",
      },
    ],
    featuresHeading: "Features schools and training providers rely on",
    features: [
      {
        icon: "roles",
        title: "View-only accounts for learners",
        body: "Make learners view-only members: they can open and download, but never upload, change or delete.",
      },
      {
        icon: "eye",
        title: "Recordings in the browser",
        body: "Lecture recordings and videos preview in the browser, so nobody has to download a whole lesson.",
      },
      {
        icon: "share",
        title: "Share a course in one step",
        body: "Share a course folder by email or link, view-only or editable, and take access back at the end of term.",
        link: SHARE,
      },
      {
        icon: "browser",
        title: "Nothing to install",
        body: "ToteDrive works in the browser on any laptop, tablet or phone, including learners' own.",
      },
      {
        icon: "palette",
        title: "A folder and colour per course",
        body: "Keep every course and year in its own colour-coded folder, sorted the way you want.",
        link: ORGANIZE,
      },
      {
        icon: "bill",
        title: "A bill that follows usage",
        body: "Delete old recordings you no longer need and the next bill goes down.",
      },
    ],
    example: { gb: 800, scenario: "800 GB of course materials and recordings" },
    faqIntro: "What teachers, course leads and administrators ask us.",
    faqs: [
      {
        q: "How can a school share course materials without students editing them?",
        a: "Share the course folder as view-only, or make learners view-only members. They can open and download files, but never change, upload or delete them.",
      },
      {
        q: "Can we share lecture recordings?",
        a: "Yes. Upload recordings up to 5 GB each, and learners watch them in a preview in the browser.",
      },
      {
        q: "Do learners need to install an app?",
        a: "No. ToteDrive runs in any web browser, on computers, tablets and phones.",
      },
      {
        q: "How do we keep staff files away from learners?",
        a: "Share staff folders only with staff. Learners only see the folders that are shared with them.",
      },
      {
        q: "What does it cost to keep past terms?",
        a: "The same as current ones: you pay for how much you store. Use the calculator on this page to estimate yours.",
      },
    ],
    related: ["professional-services", "technology", "media"],
  },
];

export const industryPath = (slug: string) => `/solutions/industries/${slug}`;
export const getIndustry = (slug: string) => INDUSTRIES.find((p) => p.slug === slug);
