import type { Content } from "./schema";

/* ─────────────────────────────────────────────────────────────────────────────
   Default content — Saandeep Boda, Start IT Program, Siemens.

   RULES THIS FILE FOLLOWS
   • Only facts Saandeep has supplied are stated: his notes, the Rotation 1 and
     Rotation 2 final evaluations, and the Rotation 3 project email thread.
     Manager feedback is quoted verbatim.
   • Everything still missing is a [bracketed placeholder] that the editor
     counts and the site outlines. Items that are pure structure are flagged
     `isSample: true` so the viewer badges them.
   ──────────────────────────────────────────────────────────────────────────── */

const R1 = "rotation-1";
const R2 = "rotation-2";
const R3 = "rotation-3";

export const DEFAULT_CONTENT: Content = {
  meta: { version: 1, updatedAt: "" },

  profile: {
    name: "Saandeep Boda",
    designation: "Marketing Analyst",
    programName: "Start IT Program",
    organization: "Siemens",
    programStart: "2025-07",
    programEnd: "2026-12",
    totalDurationLabel: "18 months",
    headline: "Connecting the Dots.",
    supportingStatement:
      "An 18-month journey across data analytics, search engine marketing and field marketing.",
    themeTitle: "The Systems Connector",
    themeSubtitle:
      "18 Months. 3 Rotations. Multiple Perspectives. One Connected Vision.",
    narrative:
      "Over 18 months in the Start IT Program I rotated through three teams, each at a different stage of the marketing workflow. In Data Analytics & Automation I worked where the numbers are analysed: laying the groundwork for a marketing mix model, rebuilding the team's Amplitude dashboards and managing its request queue. In Search Engine Marketing I learned how campaigns are executed online, a complete change from analytics, and built the team's quarterly reporting framework. In Global Field Execution for the EMEA zone I saw how marketing is executed in the field, and used AI to build a tool that automates the manual entry of the team's numbers into their quarterly (QBR) reporting template. Together they gave me an end-to-end view of how marketing works, and a clear picture of where analytics and AI can help each team work better.",
    keyCapabilities: [
      "Marketing analytics: MMM, ROAS and campaign reporting",
      "Amplitude dashboards and enablement",
      "Google Ads campaign execution",
      "Reporting automation with Python, R and APIs",
      "Using AI to build reporting automation, and building Siemens GPT bots",
      "Explaining technical concepts in plain language",
    ],
    photoUrl: "/images/saandeep-boda.jpg",
    email: "",
    linkedin: "",
  },

  rotations: [
    {
      id: R1,
      teamName: "Data Analytics & Automation (DAA)",
      businessFunction: "SaaS Data Practice",
      startDate: "2025-07",
      endDate: "2025-12",
      durationLabel: "6 months",
      manager: "Colin Galagher",
      mentor: "Henry Zale",
      summary:
        "The back end of marketing, where the numbers are analysed. My three objectives were laying the groundwork for a marketing mix model, refreshing the team's official Amplitude dashboards, and managing the DAA request queue.",
      responsibilities: [
        "Built the data foundation and modelling code for a B2B marketing mix model to compute ROAS and identify the current marketing mix",
        "Rebuilt DAA's official Amplitude stock dashboards with Bryan Koh and Kim Huynh, and trained another team to use them",
        "Resolved ad hoc dashboard and analytics-guidance requests (JIRA tickets) from employees across Siemens teams, including a few in Adobe Analytics",
        "Worked with the team on POCs of viable alternatives to FullStory, Matomo and JIRA, and helped migrate the request queue from JIRA to Aha!",
      ],
      technologies: ["Python (PyMC)", "SQL", "Amplitude", "JIRA", "Aha!", "FullStory", "Adobe Analytics", "Matomo"],
      learnings: [
        "Analytics solves a far more diverse set of problems than I expected. Working through JIRA tickets exposed me to many of them.",
        "Careful data preparation directly determines the quality and reliability of analytical outcomes.",
      ],
      rank: 1,
      rankReason:
        "Ranked first because it sits closest to my skill set and the role I want next: working at the intersection of AI, analytics and marketing workflows as a Senior Marketing Analyst or Forward Deployed Marketing Engineer. DAA is where I put the analytics side to work: building the data foundation for a B2B marketing mix model, rebuilding the team's Amplitude dashboards, and working through requests from across Siemens that showed me how many kinds of problems analytics can solve.",
      rankHeadline: "Closest fit to my skill set and the role I want next",
    },
    {
      id: R2,
      teamName: "Search Engine Marketing (SEM)",
      businessFunction: "Paid and organic search (SEM ACQ)",
      startDate: "2026-01",
      endDate: "2026-06",
      durationLabel: "6 months",
      manager: "Anusha Rajashekhar",
      mentor: "Rachel Caron",
      summary:
        "Online marketing execution: paid search and SEO. Coming from analytics, this was a complete 180, and it coincided with AI taking off at Siemens: Siemens GPT was in use, Hydra was released, and the team was starting to shift focus to refining pages for how they show up in AEO and GEO analysis. My three objectives were a structured reporting framework for SEM, running Google Ads campaigns for solution domains, and exploring Siemens GPT bots for SEO and GEO research.",
      responsibilities: [
        "Implemented a quarterly reporting framework for the paid search programs",
        "Consolidated 20+ Amplitude reports into two dashboards: a paid search dashboard that merges the separate dashboard for each solution domain / digital thread, classifying campaigns by the UTM / campaign term entered when each campaign is run, and a new organic search dashboard",
        "Used AI to build an R script that pulls Google Ads data through the API and generates the visuals for quarterly Google Ads reports",
        "Helped manage SD11 – Enterprise BOM Management and SD21 – Application Lifecycle Management, two domains made difficult by low search volume",
        "Worked on a Siemens GPT bot for SEO/GEO research and explored a connected-bot approach in Hydra",
      ],
      technologies: ["Google Ads", "Google Ads API", "R", "Amplitude", "Looker", "Dragon Metrics", "SEMrush", "Siemens GPT", "Hydra"],
      learnings: [
        "Analytics and AI are powerful in a non-technical team: they can help automate work or improve efficiency.",
        "Niche campaigns need a different definition of success: relevant engagement and qualified clicks, not just traffic volume.",
      ],
      rank: 2,
      rankReason:
        "Ranked second because it showed me the other half of the role I want: taking analytics into a marketing execution team. I learned how campaigns actually run, built the team's quarterly reporting framework, and saw how much analytics and AI can do for a non-technical team. It would also mean collaborating with Craig, who is thinking ahead about AI and how workflows connect across Siemens.",
      rankHeadline: "The other half of the role: analytics inside an execution team",
    },
    {
      id: R3,
      teamName: "Global Field Execution — EMEA Zone",
      businessFunction: "EMEA Zone Marketing",
      startDate: "2026-07",
      endDate: "2026-12",
      durationLabel: "6 months",
      manager: "Isabelle Pellery",
      mentor: "Isabelle Pellery (manager and mentor); Sonia (Italy field execution)",
      summary:
        "Field marketing execution for the EMEA zone, the furthest point from analytics and the last piece of the marketing workflow. My focus has been using AI to reduce the team's manual work, starting with quarterly reporting.",
      responsibilities: [
        "Used AI to build a generator that automates quarterly report entry: it fills the QBR Engagement metrics slide from the GSCS Demand Dashboard (Power BI, plus one number from a Salesforce dashboard) in about 20 seconds per deck; the team starts using it now, with an enablement session in December 2026",
        "Working on other Hydra use cases to help the team adopt AI; the generator is modular so it can move into Hydra once Hydra supports Power BI integration",
        "Getting hands-on field execution experience in the Italy region with my mentor Sonia, looking at how Strategy on a Page and Program on a Page are done for some accounts",
      ],
      technologies: ["Python", "Power BI CLI", "Salesforce", "Excel", "PowerPoint", "Hydra"],
      learnings: ["Explaining technical jargon to non-technical colleagues."],
      rank: 3,
      rankReason:
        "Ranked third for practical reasons rather than the work itself: collaborating day to day with an EMEA team across a significant time-zone difference was harder. The rotation itself completed my view of the marketing workflow.",
      rankHeadline: "Practical reasons: the time-zone gap, not the work",
    },
  ],

  projects: [
    {
      id: "project-qbr-slide-generator",
      rotationId: R3,
      title: "QBR Engagement Slide Generator",
      subtitle:
        "Fills the Engagement metrics slide of the FY27 Business Needs QBR template straight from the GSCS Demand Dashboard, in about 20 seconds per deck.",
      ownership: "owned",
      status: "delivered",
      featured: true,
      isSample: false,
      businessContext:
        "Markets build an FY27 Business Needs QBR deck. Its Engagement metrics slide draws on the GSCS Demand Dashboard (Build Your Own MPI) in Power BI, with one number from a Salesforce dashboard.",
      problemStatement:
        "Quarterly report numbers were entered by hand: every individual filled in the template for each country or region and for each industry of focus.",
      whyItMattered:
        "QBR decks need numbers that match the source dashboards exactly, for every market, without extra effort or extra Power BI access for the people preparing them.",
      myRole:
        "I built the tool on my own initiative. The team is starting to use it now, and I am running an enablement session for them in December 2026.",
      approach:
        "The generator connects to the GSCS Demand Dashboard through the Power BI CLI and gives me an interface on my machine to apply each request's filters (time, geography, account and opportunity profile, product, and ACV/TCV), then download the slide into the deck. One number comes directly from a Salesforce dashboard. It only reads from these sources, so the numbers match. The team fills in their requirements in a shared Excel sheet, one row per market, and I generate the slides; each row gets an Open deck link. Nothing to install and no extra Power BI permission on their side.",
      tools: ["AI coding assistant", "Python", "Power BI CLI", "Salesforce", "Excel", "PowerPoint"],
      aiInvolvement: "I used AI to build the generator.",
      challenges:
        "Scaling beyond my own laptop is a governance question, not a technical one. Running it yourself needs Build permission on the dashboard's data model, which is limited even within the A&I team; self-installs need IT's approval; and a shared link through Microsoft dev tunnels was blocked by Zscaler.",
      solution:
        "A working generator, plus an overview of three rollout options: self-install (about 15 minutes per person, or a packaged version pending IT approval), an Azure App Service link (needs an Azure subscription, an app registration and a security review), or a Power BI page with the PowerPoint add-in (View access only, but the slide becomes a Power BI visual instead of editable text). It is built to be modular, so it can be ported into Hydra once Hydra supports Power BI integration.",
      businessImpact:
        "A deck takes about 20 seconds (about a minute with a picture of the dashboard), with numbers that match the source dashboards. The response from leadership: “I'm really excited about the innovation and initiative you've shown here… please keep bringing forward ideas like this. This is exactly the kind of innovative thinking and experimentation we want to encourage.” I was connected with a colleague to assess how it could be operationalised within data-security and Power BI permission requirements.",
      keyLearning:
        "Scaling something beyond a prototype means pairing the innovation with the right governance and a sustainable operating model.",
      metrics: [{ label: "Time per deck", value: "≈20 seconds", note: "≈1 minute including a picture of the dashboard" }],
      images: [],
    },
    {
      id: "project-mmm-foundation",
      rotationId: R1,
      title: "Marketing Mix Model Foundation",
      subtitle: "Laying the data and modelling groundwork for a B2B marketing mix model that computes ROAS by channel.",
      ownership: "owned",
      status: "delivered",
      featured: true,
      isSample: false,
      businessContext:
        "Marketers need to know which channels drive revenue and where to spend budget. DAA set out to build a marketing mix model (MMM) for the B2B business, a new use case for MMM.",
      problemStatement:
        "The data for the model sat in multiple sources with different structures and time coverage, and access to the right sources was limited.",
      whyItMattered:
        "In the rotation manager's words, the work “will help marketers make better decisions about where to spend their budget, and which marketing channels are driving revenue for the business.”",
      myRole:
        "I took on the project across a design phase (data gathering and consolidation) and a build phase, with technical advice from Sam Farren, business guidance from Henry Zale and spend-data knowledge from Bryan Koh.",
      approach:
        "Consolidated multiple sources into a single modelling dataset: aligning structures and time coverage, working out how Google Ads campaign types should be grouped for modelling, and validating joins so no data was lost. Then built and iterated on the modelling code with PyMC and implemented ROAS.",
      tools: ["Python", "PyMC", "SQL", "Google Ads data"],
      aiInvolvement: "",
      challenges:
        "Data availability forced a shorter time window than planned. Joining sources with different structures and time coverage took iterative exploration and validation.",
      solution: "A consolidated, model-ready dataset and modelling code that the team can build on.",
      businessImpact:
        "Rated Exceeds Expectations. The rotation manager wrote: “He has laid the groundwork for a marketing mix model that our team will continue to build upon throughout FY26 and beyond.”",
      keyLearning: "Careful data preparation directly determines the quality and reliability of analytical outcomes.",
      metrics: [],
      images: [],
    },
    {
      id: "project-amplitude-dashboards",
      rotationId: R1,
      title: "Amplitude Dashboard Refresh",
      subtitle: "Rebuilding DAA's official Amplitude stock dashboards so users of every background can self-serve.",
      ownership: "collaborated",
      status: "delivered",
      featured: false,
      isSample: false,
      businessContext: "DAA's customers needed stock reports in Amplitude they could land on and use without help.",
      problemStatement:
        "The dashboards had to be simple and intuitive for users with different technical backgrounds while still conveying the necessary information.",
      whyItMattered:
        "“It's easy to make a dashboard that has everything on it, but that can lead to confusion for someone who is unfamiliar with the data.” (rotation manager)",
      myRole:
        "I split the work with Bryan Koh and Kim Huynh from ideation to build, and ran a training session for another team on using Amplitude and the dashboards.",
      approach:
        "Careful metric selection, a thoughtful layout and multiple iterations based on feedback, while aligning stakeholder expectations with the limits of existing event tracking.",
      tools: ["Amplitude"],
      aiInvolvement: "",
      challenges: "Balancing simplicity with completeness, within the limits of existing event tracking.",
      solution: "A consistent set of dashboards published as DAA's official dashboards, plus a training session to support adoption.",
      businessImpact:
        "Rated Exceeds Expectations. “We now have a beautiful set of new dashboards… easy to navigate, simple to understand, yet provide crucial information for our stakeholders.” (rotation manager)",
      keyLearning: "Identify and highlight the KPIs, and filter out the noise.",
      metrics: [],
      images: [],
    },
    {
      id: "project-sem-reporting-framework",
      rotationId: R2,
      title: "Paid Search Reporting Framework",
      subtitle: "A structured quarterly reporting framework for SEM, with 20+ Amplitude reports consolidated into two dashboards.",
      ownership: "owned",
      status: "delivered",
      featured: true,
      isSample: false,
      businessContext:
        "The SEM team reviews its paid search programs every quarter. Reporting was built by hand and spread across many Amplitude reports.",
      problemStatement:
        "Amplitude had a separate dashboard for each solution domain or digital thread. Not every campaign is measured the same way, so a standard report had to stay meaningful for each campaign objective. Demandbase events were not available in Amplitude.",
      whyItMattered:
        "Less time building reports means more time analysing performance and telling the story behind the numbers.",
      myRole:
        "I produced the Q1 reports by hand, then implemented the framework and the dashboards, working with Jesse, Jo and Anusha, and with Rachel on Google Ads.",
      approach:
        "Learned the full quarterly reporting workflow, matched metrics to each program type with Anusha's feedback, merged the per-domain dashboards into one paid search dashboard that classifies campaigns by the UTM / campaign term entered when each campaign is run, and created a new organic search dashboard.",
      tools: ["Google Ads", "Google Ads API", "Amplitude", "Looker", "PowerPoint"],
      aiInvolvement: "",
      challenges:
        "Balancing standardisation with flexibility across campaign goals, keeping up with changes in how programs are structured, and working without Demandbase data in Amplitude.",
      solution:
        "A quarterly reporting framework for paid search, plus two focused Amplitude dashboards: paid search (replacing the per-domain dashboards) and organic search.",
      businessImpact:
        "Rated Exceeds Expectations. The rotation manager called the dashboard work “of great help”.",
      keyLearning: "Reporting frameworks need to be accurate, and also easy for the team to use and maintain.",
      metrics: [{ label: "Amplitude reports consolidated", value: "20+ → 2", note: "One paid search and one organic dashboard" }],
      images: [],
    },
    {
      id: "project-google-ads-api-script",
      rotationId: R2,
      title: "Google Ads API Reporting Script",
      subtitle: "A script that connects to the Google Ads API to generate the visuals for SEM's quarterly reports.",
      ownership: "owned",
      status: "delivered",
      featured: false,
      isSample: false,
      businessContext: "SEM reviews its paid search programs every quarter with a Google Ads report.",
      problemStatement:
        "For Q1 I completed the reporting by hand, which gave me a strong appreciation for the effort the visuals and summaries took every quarter.",
      whyItMattered:
        "Automating the visuals leaves more time to work out what happened during the quarter, instead of building the report.",
      myRole: "I used AI to build the script in R, as part of the SEM reporting framework.",
      approach:
        "The script connects directly to the Google Ads API to pull campaign data and generate the report visuals. The written summaries come from an existing template that I modified.",
      tools: ["R", "Google Ads API", "AI coding assistant"],
      aiInvolvement: "I used AI to build the script. The summaries come from an existing template that I modified, not from AI.",
      challenges: "Not every campaign is measured the same way, so the visuals had to stay meaningful for each campaign's goal.",
      solution: "An R script that produces the quarterly report visuals from Google Ads data.",
      businessImpact:
        "Used for one quarter's report, reducing the time needed to generate the visuals and summaries. The team's reporting changed after I left. [Add a before/after time if you have one.]",
      keyLearning: "Completing Q1 by hand showed me the effort involved, and how much time automation could save the team.",
      metrics: [],
      images: [],
    },
    {
      id: "project-google-ads-campaigns",
      rotationId: R2,
      title: "Google Ads Campaigns for Solution Domains",
      subtitle: "First hands-on paid media work: Responsive Display Ads for SD11 and campaign support for SD21.",
      ownership: "contributed",
      status: "delivered",
      featured: false,
      isSample: false,
      businessContext: "SEM runs Google Ads campaigns for each Solution Domain.",
      problemStatement:
        "Highly specialised solution domains have limited search demand, keyword volume and user intent compared with broader topics.",
      whyItMattered: "Niche B2B campaigns still need to reach the right people and send them to content that supports their journey.",
      myRole:
        "Created Responsive Display Ads for SD11 – Enterprise BOM Management, supported SD21 – Application Lifecycle Management with Jo, and reviewed performance in Google Ads and Amplitude.",
      approach:
        "Keyword research and campaign structure with Rachel, optimisation with Neha, competitive analysis in Dragon Metrics with Ilya, and measuring each campaign against its own objective (clicks, conversions or engagement) with Anusha.",
      tools: ["Google Ads (RDA, RSA, Performance Max)", "Amplitude", "Looker", "Dragon Metrics"],
      aiInvolvement: "",
      challenges: "Limited search demand in niche domains, and making sure landing pages supported the campaign goals.",
      solution: "Display ads that achieved strong ad strength and drove impressions and clicks.",
      businessImpact:
        "Rated Exceeds Expectations. Saw measurable week-over-week improvement in campaign performance. [Add figures if you have them.]",
      keyLearning: "Niche campaigns need a different definition of success: relevant engagement and qualified clicks, not just volume.",
      metrics: [],
      images: [],
    },
  ],

  performance: [
    {
      rotationId: R1,
      rating: "Exceeds Expectations",
      ratingScale: "",
      category: "Exceeds on all 3 objectives, midterm and final",
      managerFeedback:
        "“It's been a joy to work with Saandeep over the past 6 months… He is technically skilled, a thoughtful problem solver, and fun to be around. The whole team has had nothing but positive things to say about him, and he is always welcome back at the SDP team in the future. He completed all 3 rotational objectives beyond expectations, and also helped out with other projects. I think he'll have a long and successful career here at Siemens.”",
      feedbackSource: "Final evaluation, December 2025",
      strengths: [
        "Independence, resourcefulness and consistency (MMM project)",
        "Identifies and highlights the KPIs while filtering out the noise (Amplitude dashboards)",
        "Reliable, follows through and gives updates without needing a reminder",
      ],
      developmentAreas: [],
      supportingExamples: [
        "Groundwork for a marketing mix model the team will build on through FY26 and beyond",
        "A new set of official Amplitude dashboards, plus training for another team",
        "Managed the request queue and helped the team move from JIRA to Aha!",
      ],
    },
    {
      rotationId: R2,
      rating: "Exceeds Expectations",
      ratingScale: "",
      category: "Exceeds on all 3 objectives (final)",
      managerFeedback:
        "“Over the course of the program, Saandeep has demonstrated a strong willingness to learn, adaptability, and a positive attitude toward new challenges. He has consistently incorporated feedback into his work, become more independent over time, and contributed meaningfully to the team's objectives.”",
      feedbackSource: "Final evaluation, June 2026",
      strengths: [
        "Strong willingness to learn, adapt and take on new challenges",
        "Consistently applies feedback to improve the quality of the work",
        "Curiosity, technical aptitude and willingness to explore innovative solutions (Siemens GPT for SEO/GEO)",
      ],
      developmentAreas: [
        "Keep strengthening technical expertise",
        "Build confidence in sharing ideas, asking questions and owning increasingly complex work",
        "Make data-driven optimisation recommendations with more confidence",
      ],
      supportingExamples: [
        "Implemented a quarterly reporting framework for the paid search programs",
        "Consolidated 20+ Amplitude reports into two dashboards",
        "Responsive Display Ads for SD11 and campaign support for SD21",
      ],
    },
    {
      rotationId: R3,
      rating: "In progress",
      ratingScale: "",
      category: "",
      managerFeedback: "",
      feedbackSource: "Rotation runs until December 2026",
      strengths: [],
      developmentAreas: [],
      supportingExamples: [],
    },
  ],

  moments: [
    {
      type: "high",
      isSample: false,
      title: "Training the Analytics & Insights team on Amplitude",
      rotationId: R1,
      description:
        "After rebuilding the Amplitude dashboards, I ran a training session for the Analytics & Insights team. Seeing them gain confidence in using Amplitude and the dashboards made the work feel complete.",
      lesson: "",
    },
    {
      type: "low",
      isSample: false,
      title: "Not meeting the team in person",
      rotationId: R1,
      description: "I worked with the team remotely and, to date, haven't met any of them in person.",
      lesson: "",
    },
    {
      type: "high",
      isSample: false,
      title: "A complete 180 from analytics",
      rotationId: R2,
      description:
        "Coming from an analytics background, SEM was a completely different world. I learned what the team does, and by the end of the rotation I was handling some responsibilities of my own with limited hand-holding.",
      lesson: "",
    },
    {
      type: "low",
      isSample: false,
      title: "Niche solution domains with little search demand",
      rotationId: R2,
      description:
        "SD11 and SD21 are highly specialised, so search demand and keyword volume were limited. It took careful thought about campaign structure, targeting and what performance to expect.",
      lesson: "Success in niche campaigns shows up as relevant engagement and qualified clicks, not just traffic volume.",
    },
    {
      type: "high",
      isSample: false,
      title: "Seeing the whole marketing workflow",
      rotationId: R3,
      description:
        "Field execution was the furthest from analytics, but it filled in an important piece. I started in the back end, where the numbers are analysed; moved to SEM, which runs online execution; and ended in field execution. I now understand the marketing workflow end to end, and where my analytics and AI skills can support each team better.",
      lesson: "",
    },
    {
      type: "low",
      isSample: false,
      title: "The Italian dream that was short-lived",
      rotationId: R3,
      description: "I was supposed to spend this rotation in Italy, but my visa was rejected, and it set me back.",
      lesson: "I persisted: I learned how the team's workflow ran and where AI could reduce their manual tasks.",
    },
  ],

  beyond: [
    {
      kind: "activity",
      isSample: false,
      title: "Trainer — Siemens GPT",
      context: "Alongside the rotations",
      description:
        "AiM Level 0, a course showcasing what Siemens GPT can do, included a sign-up link for anyone interested in becoming a trainer. I signed up and was accepted into the trainer cohort.",
      images: [],
    },
    {
      kind: "activity",
      isSample: false,
      title: "Mentor — Siemens Immersive Design Challenge",
      context: "Alongside the rotations",
      description: "Mentored a team from the US, pointing them to relevant resources on Siemens software.",
      images: [],
    },
    {
      kind: "memory",
      isSample: false,
      title: "Leadership tours of the Solution Center",
      context: "Realize LIVE 2026",
      description:
        "Two Solution Center tours for leadership at Realize LIVE 2026: one with Mark Bulger, Mark Strobel, Scott and Stacey, and another with Timo Nentwich, which came with a really funny story.",
      images: [
        { url: "/images/realize-live-2026-timo-nentwich.jpg", caption: "With Timo Nentwich at Realize LIVE 2026" },
        { url: "/images/realize-live-2026.jpg", caption: "At Realize LIVE 2026" },
      ],
    },
  ],

  aiInitiatives: [
    {
      id: "ai-qbr-reporting",
      title: "QBR Slide Generator, Built with AI",
      status: "pilot",
      isSample: false,
      rotationId: R3,
      existingWorkflow:
        "Every individual entered their numbers into the quarterly reporting template by hand, for each country or region and for each industry of focus.",
      friction: "The same manual entry was repeated by every person, for every country, region and industry of focus.",
      opportunity: "Use AI to build a tool that fills the numbers into the quarterly reporting template straight from the source dashboards.",
      architecture: ["Shared Excel request list", "GSCS Demand Dashboard (Power BI CLI) + one Salesforce number", "Filter interface on my machine", "Slide downloaded into the QBR deck"],
      technologies: ["AI coding assistant", "Python", "Power BI CLI", "Salesforce", "Excel", "PowerPoint"],
      implemented:
        "Learned the team's workflow, then used AI to build the generator: it connects to the dashboard through the Power BI CLI, gives me an interface to apply each request's filters and downloads the slide into the deck, with one number pulled directly from a Salesforce dashboard. Built it to be modular so it can be ported into Hydra once Hydra supports Power BI integration.",
      results:
        "A deck takes about 20 seconds, with numbers that match the source dashboards. The team is starting to use it now, with an enablement session in December 2026, and leadership is exploring how to operationalise it within data-security and Power BI permission requirements.",
      nextOpportunity:
        "Port it into Hydra once Hydra supports Power BI integration, and keep supporting other Hydra requests to help AI adoption in the team.",
      before: {
        title: "Manual entry",
        steps: ["Each person fills in the quarterly reporting template by hand", "Repeated for every country or region", "Repeated for each industry of focus"],
        metrics: [],
      },
      after: {
        title: "Automated with a generator built using AI",
        steps: ["The team adds one row per market to a shared Excel sheet", "I apply each row's filters and the generator fills in the numbers", "Each row gets an Open deck link"],
        metrics: [{ label: "Time per deck", value: "≈20 seconds", note: "" }],
      },
    },
    {
      id: "ai-google-ads-script",
      title: "Google Ads Reporting Script, Built with AI",
      status: "pilot",
      isSample: false,
      rotationId: R2,
      existingWorkflow: "The visuals and summaries for the quarterly Google Ads report were built by hand; I completed Q1 that way.",
      friction: "Building the report took real effort every quarter, leaving less time to work out what happened.",
      opportunity: "Use AI to build a script that generates the report visuals straight from the Google Ads API.",
      architecture: ["Google Ads API", "R script", "Report visuals", "Summaries from a modified template"],
      technologies: ["AI coding assistant", "R", "Google Ads API"],
      implemented:
        "Used AI to build an R script that pulls Google Ads data through the API and generates the quarterly report visuals. The summaries come from an existing template that I modified.",
      results:
        "Used for one quarter's Google Ads report, reducing the time needed to generate the visuals and summaries. The team's reporting changed after I left.",
      nextOpportunity: "",
      before: {
        title: "Manual quarterly report",
        steps: ["Build the report visuals by hand", "Write the summaries"],
        metrics: [],
      },
      after: {
        title: "Script-generated visuals",
        steps: ["The R script generates the visuals from the Google Ads API", "Summaries from the modified template"],
        metrics: [],
      },
    },
    {
      id: "ai-seo-geo-bots",
      title: "Siemens GPT Bot for SEO and GEO Research",
      status: "prototype",
      isSample: false,
      rotationId: R2,
      existingWorkflow:
        "SEO and GEO research for each solution domain, supported by a set of existing AEO/GEO bots, as SEM started shifting focus to refining pages for how they show up in AEO and GEO analysis.",
      friction:
        "The existing bots had gaps, and it was not clear which use cases would be both valuable and feasible for marketers.",
      opportunity: "Use a Siemens GPT bot to support solution-specific SEO and GEO research for marketers.",
      architecture: ["Siemens GPT", "Bot for one solution domain", "SEO / GEO research support"],
      technologies: ["Siemens GPT", "Hydra (explored)"],
      implemented:
        "Worked on creating a Siemens GPT bot for one solution domain [which domain?], learning how such bots are structured, tested and evaluated, and identified gaps in the existing bot setup.",
      results:
        "Exploratory work that started with a bot for one solution domain and is evolving toward a more scalable approach in Hydra. Rated Exceeds Expectations; the rotation manager noted it “demonstrates curiosity, technical aptitude, and a willingness to explore innovative solutions.”",
      nextOpportunity:
        "Explore connecting multiple bots in Hydra, which links to Solution Map Manager, so research can scale across solution domains.",
      before: {
        title: "Existing AEO/GEO bots",
        steps: ["SEO/GEO research with the existing AEO/GEO bots", "Gaps identified in the current setup"],
        metrics: [],
      },
      after: {
        title: "Solution-domain bot (prototype)",
        steps: ["Siemens GPT bot for one solution domain [which domain?]", "Structured, tested and evaluated for practical use"],
        metrics: [],
      },
    },
  ],

  connectingDots: {
    pillars: [
      { label: "The numbers", description: "Where marketing performance is analysed — Data Analytics & Automation.", rotationIds: [R1] },
      { label: "Online execution", description: "How campaigns run online — Search Engine Marketing.", rotationIds: [R2] },
      { label: "Field execution", description: "How marketing is executed in the field — Global Field Execution, EMEA.", rotationIds: [R3] },
      { label: "Analytics & AI", description: "Analytics in every rotation, and AI in SEM and Global Field Execution: using data and AI to help each team work better.", rotationIds: [R1, R2, R3] },
    ],
    insight:
      "Having worked at three stages of the same workflow, I keep asking a bigger question: how can analytics and AI help each of these teams, and the hand-offs between them, work better?",
    synthesis:
      "I started in the back end, where the numbers are analysed. SEM showed me how marketing is executed online, and Global Field Execution showed me how it is executed in the field. In every team I ended up building the same kind of thing: tools that take data the team already has and make it easier to use, from Amplitude dashboards to an automated paid search report to a QBR slide generator. Seeing all three stages from the inside means I can follow the work from execution to measurement and spot where analytics and AI can remove friction.",
    crossBoundaryOpportunities: [
      "Move the QBR slide generator into Hydra once Hydra supports Power BI integration",
      "Bring Demandbase events into Amplitude so search reporting covers them",
    ],
  },

  proposedRole: {
    roleTitle: "Senior Marketing Analyst / Forward Deployed Marketing Engineer",
    positioning: "Embedded with marketing teams, turning their data and workflows into analytics and AI solutions.",
    pillars: [
      {
        title: "Marketing Analytics",
        description: "Measure and explain marketing performance, from marketing mix modelling to campaign reporting.",
        evidence: "MMM foundation and Amplitude dashboards (DAA); paid search reporting framework (SEM)",
      },
      {
        title: "Forward-Deployed Problem Solving",
        description: "Sit with execution teams, understand their workflow from the inside, and build what they need.",
        evidence: "QBR slide generator (Global Field Execution); reporting framework built inside SEM",
      },
      {
        title: "AI and Automation",
        description: "Identify repetitive work and automate it, using AI where it fits.",
        evidence: "QBR slide generator built with AI, and Hydra use cases (Global Field Execution); Siemens GPT bot and Google Ads reporting script built with AI (SEM); Siemens GPT trainer cohort",
      },
      {
        title: "Technical-to-Business Translation",
        description: "Explain data and AI in plain language so teams adopt it.",
        evidence: "Amplitude training for another team; Global Field Execution lesson",
      },
    ],
    closingStatement:
      "I don't just want to work within a single workflow. I want to help connect them: combining what I learned about marketing across three teams with analytics and hands-on AI skills, so every team can work in a more connected, data-driven way.",
  },

  executiveSummary: {
    headline: "The Systems Connector",
    summary:
      "Across three rotations in the Start IT Program I worked at every stage of the marketing workflow: analytics in the SaaS Data Practice, online execution in Search Engine Marketing, and field execution for the EMEA zone. Both completed rotations closed with Exceeds Expectations on every objective. In each team I built tools that make existing data easier to use. I am aiming for a Senior Marketing Analyst / Forward Deployed Marketing Engineer role that brings analytics and AI directly to marketing teams.",
    highlights: [
      "Exceeds Expectations in both completed rotations, on all six objectives",
      "Laid the groundwork for a B2B marketing mix model DAA will build on through FY26 and beyond",
      "Built SEM's quarterly paid search reporting framework and consolidated 20+ Amplitude reports into two dashboards",
      "Used AI to build a tool that automates the EMEA field team's quarterly report entry: about 20 seconds per deck",
      "Rebuilt DAA's official Amplitude dashboards and trained another team to use them",
      "Trainer for Siemens GPT and mentor for the Siemens Immersive Design Challenge",
    ],
  },

  resume: {
    pdfUrl: "/docs/Saandeep-Boda-Resume.pdf",
    contacts: ["linkedin.com/in/saandeepboda", "github.com/SaandeepB"],
    experience: [
      {
        organization: "Siemens Digital Industries Software",
        role: "Marketing Analyst (Start IT Rotational Program)",
        dates: "June 2025 – Present",
        bullets: [
          "Helped implement U-shaped multi-touch attribution (MTA) for paid search and paid social with a monthly refresh, and set up MMM-ready data foundations across paid media, customer journey, and business outcome data.",
          "Contribute to a media recommendation engine that extends MTA into MMM-style budget recommendations.",
          "Analyze B2B campaign performance across Google Ads, Google Analytics, Amplitude, and Looker, turning CPC, CTR, conversion, and engagement trends into executive-ready recommendations by solution domain and country.",
          "Gained hands-on experience with Search ads for SD 11 and SD 21; now assisting the Italy Field Execution team.",
          "Build Amplitude derived properties (chained regex and SWITCH logic) that classify campaign UTMs into solution-domain and account labels; led an Amplitude enablement session for the Analytics and Insights team.",
          "Help build AI-assisted reporting tools (an LLM-based EMEA Marketing Assistant for QBR reporting and an AI layer on Field Execution Power BI dashboards) and Hydra applications for other ad hoc use cases.",
          "Beyond rotation work, member of the Siemens GPT trainer community and mentor for the Siemens Immersive Design Challenge.",
        ],
      },
      {
        organization: "Siemens Digital Industries Software",
        role: "E-Commerce Marketing Analyst",
        dates: "May 2024 – May 2025",
        bullets: [
          "Segmented 600+ digital store customers using Google Analytics, Bombora intent, and HG Insights data to support account targeting, campaign planning, and customer engagement analysis.",
          "Supported attribution and measurement by evaluating customer journeys, channel touchpoints, order behavior, and pre-conversion engagement signals.",
          "Evaluated purchase history, customer behavior, and product affinity patterns to identify cross-sell and propensity-to-buy opportunities for B2B e-commerce customers.",
        ],
      },
      {
        organization: "The Smart Cube (a WNS company)",
        role: "Senior Data Analyst (promoted from Data Analyst)",
        dates: "August 2021 – July 2023",
        bullets: [
          "Analyzed 100+ regression-based MMM models to quantify the impact of volume drivers on revenue growth for a Fortune 500 snacks and beverage client, identifying revenue improvement opportunities of 6%–18%.",
          "Integrated Nielsen, promotional, competitor, and internal business datasets into MMM workflows across 80+ KPIs to support revenue decomposition and marketing effectiveness analysis.",
          "Applied regression analysis to measure price elasticity for a Fortune 500 retail client, supporting pricing strategy decisions and contributing to a 7% revenue lift.",
          "Presented recommendations to brand teams, senior management, and CFO-level stakeholders, improving decision-making workflows by 20%.",
          "Built geography-level Excel dashboards that raised stakeholder engagement by 20%, and a Python Streamlit simulator of price curves and projected revenue that cut decision-making time by 50%.",
          "Transformed cross-functional marketing and sales data in R (30% less preprocessing time) and validated KPI hierarchy data for 7 products and 40 KPIs in SQL (2 hours less recurring processing).",
        ],
      },
    ],
    education: [
      { degree: "Master of Science, Business Analytics and AI (STEM): Recipient of Marketing Analytics Fellowship", school: "The University of Texas at Dallas", dates: "May 2025", detail: "GPA 3.8", coursework: "Pricing Analytics, Marketing Web Analytics, Modeling with Python, Causal A/B Testing, Predictive Analytics" },
    ],
    certifications: ["AIM Levels 0, 1 and 2", "Aryma Labs MMM Foundation & Advanced", "Decision Science", "Marketing Engineering by Profound"],
    leadership: [
      "Graduate Teaching Assistant, Naveen Jindal School of Management, UT Dallas (Jan–May 2024): mentored 250+ students and graded 330+ assignments across Database Foundations, IT for Business, and Web Design courses.",
      "Business Analytics Leadership Council, UT Dallas (2023–2025): President (Spring 2025), Mentoring Team Lead (Fall 2024), Mentoring Team member (2023–2024).",
      "Awards: Marketing Analytics Fellowship, UT Dallas | Best Outgoing Student, Business Analytics and AI | Nash Leader",
    ],
    skills: [
      { area: "Marketing measurement", tools: "Marketing mix modeling (MMM), U-shaped multi-touch attribution (MTA), incrementality, campaign measurement, media effectiveness, ROI and budget optimization, price elasticity", years: "", level: "Advanced" },
      { area: "Generative AI & agents", tools: "Prompt engineering, LLM assistants, Siemens GPT, Microsoft 365 Copilot, ChatGPT, multi-agent workflows (LangGraph), voice agents (Sarvam AI), Claude Code (subagents, skills), MCP, AI evals and guardrails", years: "", level: "Proficient" },
      { area: "Statistics & ML", tools: "Regression, time series, forecasting, clustering, causal A/B testing, hypothesis testing, customer segmentation, predictive and propensity modeling", years: "", level: "Advanced" },
      { area: "Programming & data", tools: "SQL, Python (pandas, NumPy, matplotlib), R (tidyverse), SAS, Snowflake, Alteryx, regex", years: "", level: "Advanced" },
      { area: "App building", tools: "FastAPI, React, Next.js, TypeScript, Swift, Git/GitHub, Vercel, pytest, Mendix (low-code)", years: "", level: "Intermediate" },
      { area: "BI & reporting", tools: "Power BI (semantic models), Tableau, Looker, Excel, PowerPoint, Streamlit", years: "", level: "Advanced" },
      { area: "Marketing analytics", tools: "Google Ads, Google Analytics, Adobe Analytics, Amplitude, FullStory, Matomo, UTM taxonomy", years: "", level: "Advanced" },
      { area: "B2B data & CRM", tools: "Salesforce, Bombora intent, HG Insights, account engagement and ABM analytics", years: "", level: "Proficient" },
    ],
  },

  decision: {
    title: "The Podium",
    context: "The Start IT Program ends in December 2026. Here is my ranking of the three teams I rotated through, 1st to 3rd.",
  },

  settings: {
    highlightPlaceholders: true,
    showSampleBadges: true,
    showMetricsWithoutValues: true,
  },
};

/**
 * Give a stored, imported or drafted document every top-level section it is
 * missing (e.g. sections added after it was saved), using the built-in content.
 * Without this, schema defaults would turn a missing section into an empty one.
 */
export function fillMissingSections(raw: unknown): unknown {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return raw;
  const filled: Record<string, unknown> = { ...(raw as Record<string, unknown>) };
  for (const [k, v] of Object.entries(DEFAULT_CONTENT)) if (!(k in filled)) filled[k] = v;
  return filled;
}
