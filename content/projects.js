/* ============================================================
   PROJECTS  -  every case study lives here (ONE place).
   This drives the homepage folders, the folder hover-notes,
   the native project intro/metadata block on each case-study
<<<<<<< HEAD
   page, and the per-page SEO.
=======
   page (shown ABOVE the Behance embed), and the per-page SEO.
>>>>>>> 914100c1b57d65a453d8abc78e4a2ec9662653c9

   To ADD a project:      copy a whole { ... } block, paste it,
                          and change the values. Give it a new
                          "slug" (lowercase, no spaces).
   To REORDER:            move a { ... } block up or down. This
                          also changes the Previous/Next order.
   To CHANGE the homepage folders: edit the FEATURED list at the
                          bottom (three slugs, left to right).

   Fields:
     slug         short id, used in the web address (no spaces)
     title        project name
     tag          tiny label on the homepage folder (e.g. "Solo")
     discipline   compact visual label, e.g. "UX Research · Interaction · Visual · Build"
     year         timeline, e.g. "2025" or "2025 · 2026" (leave "" to hide)
     descriptor   one short line (5-6 words) used as the folder hover-note,
                  the line under the case-study title, and the SEO description seed
     overview     one paragraph: what the project is
     contribution one paragraph: what YOU did on it
     role         your role(s), shown on the case-study page
     status       e.g. "Shipped", "Prototype", "Shipped / Handed Off"
     team         (optional) e.g. "Solo" or "Collaborative". Omit/"" and the line hides
     methods      capabilities applied, "·"-separated (leave "" to hide)
     tools        tools used, "·"-separated (leave "" to hide; do NOT invent tools)
     thumbnail    homepage folder look: "a", "b", or "c"
     eyebrow      small label above the title, e.g. "Case Study 01"
     behance      link to the full project (or "#")
     summary      longer lead line under the title (legacy; overview is preferred)
     images       the case study, top to bottom: a list of
                  {src:"images/<project>/xx.jpg", alt:"accurate description"}
     prototype    one embed placed inside the stack:
                    type  "figma" | "html" | "placeholder"
                    url   your figma share link, or a path
                    at    show it AFTER this many images
                    label the little caption on the embed bar
   ============================================================ */
