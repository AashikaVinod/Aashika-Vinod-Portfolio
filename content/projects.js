/* ============================================================
   PROJECTS - the three case studies (Respectly, 3Bhuvan, KibitzXR).

   Each project is one { ... } block below. The parts you are
   most likely to edit:

   ON THE HOMEPAGE CARD
     title        project name
     tag          the small label on the card tab
     folderNote   the line of text on the card
     folderMeta   the small lines at the bottom of the card
     (The big number badge on each card, e.g. "86%", is written
      in index.html: search for its text there.)

   AT THE TOP OF THE CASE STUDY  (hero > glance)
     summary      the headline
     accent       the words in the headline shown in colour
                  (must match words in the summary exactly)
     facts        the small line under the headline (role, team, dates)
     links        the buttons (first one is the filled button)
     strip        the four key facts: k = small label,
                  big = large figure, v = one short line
     stripNote    the fine print under the four facts

   HOMEPAGE ORDER
     The FEATURED list at the very bottom of this file sets which
     projects appear on the homepage, left to right.

   THE STAGES BELOW  (curate)
     nav          the stage name in the sticky menu
     lede         the bold one-line takeaway under the stage label
     main         which panels show (leave these as they are)
     mores        the "More from this stage" rows: s = title,
                  t = short description

   SEARCH AND SHARING
     seoTitle     the browser tab title and search result title
     seoDesc      the search result description

   The other fields (overview, contribution, role, metrics, ...)
   feed the full-deck view, the PDFs and search descriptions.
   They are safe to leave alone.

   RULES THAT KEEP IT WORKING
   - Only change the words inside the quotes. Keep every quote,
     comma, colon and bracket exactly where it is.
   - Inside "double quotes", use a curly apostrophe ’ or \u2019,
     and never a straight double quote ".
   - After changing a case study's headline, facts, key facts,
     title or description, regenerate its shareable page:
     run notes/build-static-pages.js (see notes/HOW_TO_UPDATE),
     or ask Claude to do it.
   ============================================================ */
