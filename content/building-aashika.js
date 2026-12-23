/* ============================================================
   BUILDING AASHIKA - the achievements on the "Building
   Aashika" page (work, awards, research, more).

   Ordered MOST to LEAST impressive: the first entry shows
   first and it flows on from there. To reorder, just move a
   { ... } block up or down. To add one, copy a whole block.

   Fields:
     ic    icon name (see list below)
     t     title
     sub   short tagline (shows above the title in the popup)
     type  kind of thing, e.g. "Award", "Scholarship"
     org   organisation (or "" if none)
     h     card size: "h-short", "h-med", or "h-tall"
     d     one or two sentence description
     img   (optional) image path, e.g. "images/building/name.jpg"
     link  (optional) a URL / file the card links to ("View credential")

   Available icon names (ic):
     nib, chess, grid, lens, motion, heart, fork, cert, trophy,
     bolt, cube, mic, flag, star, board, feed, mentor, brush
   ============================================================ */
window.MODULES = [
  {ic:'grid',   t:'Designed a temple SaaS', cat:'practice', sub:"Only designer on 3Bhuvan for most of the build", type:'Product Design', org:'AgroZone Technology', h:'h-tall', img:'images/building/saas-agrozone.jpg', link:'3bhuvan.html', linkLabel:'View the case study', d:"The only designer on 3Bhuvan for most of its build: AgroZone Technology\u2019s temple-management SaaS, which the company reports is used by 360+ temples and 10M+ devotees. I took it from a feature list to a full IA, design system and 62 frames, then advised the dev team through the build. I also designed the website, brand and 50+ social posts."},
  {ic:'trophy', t:'Best Student Design Award', cat:'recognition', sub:"Awarded at IndiaHCI 2026", type:'Award', org:'IndiaHCI 2026', h:'h-tall', img:'images/respectly/27-sdc-presentation.jpg', link:'respectly.html', linkLabel:'View the case study', d:"Won the Best Student Design Award at the Student Design Consortium, IndiaHCI 2026, for Respectly. One of seven finalist teams, shown alongside postgraduate work from the IITs and NID, in a record year for submissions."},
  {ic:'lens',   t:'UX research participant at Google', cat:'recognition', sub:"Moderated user studies at Google\u2019s office", type:'UX Research', org:'Google', h:'h-med', img:'images/building/google-user-research.jpg', d:"Invited to Google\u2019s office as a user research participant, giving feedback in moderated studies. A useful look at research from the other side of the table."},
  {ic:'feed',   t:'BuzzFeed Community Creator', cat:'recognition', sub:"Paid contract \u00b7 Jul 2026 \u2013 present", type:'Content Creator', org:'BuzzFeed', h:'h-tall', img:'images/building/buzzfeed-creator.jpg', d:"Paid contract creator for BuzzFeed, writing interactive quizzes and editorial pieces: 3.1M views in six months, per BuzzFeed\u2019s analytics."},
  {ic:'trophy', t:'Best Research Paper', cat:'recognition', sub:"Undergraduate Research Day", type:'Award', org:'FLAME University', h:'h-med', img:'images/building/best-research-paper.jpg', d:"Won Best Research Paper at FLAME University's Undergraduate Research Day."},
  {ic:'mentor', t:'Built and taught an AI course in Kannada', cat:'impact', sub:"Taught in Kannada", type:'Teaching', org:'', h:'h-tall', img:'images/building/teaching-ai-kannada.jpg', d:"Built and taught an introductory AI course in Kannada, so regional-language learners could study it in their own language."},
  {ic:'heart',  t:'Designed a health clinic on wheels', cat:'impact', sub:"Visual design for a mobile clinic", type:'Design for Impact', org:'Rotary', h:'h-med', img:'images/building/rotary-health-clinic.jpg', d:"Designed the visuals for a Rotary mobile health clinic, a bus that takes medical care to communities that clinics struggle to reach."},
  {ic:'brush',  t:'Built the chess club\u2019s whole identity', cat:'practice', sub:"Leading the club\u2019s design", type:'Leadership', org:'RV University', h:'h-med', img:'images/building/chess-design-lead.jpg', d:"Design lead for the college chess club, owning its visual identity and creating the posters, socials, and event branding that give the club its presence on campus."},
  {ic:'chess',  t:'Best Female Chess Player', cat:'recognition', sub:"Representing RV University", type:'Recognition', org:'RV University', h:'h-short', img:'images/building/best-female-chess-player.jpg', d:"Recognised as Best Female Chess Player at RV University, representing the university in competitive chess."},
  {ic:'nib',    t:'Immerse Essay Scholarship', cat:'recognition', sub:"International essay scholarship", type:'Scholarship', org:'Immerse Education', h:'h-med', img:'images/building/immerse-scholarship.jpg', d:"Awarded a scholarship through the Immerse Education Essay Competition, for academic writing and critical thinking."},
  {ic:'star',   t:'Merit Scholarship', cat:'recognition', sub:"Academic merit", type:'Scholarship', org:'RV University', h:'h-short', img:'images/building/merit-scholarship.jpg', d:"Received a merit scholarship at RV University in recognition of consistent academic performance."}
];
