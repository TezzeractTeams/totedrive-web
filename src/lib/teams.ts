// Content for the /solutions/teams pages: one entry per team in the Solutions menu.
// Every feature named here was checked against the ToteDrive app. Things ToteDrive does NOT do (so never
// claim them): real-time co-editing, comments, version history, apps or sync, integrations, upload links
// for outsiders, link passwords or expiry dates you set, a visible access log, per-seat prices.


/** Icons the template knows how to draw (see TeamPage.tsx). */
export type TeamIcon =
  | "share"
  | "link"
  | "users"
  | "search"
  | "palette"
  | "bill"
  | "archive"
  | "trash"
  | "upload"
  | "eye"
  | "zip"
  | "shield"
  | "key"
  | "roles"
  | "browser"
  | "alert";

export interface TeamPage {
  slug: string;
  /** Set on industry pages, which use this same template under /solutions/industries. */
  section?: "industries";
  /** As it appears in the menu and breadcrumb. */
  name: string;
  /** Plural, lower case, for sentences: "marketing teams". */
  audience: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  intro: string;
  /** A short, quotable answer near the top, written for search engines and AI assistants. */
  answer: string;
  /** Three short facts shown under the answer. */
  facts: string[];
  weekHeading: string;
  week: { day: string; moment: string; usual: string; feature: string; body: string; icon: TeamIcon }[];
  featuresHeading: string;
  features: { icon: TeamIcon; title: string; body: string; link?: { label: string; href: string } }[];
  example: { gb: number; scenario: string };
  faqIntro: string;
  faqs: { q: string; a: string }[];
  related: string[];
}

const SHARE = { label: "How sharing works", href: "/product/share-files" };
const ORGANIZE = { label: "How organizing works", href: "/product/organize" };
const COLLABORATE = { label: "How teams work together", href: "/product/collaborate" };