window.PROJECTS = [
  {
    slug: "respectly",
    seoTitle: "Respectly · Women's Safety Web App · Aashika Vinod",
    seoDesc: "Case study: a web app that trains men to spot discomfort and step in. Built solo from research to code, piloted with 61 men, Best Student Design at IndiaHCI 2026.",
    hero: {"kicker": "Case study 01", "glance": {"logo": {"src": "images/respectly/pn/p01-logo", "alt": "Respectly"}, "art": {"src": "images/respectly/pn/p02-scene", "alt": "Pencil illustration of young people walking and talking on a city street, with teal watercolour trees."}, "label": "At a glance", "links": [{"label": "Try the live app", "href": "https://respectly.vercel.app/", "ext": true}, {"label": "Case study PDF", "href": "case-studies/Aashika-Vinod-Respectly-Case-Study.pdf", "download": true}], "video": {"src": "videos/respectly-mvp-walkthrough.mp4", "poster": "videos/respectly-mvp-walkthrough-poster.jpg", "alt": "Walkthrough of the Respectly app showing its main screens"}, "summary": "Helping men notice what women navigate every day.", "facts": ["Product designer", "Solo project", "Sep 2025 - Dec 2026"], "band": {"title": "After a 7-day pilot with 61 men", "stats": [{"v": "36% → 89%", "l": "felt confident spotting discomfort", "viz": {"t": "ba", "a": 36, "b": 89}}, {"v": "27% → 86%", "l": "felt confident helping", "viz": {"t": "ba", "a": 27, "b": 86}}, {"v": "72%", "l": "finished all 7 days", "viz": {"t": "ring", "v": 72}}], "note": "Self-reported, before vs after. 44 men finished. p < 0.001."}, "points": [{"k": "Problem", "ico": "eye", "h": "Men miss the signs.", "v": "88% of women surveyed had faced harassment. Most men didn't know how to help."}, {"k": "Solution", "ico": "spark", "h": "Practice through real scenes.", "v": "Short everyday moments, seen from both sides."}, {"k": "My role", "ico": "person", "h": "Everything, solo.", "v": "Research, design and the build, coded with AI."}], "sub": "A behaviour-change app I researched, designed and built. In a 7-day pilot, men's confidence to help more than tripled."}},
    curate: [{"id": "problem", "nav": "Problem", "title": "", "lede": "", "main": ["images/respectly/12-insight-extraction-and-reframing-the-problem.jpg"], "mores": [{"s": "Why this problem matters", "t": "The everyday moments behind it", "items": ["images/respectly/03-why-this-problem-matters.jpg"]}, {"s": "Exploring the problem space", "t": "Where interventions exist, and my first assumptions", "items": ["images/respectly/04-problem-space-explorations.jpg", "images/respectly/05-initial-hypotheses.jpg"]}]}, {"id": "research", "nav": "Research", "title": "", "lede": "", "main": [{"src": "images/respectly/07-primary-research.jpg", "fold": 0.6}], "mores": [{"s": "Secondary research", "t": "60+ sources", "items": ["images/respectly/06-secondary-research.jpg"]}, {"s": "Synthesis", "t": "Research wall and affinity map", "items": ["images/respectly/08-research-wall.jpg", "images/respectly/09-affinity-map-synthesis.jpg"]}]}, {"id": "concept", "nav": "Concept", "title": "", "lede": "", "main": ["images/respectly/18-concept-development.jpg"], "mores": [{"s": "The final concept", "t": "Why this direction", "items": ["images/respectly/15-final-concept-justification.jpg"]}, {"s": "How might we and ideation", "t": "Opportunity areas, Crazy 8s and the concepts I explored", "items": ["images/respectly/13-hmw.jpg", "images/respectly/14-ideations.jpg"]}, {"s": "Competitors and strategy", "t": "The landscape, and the product strategy", "items": ["images/respectly/16-competitor-ladscape.jpg", "images/respectly/17-product-strategy.jpg"]}]}, {"id": "try", "nav": "Try it", "title": "", "lede": "", "main": [{"device": {"label": "The real app", "title": "Try Respectly", "line": "Use the real app right here. Pick an activity, or open the full 7-day pilot. Nothing here touches real learner data.", "open": {"label": "Open the live app", "href": "https://respectly.vercel.app/"}, "tabs": [{"n": "Their side", "t": "One Metro moment, two readings", "src": "play/respectly/embed.html?a=demo-layers-pov"}, {"n": "Look closely", "t": "Find what needs a second look", "src": "play/respectly/embed.html?a=demo-study-discover"}, {"n": "Swipe it", "t": "A glance, or something more?", "src": "play/respectly/embed.html?a=demo-d002-03"}, {"n": "Facts or guesses?", "t": "What you know, and what you assume", "src": "play/respectly/embed.html?a=demo-sort"}, {"n": "The full pilot app", "t": "Home, lessons, POV and your journey", "src": "play/respectly/pilot.html", "app": true}]}}], "mores": [{"s": "Information architecture, design system and brand", "t": "How the app is structured and styled", "items": ["images/respectly/19-ia.jpg", "images/respectly/20-design-system.jpg", "images/respectly/21-branding.jpg"]}]}, {"id": "ai", "nav": "Built with AI", "title": "", "lede": "", "main": ["images/respectly/22-code-and-technical-build.jpg"]}, {"id": "testing", "nav": "Testing", "title": "", "lede": "", "main": [{"src": "images/respectly/23-usability-testing.jpg", "fold": 0.36}]}, {"id": "results", "nav": "Results", "title": "", "lede": "", "main": ["images/respectly/25-pilot-results.png"]}, {"id": "reflection", "nav": "Reflection", "title": "", "lede": "", "main": ["images/respectly/26-reflection.jpg"]}],
    pdf: { src: "case-studies/Aashika-Vinod-Respectly-Case-Study.pdf", size: "3.3 MB" },
    short: [
      {k:"What it is", v:"A 100-day gamified learning app for young men: short scenario lessons, a perspective switch that shows both sides of the same moment, and progress tracking."},
      {k:"Why it matters", v:"Most women's safety products act after harm. Respectly works earlier, on the everyday behaviour that comes first. In my research, 88% of women had been harassed and 67% of men didn't know how to step in."},
      {k:"What I did", v:"Solo, end to end: UX research (63 surveys, 15 interviews), product strategy, UX and UI design, and a working web app I built with Claude."},
      {k:"What happened", v:"In a 7-day field pilot with 61 men, confidence knowing how to help rose from 27% to 86% (p < 0.001). It won Best Student Design at IndiaHCI 2026."}
    ],
    folderNote: "Helping men notice what women navigate every day.",
    folderMeta: "Product design \u00b7 UX research \u00b7 Front-end build<br>2025 \u00b7 2026",
    title: "Respectly",
<<<<<<< HEAD
    tag: "Shipped",
    discipline: "UX Research · Interaction · Visual · Build",
    year: "2025 · 2026",
    descriptor: "A gamified learning app that teaches young men to notice when a woman is uncomfortable, and what to do about it.",
    overview: "Respectly is a gamified learning platform that helps men notice and change the everyday behaviour that shapes women's safety. It started as a 7-day pilot and is now a 100-day journey, built to roll out in schools, universities and organisations.",
    contribution: "I built it on my own, end to end: research, product strategy, gamified learning design, interaction and visual design, illustration, branding, front-end development, usability testing and a 61-person field pilot.",
    role: "Product Designer · UX Researcher · UX Engineer",
    status: "Shipped",
    team: "Solo",
    methods: "UX Research \u00b7 Gamification \u00b7 Behaviour Design \u00b7 Information Architecture \u00b7 Interaction Design \u00b7 Usability Testing \u00b7 Field Pilot",
=======
    tag: "Solo",
    discipline: "UX Research · Interaction · Visual · Build",
    year: "2025 · 2026",
    descriptor: "Building everyday awareness through respectful interactions",
    overview: "Respectly is a mobile learning platform that helps young men build empathy, awareness, and respectful relationship skills through reflection and real-world practice.",
    contribution: "I led the project end to end across UX research, product strategy, interaction design, visual design, branding, prototyping, usability testing, and front-end development.",
    role: "Product Designer · UX Researcher · UX Engineer",
    status: "Shipped",
    team: "Solo",
    methods: "UX Research · User Research · Accessibility · Information Architecture · Interaction Design · Usability Testing · Prototyping",
>>>>>>> 914100c1b57d65a453d8abc78e4a2ec9662653c9
    tools: "Figma · Adobe Illustrator · HTML/CSS/JavaScript",
    thumbnail: "a",
    eyebrow: "Case Study 01",
    behance: "https://www.behance.net/aashikav2",
<<<<<<< HEAD
    summary: "A gamified learning platform that helps men notice and change the everyday behaviour that shapes women's safety. I researched, designed, illustrated and built it alone, proved it in a 7-day field pilot with 61 men, and grew it into a 100-day journey. It won the Best Student Design Award at IndiaHCI 2026.",
    images: [
      {src:"images/respectly/01-cover-page.jpg", cap:"Cover", alt:"Respectly cover: a gamified learning platform on men's everyday behaviour and women's safety"},
      {src:"images/respectly/02-metadata.jpg", cap:"Project overview", alt:"Respectly project metadata and overview"},
      {src:"images/respectly/03-why-this-problem-matters.jpg", cap:"Why this problem matters", alt:"Why the problem Respectly addresses matters"},
      {src:"images/respectly/04-problem-space-explorations.jpg", cap:"Problem space explorations", alt:"Problem space explorations for Respectly"},
      {src:"images/respectly/05-initial-hypotheses.jpg", cap:"Initial hypotheses", alt:"Initial hypotheses for Respectly"},
      {src:"images/respectly/06-secondary-research.jpg", cap:"Secondary research", alt:"Secondary research for Respectly"},
      {src:"images/respectly/07-primary-research.jpg", cap:"Primary research", alt:"Primary research for Respectly"},
      {src:"images/respectly/08-research-wall.jpg", cap:"Research wall", alt:"Research wall of findings for Respectly"},
      {src:"images/respectly/09-affinity-map-synthesis.jpg", cap:"Affinity mapping", alt:"Affinity map synthesis of Respectly research"},
      {src:"images/respectly/10-personas.jpg", cap:"Personas", alt:"User personas for Respectly"},
      {src:"images/respectly/11-empathy-maps.jpg", cap:"Empathy maps", alt:"Empathy maps for Respectly users"},
      {src:"images/respectly/12-insight-extraction-and-reframing-the-problem.jpg", cap:"Reframing the problem", alt:"Insight extraction and problem reframing for Respectly"},
      {src:"images/respectly/13-hmw.jpg", cap:"How might we", alt:"How Might We questions framing the Respectly design direction"},
      {src:"images/respectly/14-ideations.jpg", cap:"Ideation", alt:"Ideation sketches for Respectly"},
      {src:"images/respectly/15-final-concept-justification.jpg", cap:"Final concept", alt:"Final concept and justification for Respectly"},
      {src:"images/respectly/16-competitor-ladscape.jpg", cap:"Competitor landscape", alt:"Competitor landscape for Respectly"},
      {src:"images/respectly/17-product-strategy.jpg", cap:"Product strategy", alt:"Product strategy for Respectly"},
      {src:"images/respectly/18-concept-development.jpg", cap:"Concept development", alt:"Concept development for Respectly"},
      {src:"images/respectly/19-ia.jpg", cap:"Information architecture", alt:"Respectly information architecture showing the structure of the mobile learning experience"},
      {src:"images/respectly/20-design-system.jpg", cap:"Design system", alt:"Respectly design system showing typography, colour, components, and interface patterns"},
      {src:"images/respectly/21-branding.jpg", cap:"Branding and visual design", alt:"Respectly branding and visual identity"},
      {src:"images/respectly/22-code-and-technical-build.jpg", cap:"Code and technical build", alt:"Respectly front-end code and technical build"},
      {src:"images/respectly/23-usability-testing.jpg", cap:"Usability testing", alt:"Usability testing of the Respectly prototype"},
      {type:"video", src:"videos/respectly-mvp-walkthrough.mp4", poster:"videos/respectly-mvp-walkthrough-poster.jpg", kind:"walkthrough", alt:"Walkthrough of the Respectly app showing its main screens"},
      {src:"images/respectly/24-live-app-qr.png", cap:"Live app", alt:"Scan the QR code to open the live Respectly web app; sign in with a test username and any temporary password, no personal details needed"},
      {src:"images/respectly/25-pilot-results.png", cap:"Pilot results", alt:"Seven-day field pilot with 61 participants: 44 of 61 (72 percent) completed all seven days; confidence noticing her discomfort rose from 36 to 89 percent and knowing how to help from 27 to 86 percent; 70 percent did the optional Day 8"},
      {src:"images/respectly/26-reflection.jpg", cap:"Reflection", alt:"Project reflection and outcomes for Respectly"}
    ],
    prototype: { type:"html", url:"https://aashikavinod.github.io/Respectly", label:"Respectly · live prototype", at:25 },
    metrics: [
      {v:"2.5\u00d7", l:"as many men felt confident spotting when a woman is uncomfortable (36% to 89%)"},
      {v:"3.2\u00d7", l:"as many felt confident knowing how to help (27% to 86%)"},
      {v:"72%", l:"finished the full 7-day pilot (44 of 61 men)"},
      {v:"70%", l:"of finishers chose to keep going with an optional extra day"}
    ],
    metricsNote: "7-day field pilot with 61 men, before vs after. Self-reported; both confidence gains are significant (Fisher's exact test, p < 0.001). The pilot has since grown into the full 100-day journey.",
=======
    summary: "A mobile learning platform that helps young men build empathy and respectful relationship skills through reflection and real-world practice. I designed, illustrated, and engineered it end to end, on the belief that the smallest everyday moments leave the biggest impact.",
    images: [
      {src:"images/respectly/01-cover-page.jpg", alt:"Respectly cover, a mobile learning platform focused on empathy and respectful relationships"},
      {type:"video", src:"videos/respectly-teaser.mp4", poster:"videos/respectly-teaser-poster.jpg", kind:"teaser", alt:"Respectly teaser film"},
      {src:"images/respectly/02-metadata.jpg", alt:"Respectly project metadata and overview"},
      {src:"images/respectly/03-why-this-problem-matters.jpg", alt:"Why the problem Respectly addresses matters"},
      {src:"images/respectly/04-problem-space-explorations.jpg", alt:"Problem space explorations for Respectly"},
      {src:"images/respectly/05-initial-hypotheses.jpg", alt:"Initial hypotheses for Respectly"},
      {src:"images/respectly/06-secondary-research.jpg", alt:"Secondary research for Respectly"},
      {src:"images/respectly/07-primary-research.jpg", alt:"Primary research for Respectly"},
      {src:"images/respectly/08-research-wall.jpg", alt:"Research wall of findings for Respectly"},
      {src:"images/respectly/09-affinity-map-synthesis.jpg", alt:"Affinity map synthesis of Respectly research"},
      {src:"images/respectly/10-personas.jpg", alt:"User personas for Respectly"},
      {src:"images/respectly/11-empathy-maps.jpg", alt:"Empathy maps for Respectly users"},
      {src:"images/respectly/12-insight-extraction-and-reframing-the-problem.jpg", alt:"Insight extraction and problem reframing for Respectly"},
      {src:"images/respectly/13-hmw.jpg", alt:"How Might We questions framing the Respectly design direction"},
      {src:"images/respectly/14-ideations.jpg", alt:"Ideation sketches for Respectly"},
      {src:"images/respectly/15-final-concept-justification.jpg", alt:"Final concept and justification for Respectly"},
      {src:"images/respectly/16-competitor-ladscape.jpg", alt:"Competitor landscape for Respectly"},
      {src:"images/respectly/17-product-strategy.jpg", alt:"Product strategy for Respectly"},
      {src:"images/respectly/18-concept-development.jpg", alt:"Concept development for Respectly"},
      {src:"images/respectly/19-ia.jpg", alt:"Respectly information architecture showing the structure of the mobile learning experience"},
      {src:"images/respectly/20-design-system.jpg", alt:"Respectly design system showing typography, colour, components, and interface patterns"},
      {src:"images/respectly/21-branding.jpg", alt:"Respectly branding and visual identity"},
      {src:"images/respectly/22-code-and-technical-build.jpg", alt:"Respectly front-end code and technical build"},
      {src:"images/respectly/23-usability-testing.jpg", alt:"Usability testing of the Respectly prototype"},
      {type:"video", src:"videos/respectly-mvp-walkthrough.mp4", poster:"videos/respectly-mvp-walkthrough-poster.jpg", kind:"walkthrough", alt:"Walkthrough of the Respectly app showing its main screens"},
      {src:"images/respectly/24-live-app-qr.png", alt:"Scan the QR code to open the live Respectly web app; sign in with a test username and any temporary password, no personal details needed"},
      {src:"images/respectly/25-pilot-results.png", alt:"Seven-day field pilot with 61 participants: 44 of 61 (72 percent) completed all seven days; confidence noticing her discomfort rose from 36 to 89 percent and knowing how to help from 27 to 86 percent; 70 percent did the optional Day 8"},
      {src:"images/respectly/26-reflection.jpg", alt:"Project reflection and outcomes for Respectly"}
    ],
    prototype: { type:"html", url:"https://aashikavinod.github.io/Respectly", label:"Respectly · live prototype", at:25 },
>>>>>>> 914100c1b57d65a453d8abc78e4a2ec9662653c9
    award: {
      logo:"images/respectly/indiahci-logo-white.png",
      kicker:"Student Design Consortium · IndiaHCI 2026",
      title:"Best Student Design Award",
      highlights:["7 finalist teams","Up against Masters teams from the IITs & NID","A record year for submissions"],
      photos:[
<<<<<<< HEAD
        {src:"images/respectly/27-sdc-presentation.jpg", cap:"IndiaHCI presentation", alt:"Aashika Vinod presenting Respectly on stage at the IndiaHCI 2026 Student Design Consortium"},
        {src:"images/respectly/28-sdc-poster.jpg", cap:"IndiaHCI poster", alt:"Aashika Vinod with the Respectly research poster, laptop, and live app at the IndiaHCI 2026 Student Design Consortium"}
=======
        {src:"images/respectly/27-sdc-presentation.jpg", alt:"Aashika Vinod presenting Respectly on stage at the IndiaHCI 2026 Student Design Consortium"},
        {src:"images/respectly/28-sdc-poster.jpg", alt:"Aashika Vinod with the Respectly research poster, laptop, and live app at the IndiaHCI 2026 Student Design Consortium"}
>>>>>>> 914100c1b57d65a453d8abc78e4a2ec9662653c9
      ]
    }
  },
  {
    /* 3BHUVAN  -  designed + handed off (NOT coded by Aashika).
       A real-world product taken from problem exploration through a
       developer-ready handoff. Keep this NDA-safe: no confidential
       detail, and do NOT claim it was built/developed by Aashika. */
    slug: "3bhuvan",
<<<<<<< HEAD
    seoTitle: "3Bhuvan · Enterprise Temple SaaS · Aashika Vinod",
    seoDesc: "Case study: restructuring an 18-module temple operations SaaS into 7 sections as its only designer for most of the build. Structure and decisions in full, screens under NDA.",
    hero: {"kicker": "Case study 02", "theme": "bx-page", "glance": {"cls": "pn-b", "word": "<span class=\"rg-word\"><b class=\"rg-3\">3</b>Bhuvan</span>", "art": {"src": "images/3bhuvan/pn/b01-art", "alt": "Illustration: a laptop showing the 3Bhuvan dashboard in front of a temple tower"}, "label": "At a glance", "links": [{"label": "See the live website", "href": "https://3bhuvan.com", "ext": true}, {"label": "Case study PDF", "href": "case-studies/Aashika-Vinod-3Bhuvan-Case-Study.pdf", "download": true}], "summary": "Giving a sprawling temple platform a clear structure.", "facts": ["UI/UX and visual designer", "Intern, then part-time", "8-9 months", "Under NDA"], "band": {"title": "What I delivered", "stats": [{"v": "18 → 7", "l": "modules regrouped into sections", "viz": {"t": "group", "a": 18, "b": 7}}, {"v": "62", "l": "frames designed"}, {"v": "10M+", "l": "devotees on the platform", "s": "Company figure"}]}, "points": [{"k": "Problem", "ico": "eye", "h": "No structure.", "v": "72 planned features in 18 modules, with no priority."}, {"k": "Solution", "ico": "spark", "h": "7 clear sections.", "v": "Every feature got a clear place."}, {"k": "My role", "ico": "person", "h": "Main designer.", "v": "Structure, flows, UI and handoff, for most of the build."}], "sub": "Software temples use for operations, donations and devotees. As its main designer, I shaped 72 features into 7 clear sections."}},
    curate: [{"id": "challenge", "nav": "Challenge", "title": "", "lede": "", "main": ["images/3bhuvan/3b-04.jpg"], "mores": [{"s": "Research and discovery", "t": "What temples were already using", "items": ["images/3bhuvan/3b-05.jpg"]}, {"s": "What 3Bhuvan is", "t": "Five areas, from temple operations to a branded app", "items": ["images/3bhuvan/3b-03.jpg"]}]}, {"id": "structure", "nav": "Structure", "title": "", "lede": "", "main": ["images/3bhuvan/3b-06.jpg"]}, {"id": "decisions", "nav": "Decisions", "title": "", "lede": "", "main": ["images/3bhuvan/3b-08.jpg"], "mores": [{"s": "Wireframes", "t": "Greyscale screens reviewed before any UI", "items": ["images/3bhuvan/3b-07.jpg"]}, {"s": "Design system", "t": "Colour, type, spacing and components", "items": ["images/3bhuvan/3b-09.jpg"]}]}, {"id": "product", "nav": "Product", "title": "", "lede": "", "main": [{"src": "images/3bhuvan/3b-10.jpg", "fold": 0.36}], "mores": [{"s": "Handoff", "t": "What I handed to the dev team", "items": ["images/3bhuvan/3b-11.jpg"]}]}, {"id": "beyond", "nav": "Beyond", "title": "", "lede": "", "main": [{"src": "images/3bhuvan/3b-13.jpg", "fold": 0.45}], "mores": [{"s": "The website", "t": "Who did what, and the full disclosure", "items": ["images/3bhuvan/3b-12.jpg"]}]}, {"id": "impact", "nav": "Impact", "title": "", "lede": "", "main": ["images/3bhuvan/3b-14.jpg"]}, {"id": "reflection", "nav": "Reflection", "title": "", "lede": "", "main": ["images/3bhuvan/3b-15.jpg"]}],
    pdf: { src: "case-studies/Aashika-Vinod-3Bhuvan-Case-Study.pdf", size: "3.0 MB" },
    short: [
      {k:"What it is", v:"AgroZone Technology's B2B platform for temple operations. The company reports 360+ temples and 10M+ devotees on it."},
      {k:"The hard part", v:"72 features across 18 modules, sold in plans of 6, 14 or 18, used by seven different roles. One navigation had to work for all of them."},
      {k:"What I did", v:"As the only designer for most of the 8 to 9 month build, I restructured 18 modules into 7 sections and designed the flows, UI and design system across 62 frames, then handed it to the dev team."},
      {k:"The constraints", v:"No budget for user research or testing, an inherited design system far smaller than the plan, and an NDA. Every decision had to hold up on reasoning alone."}
    ],
    folderNote: "Giving a sprawling temple platform a clear structure.",
    folderMeta: "Enterprise SaaS \u00b7 Information architecture \u00b7 Design system<br>2025 \u00b7 2026",
    title: "3Bhuvan",
    tag: "Shipped",
    discipline: "UX Research · Product · UI",
    year: "2025 \u00b7 2026",
    descriptor: "Enterprise SaaS for running temples: bookings, donations, finance and devotee records in one system, across web, kiosk and mobile.",
    overview: "3Bhuvan is AgroZone Technology's enterprise SaaS for temple operations: bookings, donations, finance, devotee records and a branded mobile app. The company reports 360+ temples, 10M+ devotees and \u20b93.15 billion in transactions a year on the platform.",
    contribution: "I joined as an intern and was the only designer on the product for most of its 8 to 9 months: I restructured the IA, designed the flows, UI and design system, then handed it to the dev team, who refined it through the build while I stayed on as UX advisor. I also designed the website, brand and 50+ social posts.",
    role: "Product Designer \u00b7 UI/UX \u00b7 Visual Designer",
    status: "Shipped",
    team: "Only designer for most of the build, with a dev team",
    methods: "Information Architecture \u00b7 User Flows \u00b7 Design Systems \u00b7 Interaction Design \u00b7 UI Design \u00b7 Brand & Social",
    tools: "Figma \u00b7 Illustrator \u00b7 Photoshop \u00b7 Canva \u00b7 Notion",
=======
    title: "3Bhuvan",
    tag: "Shipped",
    discipline: "UX Research · Product · UI",
    year: "",
    descriptor: "Designing clearer experiences for real-world workflows",
    overview: "3Bhuvan is a real-world digital product focused on making complex workflows clearer and easier to navigate.",
    contribution: "I worked across UX research, product thinking, information architecture, interaction design, and UI design, taking the experience from problem exploration through a developer-ready handoff.",
    role: "UX Researcher · Product Designer",
    status: "Shipped / Handed Off",
    team: "Collaborative",
    methods: "UX Research · Information Architecture · User Flows · Interaction Design · UI Design · Prototyping",
    tools: "Figma",
>>>>>>> 914100c1b57d65a453d8abc78e4a2ec9662653c9
    thumbnail: "b",
    eyebrow: "Case Study 02",
    behance: "https://www.behance.net/aashikav2",
<<<<<<< HEAD
    summary: "AgroZone Technology's enterprise SaaS for temple operations, which the company reports is used by 360+ temples and 10M+ devotees. I was the only designer on it for most of the build, taking it from a long feature list to a full IA, design system and 62 designed screens before the dev team took it into build.",
    metrics: [
      {v:"360+", l:"temples run on the platform"},
      {v:"10M+", l:"devotees managed through it"},
      {v:"62", l:"product screens I designed, from research to handoff"},
      {v:"18\u21927", l:"modules I restructured into seven sections"}
    ],
    metricsNote: "Platform figures are reported by AgroZone Technology and not independently verified. Screen and module counts are my own work.",
    images: [
      {src:"images/3bhuvan/3b-01.jpg", cap:"Cover", alt:"Panel 1 of 15, cover. The 3Bhuvan logo in large type beside a pencil-sketch temple tower and a laptop showing the admin dashboard. Subtitle: enterprise SaaS platform for temple operations. Tags: product design, UX/UI, complex SaaS system. Three figures: 10M+ devotees managed on the platform (as reported by 3Bhuvan), 62 frames designed in the product, and 4 parts of the work, which are product, website, brand and social media."},
      {src:"images/3bhuvan/3b-02.jpg", cap:"My role and the team", alt:"Panel 2 of 15, my contribution, headed 'Where I fit in.' Aashika joined as an intern on the product UI, then moved to part-time, advising on UX through the build and taking on the brand and socials. Stats: 8 to 9 months, 62 frames, 4 disciplines. Roles: UI/UX and visual designer intern, then part-time with social media manager duties. A diagram puts Aashika at the centre, connected to the managing director (co-founder and main stakeholder), a design supervisor giving visual feedback, a previous designer whose few screens and small design system were picked up and expanded, HR acting as PM because there was no dedicated PM, a lead developer plus one or two developers who received the handoff, and the brand and website work. Tools: Figma, Illustrator, Photoshop, Canva, Notion, ChatGPT, Claude and HTML/CSS."},
      {src:"images/3bhuvan/3b-03.jpg", cap:"What 3Bhuvan is", alt:"Panel 3 of 15, 'So what is 3Bhuvan?' Tagline: sacred management for sacred spaces. A digital platform for temple operations, devotee services and the work behind them. An isometric pencil illustration of a temple complex labels five areas: 01 temple operations, 02 devotee and member services, 03 finance and donations, 04 smart management and security, 05 branded mobile app. A side list, 'also built around', names real-time dashboards, regional languages, 80G receipts and compliance, Tally integration, role-based access, and voice plus senior-friendly UI, as listed on 3bhuvan.com."},
      {src:"images/3bhuvan/3b-04.jpg", cap:"The starting point", alt:"Panel 4 of 15, 'I wasn't starting from a blank file.' 3Bhuvan already had a working product, a few screens and a long list of features planned for later, and nobody had worked out how it would all fit together. That part was Aashika's. Three columns: the brief (18 modules, 72 features, no priority order, and plans that unlock 6, 14 or 18 modules so the navigation has to flex), existing screens from the designer before Aashika (a few screens, mostly core areas, nothing linking them), and the existing system (colours, type and a handful of components, far smaller than what was planned)."},
      {src:"images/3bhuvan/3b-05.jpg", cap:"Research and discovery", alt:"Panel 5 of 15, research and discovery, 'First, I wanted to know what temples were already using.' Four parts. 01 the bigger picture: a line chart of domestic tourist visits in India, from 2,321.98 million in 2019 down to 610.22 million in 2020, then up to 2,509.63 million in 2023, which is 45 percent more than 2022 (Ministry of Tourism data). 02 the competitive landscape: a table comparing 3Bhuvan with 3ioSetu, Sopanam, ShlokERP, Templelinks and Devsthan across temple operations, seva and pooja booking, donations and finance, devotee records, regional languages and devotee mobile app, based on public listings. Takeaways: booking and donations are everywhere, and only a few cover both the temple office and the devotee's phone. 03 research notes on sticky notes, grouped into operations, money, people, accessibility, habits and questions. 04 three principles pushed in every product discussion: only add what a temple will use, get the everyday tasks right first, and make it work for everyone at the counter."},
      {src:"images/3bhuvan/3b-06.jpg", cap:"Structure", alt:"Panel 6 of 15, structure, 'Making room for everything, without it feeling crowded.' 01 a structure that grows: navigation toggles for five areas (temple operations, devotee services, finance and donations, smart management and security, mobile app) show a temple starting with donations only, adding more later, then having everything switched on. 02 who moves through it: seven roles named on 3Bhuvan's site, from temple admin and trust manager to front desk, bookings coordinator, temple committee, IT volunteer and devotees, each with what they need. 03 deciding what shows where: sliders for trade-offs on dashboard density, booking length and stock alerts, a three-layer diagram of what sits up front, one layer down and in its own place, surface settings merged into one page for web, mobile and kiosk, accounting sync split into settings, status and logs, and a few requests cut. By the numbers: 18 modules grouped into 7 sections, 3 surface controls now one page, 6 to 18 modules per plan with one navigation. An NDA note says internal IA and screens are not shown."},
      {src:"images/3bhuvan/3b-07.jpg", cap:"Wireframes", alt:"Panel 7 of 15, wireframes. Main screens worked out in greyscale and reviewed with stakeholders before visual design, which is where much of the prioritisation happened. A timeline runs from first thoughts to wireframes, stakeholder review and hi-fi UI, with five early ideas crossed out: every metric at equal weight, all insights at once, one long booking form, payment upfront, and a table-first inventory. Annotated wireframes show the dashboard (daily numbers up front, related information grouped, secondary insights lower), booking (choose the seva, enter devotee details, then pay) and inventory (alerts and low stock first, table below). A before and after summary: 7 first ideas changed before any UI, and 2 wireframes were carried straight into the final screens, the dashboard and booking."},
      {src:"images/3bhuvan/3b-08.jpg", cap:"Design decisions", alt:"Panel 8 of 15, design decisions: three problems from the research and how each changed a screen, shown with hand-drawn sketches. Booking form: one long form became three steps (seva and slot, details, pay), with payment shown only once the required details are in. Trade-off: more screens overall, with less on each. Roles and permissions: a role tag beside each person plus a preview of the product as that role would see it. Trade-off: one more control for admins to learn. Accounting sync: settings, sync status and logs separated, with each action placed beside the data it acts on. Trade-off: actions spread out instead of grouped in one toolbar. Each decision is tied to a usability principle such as progressive disclosure, recognition over recall, error prevention or visibility of system status. A note says these are hand-drawn process sketches, not the actual screens."},
      {src:"images/3bhuvan/3b-09.jpg", cap:"Design system", alt:"Panel 9 of 15, design system, shown with placeholder content. Colour styles: a primary orange (#F77A26), a pale cream background (#FFF7E7), surface, accent, border and default text colours, and success, warning, error and info colours. Typography: Poppins, from Heading 1 at 32px semibold down to 10px labels. Spacing and layout: an 8px grid, 16px padding, 24px between sections and 48px table rows. Components: dropdown, date picker, input field, checkboxes, tables with status tags and action icons, cards, a bar chart, a breakdown chart, pagination and filters. A note says the sample content is not real data."},
      {src:"images/3bhuvan/3b-10.jpg", cap:"Final screens", alt:"Panel 10 of 15, final screens. The final UI is blurred for the NDA, with a few small details left sharp where the UX work sits, each annotated. Admin dashboard: a search that says what you can search by, a row of quick actions for common tasks, today's total stamped with a time, the change shown right beside the total, and trends below the daily totals. Booking, choose a seva: the current section stays highlighted, and what is included, when and how much shows on every card. Booking, details and payment: seva details in their own section, full cost with tax shown before paying, and payment moved to the end. A sticky note flags a Net Banking field mislabelled 'Card Number' that Aashika would fix now. Media centre: access written in plain words, a word and a colour instead of colour alone, scheduled updates with a custom message, and rows that only offer Edit so there is no one-click delete. Tally ledger sync: failures counted over seven days, test first and recover after, and clear notes on what failed. Constraint notes say it was built on the existing design system and syncs with Tally instead of replacing it."},
      {src:"images/3bhuvan/3b-11.jpg", cap:"Handoff", alt:"Panel 11 of 15, 'Handing over to the dev team.' A flow runs from the feature list to wireframes, the design system and the final screens (62 frames designed), then a handoff line. After the handoff, the dev team (a lead developer and one or two developers) built the product, while Aashika stayed on as a UX advisor during the build, alongside website, brand and social media work. Handed over: the final screens and the design system they are built on. An NDA note says internal implementation details and development discussions are not shown."},
      {src:"images/3bhuvan/3b-12.jpg", cap:"The website", alt:"Panel 12 of 15, 'I designed the website.' Aashika made a mid-fidelity design of the 3Bhuvan website and handed it to the dev team, who built most of it and changed the design throughout, so these screenshots show the live site as they made it, not Aashika's design. Annotated screenshots cover the home page (a Book a Demo button in the nav on every page, one message with two actions), pricing (three plans with features named and prices reading 'Custom', every plan ending in Request Quote), the contact page (four things a demo covers, then seven fields and one button), the about page (Trust as a pillar, echoing the research finding on financial transparency) and the FAQs (questions sorted into three groups). Sticky notes explain who did what, and the constraint of showing enough features to explain the product without giving competitors a blueprint. A disclosure says the site belongs to AgroZone Technology Pvt. Ltd., what is shown is their version, and the text, figures and claims are the company's own, captured November 2026."},
      {src:"images/3bhuvan/3b-13.jpg", cap:"Brand and social", alt:"Panel 13 of 15, brand and social, 'I also built the visual side of 3Bhuvan.' Aashika designed the logo and made the social media posts from a content calendar. The mark: a gold numeral 3, an orange serif wordmark, a diya with a pink flame, a faded temple behind the type and one brown stroke wrapping the wordmark. The name reads as Tribhuvan, Sanskrit for the three worlds. Brand notes: it had to feel at home in a temple before it could sell as software, trustees and administrators are often cautious with new technology, simplicity is the promise, and the voice is warm enough for devotees and exact enough for an accounts team. Colour (gold, orange, brown, pink and cream, with usage measured across 14 posts) and type (Archivo Black for headlines, Poppins for body) follow. Process: over 50 posts built from four reusable templates (checklist, icon row, hero visual, visual and list) inside a fixed frame, then a grid showing a selection of the Instagram feed. A note says product claims and contact details in the posts belong to the company."},
      {src:"images/3bhuvan/3b-14.jpg", cap:"Reported figures", alt:"Panel 14 of 15, 'Where 3Bhuvan is now,' labelled as reported by 3Bhuvan and not independently verified. Around a pencil-sketch temple: 10M+ devotees managed, 20M+ rituals and donations booked, 100K+ livestream views, 360+ temples digitised, 3.15 billion rupees (₹3.15B+) in transactions a year, and 9,000+ hours saved a year. A disclosure says the figures were reported by AgroZone Technology Pvt Ltd for the 3Bhuvan platform, are not independently verified, and are not a measure of Aashika's design work."},
      {src:"images/3bhuvan/3b-15.jpg", cap:"Reflection", alt:"Panel 15 of 15, 'Reflection.' Four notes. Ownership: Aashika was trusted with far more than expected as an intern, and for everything between the first designer's small start and the devs taking over, was the only one working in the Figma file. The team: working with the stakeholders and the devs taught the most. The constraint: there was no budget for user research or testing, so decisions were made from what the team knew and never tested with real users. Next time: test with users, even informally, and pull the devs in earlier while changes are still cheap. A sketched temple skyline fills the bottom of the panel."}
    ],
=======
    summary: "3Bhuvan is a real-world product focused on making complex workflows clearer and easier to navigate. I took the experience from problem exploration through a developer-ready handoff.",
    images: [],
>>>>>>> 914100c1b57d65a453d8abc78e4a2ec9662653c9
    prototype: null
  },
  {
    slug: "unmapped",
    seoTitle: "Unmapped · XR Travel Concept · Aashika Vinod",
    seoDesc: "Case study: XR glasses and a companion phone app for exploring a city without looking down. Ten interaction states, designed in a one-month team project.",
    hero: {"kicker": "Case study 03", "theme": "ux-page", "glance": {"cls": "pn-u", "word": "<span class=\"rg-word\">Unmapped</span>", "art": {"src": "images/unmapped/pn/u01-art", "alt": "Illustration: XR glasses in front of a phone showing the Unmapped app"}, "label": "At a glance", "links": [{"label": "Try the XR prototype", "href": "#proto-1"}, {"label": "Case study PDF", "href": "case-studies/Aashika-Vinod-Unmapped-Case-Study.pdf", "download": true}], "summary": "Exploring a new city without staring at your phone.", "facts": ["XR and UX designer", "Team of 3", "1 month", "Concept"], "band": {"title": "What we made", "stats": [{"v": "10", "l": "steps in the glasses flow", "viz": {"t": "steps", "n": 10}}, {"v": "7", "l": "categories for every feature", "viz": {"t": "dots", "n": 7}}, {"v": "2", "l": "devices: phone and glasses"}]}, "points": [{"k": "Problem", "ico": "eye", "h": "Eyes stuck on phones.", "v": "Travellers juggle apps for plans, maps and saved places."}, {"k": "Solution", "ico": "spark", "h": "Directions in your view.", "v": "The glasses show the way and nearby places, so your eyes stay up."}, {"k": "My role", "ico": "person", "h": "I designed the glasses.", "v": "What you see, how you move through it, and how it all fits together."}], "sub": "A phone-and-smart-glasses travel concept. I designed the glasses experience, from voice destination to saved memory."}},
    curate: [{"id": "problem", "nav": "Problem", "title": "", "lede": "", "main": ["images/unmapped/04.jpg"], "mores": [{"s": "Process", "t": "How the month was spent", "items": ["images/unmapped/03.jpg"]}, {"s": "Interviews, persona and journey map", "t": "What travellers told us", "items": ["images/unmapped/05.jpg", "images/unmapped/06.jpg", "images/unmapped/07.jpg"]}]}, {"id": "structure", "nav": "Structure", "title": "", "lede": "", "main": ["images/unmapped/08.jpg"], "mores": [{"s": "Card sorting, IA and sitemap", "t": "Every feature, and where it lives", "items": ["images/unmapped/09.jpg", "images/unmapped/10.jpg", "images/unmapped/11.jpg"]}]}, {"id": "xr", "nav": "XR experience", "title": "", "lede": "", "main": [{"src": "images/unmapped/15.jpg", "fold": 0.3}, {"proto": 1}], "mores": [{"s": "XR screens in context", "t": "The overlays over real streets", "items": ["images/unmapped/16.jpg"]}]}, {"id": "app", "nav": "Phone app", "title": "", "lede": "", "main": [], "mores": [{"s": "The phone app, designed by Angela Pearl Bunga and Ipshita Mishra", "t": "Low-fi screens, app UI and the clickable prototype", "items": ["images/unmapped/12.jpg", "images/unmapped/13.jpg", {"proto": 0}, "images/unmapped/14.jpg"]}]}, {"id": "reflection", "nav": "Reflection", "title": "", "lede": "", "main": ["images/unmapped/17.jpg"]}],
    pdf: { src: "case-studies/Aashika-Vinod-Unmapped-Case-Study.pdf", size: "3.6 MB" },
    short: [
      {k:"What it is", v:"A phone app for planning and XR glasses for getting around, with directions, cultural trails and side quests shown in view instead of on a screen."},
      {k:"Why", v:"Travellers we interviewed described rigid itineraries, too much planning, and spending a new city looking down at their phone."},
      {k:"What I did", v:"XR and UX design in a team of three: the wearable interface, its ten-state interaction flow, and the information architecture for both devices, built with LATCH and card sorting."},
      {k:"The limits", v:"One month, my first XR project, and no way to test the glasses in the real world."}
    ],
    folderNote: "Exploring a new city without staring at your phone.",
    folderMeta: "Spatial UX \u00b7 XR interaction \u00b7 10\u2011state prototype<br>2025",
    title: "Unmapped",
<<<<<<< HEAD
    tag: "Concept",
    discipline: "UX Research · Spatial UX · Interaction",
    year: "2025",
    descriptor: "A travel system split across two devices: a phone app for planning and XR glasses for exploring a city on foot.",
    overview: "Unmapped pairs a phone app for planning a trip with XR glasses for finding your way once you're there. It came out of interviews where travellers kept describing the same things: rigid itineraries, too much planning, and spending a new city looking down at a screen.",
    contribution: "I designed the XR side: the wearable interface, its interaction flows and the information architecture for the whole system. Two teammates designed the phone app, and we shared the research. It was my first time designing for XR, on a one-month timeline.",
    role: "XR & UX Designer",
=======
    tag: "XR lead",
    discipline: "UX Research · Spatial UX · Interaction",
    year: "2025",
    descriptor: "Exploring travel through spatial interaction",
    overview: "Unmapped explores how spatial computing can make travel discovery more contextual, interactive, and connected to place.",
    contribution: "I led the XR interaction direction and UX research, developing the spatial interaction model and exploring how location-based experiences could support discovery.",
    role: "XR Lead · UX Researcher",
>>>>>>> 914100c1b57d65a453d8abc78e4a2ec9662653c9
    status: "Prototype",
    team: "",
    methods: "UX Research · Spatial UX · Interaction Design · Prototyping",
    tools: "",
    thumbnail: "c",
    eyebrow: "Case Study 03",
    behance: "https://www.behance.net/aashikav2",
    summary: "A hybrid travel companion that pairs mobile trip planning with real-time XR guidance, so exploring a new city feels hands-free and alive. I led the XR interaction and ran the UX research behind it, turning cultural trails and quests into a way to find the places maps leave out.",
<<<<<<< HEAD
    metrics: [
      {v:"1", l:"month to design the full mobile and XR system"},
      {v:"2", l:"devices, a phone app and an XR wearable"},
      {v:"7", l:"IA categories from LATCH analysis and card sorting"},
      {v:"3", l:"designers, with Aashika leading XR and UX"}
    ],
    metricsNote: "Project scope, not outcome data. Real-world XR usability testing was out of scope.",
    images: [
      {src:"images/unmapped/01.jpg", cap:"Cover", alt:"Unmapped case study panel 1: Cover"},
      {src:"images/unmapped/02.jpg", cap:"Project overview and roles", alt:"Unmapped case study panel 2: Project overview and roles"},
      {src:"images/unmapped/03.jpg", cap:"Process", alt:"Unmapped case study panel 3: Process"},
      {src:"images/unmapped/04.jpg", cap:"Discover", alt:"Unmapped case study panel 4: Discover"},
      {src:"images/unmapped/05.jpg", cap:"Interviews", alt:"Unmapped case study panel 5: Interviews"},
      {src:"images/unmapped/06.jpg", cap:"Persona", alt:"Unmapped case study panel 6: Persona"},
      {src:"images/unmapped/07.jpg", cap:"Journey map", alt:"Unmapped case study panel 7: Journey map"},
      {src:"images/unmapped/08.jpg", cap:"Problem statement and LATCH", alt:"Unmapped case study panel 8: Problem statement and LATCH"},
      {src:"images/unmapped/09.jpg", cap:"Card sorting", alt:"Unmapped case study panel 9: Card sorting"},
      {src:"images/unmapped/10.jpg", cap:"Information architecture", alt:"Unmapped case study panel 10: Information architecture"},
      {src:"images/unmapped/11.jpg", cap:"Sitemap", alt:"Unmapped case study panel 11: Sitemap"},
      {src:"images/unmapped/12.jpg", cap:"Low-fi screens", alt:"Unmapped case study panel 12: Low-fi screens"},
      {src:"images/unmapped/13.jpg", cap:"App UI", alt:"Unmapped case study panel 13: App UI"},
      {src:"images/unmapped/14.jpg", cap:"App screens", alt:"Unmapped case study panel 14: App screens"},
      {src:"images/unmapped/15.jpg", cap:"XR navigation flow", alt:"Unmapped case study panel 15: XR navigation flow"},
      {src:"images/unmapped/16.jpg", cap:"XR screens in context", alt:"Unmapped case study panel 16: XR screens in context"},
      {src:"images/unmapped/17.jpg", cap:"Reflections and learnings", alt:"Unmapped case study panel 17: Reflections and learnings"}
    ],
    prototypes: [
      { type:"html", url:"https://embed.figma.com/proto/Fm3Az7Hmr54uDz0EyeineV/Unmapped-app?node-id=340-12547&p=f&viewport=639%2C295%2C0.08&scaling=scale-down&content-scaling=fixed&starting-point-node-id=340%3A12547&show-proto-sidebar=1&page-id=340%3A12370&embed-host=share", label:"Unmapped phone app \u00b7 Figma prototype", at:13 },
      { type:"html", url:"https://embed.figma.com/proto/Fm3Az7Hmr54uDz0EyeineV/Unmapped-app?node-id=301-3448&p=f&viewport=112%2C337%2C0.05&scaling=contain&content-scaling=fixed&page-id=301%3A3411&embed-host=share", label:"Unmapped XR wearable \u00b7 Figma prototype", at:15 }
    ]
=======
    images: [
      {src:"images/unmapped/01.jpg", alt:"Unmapped case study, slide 1"},
      {src:"images/unmapped/02.jpg", alt:"Unmapped case study, slide 2"},
      {src:"images/unmapped/03.jpg", alt:"Unmapped case study, slide 3"},
      {src:"images/unmapped/04.jpg", alt:"Unmapped case study, slide 4"},
      {src:"images/unmapped/05.jpg", alt:"Unmapped case study, slide 5"},
      {src:"images/unmapped/06.jpg", alt:"Unmapped case study, slide 6"},
      {src:"images/unmapped/07.jpg", alt:"Unmapped case study, slide 7"},
      {src:"images/unmapped/08.jpg", alt:"Unmapped case study, slide 8"},
      {src:"images/unmapped/09.jpg", alt:"Unmapped case study, slide 9"},
      {src:"images/unmapped/10.jpg", alt:"Unmapped case study, slide 10"},
      {src:"images/unmapped/11.jpg", alt:"Unmapped case study, slide 11"},
      {src:"images/unmapped/12.jpg", alt:"Unmapped case study, slide 12"},
      {src:"images/unmapped/13.jpg", alt:"Unmapped case study, slide 13"},
      {src:"images/unmapped/14.jpg", alt:"Unmapped case study, slide 14"},
      {src:"images/unmapped/15.jpg", alt:"Unmapped case study, slide 15"},
      {src:"images/unmapped/16.jpg", alt:"Unmapped case study, slide 16"},
      {src:"images/unmapped/17.jpg", alt:"Unmapped case study, slide 17"}
    ],
    prototype: null
>>>>>>> 914100c1b57d65a453d8abc78e4a2ec9662653c9
  }
];

/* The three folders on the homepage, left to right.
   Use the "slug" of any project above. To swap a featured
   project, just change a slug here. */
window.FEATURED = ["respectly", "3bhuvan", "unmapped"];