window.PROJECTS = [
  {
    slug: "respectly",
    seoTitle: "Respectly · Women\u2019s Safety Web App · Aashika Vinod",
    seoDesc: "Case study: a web app that trains men to spot discomfort and step in. Built solo from research to code, piloted with 61 men, Best Student Design at IndiaHCI 2026.",
    hero: {
      "kicker": "Case study 01",
      "glance": {
        "logo": {
          "src": "images/respectly/pn/p01-logo",
          "alt": "Respectly"
        },
        "art": {
          "src": "images/respectly/pn/p02-scene",
          "alt": "Pencil illustration of young people walking and talking on a city street, with teal watercolour trees."
        },
        "label": "At a glance",
        "links": [
          {
            "label": "Try the live app",
            "href": "https://respectly.vercel.app/",
            "ext": true
          },
          {
            "label": "Case study PDF",
            "href": "case-studies/Aashika-Vinod-Respectly-Case-Study.pdf",
            "download": true
          }
        ],
        "video": {
          "src": "videos/respectly-mvp-walkthrough.mp4",
          "poster": "videos/respectly-mvp-walkthrough-poster.jpg",
          "alt": "Walkthrough of the Respectly app showing its main screens"
        },
        "summary": "Helping men notice what women navigate every day.",
        "facts": [
          "Product designer",
          "Solo project",
          "Sep 2025 – Dec 2026"
        ],
        "accent": "notice",
        "strip": [
          {
            "k": "What changed",
            "big": "27% → 86%",
            "v": "felt confident helping, among pilot finishers"
          },
          {
            "k": "What I did",
            "big": "Solo",
            "v": "research, design and the build"
          },
          {
            "k": "What the evidence supports",
            "big": "7 days",
            "v": "a self-reported pilot with 44 finishers; promising, not proven long term"
          },
          {
            "k": "What’s live now",
            "big": "100 days",
            "v": "a full learning journey, grown from the pilot, that you can try on this page"
          }
        ],
        "stripNote": "Self-reported, before vs after. 44 of 61 men finished. p < 0.001."
      }
    },
    curate: [
      {
        "id": "problem",
        "nav": "Problem",
        "title": "",
        "lede": "I set out to build a safety tool for women. The research kept pointing at something smaller: everyday behaviour that nobody notices.",
        "main": [
          {
            "src": "images/respectly/12-insight-extraction-and-reframing-the-problem.jpg",
            "fold": 0.62
          }
        ],
        "mores": [
          {
            "s": "Why this problem matters",
            "t": "The everyday moments behind it",
            "items": [
              "images/respectly/03-why-this-problem-matters.jpg"
            ]
          },
          {
            "s": "Exploring the problem space",
            "t": "Where interventions exist, and my first assumptions",
            "items": [
              "images/respectly/04-problem-space-explorations.jpg",
              "images/respectly/05-initial-hypotheses.jpg"
            ]
          }
        ]
      },
      {
        "id": "research",
        "nav": "Research",
        "title": "",
        "lede": "63 surveys, 15 interviews and 8 observations. Women were on guard almost all the time, and two in three men didn’t know how to step in.",
        "main": [
          {
            "src": "images/respectly/07-primary-research.jpg",
            "fold": 0.6
          }
        ],
        "mores": [
          {
            "s": "Secondary research",
            "t": "60+ sources",
            "items": [
              "images/respectly/06-secondary-research.jpg"
            ]
          },
          {
            "s": "Synthesis",
            "t": "Research wall and affinity map",
            "items": [
              "images/respectly/08-research-wall.jpg",
              "images/respectly/09-affinity-map-synthesis.jpg"
            ]
          }
        ]
      },
      {
        "id": "concept",
        "nav": "Concept",
        "title": "",
        "lede": "Telling people things didn’t change much, so each version added more: lessons, then practice, then seeing a moment from her side.",
        "main": [
          "images/respectly/18-concept-development.jpg"
        ],
        "mores": [
          {
            "s": "The final concept",
            "t": "Why this direction",
            "items": [
              "images/respectly/15-final-concept-justification.jpg"
            ]
          },
          {
            "s": "How might we and ideation",
            "t": "Opportunity areas, Crazy 8s and the concepts I explored",
            "items": [
              "images/respectly/13-hmw.jpg",
              "images/respectly/14-ideations.jpg"
            ]
          },
          {
            "s": "Competitors and strategy",
            "t": "The landscape, and the product strategy",
            "items": [
              "images/respectly/16-competitor-ladscape.jpg",
              "images/respectly/17-product-strategy.jpg"
            ]
          }
        ]
      },
      {
        "id": "try",
        "nav": "Try it",
        "title": "",
        "lede": "These are real activities from the app. Pick one and try it.",
        "main": [
          {
            "device": {
              "label": "The real app",
              "title": "Try Respectly",
              "line": "Use the real app right here. Pick an activity, or open the full 7-day pilot. Nothing here touches real learner data.",
              "open": {
                "label": "Open the live 100-day app",
                "href": "https://respectly.vercel.app/"
              },
              "tabs": [
                {
                  "n": "Their side",
                  "t": "One Metro moment, two readings",
                  "src": "play/respectly/embed.html?a=demo-layers-pov"
                },
                {
                  "n": "Look closely",
                  "t": "Find what needs a second look",
                  "src": "play/respectly/embed.html?a=demo-study-discover"
                },
                {
                  "n": "Swipe it",
                  "t": "A glance, or something more?",
                  "src": "play/respectly/embed.html?a=demo-d002-03"
                },
                {
                  "n": "Facts or guesses?",
                  "t": "What you know, and what you assume",
                  "src": "play/respectly/embed.html?a=demo-sort"
                },
                {
                  "n": "The full pilot app",
                  "t": "Home, lessons, POV and your journey",
                  "src": "play/respectly/pilot.html",
                  "app": true
                }
              ]
            }
          }
        ],
        "mores": [
          {
            "s": "Information architecture, design system and brand",
            "t": "How the app is structured and styled",
            "items": [
              "images/respectly/19-ia.jpg",
              "images/respectly/20-design-system.jpg",
              "images/respectly/21-branding.jpg"
            ]
          }
        ]
      },
      {
        "id": "ai",
        "nav": "Build",
        "title": "",
        "lede": "I designed every screen in Figma, then built the working app with Claude. The design calls stayed mine.",
        "main": [
          "images/respectly/22-code-and-technical-build.jpg"
        ]
      },
      {
        "id": "testing",
        "nav": "Testing",
        "title": "",
        "lede": "Eight people tried it. Each row shows what tripped them up and what I changed.",
        "main": [
          {
            "src": "images/respectly/23-usability-testing.jpg",
            "fold": 0.36
          }
        ]
      },
      {
        "id": "results",
        "nav": "Results",
        "title": "",
        "lede": "61 men started the seven-day pilot and 44 finished. Their confidence to notice and to help went up sharply.",
        "main": [
          "images/respectly/25-pilot-results.png"
        ]
      },
      {
        "id": "reflection",
        "nav": "Reflection",
        "title": "",
        "lede": "Why I picked this topic, and what it changed about how I design.",
        "main": [
          "images/respectly/26-reflection.jpg"
        ]
      }
    ],
    pdf: { src: "case-studies/Aashika-Vinod-Respectly-Case-Study.pdf", size: "3.3 MB" },
    short: [
      {k:"What it is", v:"A 100-day gamified learning app for young men: short scenario lessons, a perspective switch that shows both sides of the same moment, and progress tracking."},
      {k:"Why it matters", v:"Most women\u2019s safety products act after harm. Respectly works earlier, on the everyday behaviour that comes first. In my research, 88% of women had been harassed and 67% of men didn\u2019t know how to step in."},
      {k:"What I did", v:"Solo, end to end: UX research (63 surveys, 15 interviews), product strategy, UX and UI design, and a working web app I built with Claude."},
      {k:"What happened", v:"In a 7-day field pilot with 61 men, confidence knowing how to help rose from 27% to 86% (p < 0.001). It won Best Student Design at IndiaHCI 2026."}
    ],
    folderNote: "Research, a live 100-day app built with AI in React and TypeScript to WCAG 2.2 AA, and a 7-day pilot (61 started, 44 finished, p < 0.001). Best Student Design, IndiaHCI 2026.",
    folderMeta: "Product design \u00b7 UX research \u00b7 Front-end build<br>2025 \u00b7 2026",
    title: "Respectly",
    tag: "Shipped",
    discipline: "UX Research · Interaction · Visual · Build",
    year: "2025 · 2026",
    descriptor: "A gamified learning app that teaches young men to notice when a woman is uncomfortable, and what to do about it.",
    overview: "Respectly is a gamified learning platform that helps men notice and change the everyday behaviour that shapes women\u2019s safety. It started as a 7-day pilot and is now a 100-day journey, built to roll out in schools, universities and organisations.",
    contribution: "I built it on my own, end to end: research, product strategy, gamified learning design, interaction and visual design, illustration, branding, front-end development, usability testing and a 61-person field pilot.",
    role: "Product Designer · UX Researcher · UX Engineer",
    status: "Shipped",
    team: "Solo",
    methods: "UX Research \u00b7 Gamification \u00b7 Behaviour Design \u00b7 Information Architecture \u00b7 Interaction Design \u00b7 Usability Testing \u00b7 Field Pilot",
    tools: "Figma · Adobe Illustrator · HTML/CSS/JavaScript",
    thumbnail: "a",
    eyebrow: "Case Study 01",
    behance: "https://www.behance.net/aashikav2",
    summary: "A gamified learning platform that helps men notice and change the everyday behaviour that shapes women\u2019s safety. I researched, designed, illustrated and built it alone, proved it in a 7-day field pilot with 61 men, and grew it into a 100-day journey. It won the Best Student Design Award at IndiaHCI 2026.",
    images: [
      {src:"images/respectly/01-cover-page.jpg", cap:"Cover", alt:"Respectly cover: a gamified learning platform on men's everyday behaviour and women\u2019s safety"},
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
    metricsNote: "7-day field pilot with 61 men, before vs after. Self-reported; both confidence gains are significant (Fisher\u2019s exact test, p < 0.001). The pilot has since grown into the full 100-day journey.",
    award: {
      logo:"images/respectly/indiahci-logo-white.png",
      kicker:"Student Design Consortium · IndiaHCI 2026",
      title:"Best Student Design Award",
      highlights:["7 finalist teams","Up against Masters teams from the IITs & NID","A record year for submissions"],
      photos:[
        {src:"images/respectly/27-sdc-presentation.jpg", cap:"IndiaHCI presentation", alt:"Aashika Vinod presenting Respectly on stage at the IndiaHCI 2026 Student Design Consortium"},
        {src:"images/respectly/28-sdc-poster.jpg", cap:"IndiaHCI poster", alt:"Aashika Vinod with the Respectly research poster, laptop, and live app at the IndiaHCI 2026 Student Design Consortium"}
      ]
    }
  },
  {
    /* 3BHUVAN  -  designed + handed off (NOT coded by Aashika).
       A real-world product taken from problem exploration through a
       developer-ready handoff. Keep this NDA-safe: no confidential
       detail, and do NOT claim it was built/developed by Aashika. */
    slug: "3bhuvan",
    seoTitle: "3Bhuvan · Enterprise Temple SaaS · Aashika Vinod",
    seoDesc: "Case study: restructuring an 18-module temple operations SaaS into 7 sections as its only designer for most of the build. Structure and decisions in full, screens under NDA.",
    hero: {
      "kicker": "Case study 02",
      "theme": "bx-page",
      "glance": {
        "cls": "pn-b",
        "word": "<span class=\"rg-word\"><b class=\"rg-3\">3</b>Bhuvan</span>",
        "art": {
          "src": "images/3bhuvan/pn/b01-art",
          "alt": "Illustration: a laptop showing the 3Bhuvan dashboard in front of a temple tower"
        },
        "label": "At a glance",
        "links": [
          {
            "label": "See the live website",
            "href": "https://3bhuvan.com",
            "ext": true
          },
          {
            "label": "Case study PDF",
            "href": "case-studies/Aashika-Vinod-3Bhuvan-Case-Study.pdf",
            "download": true
          }
        ],
        "summary": "Giving a sprawling temple platform a clear structure.",
        "facts": [
          "UI/UX and visual designer",
          "Intern, then part-time",
          "8–9 months on 3Bhuvan",
          "Under NDA"
        ],
        "accent": "a clear structure",
        "strip": [
          {
            "k": "The problem",
            "big": "18 modules",
            "v": "72 planned features, with no structure or priority"
          },
          {
            "k": "What I designed",
            "big": "7 sections",
            "v": "the structure, flows, 62 frames and the design system"
          },
          {
            "k": "What shipped",
            "big": "Handoff",
            "v": "the dev team built the product from my UI, flows and specs"
          },
          {
            "k": "What I can verify",
            "big": "10M+",
            "v": "devotees on the platform, as reported by 3Bhuvan; not independently verified"
          }
        ],
        "stripNote": "Only designer for most of the build, after a previous designer’s small start. Final screens are under NDA."
      }
    },
    curate: [
      {
        "id": "challenge",
        "nav": "Problem",
        "title": "",
        "lede": "I joined as an intern and inherited a few screens, a small design system and a list of 72 features.",
        "main": [
          "images/3bhuvan/3b-04.jpg"
        ],
        "mores": [
          {
            "s": "Research and discovery",
            "t": "What temples were already using",
            "items": [
              "images/3bhuvan/3b-05.jpg"
            ]
          },
          {
            "s": "What 3Bhuvan is",
            "t": "Five areas, from temple operations to a branded app",
            "items": [
              "images/3bhuvan/3b-03.jpg"
            ]
          }
        ]
      },
      {
        "id": "structure",
        "nav": "Structure",
        "title": "",
        "lede": "I sorted 18 modules into 7 sections, starting from what temple staff do every day at the counter.",
        "main": [
          {
            "src": "images/3bhuvan/3b-06.jpg",
            "fold": 0.62
          }
        ]
      },
      {
        "id": "decisions",
        "nav": "Design",
        "title": "",
        "lede": "Big calls, like splitting the long booking form into short steps, were settled on greyscale wireframes before any UI.",
        "main": [
          {
            "src": "images/3bhuvan/3b-08.jpg",
            "fold": 0.66
          }
        ],
        "mores": [
          {
            "s": "Wireframes",
            "t": "Greyscale screens reviewed before any UI",
            "items": [
              "images/3bhuvan/3b-07.jpg"
            ]
          },
          {
            "s": "Design system",
            "t": "Colour, type, spacing and components",
            "items": [
              "images/3bhuvan/3b-09.jpg"
            ]
          }
        ]
      },
      {
        "id": "product",
        "nav": "Final UI",
        "title": "",
        "lede": "The final screens are under NDA, so they’re blurred here. The layout and flow still show through.",
        "main": [
          {
            "src": "images/3bhuvan/3b-10.jpg",
            "fold": 0.36
          }
        ],
        "mores": [
          {
            "s": "Handoff",
            "t": "What I handed to the dev team",
            "items": [
              "images/3bhuvan/3b-11.jpg"
            ]
          }
        ]
      },
      {
        "id": "beyond",
        "nav": "Brand",
        "title": "",
        "lede": "I also designed the 3Bhuvan logo and made its social media posts.",
        "main": [
          {
            "src": "images/3bhuvan/3b-13.jpg",
            "fold": 0.45
          }
        ],
        "mores": [
          {
            "s": "The website",
            "t": "Who did what, and the full disclosure",
            "items": [
              "images/3bhuvan/3b-12.jpg"
            ]
          }
        ]
      },
      {
        "id": "impact",
        "nav": "Results",
        "title": "",
        "lede": "Where the platform is today, going by 3Bhuvan’s own numbers.",
        "main": [
          "images/3bhuvan/3b-14.jpg"
        ]
      },
      {
        "id": "reflection",
        "nav": "Reflection",
        "title": "",
        "lede": "What being trusted with this much as an intern taught me.",
        "main": [
          "images/3bhuvan/3b-15.jpg"
        ]
      }
    ],
    pdf: { src: "case-studies/Aashika-Vinod-3Bhuvan-Case-Study.pdf", size: "3.0 MB" },
    short: [
      {k:"What it is", v:"AgroZone Technology\u2019s B2B platform for temple operations. The company reports 360+ temples and 10M+ devotees on it."},
      {k:"The hard part", v:"72 features across 18 modules, sold in plans of 6, 14 or 18, used by seven different roles. One navigation had to work for all of them."},
      {k:"What I did", v:"As the only designer for most of the 8 to 9 month build, I restructured 18 modules into 7 sections and designed the flows, UI and design system across 62 frames, then handed it to the dev team."},
      {k:"The constraints", v:"No budget for user research or testing, an inherited design system far smaller than the plan, and an NDA. Every decision had to hold up on reasoning alone."}
    ],
    folderNote: "Restructured an 18-module, 72-feature temple SaaS into 7 role-based sections. 10M+ devotees on the platform, reported by 3Bhuvan.",
    folderMeta: "Enterprise SaaS \u00b7 Information architecture \u00b7 Design system<br>2025 \u00b7 2026",
    title: "3Bhuvan",
    tag: "Shipped",
    discipline: "UX Research · Product · UI",
    year: "2025 \u00b7 2026",
    descriptor: "Enterprise SaaS for running temples: bookings, donations, finance and devotee records in one system, across web, kiosk and mobile.",
    overview: "3Bhuvan is AgroZone Technology\u2019s enterprise SaaS for temple operations: bookings, donations, finance, devotee records and a branded mobile app. The company reports 360+ temples, 10M+ devotees and \u20b93.15 billion in transactions a year on the platform.",
    contribution: "I joined as an intern and was the only designer on the product for most of its 8 to 9 months: I restructured the IA, designed the flows, UI and design system, then handed it to the dev team, who refined it through the build while I stayed on as UX advisor. I also designed the website, brand and 50+ social posts.",
    role: "Product Designer \u00b7 UI/UX \u00b7 Visual Designer",
    status: "Shipped",
    team: "Only designer for most of the build, with a dev team",
    methods: "Information Architecture \u00b7 User Flows \u00b7 Design Systems \u00b7 Interaction Design \u00b7 UI Design \u00b7 Brand & Social",
    tools: "Figma \u00b7 Illustrator \u00b7 Photoshop \u00b7 Canva \u00b7 Notion",
    thumbnail: "b",
    eyebrow: "Case Study 02",
    behance: "https://www.behance.net/aashikav2",
    summary: "AgroZone Technology\u2019s enterprise SaaS for temple operations, which the company reports is used by 360+ temples and 10M+ devotees. I was the only designer on it for most of the build, taking it from a long feature list to a full IA, design system and 62 designed screens before the dev team took it into build.",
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
      {src:"images/3bhuvan/3b-12.jpg", cap:"The website", alt:"Panel 12 of 15, 'I designed the website.' Aashika made a mid-fidelity design of the 3Bhuvan website and handed it to the dev team, who built most of it and changed the design throughout, so these screenshots show the live site as they made it, not Aashika's design. Annotated screenshots cover the home page (a Book a Demo button in the nav on every page, one message with two actions), pricing (three plans with features named and prices reading 'Custom', every plan ending in Request Quote), the contact page (four things a demo covers, then seven fields and one button), the about page (Trust as a pillar, echoing the research finding on financial transparency) and the FAQs (questions sorted into three groups). Sticky notes explain who did what, and the constraint of showing enough features to explain the product without giving competitors a blueprint. A disclosure says the site belongs to AgroZone Technology Pvt. Ltd., what is shown is their version, and the text, figures and claims are the company\u2019s own, captured November 2026."},
      {src:"images/3bhuvan/3b-13.jpg", cap:"Brand and social", alt:"Panel 13 of 15, brand and social, 'I also built the visual side of 3Bhuvan.' Aashika designed the logo and made the social media posts from a content calendar. The mark: a gold numeral 3, an orange serif wordmark, a diya with a pink flame, a faded temple behind the type and one brown stroke wrapping the wordmark. The name reads as Tribhuvan, Sanskrit for the three worlds. Brand notes: it had to feel at home in a temple before it could sell as software, trustees and administrators are often cautious with new technology, simplicity is the promise, and the voice is warm enough for devotees and exact enough for an accounts team. Colour (gold, orange, brown, pink and cream, with usage measured across 14 posts) and type (Archivo Black for headlines, Poppins for body) follow. Process: over 50 posts built from four reusable templates (checklist, icon row, hero visual, visual and list) inside a fixed frame, then a grid showing a selection of the Instagram feed. A note says product claims and contact details in the posts belong to the company."},
      {src:"images/3bhuvan/3b-14.jpg", cap:"Reported figures", alt:"Panel 14 of 15, 'Where 3Bhuvan is now,' labelled as reported by 3Bhuvan and not independently verified. Around a pencil-sketch temple: 10M+ devotees managed, 20M+ rituals and donations booked, 100K+ livestream views, 360+ temples digitised, 3.15 billion rupees (₹3.15B+) in transactions a year, and 9,000+ hours saved a year. A disclosure says the figures were reported by AgroZone Technology Pvt Ltd for the 3Bhuvan platform, are not independently verified, and are not a measure of Aashika's design work."},
      {src:"images/3bhuvan/3b-15.jpg", cap:"Reflection", alt:"Panel 15 of 15, 'Reflection.' Four notes. Ownership: Aashika was trusted with far more than expected as an intern, and for everything between the first designer's small start and the devs taking over, was the only one working in the Figma file. The team: working with the stakeholders and the devs taught the most. The constraint: there was no budget for user research or testing, so decisions were made from what the team knew and never tested with real users. Next time: test with users, even informally, and pull the devs in earlier while changes are still cheap. A sketched temple skyline fills the bottom of the panel."}
    ],
    prototype: null
  },
{
    slug: "kibitzxr",
    seoTitle: "KibitzXR · Mixed Reality Chess Coach · Aashika Vinod",
    seoDesc: "Case study: KibitzXR teaches chess openings on a real board through a Meta Quest 3. Solo project, from interviews and a paper prototype to three rounds of headset testing.",
    hero: {
      "kicker": "Case study 03",
      "theme": "kx-page",
      "glance": {
        "cls": "pn-k",
        "word": "<span class=\"rg-word\"><svg viewBox=\"0 0 2360 560\" aria-hidden=\"true\"><path d=\"M1036 186L1036 190L1064 298L1072 337L1072 356L1069 382L1046 522L1048 522L1068 522L1070 524L1066 540L1068 542L1207 542L1207 536L1184 409L1180 369L1180 358L1178 356L1178 207L1160 206L1158 205L1158 186ZM486 186L485 190L512 292L521 338L521 356L518 382L496 522L496 522L518 522L518 524L516 540L516 542L656 542L656 539L642 458L629 376L628 359L628 357L628 207L609 206L608 205L607 186ZM1470 180L1468 186L1444 311L1444 312L1450 312L1469 295L1470 296L1464 330L1464 332L1470 332L1528 280L1552 262L1566 255L1576 252L1590 252L1592 253L1438 522L1467 522L1468 524L1458 540L1458 542L1700 542L1744 549L1770 423L1769 421L1764 421L1746 437L1744 437L1744 428L1750 403L1749 401L1744 401L1686 450L1671 461L1662 466L1640 470L1626 471L1612 473L1609 472L1608 470L1760 207L1731 206L1730 206L1740 186L1530 186ZM1341 118L1260 180L1203 227L1202 229L1202 246L1202 248L1221 248L1222 266L1222 268L1257 268L1258 269L1252 400L1251 402L1250 430L1250 434L1250 457L1254 480L1260 495L1266 504L1280 516L1295 532L1305 539L1320 546L1332 548L1362 549L1388 544L1401 538L1420 524L1436 508L1443 499L1452 484L1452 470L1440 474L1428 474L1426 474L1432 464L1432 450L1422 453L1406 455L1392 455L1382 454L1374 450L1372 436L1372 268L1373 268L1444 268L1446 266L1449 200L1429 202L1428 180L1377 184L1375 185L1374 184L1372 138L1361 138L1354 143L1354 142L1352 118ZM660 57L659 60L689 209L695 258L695 316L686 394L687 398L685 408L684 426L682 435L681 454L679 464L674 522L694 522L696 524L695 535L694 536L694 542L866 542L882 540L906 535L926 528L950 514L974 496L990 478L1006 454L1015 436L1026 404L1028 388L1030 366L1030 340L1028 320L1026 304L1020 286L1015 273L1007 258L990 236L978 224L964 210L956 202L944 195L930 188L906 181L895 180L871 180L854 184L836 192L824 199L802 220L802 218L802 78L783 77L782 76L781 57ZM882 278L891 284L896 292L903 314L906 336L906 380L902 407L896 423L887 438L876 450L866 457L857 462L838 466L822 466L804 462L802 460L802 305L804 302L814 292L828 284L840 278L853 276L871 276ZM34 57L34 60L55 170L68 242L70 269L70 308L64 358L34 522L56 522L57 526L54 540L54 542L207 542L200 488L198 480L198 466L182 370L216 338L332 522L338 522L352 542L500 542L500 541L296 262L296 260L489 77L451 77L450 75L469 57L302 57L300 60L298 106L295 118L290 130L280 144L190 244L183 250L184 234L200 134L207 78L186 77L185 75L187 62L186 57ZM1078 46L1071 50L1060 61L1055 70L1051 82L1051 102L1055 114L1062 124L1070 134L1076 137L1082 144L1090 154L1108 163L1122 166L1137 166L1150 162L1162 155L1169 148L1176 138L1180 131L1182 119L1182 105L1178 90L1173 81L1166 73L1155 64L1146 54L1138 47L1128 42L1116 39L1104 38L1090 41ZM528 46L516 54L506 66L501 78L499 88L500 102L504 113L510 124L520 134L525 137L530 144L540 154L558 164L570 166L586 166L602 160L611 154L618 148L626 138L630 126L632 118L632 105L629 94L622 80L614 72L605 66L594 52L584 45L576 42L566 39L553 38L538 41Z\" fill=\"#0B0B0B\" fill-rule=\"evenodd\"/><path d=\"M1038 186L1036 188L1036 194L1039 202L1039 205L1047 232L1050 247L1053 254L1053 259L1056 266L1056 271L1058 274L1058 279L1060 282L1061 291L1067 312L1067 318L1070 328L1070 335L1071 336L1070 369L1068 376L1067 391L1064 404L1064 411L1061 422L1059 442L1056 454L1056 461L1053 472L1053 479L1050 490L1050 498L1048 504L1046 523L1186 522L1186 514L1172 434L1172 428L1170 421L1168 404L1166 398L1164 386L1162 372L1162 362L1160 354L1160 340L1158 338L1158 208L1160 206L1160 188L1158 186ZM484 186L484 191L486 194L490 213L493 220L493 225L496 232L496 236L499 244L499 247L513 300L520 336L519 369L516 382L516 391L510 422L510 429L507 440L507 447L504 458L504 465L499 490L495 523L635 522L636 512L630 486L630 480L616 404L608 343L608 208L608 206L608 188L607 186ZM1470 180L1468 182L1468 187L1464 200L1464 206L1461 216L1459 232L1456 240L1456 246L1453 256L1453 263L1450 272L1450 277L1444 302L1443 312L1444 314L1449 314L1452 312L1463 302L1474 290L1500 266L1518 252L1536 240L1544 236L1560 232L1604 230L1604 232L1597 246L1584 264L1564 301L1527 364L1521 376L1519 378L1508 396L1507 401L1504 404L1490 430L1485 436L1438 518L1438 523L1682 522L1696 526L1724 528L1726 526L1730 502L1734 486L1742 440L1744 436L1746 427L1746 420L1750 405L1750 400L1744 400L1729 412L1725 417L1718 421L1692 444L1671 459L1666 464L1660 465L1652 468L1646 468L1632 470L1614 471L1603 474L1576 475L1575 474L1722 218L1740 191L1740 186L1532 186L1523 184L1510 184L1494 181L1486 182L1481 180ZM1353 118L1340 118L1300 148L1293 155L1292 155L1278 165L1271 172L1268 173L1251 186L1241 196L1238 197L1223 209L1217 216L1211 219L1204 225L1201 228L1202 248L1204 248L1221 248L1224 246L1256 246L1259 248L1259 263L1257 268L1256 307L1255 308L1255 323L1254 324L1254 338L1253 340L1253 368L1252 370L1252 384L1251 386L1252 400L1250 402L1250 429L1249 430L1250 469L1254 484L1259 495L1264 502L1274 512L1280 518L1284 518L1298 524L1308 528L1322 530L1336 530L1361 526L1384 516L1400 504L1416 488L1424 476L1428 474L1432 465L1432 450L1428 450L1419 453L1410 453L1408 454L1388 454L1377 451L1372 451L1366 448L1360 442L1354 430L1352 415L1352 252L1354 246L1425 246L1426 235L1428 202L1430 196L1430 180L1416 180L1414 181L1408 180L1390 183L1376 183L1368 186L1355 186L1354 185L1354 138L1354 132L1354 131ZM660 56L659 64L661 70L661 76L664 86L665 95L667 100L670 121L676 144L676 150L679 160L679 165L681 170L684 191L687 202L688 213L690 218L690 227L693 242L693 255L694 256L693 334L690 352L690 363L688 372L688 383L685 400L684 419L681 434L682 439L679 454L679 467L676 484L676 498L675 500L673 522L674 524L695 524L696 522L843 522L844 522L854 522L867 520L883 516L898 510L919 500L936 490L950 478L972 454L986 433L996 415L1004 388L1010 359L1010 344L1010 343L1010 308L1002 274L996 254L986 238L978 227L978 224L976 220L966 209L962 207L956 201L936 189L912 181L904 181L895 179L878 179L850 184L842 187L828 195L806 214L782 250L782 248L782 78L782 76L782 56ZM853 256L863 258L871 262L880 270L890 282L890 284L895 292L900 306L904 328L904 335L906 348L906 366L905 368L905 382L903 397L901 400L901 406L896 421L891 431L885 440L874 451L854 462L842 465L818 465L813 463L798 460L782 451L782 284L790 274L802 266L804 266L814 260L830 256L841 256L842 254ZM34 56L34 65L38 84L38 90L42 104L42 111L45 120L45 127L47 132L50 154L52 160L53 170L56 180L56 186L62 212L64 232L67 244L67 253L70 270L70 307L67 326L67 335L64 346L64 354L61 364L59 383L56 392L56 399L53 408L53 415L50 424L50 431L48 436L47 447L42 468L42 475L34 514L34 523L186 522L186 506L184 500L184 492L182 485L182 476L176 441L176 434L172 415L172 408L170 402L170 394L166 375L162 348L200 313L204 317L216 336L216 340L227 356L237 374L265 419L269 424L272 430L330 522L332 524L339 524L340 522L476 522L476 518L466 503L462 498L276 242L278 239L285 232L290 228L324 194L328 192L403 120L406 118L444 80L454 74L464 64L468 62L468 56L300 56L299 60L299 85L298 86L298 97L296 112L293 121L287 132L265 158L260 162L247 178L237 188L232 194L231 197L225 202L199 232L189 242L181 254L158 278L158 278L158 262L160 253L160 246L162 239L162 232L166 212L166 204L168 198L168 192L176 146L176 140L178 133L178 126L184 90L184 82L186 74L188 56ZM1086 41L1074 47L1065 54L1059 61L1053 72L1052 78L1050 82L1050 103L1054 115L1058 122L1072 136L1090 144L1098 146L1116 146L1130 142L1144 132L1150 128L1160 111L1162 104L1162 88L1162 87L1162 80L1156 68L1156 64L1150 56L1138 46L1122 39L1096 38ZM542 39L534 41L521 48L512 56L505 66L501 74L498 92L501 110L507 122L514 130L524 138L528 138L536 142L548 146L565 146L574 144L585 138L596 130L604 119L610 103L610 96L612 95L610 80L604 61L594 51L586 45L567 38Z\" fill=\"#CF4B09\" fill-rule=\"evenodd\"/><g transform=\"translate(1770 170) scale(.6)\"><path d=\"M864 85L854 70L840 56L823 44L811 38L789 31L773 28L752 27L750 26L726 26L724 27L700 28L698 29L684 30L640 39L636 41L632 41L606 50L568 69L538 90L511 116L503 126L489 148L482 162L476 178L471 202L471 223L474 239L479 253L487 267L494 275L506 284L516 290L525 292L532 294L554 292L572 288L588 278L600 268L606 258L612 246L616 235L616 220L612 211L606 211L600 208L590 198L588 188L588 179L590 170L592 162L600 150L614 135L632 122L654 112L673 108L691 106L692 104L725 104L750 108L758 110L768 116L774 122L782 132L785 138L788 153L788 168L786 178L778 195L774 201L762 214L747 222L730 226L725 226L718 224L714 219L714 206L718 172L722 154L722 140L716 132L710 129L698 128L696 129L690 129L680 132L674 136L668 142L663 152L656 178L642 242L630 275L616 303L607 314L597 324L580 336L572 340L561 343L548 343L540 341L525 333L521 329L516 320L512 306L509 304L500 304L492 306L485 309L474 309L467 314L462 325L451 334L436 342L414 347L392 347L386 346L368 338L356 328L348 317L342 299L340 288L340 280L338 280L340 258L342 248L349 230L355 220L366 212L376 208L385 210L392 214L400 228L406 230L416 232L426 230L437 224L445 218L456 207L462 197L472 178L476 161L478 150L478 142L480 141L480 124L476 108L474 98L464 82L454 73L444 68L431 65L418 65L416 66L404 67L390 72L372 84L359 96L352 106L339 130L327 162L314 211L311 217L307 221L304 218L302 213L298 166L292 138L284 120L274 108L266 102L251 95L241 93L210 94L196 97L182 102L170 108L160 116L144 132L134 148L125 168L117 200L115 224L116 227L116 243L120 263L123 272L130 286L139 298L146 302L158 308L176 308L184 306L194 299L196 292L196 285L190 271L188 261L190 246L196 228L203 220L214 214L220 212L233 212L238 214L246 220L250 226L253 234L256 248L255 280L250 304L244 321L234 344L218 366L202 380L190 386L179 390L164 393L150 393L136 390L124 382L118 377L112 368L110 358L106 355L96 355L86 357L76 361L66 368L57 378L48 390L42 404L36 426L36 434L35 436L36 460L39 474L43 485L51 500L62 515L80 528L90 534L108 538L137 538L138 538L149 536L172 530L194 520L216 505L228 493L242 474L258 441L266 413L278 369L284 357L290 354L291 354L295 357L299 369L303 414L306 431L311 448L317 461L324 470L330 476L340 480L354 484L363 484L382 480L397 476L407 470L422 460L436 448L449 430L450 431L460 450L467 458L476 466L492 476L500 480L516 482L536 482L563 478L577 472L591 466L606 455L628 434L642 417L658 392L674 361L684 331L694 292L698 286L706 282L716 286L720 290L727 302L734 326L743 370L747 382L754 396L760 404L768 412L776 416L793 422L809 422L819 420L830 416L843 408L856 398L872 382L886 364L896 346L908 322L922 289L928 269L928 262L923 255L916 251L906 250L900 254L896 262L884 281L874 292L862 298L852 300L840 300L834 298L824 292L802 268L792 262L788 259L789 256L792 254L820 243L839 232L852 220L862 205L868 193L872 178L876 163L876 136L872 108Z\" fill=\"#F27A24\"/></g></svg></span>",
        "video": {"src": "videos/kibitzxr-film.mp4", "poster": "videos/kibitzxr-film-poster.jpg", "alt": "KibitzXR concept film: how the coach will look on a real board", "cap": "Concept film: how it will look"},
        "art": { "src": "images/kibitzxr/pn/k01-art", "alt": "Two paper chess kings, one orange and one yellow, leaning against each other" },
        "label": "At a glance",
        "links": [
          { "label": "Try the calibration", "href": "#cs-build" },
          { "label": "Case study PDF", "href": "case-studies/Aashika-Vinod-KibitzXR-Case-Study.pdf", "download": true }
        ],
        "summary": "Teaches chess openings on a real board, through a Meta Quest 3.",
        "facts": ["Product designer", "Solo project", "2026", "Working prototype"],
        "strip": [
          { "k": "Platform", "big": "Meta Quest 3", "v": "in the browser, on a real chessboard" },
          { "k": "Input", "big": "4 ways", "v": "touch, pinch, voice and head direction" },
          { "k": "Board setup", "big": "35 s", "v": "in the last session, down from 210 s in November" },
          { "k": "Tested with", "big": "3 people", "v": "over three rounds in the headset" }
        ],
        "stripNote": "Not tested yet: whether it improves anyone’s chess."
      }
    },
    curate: [
      { "id": "problem", "nav": "Problem", "title": "",
        "lede": "I analyse on a laptop and play on a wooden board. Every time I look from one to the other, I lose my place.",
        "main": ["images/kibitzxr/02.jpg", "images/kibitzxr/03.jpg"],
        "mores": [ { "s": "Existing tools", "t": "Ten tools, compared", "items": ["images/kibitzxr/04.jpg"] } ] },
      { "id": "concept", "nav": "Concept", "title": "",
        "lede": "Hand tracking drops out, so every flow needed a way back in.",
        "main": ["images/kibitzxr/05.jpg"],
        "mores": [ { "s": "Storyboards, interactions, flowcharts", "t": "The full set", "items": ["images/kibitzxr/05b.jpg", "images/kibitzxr/06.jpg", "images/kibitzxr/06b.jpg"] } ] },
      { "id": "prototype", "nav": "Prototype", "title": "",
        "lede": "I tested it on paper before building anything.",
        "main": ["images/kibitzxr/07.jpg"] },
      { "id": "build", "nav": "Build", "title": "",
        "lede": "It should not take a hundred attempts to align a board.",
        "main": ["images/kibitzxr/09.jpg", "images/kibitzxr/10.jpg"],
        "mores": [ { "s": "How it’s built", "t": "WebXR, Stockfish, three.js", "items": ["images/kibitzxr/11.jpg"] } ] },
      { "id": "testing", "nav": "Testing", "title": "",
        "lede": "Three testers, three rounds, and a log from every session.",
        "main": ["images/kibitzxr/12.jpg"],
        "mores": [ { "s": "Performance", "t": "Fixing the stutter", "items": ["images/kibitzxr/13.jpg"] } ] },
      { "id": "results", "nav": "Results", "title": "",
        "lede": "The Queen’s Gambit, in four moves.",
        "main": ["images/kibitzxr/14.jpg", "images/kibitzxr/14b.jpg"] },
      { "id": "reflection", "nav": "Reflection", "title": "",
        "lede": "What I’d do next.",
        "main": ["images/kibitzxr/15.jpg"] }
    ],
    pdf: { src: "case-studies/Aashika-Vinod-KibitzXR-Case-Study.pdf", size: "4.0 MB" },
    short: [
      {k:"What it is", v:"A chess coach that runs in the Meta Quest 3 and draws its explanations on a real chessboard."},
      {k:"Why", v:"Players told me engines give the best move without explaining it, and studying on a screen takes them away from the board."},
      {k:"What I did", v:"Everything from interviews and a paper prototype to directing the build and testing it in the headset."},
      {k:"The limits", v:"Three headset testers, no measure of learning yet, and it can’t recognise pieces by itself."}
    ],
    folderNote: "Teaches chess openings on a real board, through a Meta Quest 3. Solo project, tested in the headset over three rounds.",
    folderMeta: "Mixed reality \u00b7 Interaction design \u00b7 Prototyping<br>2026",
    title: "KibitzXR",
    tag: "Prototype",
    discipline: "Mixed reality · Interaction design · Usability testing",
    year: "2026",
    descriptor: "A chess coach for the Meta Quest 3 that explains moves on the real board in front of you.",
    overview: "KibitzXR is a mixed reality chess coach. You sit at a real board with the headset on, touch a piece, ask why a move works, and the answer is drawn on the squares.",
    contribution: "I did the research, interaction design, paper prototype, visual design and headset testing, and directed the build. Most of the code was written with Claude.",
    role: "Product designer",
    status: "Working prototype",
    team: "Solo",
    methods: "Interviews · Wizard of Oz · Interaction design · Usability testing",
    tools: "",
    thumbnail: "c",
    eyebrow: "Case Study 03",
    behance: "https://www.behance.net/aashikav2",
    summary: "Teaches chess openings on a real board, through a Meta Quest 3.",
    metrics: [
      {v:"35 s", l:"first board setup in the last session, down from 210 s"},
      {v:"3", l:"headset testers over three rounds"},
      {v:"86", l:"controls checked for size and reach, all passing"},
      {v:"4", l:"ways to interact: touch, pinch, voice, head direction"}
    ],
    metricsNote: "Measured in the headset\u2019s own session logs and automatic checks.",
    images: [
      {src:"images/kibitzxr/01.jpg", cap:"Cover", alt:"KibitzXR case study panel: Cover"},
      {src:"images/kibitzxr/02.jpg", cap:"In use", alt:"KibitzXR case study panel: In use"},
      {src:"images/kibitzxr/03.jpg", cap:"The problem", alt:"KibitzXR case study panel: The problem"},
      {src:"images/kibitzxr/04.jpg", cap:"Existing tools", alt:"KibitzXR case study panel: Existing tools"},
      {src:"images/kibitzxr/05.jpg", cap:"Storyboards and recovery", alt:"KibitzXR case study panel: Storyboards and recovery"},
      {src:"images/kibitzxr/05b.jpg", cap:"Storyboards", alt:"KibitzXR case study panel: Storyboards"},
      {src:"images/kibitzxr/06.jpg", cap:"Six interactions", alt:"KibitzXR case study panel: Six interactions"},
      {src:"images/kibitzxr/06b.jpg", cap:"Flowcharts", alt:"KibitzXR case study panel: Flowcharts"},
      {src:"images/kibitzxr/07.jpg", cap:"Paper prototype", alt:"KibitzXR case study panel: Paper prototype"},
      {src:"images/kibitzxr/09.jpg", cap:"Calibration", alt:"KibitzXR case study panel: Calibration"},
      {src:"images/kibitzxr/10.jpg", cap:"Cutting it down", alt:"KibitzXR case study panel: Cutting it down"},
      {src:"images/kibitzxr/11.jpg", cap:"How it’s built", alt:"KibitzXR case study panel: How it’s built"},
      {src:"images/kibitzxr/12.jpg", cap:"Who tested it", alt:"KibitzXR case study panel: Who tested it"},
      {src:"images/kibitzxr/13.jpg", cap:"Performance", alt:"KibitzXR case study panel: Performance"},
      {src:"images/kibitzxr/14.jpg", cap:"The lesson", alt:"KibitzXR case study panel: The lesson"},
      {src:"images/kibitzxr/14b.jpg", cap:"Full demo", alt:"KibitzXR case study panel: Full demo"},
      {src:"images/kibitzxr/15.jpg", cap:"Not tested yet", alt:"KibitzXR case study panel: Not tested yet"}
    ]
  }
];

/* The three folders on the homepage, left to right.
   Use the "slug" of any project above. To swap a featured
   project, just change a slug here. */
window.FEATURED = ["respectly", "3bhuvan", "kibitzxr"];