export const TEAMS: TeamPage[] = [
  {
    slug: "marketing",
    name: "Marketing",
    audience: "marketing teams",
    summary: "Campaign assets, brand files and agency deliveries, shared in a click.",
    metaTitle: "Cloud Storage for Marketing Teams | ToteDrive",
    metaDescription:
      "One home for campaign assets, brand files and agency deliveries. Share with agencies by link or email, choose who can edit, and pay only for the space you use.",
    heading: "Storage for marketing teams that never stop launching",
    intro:
      "Campaign assets, brand files, agency deliveries and last year's launches, all in one place the whole team can find. Share with partners in a click, and pay only for the space it all takes.",
    answer:
      "ToteDrive gives marketing teams one shared place for campaign and brand files. Invite agencies and freelancers by email or send a link, choose whether they can view or edit, and take access back when the campaign ends. You pay for the space your files take, so clearing out a finished campaign brings the bill down.",
    facts: ["Share by email or link", "Files up to 5 GB each", "Pay only for what you keep"],
    weekHeading: "A launch week on the marketing team",
    week: [
      {
        day: "Monday",
        moment: "The agency's final assets arrive: three folders, forty files, and a launch on Thursday.",
        usual: "Forward the agency's transfer links and hope nobody misses one",
        feature: "Whole folders in one go",
        body: "Drag the agency's folders straight in. They keep their structure, with files up to 5 GB each.",
        icon: "upload",
      },
      {
        day: "Tuesday",
        moment: "Sales asks for \"the latest logo\". For the third time this month.",
        usual: "Dig it out of your downloads and email it again",
        feature: "One brand folder, view-only",
        body: "Share the brand folder once as view-only. Everyone downloads the same files, so last year's logo stays retired.",
        icon: "eye",
      },
      {
        day: "Wednesday",
        moment: "The freelance copywriter needs to work in the campaign folder, and nowhere else.",
        usual: "Give them the whole shared drive and trust them",
        feature: "Editor access to one folder",
        body: "Invite them as an editor on that folder only. The rest of the drive stays out of sight.",
        icon: "users",
      },
      {
        day: "Thursday",
        moment: "Launch day. The press kit has to reach twenty journalists before noon.",
        usual: "Attach what fits, and send the rest in a second email",
        feature: "One link, one ZIP",
        body: "Send one link. Journalists open it without an account and download the whole kit as a ZIP.",
        icon: "link",
      },
      {
        day: "Friday",
        moment: "The campaign is live, and the freelancer's contract ended yesterday.",
        usual: "Remember to remove them, sometime next month",
        feature: "Take access back",
        body: "Remove them from the folder in a click. The files stay exactly where they are, and still yours.",
        icon: "shield",
      },
    ],
    featuresHeading: "Features marketing teams use most",
    features: [
      {
        icon: "share",
        title: "Share with agencies and partners",
        body: "Invite people by email or send a link, and choose viewer or editor for each person.",
        link: SHARE,
      },
      {
        icon: "palette",
        title: "Brand folders that stand out",
        body: "Colour the brand, campaign and press folders so they're easy to spot in a long list.",
        link: ORGANIZE,
      },
      {
        icon: "search",
        title: "Find the asset in seconds",
        body: "Search by name, then filter to images, videos, PDFs or presentations, or by date. Preview images and videos without downloading them.",
      },
      {
        icon: "bill",
        title: "Finished campaign, smaller bill",
        body: "Delete the drafts and exports you no longer need, and the space stops costing you.",
      },
      {
        icon: "users",
        title: "Everything shared with you, in one place",
        body: "Folders from sales, product or your agency appear under Shared with me, apart from your own work.",
        link: COLLABORATE,
      },
      {
        icon: "trash",
        title: "Undo the accidental delete",
        body: "Deleted files and folders wait in the trash, so a launch never depends on someone's backup.",
      },
    ],
    example: { gb: 300, scenario: "300 GB of campaign and brand assets" },
    faqIntro: "Straight answers to what marketing teams ask us.",
    faqs: [
      {
        q: "What's the best way for a marketing team to share files with an agency?",
        a: "Keep the work in one folder and share that folder. Invite the agency's people by email as editors, or send a view-only link. When the work is done, remove them, and the files stay with you.",
      },
      {
        q: "Can people outside the company open what we share?",
        a: "Yes. Anyone with the link can open what you shared, pick the files they need, or download everything, without creating an account.",
      },
      {
        q: "Can we share large video files?",
        a: "Yes. Each file can be up to 5 GB, and a shared folder can be downloaded as a ZIP of up to 20 GB.",
      },
      {
        q: "What do old campaigns cost to keep?",
        a: "You pay for the space they take, the same way as live ones. Keep the finals, delete the drafts, and the bill comes down.",
      },
      {
        q: "Can I check an image or video without downloading it?",
        a: "Yes. Images and videos open in a preview in the browser.",
      },
    ],
    related: ["creative", "sales", "production"],
  },

  {
    slug: "creative",
    name: "Creative",
    audience: "creative teams",
    summary: "Heavy design files, shoots and motion work, easy to hand over and easy to find again.",
    metaTitle: "Cloud Storage for Creative & Design Teams | ToteDrive",
    metaDescription:
      "Store large design files and photo shoots, share work with reviewers as view-only, and keep finished projects in the Vault. Pay per GB.",
    heading: "Storage for creative teams whose files are never small",
    intro:
      "Layered design files, photo shoots and motion work, kept together and easy to hand over. Share with reviewers in a click, and pay only for the space your files take.",
    answer:
      "ToteDrive is pay-as-you-go cloud storage for in-house creative and design teams. Upload whole project folders with files up to 5 GB each, share them by email or link as view-only or editable, and preview images and videos in the browser. Finished projects can move to the Vault, a separate space for work you keep.",
    facts: ["Files up to 5 GB each", "Image and video previews", "A Vault for finished work"],
    weekHeading: "A week in the studio",
    week: [
      {
        day: "Monday",
        moment: "Kick-off. Six hundred photos from the shoot need to be where the whole team can reach them.",
        usual: "Copy it onto a hard drive and pass it round the studio",
        feature: "Drop in the whole shoot",
        body: "Drag the folder in and its structure comes with it. Anyone can check a shot in the preview without downloading it.",
        icon: "upload",
      },
      {
        day: "Tuesday",
        moment: "The brand manager wants to see the concepts, but shouldn't be anywhere near the working files.",
        usual: "Add them to the shared drive and hope nothing moves",
        feature: "View-only for reviewers",
        body: "Share the concepts folder as view-only. They can see and download everything, and change nothing.",
        icon: "eye",
      },
      {
        day: "Wednesday",
        moment: "Someone needs the hero image from the spring project. Nobody remembers what it was called.",
        usual: "Scroll through folders called \"final\" until something looks right",
        feature: "Search with filters",
        body: "Search by name, filter to images, narrow it to the last year. Found.",
        icon: "search",
      },
      {
        day: "Thursday",
        moment: "Final files go to the printer, the web team and the social team, each in a different format.",
        usual: "Export three versions and send three emails",
        feature: "One link, every format",
        body: "Send one link. Each team picks the files they need, or downloads the whole folder as a ZIP.",
        icon: "link",
      },
      {
        day: "Friday",
        moment: "The project's closed. Nobody will open it for months, but it can't be deleted either.",
        usual: "Keep paying full price for it, just in case",
        feature: "A Vault for finished work",
        body: "Move it to the Vault, the space for work you keep for the long run, and out of this week's way.",
        icon: "archive",
      },
    ],
    featuresHeading: "Features creative teams use most",
    features: [
      {
        icon: "upload",
        title: "Big files, whole folders",
        body: "Upload project folders as they are, with files up to 5 GB each. Download a whole folder as a ZIP of up to 20 GB.",
      },
      {
        icon: "eye",
        title: "Preview before you download",
        body: "Images and videos open right in the browser, so checking a shot doesn't mean downloading it.",
      },
      {
        icon: "share",
        title: "Reviewers look, editors change",
        body: "Give stakeholders view-only access and your designers edit access, folder by folder.",
        link: SHARE,
      },
      {
        icon: "palette",
        title: "Colour-coded projects",
        body: "Give every client, campaign or season its own folder colour, and switch between grid and list.",
        link: ORGANIZE,
      },
      {
        icon: "bill",
        title: "A bill that follows usage",
        body: "Delete old drafts and exports, and the space stops costing you.",
      },
      {
        icon: "archive",
        title: "A Vault for the archive",
        body: "A separate space for finished work you must keep but rarely open.",
      },
    ],
    example: { gb: 1000, scenario: "1 TB of design and photo projects" },
    faqIntro: "What creative and design teams ask before they move in.",
    faqs: [
      {
        q: "What's the best cloud storage for a design team with large files?",
        a: "One that handles big files and doesn't make you buy space ahead of time. ToteDrive takes files up to 5 GB each, and you pay only for what you store.",
      },
      {
        q: "Can managers or clients review work without editing it?",
        a: "Yes. Share as view-only and they can open and download files, but not change or delete anything.",
      },
      {
        q: "Can we preview images and videos?",
        a: "Yes, in the browser, without downloading them first.",
      },
      {
        q: "What happens when we need an old project back?",
        a: "It's still in your drive, where you left it. Search for it, preview it in the browser and download it again.",
      },
      {
        q: "Is our unreleased work secure?",
        a: "Files are encrypted in transit and at rest, and only the people you share with can open them. You can take their access back at any time.",
      },
    ],
    related: ["marketing", "production", "technology"],
  },

  {
    slug: "production",
    name: "Production",
    audience: "production teams",
    summary: "Footage, rushes and deliverables, handed over by link and cleared out after wrap.",
    metaTitle: "Cloud Storage for Video & Production Teams | ToteDrive",
    metaDescription:
      "Store footage, rushes and deliverables, hand them to clients by link, and pay only for what you keep. Files up to 5 GB, folder downloads up to 20 GB.",
    heading: "Storage that keeps up with the shoot, then shrinks",
    intro:
      "Footage piles up fast and has to be kept for years. Keep rushes, edits and deliverables together, send them by link, and stop paying top price for projects you've already delivered.",
    answer:
      "ToteDrive gives video and production teams pay-as-you-go storage for footage and deliverables. Upload whole folders with files up to 5 GB each, preview video in the browser, and send a link that downloads a folder as a ZIP of up to 20 GB, with no account needed. You pay only for the footage you keep.",
    facts: ["Files up to 5 GB each", "Folder ZIPs up to 20 GB", "Pay only for what you keep"],
    weekHeading: "A week on a production",
    week: [
      {
        day: "Monday",
        moment: "Shoot day two. The cards are full and the editor is in another city.",
        usual: "Courier the drives overnight",
        feature: "Upload the day's folders",
        body: "Drag the card folders in, structure and all. The editor can start as soon as they've uploaded.",
        icon: "upload",
      },
      {
        day: "Tuesday",
        moment: "The editor needs to work with the rushes. The producer only needs to watch them.",
        usual: "Give everyone the same access and hope nothing gets moved",
        feature: "Editor for one, viewer for the other",
        body: "Give each person the role they need on the project folder. Nobody overwrites anybody.",
        icon: "roles",
      },
      {
        day: "Wednesday",
        moment: "The client wants to see the first cut today, and they don't want another login.",
        usual: "Ask them to make an account on yet another platform",
        feature: "A link with no sign-up",
        body: "Share the cut as view-only. The client opens the link and downloads it, no account needed.",
        icon: "link",
      },
      {
        day: "Thursday",
        moment: "Delivery: masters, subtitles and stills, all in one go.",
        usual: "Send masters, subtitles and stills as separate transfers",
        feature: "One link, one ZIP",
        body: "Send the delivery folder. The client downloads all of it as a ZIP of up to 20 GB.",
        icon: "zip",
      },
      {
        day: "Friday",
        moment: "It's a wrap. The footage has to be kept, but nobody will open it again for a while.",
        usual: "Leave it on the big plan, or on a drive on a shelf",
        feature: "Keep the masters, clear the rest",
        body: "Move the masters to the Vault and delete the proxies and test renders. The bill drops with them.",
        icon: "bill",
      },
    ],
    featuresHeading: "Features production teams use most",
    features: [
      {
        icon: "upload",
        title: "Built for heavy footage",
        body: "Upload whole folders with files up to 5 GB each, and keep the structure your team already uses.",
      },
      {
        icon: "eye",
        title: "Watch before you download",
        body: "Video previews open in the browser, so checking a take doesn't mean downloading it.",
      },
      {
        icon: "link",
        title: "Delivery by link",
        body: "Clients open a link without an account and download single files or the whole folder.",
        link: SHARE,
      },
      {
        icon: "zip",
        title: "Whole folders as one ZIP",
        body: "A shared folder downloads as a single ZIP of up to 20 GB.",
      },
      {
        icon: "bill",
        title: "Smaller bill after wrap",
        body: "Delete proxies and test renders, and you stop paying for the space they took.",
      },
      {
        icon: "archive",
        title: "A Vault for the masters",
        body: "A separate space for the footage and masters you have to keep but rarely open.",
      },
    ],
    example: { gb: 2000, scenario: "2 TB of footage and deliverables" },
    faqIntro: "What producers, editors and crews ask us.",
    faqs: [
      {
        q: "How do I send large video files to a client?",
        a: "Upload them to a folder and share it with a link. The client opens it without an account and downloads single files or the whole folder as a ZIP of up to 20 GB.",
      },
      {
        q: "What's the file size limit?",
        a: "Each file can be up to 5 GB. A folder can be downloaded as a ZIP of up to 20 GB.",
      },
      {
        q: "How much does it cost to keep old footage?",
        a: "You pay for the space it takes, the same way as active work. Use the calculator on this page to estimate your own numbers.",
      },
      {
        q: "Does old footage cost less than new footage?",
        a: "No. There's one price list, based on how much you store. To pay less, delete what you can make again, like proxies and test renders.",
      },
      {
        q: "Can I watch footage without downloading it?",
        a: "Yes. Videos open in a preview in the browser.",
      },
    ],
    related: ["creative", "marketing", "operations"],
  },

  {
    slug: "operations",
    name: "Operations",
    audience: "operations teams",
    summary: "Contracts, procedures and records, organised and kept for as long as you need.",
    metaTitle: "Cloud Storage for Operations Teams | ToteDrive",
    metaDescription:
      "Keep contracts, procedures and supplier records organised, share them with the right people, and keep years of records in the Vault. Pay per GB.",
    heading: "One home for the documents that run the business",
    intro:
      "Procedures, contracts, supplier paperwork and the records you have to keep. ToteDrive keeps them organised, shared with the right people, and easy to find years later.",
    answer:
      "ToteDrive gives operations teams one organised drive for contracts, procedures and records. Share each folder with the people who need it as view-only or editable, find any document with filters for type, date and owner, and keep years of records in the Vault, apart from day-to-day work.",
    facts: ["Filters by type, date and owner", "A Vault for records", "Restore from the trash"],
    weekHeading: "A week in operations",
    week: [
      {
        day: "Monday",
        moment: "A supplier sends new contracts. The old ones have to be kept, but out of the way.",
        usual: "Keep the old ones next to the new ones and hope nobody mixes them up",
        feature: "A Vault for the old ones",
        body: "Move the old contracts into the Vault, the space for files you keep but rarely open.",
        icon: "archive",
      },
      {
        day: "Tuesday",
        moment: "Two sites are following two different versions of the same procedure.",
        usual: "Email the new version and ask everyone to delete the old one",
        feature: "One copy, view-only",
        body: "Share the procedures folder as view-only. Everybody reads the same copy, and only your team can change it.",
        icon: "eye",
      },
      {
        day: "Wednesday",
        moment: "Finance needs last year's supplier invoices by the end of the day.",
        usual: "Scroll through a year of email attachments",
        feature: "Search with date and type filters",
        body: "Filter to PDFs from the last year and they're on one screen.",
        icon: "search",
      },
      {
        day: "Thursday",
        moment: "A new coordinator starts and needs the right folders on day one.",
        usual: "Forward them a dozen files over their first week",
        feature: "Share what they need",
        body: "Invite them by email to the folders they need. Everything appears under Shared with me.",
        icon: "users",
      },
      {
        day: "Friday",
        moment: "A folder of signed agreements has disappeared. Someone deleted it by mistake.",
        usual: "Ask around, then rebuild it from people's inboxes",
        feature: "Restore from the trash",
        body: "Deleted folders go to the trash first. Restore it in a click, with everything inside.",
        icon: "trash",
      },
    ],
    featuresHeading: "Features operations teams use most",
    features: [
      {
        icon: "search",
        title: "Find any document fast",
        body: "Filter by type (PDFs, spreadsheets, documents), by date, or by who owns the file.",
        link: ORGANIZE,
      },
      {
        icon: "archive",
        title: "A Vault for records",
        body: "Keep the records you're required to hold in their own space, apart from day-to-day work.",
      },
      {
        icon: "share",
        title: "The right access for each person",
        body: "Share each folder as view-only or editable, and change it when someone's role changes.",
        link: COLLABORATE,
      },
      {
        icon: "palette",
        title: "A tidy structure",
        body: "Colour key folders, sort by name or size, and switch between grid and list.",
      },
      {
        icon: "bill",
        title: "A bill that follows usage",
        body: "You pay for how much you store. Delete what you no longer need and the next bill goes down.",
      },
      {
        icon: "trash",
        title: "Mistakes you can undo",
        body: "Deleted files and folders go to the trash first, where you can restore them.",
      },
    ],
    example: { gb: 400, scenario: "400 GB of contracts and records" },
    faqIntro: "What operations teams ask before they move their files.",
    faqs: [
      {
        q: "How should an operations team organise shared documents?",
        a: "Give each area, supplier or site its own folder, colour the important ones, and share each folder only with the people who need it. Reference documents such as procedures work best as view-only.",
      },
      {
        q: "Where do we keep records we must hold for years?",
        a: "In the Vault, a separate space for files you need to keep but rarely open.",
      },
      {
        q: "Can we find documents by date?",
        a: "Yes. Filter search results to the last 7 days, the last 30 days or the last year, and by type and owner.",
      },
      {
        q: "What if someone deletes the wrong folder?",
        a: "It goes to the trash first. Restore it with everything inside.",
      },
      {
        q: "Is it secure enough for contracts?",
        a: "Files are encrypted in transit and at rest. Only the people you share with can open them, and you can take access back at any time.",
      },
    ],
    related: ["hr", "sales", "it"],
  },

  {
    slug: "sales",
    name: "Sales",
    audience: "sales teams",
    summary: "The latest deck every time, shared with prospects you can cut off later.",
    metaTitle: "Cloud Storage for Sales Teams | ToteDrive",
    metaDescription:
      "Keep decks, proposals and case studies in one place, send them to prospects by link, and turn the link off when a deal closes. Pay per GB.",
    heading: "Send the right deck, then stay in control of it",
    intro:
      "Proposals, decks and case studies, kept where every rep can find the latest version. Share with prospects by link, and take access back once the deal is done.",
    answer:
      "ToteDrive gives sales teams one shared library of decks, proposals and case studies. Reps share a file or folder with a prospect by link, and the prospect opens it without an account. You can turn the link off at any time, and the library can be view-only for reps so it stays current.",
    facts: ["No account needed to open", "Turn a link off any time", "One view-only library"],
    weekHeading: "A week in sales",
    week: [
      {
        day: "Monday",
        moment: "Pipeline review. Three reps are pitching from three different versions of the deck.",
        usual: "Email the deck again, with FINAL in the name",
        feature: "One library, view-only",
        body: "Marketing keeps the deck library in one folder and shares it view-only. Reps always pull the current one.",
        icon: "eye",
      },
      {
        day: "Tuesday",
        moment: "A prospect asks for case studies from their industry. Before their 2 pm call.",
        usual: "Message marketing and wait",
        feature: "Search with filters",
        body: "Search the library and filter to PDFs or presentations. Send them before lunch.",
        icon: "search",
      },
      {
        day: "Wednesday",
        moment: "The proposal goes out: a contract, a deck and a security questionnaire.",
        usual: "Attach three files and hope nothing bounces",
        feature: "One link for the whole pack",
        body: "Put the pack in a folder and send one link. They can download it all as a ZIP.",
        icon: "zip",
      },
      {
        day: "Thursday",
        moment: "The prospect's legal team wants to review the contract. Nobody wants to set up another login.",
        usual: "Set them up with an account on your system",
        feature: "No account needed",
        body: "Anyone with the link can open and download what you shared.",
        icon: "link",
      },
      {
        day: "Friday",
        moment: "The deal is lost. The prospect still has your pricing.",
        usual: "Ask them nicely to delete it",
        feature: "Turn the link off",
        body: "Turn the link off and anyone who opens it sees that it's no longer available.",
        icon: "shield",
      },
    ],
    featuresHeading: "Features sales teams use most",
    features: [
      {
        icon: "link",
        title: "Links prospects can open",
        body: "No sign-up, no app: prospects open the link, pick the files or download everything.",
        link: SHARE,
      },
      {
        icon: "shield",
        title: "Take it back after you send it",
        body: "Turn off a link or remove a person whenever a deal closes or goes quiet.",
      },
      {
        icon: "users",
        title: "A library marketing keeps current",
        body: "Decks shared with you appear under Shared with me, view-only, so there's only one latest version.",
        link: COLLABORATE,
      },
      {
        icon: "search",
        title: "The right case study, fast",
        body: "Filter search results to presentations or PDFs, by date, or by who owns them.",
      },
      {
        icon: "palette",
        title: "A folder for every account",
        body: "Colour-code key accounts so they stand out, and keep each deal's files together.",
      },
      {
        icon: "zip",
        title: "The whole pack in one download",
        body: "A shared folder downloads as a single ZIP, so prospects never miss an attachment.",
      },
    ],
    example: { gb: 50, scenario: "50 GB of decks, proposals and case studies" },
    faqIntro: "What sales teams ask before they switch.",
    faqs: [
      {
        q: "How can a sales team share proposals with prospects?",
        a: "Put the proposal in a folder and share it with a link. The prospect opens it without an account and downloads what they need. You can turn the link off at any time.",
      },
      {
        q: "Can I take back a proposal I've already sent?",
        a: "Yes. Turn the link off or remove the person. Anyone who opens the link afterwards sees that it's no longer available.",
      },
      {
        q: "How do we stop reps using old decks?",
        a: "Keep the deck library in one folder, owned by marketing, and share it with reps as view-only. Everybody pulls from the same place.",
      },
      {
        q: "Can prospects download everything at once?",
        a: "Yes. A shared folder downloads as a single ZIP.",
      },
      {
        q: "Do prospects need to install anything?",
        a: "No. Links open in any web browser.",
      },
    ],
    related: ["marketing", "operations", "creative"],
  },

  {
    slug: "technology",
    name: "Technology",
    audience: "product and technology teams",
    summary: "A sensible home for recordings, design exports, specs and release files.",
    metaTitle: "Cloud Storage for Product & Tech Teams | ToteDrive",
    metaDescription:
      "Store research recordings, design exports, specs and release files, share them across the company, and pay only for what you keep. Per-GB pricing.",
    heading: "A sensible home for everything that isn't code",
    intro:
      "Your code has a home. The research recordings, design exports, specs, demo videos and release files don't. ToteDrive gives them one, shared with the right people and priced by the gigabyte.",
    answer:
      "ToteDrive is pay-as-you-go storage for the files product and technology teams create outside their code repositories: research recordings, design exports, specs, demo videos and release builds. Share folders as view-only or editable, search with filters for type, date and owner, and pay only for what you keep.",
    facts: ["Files up to 5 GB each", "Filter by owner", "Single sign-on"],
    weekHeading: "A sprint on the product team",
    week: [
      {
        day: "Monday",
        moment: "Research week. Ten interview recordings need a home everyone can watch.",
        usual: "Drop them in someone's personal drive",
        feature: "Upload and preview video",
        body: "Upload the recordings and anyone you share them with can watch in the browser.",
        icon: "eye",
      },
      {
        day: "Tuesday",
        moment: "The designer exports the final screens. Engineering should use them, not change them.",
        usual: "Share the design files and hope nobody edits them",
        feature: "Editor for design, viewer for engineering",
        body: "Give the designer edit access to the folder and share it view-only with engineering.",
        icon: "roles",
      },
      {
        day: "Wednesday",
        moment: "Sales needs the demo video for a customer call in an hour.",
        usual: "Hunt for the latest cut and try a 2 GB attachment",
        feature: "A link anyone can open",
        body: "Send a view-only link. The customer doesn't need an account to watch or download it.",
        icon: "link",
      },
      {
        day: "Thursday",
        moment: "Release day. The build and its notes need to reach a partner.",
        usual: "Split the build into parts to get under the size limit",
        feature: "Big files, one ZIP",
        body: "Files up to 5 GB each. Share the release folder and the partner downloads it as a ZIP.",
        icon: "zip",
      },
      {
        day: "Friday",
        moment: "Last quarter's research is finished, but nobody is willing to delete it.",
        usual: "Leave it mixed in with this week's work",
        feature: "A Vault for finished research",
        body: "Move it to the Vault. It stays searchable, and out of the way of this quarter's work.",
        icon: "archive",
      },
    ],
    featuresHeading: "Features product and tech teams use most",
    features: [
      {
        icon: "upload",
        title: "Large files welcome",
        body: "Builds, recordings and exports up to 5 GB each. Upload whole folders and keep their structure.",
      },
      {
        icon: "eye",
        title: "Watch recordings in the browser",
        body: "Videos and images open in a preview, so nobody downloads a 2 GB file to check one clip.",
      },
      {
        icon: "roles",
        title: "Roles that match the work",
        body: "Editors change files, viewers use them. Set it per person, per folder.",
        link: COLLABORATE,
      },
      {
        icon: "search",
        title: "Filter by owner",
        body: "Find files by who owns them, as well as by type and date.",
        link: ORGANIZE,
      },
      {
        icon: "key",
        title: "Single sign-on",
        body: "People sign in once with Tezzeract SSO. No new password to remember.",
      },
      {
        icon: "bill",
        title: "A bill that follows usage",
        body: "You pay for how much you store. Delete what you no longer need and the next bill goes down.",
      },
    ],
    example: { gb: 500, scenario: "500 GB of recordings, designs and release files" },
    faqIntro: "What product managers, designers and engineers ask us.",
    faqs: [
      {
        q: "Where should a product team store files that aren't code?",
        a: "Somewhere shared, searchable and easy to keep. ToteDrive holds research recordings, design exports, specs and release files, shared folder by folder, and you pay only for the space they take.",
      },
      {
        q: "Can we store large builds and recordings?",
        a: "Yes. Each file can be up to 5 GB, and folders download as a ZIP of up to 20 GB.",
      },
      {
        q: "Can the team sign in with single sign-on?",
        a: "Yes. People sign in once with Tezzeract SSO.",
      },
      {
        q: "Can I find files by who uploaded them?",
        a: "Yes. Search can filter by owner, as well as by type and date.",
      },
      {
        q: "Can people outside the company open what we share?",
        a: "Yes. Anyone with a link can open and download what you shared, without an account.",
      },
    ],
    related: ["it", "creative", "marketing"],
  },

  {
    slug: "it",
    name: "Development / IT",
    audience: "IT teams",
    summary: "Company-wide roles, single sign-on and access you can take back.",
    metaTitle: "Cloud Storage for IT Teams | ToteDrive",
    metaDescription:
      "Company-wide roles, single sign-on, access you can take back and nothing to install. File storage IT can manage, billed for the space you use.",
    heading: "File storage IT can control without babysitting it",
    intro:
      "Set what each person can do across the company, let people sign in with single sign-on, and take access back when someone leaves. Nothing to install, and a bill that follows real usage.",
    answer:
      "ToteDrive gives IT teams central control over company file storage. Super admins set each member's company-wide role from one Members page and can reach every folder, people sign in with single sign-on, and folder owners can remove anyone's access at any time. Files are encrypted in transit and at rest, it runs in the browser with nothing to install, and storage is billed per GB used.",
    facts: ["Company-wide roles", "Single sign-on", "Nothing to install"],
    weekHeading: "A week on the IT desk",
    week: [
      {
        day: "Monday",
        moment: "Two new starters, one contractor. The contractor must never upload or change anything.",
        usual: "Give everyone the same access and fix it later",
        feature: "Roles from one Members page",
        body: "Set each person's company-wide role in Settings. A view-only account can open files but never change them.",
        icon: "roles",
      },
      {
        day: "Tuesday",
        moment: "The third password reset ticket of the morning.",
        usual: "Reset it, again, and wait for the next one",
        feature: "Single sign-on",
        body: "People sign in once with Tezzeract SSO. One less password to reset.",
        icon: "key",
      },
      {
        day: "Wednesday",
        moment: "Someone has left. Their project folders mustn't leave with them.",
        usual: "Chase their files before the account is switched off",
        feature: "Nothing gets locked away",
        body: "Super admins can reach every folder, and owners remove access in a click. The files stay put.",
        icon: "shield",
      },
      {
        day: "Thursday",
        moment: "Finance asks why the storage bill went up, and what it'll be next quarter.",
        usual: "Make a guess, and add a buffer",
        feature: "A bill that follows usage",
        body: "You pay per GB stored, so the bill only moves when your storage does. Forecast it with the calculator.",
        icon: "bill",
      },
      {
        day: "Friday",
        moment: "\"I deleted the shared project folder.\" Ticket priority: urgent.",
        usual: "Restore last night's backup, if there is one",
        feature: "Restore from the trash",
        body: "Deleted folders go to the trash first. Restore it, contents and all, and close the ticket.",
        icon: "trash",
      },
    ],
    featuresHeading: "Features IT teams use most",
    features: [
      {
        icon: "roles",
        title: "Company-wide roles",
        body: "Make each member a viewer, an editor or a super admin from the Members page. View-only accounts can never upload or change files.",
      },
      {
        icon: "key",
        title: "Single sign-on",
        body: "People sign in once with Tezzeract SSO instead of managing another password.",
      },
      {
        icon: "shield",
        title: "Encrypted, and yours to revoke",
        body: "Files are encrypted in transit and at rest, and access can be taken back at any time.",
        link: SHARE,
      },
      {
        icon: "browser",
        title: "Nothing to install",
        body: "ToteDrive runs in the browser on any computer, tablet or phone. No clients to deploy or patch.",
      },
      {
        icon: "bill",
        title: "Costs that follow usage",
        body: "Billing is per GB stored, with nothing to pay for space nobody is using.",
      },
      {
        icon: "trash",
        title: "Fewer restore tickets",
        body: "Deleted files and folders go to the trash, where people can restore them themselves.",
      },
    ],
    example: { gb: 1000, scenario: "1 TB of company files" },
    faqIntro: "What IT teams ask before they roll it out.",
    faqs: [
      {
        q: "How do we control file access across the whole company?",
        a: "Super admins set each member's company-wide role (viewer, editor or super admin) from the Members page in Settings. On top of that, folder owners decide who can view or edit each folder.",
      },
      {
        q: "Does ToteDrive support single sign-on?",
        a: "Yes. People sign in with Tezzeract SSO.",
      },
      {
        q: "What happens to someone's files when they leave?",
        a: "The files stay in the drive. Super admins can reach every folder, and owners can remove the person's access.",
      },
      {
        q: "Is the data encrypted?",
        a: "Yes, in transit and at rest.",
      },
      {
        q: "Is there anything to install or update?",
        a: "No. ToteDrive runs in the web browser, so there are no desktop clients to deploy.",
      },
    ],
    related: ["technology", "operations", "hr"],
  },

  {
    slug: "hr",
    name: "HR",
    audience: "HR teams",
    summary: "Handbooks for everyone, personnel files for a few, records kept for years.",
    metaTitle: "Cloud Storage for HR Teams | ToteDrive",
    metaDescription:
      "Share handbooks and onboarding packs, keep personnel files limited to the right people, and keep records in the Vault. Encrypted in transit and at rest.",
    heading: "People files, shared carefully and kept for years",
    intro:
      "Handbooks everyone should read, personnel files only a few should see, and records you must keep for years. ToteDrive handles all three, without the worry.",
    answer:
      "ToteDrive helps HR teams store and share people files with care. Share policies and onboarding packs view-only with everyone, keep personnel folders shared only with named HR staff, and take access back whenever roles change. Records you must keep for years can sit in the Vault, apart from day-to-day files. Files are encrypted in transit and at rest.",
    facts: ["Encrypted in transit and at rest", "View-only policies", "A Vault for records"],
    weekHeading: "A week in HR",
    week: [
      {
        day: "Monday",
        moment: "A new hire starts and needs the handbook, the policies and their onboarding pack.",
        usual: "Email a stack of PDFs and hope they find the right one",
        feature: "Share it, view-only",
        body: "Invite them by email. Everything appears under Shared with me, ready on their first morning.",
        icon: "users",
      },
      {
        day: "Tuesday",
        moment: "The leave policy changed. People must read the new one, not a copy saved months ago.",
        usual: "Email the new policy and hope nobody keeps the old one",
        feature: "One copy for everyone",
        body: "Keep policies in one view-only folder. Update it once and everyone sees the new version.",
        icon: "eye",
      },
      {
        day: "Wednesday",
        moment: "A manager needs one employee's file for a review, and nothing else.",
        usual: "Give the manager access to the whole HR drive",
        feature: "Share one folder, then take it back",
        body: "Share just that folder, view-only. Remove their access when the review is done.",
        icon: "shield",
      },
      {
        day: "Thursday",
        moment: "The training videos for next month's intake need to be ready.",
        usual: "Split the videos up so they'll send",
        feature: "Video previews",
        body: "Upload training videos up to 5 GB each. New starters watch them in the browser.",
        icon: "upload",
      },
      {
        day: "Friday",
        moment: "Records for people who left years ago still have to be kept.",
        usual: "Leave them mixed in with everything else",
        feature: "A Vault for records",
        body: "Keep them in the Vault, the space for files you rarely open but can't delete.",
        icon: "archive",
      },
    ],
    featuresHeading: "Features HR teams use most",
    features: [
      {
        icon: "shield",
        title: "Personnel files stay private",
        body: "Only the people you share a folder with (and your company's super admins) can open it. Files are encrypted in transit and at rest.",
      },
      {
        icon: "eye",
        title: "View-only policies",
        body: "Share handbooks and policies so people can read and download them, never edit them.",
        link: SHARE,
      },
      {
        icon: "users",
        title: "Access that follows the job",
        body: "Change someone's role or remove them when they move team or leave.",
        link: COLLABORATE,
      },
      {
        icon: "archive",
        title: "A Vault for old records",
        body: "Keep the records you're required to hold in the Vault, apart from day-to-day files.",
      },
      {
        icon: "search",
        title: "Find a record by date",
        body: "Filter search by type and by date: the last 7 days, the last 30 days or the last year.",
        link: ORGANIZE,
      },
      {
        icon: "trash",
        title: "Nothing lost by accident",
        body: "Deleted files and folders wait in the trash until you restore them or empty it.",
      },
    ],
    example: { gb: 150, scenario: "150 GB of people files and records" },
    faqIntro: "What HR teams ask us first.",
    faqs: [
      {
        q: "How can HR share documents with employees securely?",
        a: "Share each folder only with the people who need it, view-only for policies and handbooks. Files are encrypted in transit and at rest, and you can take access back at any time.",
      },
      {
        q: "Who can see a personnel folder?",
        a: "The people you share it with, and your company's super admins, who manage the drive. Nobody else.",
      },
      {
        q: "Where do we keep records of former employees?",
        a: "In the Vault, a separate space for files you must keep but rarely open.",
      },
      {
        q: "Can new starters watch training videos without downloading them?",
        a: "Yes. Videos open in a preview in the browser.",
      },
      {
        q: "What if a file is deleted by mistake?",
        a: "It goes to the trash first, where you can restore it.",
      },
    ],
    related: ["operations", "it", "sales"],
  },
];

export const teamPath = (slug: string) => `/solutions/teams/${slug}`;
export const getTeam = (slug: string) => TEAMS.find((t) => t.slug === slug);
