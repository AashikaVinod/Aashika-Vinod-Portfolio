/* Unmapped case study: rebuilt panels (same method as respectly.js / 3bhuvan.js) */
(function(){
  var P={},D='images/unmapped/pn/';
  function u(n){return 'calc(var(--u)*'+n+')';}
  function at(x,y,w,h){return 'left:'+u(x)+';top:'+u(y)+';'+(w!=null?'width:'+u(w)+';':'')+(h!=null?'height:'+u(h)+';':'');}
  function HB(lines){return lines.map(function(l){return '<span class="hb">'+l+'</span>';}).join(' ');}
  function pic(src,alt){return '<picture><source srcset="'+src+'.webp" type="image/webp"><img src="'+src+'.jpg" alt="'+alt.replace(/"/g,'&quot;')+'" loading="lazy" decoding="async" style="width:100%;display:block"></picture>';}

  P['images/unmapped/01.jpg']=
  '<section class="pn pn-u" style="aspect-ratio:1600/1368" aria-labelledby="u01h">'+
    '<div class="pn-art" data-m-hide style="'+at(0,0,1600)+'">'+pic(D+'u01-plate','')+'</div>'+
    '<h2 class="u01t" id="u01h" style="'+at(62,170,900)+'">Unmapped</h2>'+
    '<p class="u01s" style="'+at(67,385,700)+'">A multi - device travel experience</p>'+
    '<p class="u01b" style="'+at(67,433,620)+'">'+HB(['A hybrid travel system integrating mobile planning with real-time XR','guidance.'])+'</p>'+
    '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'u01-art','The Unmapped phone app showing Good morning, Anaya with today\u2019s plan of Tokyo stops and active quests, beside XR glasses whose lens shows 12:10 PM, Cord Street and Cultural Trail Configured.')+'</div>'+
    '<p class="u01p" style="'+at(67,1204,333,72)+'">UI/UX and XR Design</p>'+
  '</section>';

  function tx(x,y,w,cls,html,st){return '<p class="'+cls+'" style="'+at(x,y,w)+(st||'')+'">'+html+'</p>';}
  function grad(x,y,size,t,lvl){return '<h'+(lvl||2)+' class="ugrad" style="'+at(x,y)+'font-size:'+u(size)+';line-height:'+u(size*1.12)+'">'+t+'</h'+(lvl||2)+'>';}
  P['images/unmapped/02.jpg']=
  '<section class="pn pn-u" style="aspect-ratio:1600/762;background:#fff" aria-label="Project overview">'+
    grad(80,52,160,'Project',2)+'<p class="ugrad" aria-hidden="true" style="'+at(80,227)+'font-size:'+u(160)+';line-height:'+u(179)+'">Overview</p>'+
    tx(81,448,700,'u-body',HB(['Unmapped is a hybrid travel experience that connects mobile','planning with real-time XR navigation. The system supports the full','travel journey: from trip preparation and itinerary planning to on-','ground exploration and memory capture.']))+
    tx(81,598,700,'u-body',HB(['By combining a mobile application with an XR wearable interface,','the platform enables travelers to plan efficiently, navigate','intuitively, and document experiences seamlessly across devices.']))+
    '<dl class="u02m" style="'+at(1117,92,460)+'"><div><dt>Project Type</dt><dd>Multi-Device Travel System</dd></div><div><dt>Platforms</dt><dd>Mobile App + XR Wearable</dd></div><div><dt>Duration</dt><dd>1 month</dd></div></dl>'+
    '<h3 class="u-h3" style="'+at(1116,314)+'">Team Roles</h3>'+
    [[396,'XR &amp; UX Design - Aashika Vinod',['Designed the XR wearable interface, interaction flows, and','system information architecture.']],[515,'UI &amp; UX Design - Angela Pearl Bunga',['Designed the mobile application interface and contributed to','user research and feature structure.']],[634,'UI &amp; UX Design - Ipshita Mishra',['Designed the mobile application interface and flows.','Contributed to user research, feature structure and organisation.']]].map(function(r){return '<div class="u02r" style="'+at(1117,r[0],480)+'"><h4>'+r[1]+'</h4><p>'+HB(r[2])+'</p></div>';}).join('')+
  '</section>';
  P['images/unmapped/03.jpg']=
  '<section class="pn pn-u" style="aspect-ratio:1600/1044" aria-labelledby="u03h">'+
    '<div class="pn-art" data-m-hide style="'+at(0,0,1600)+'">'+pic(D+'u03-plate','')+'</div>'+
    '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'u03-m','A traveller in a sun hat looking out over a blue bay and green hills.')+'</div>'+
    '<h2 class="ugrad" id="u03h" style="'+at(104,430)+'font-size:'+u(150)+';line-height:'+u(168)+'">Process</h2>'+
    '<ol class="u03s" style="'+at(0,0,1,1)+'">'+[[110,108,'Discover',283,200,['Understanding the travel experience','and identifying gaps in existing','navigation tools.'],0],[613,108,'Research',794,200,['Collecting insights through user','research and organizing information','through card sorting.'],0],[774,423,'Define',956,500,['Structuring the system through','feature inventory, information','architecture, and sitemap','development.'],1],[110,736,'Ideate',291,831,['Exploring possible interaction','concepts through Crazy 8s and','concept sketches.'],0],[613,736,'Design',795,831,['Developing the interface and','interaction model for both the','mobile app and XR wearable.'],0]].map(function(c){
      return '<li><b class="'+(c[6]?'on':'')+'" style="'+at(c[0],c[1],201,52)+'">'+c[2]+'</b><p class="'+(c[6]?'on':'')+'" style="'+at(c[3]-200,c[4],400)+'">'+HB(c[5])+'</p></li>';}).join('')+'</ol>'+
  '</section>';
  P['images/unmapped/04.jpg']=
  '<section class="pn pn-u" style="aspect-ratio:1600/1100" aria-labelledby="u04h">'+
    '<div class="pn-art" data-m-hide style="'+at(0,0,1600)+'">'+pic(D+'u04-plate','')+'</div>'+
    '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'u04-m','Hot-air balloons over a rocky valley, with two travellers taking photos.')+'</div>'+
    '<h2 class="ugrad" id="u04h" style="'+at(800,50)+'font-size:'+u(158)+';line-height:'+u(176)+'">Discover</h2>'+
    tx(760,318,752,'u-lead',HB(['Travel planning and navigation often rely on multiple','disconnected tools, creating friction during the actual','travel experience.']),'text-align:right')+
    [[268,568,'Scattered Travel Tools',632,['Planning a trip usually means','jumping between multiple apps:','one for itineraries, another for maps,','and another to save places. This','constant switching makes the','experience feel scattered rather','than seamless.']],[790,728,'Inconvenient Navigation',797,['While exploring a new place,','travelers often have to keep','checking their phones for directions.','It pulls their attention away from','what\u2019s around them and makes the','experience feel less natural and not','discovery-oriented.']],[1314,644,'Memories Captured Later',728,['A lot of travel memories get saved','after the moment actually happens;','in photos, notes, or posts after the','trip. By that point, the moment has','already passed and it doesn\u2019t feel as','meaningful.']]].map(function(c){return '<div class="u04c" style="'+at(c[0]-200,c[1],400)+'"><h3>'+c[2]+'</h3><p style="margin-top:'+u(c[3]-c[1]-36)+'">'+HB(c[4])+'</p></div>';}).join('')+
  '</section>';
  P['images/unmapped/05.jpg']=
  '<section class="pn pn-u" style="aspect-ratio:1600/1033" aria-labelledby="u05h">'+
    '<div class="pn-art" data-m-hide style="'+at(0,0,1600)+'">'+pic(D+'u05-plate','A traveller with a backpack in a station, surrounded by four tilted quotes from interviews.')+'</div>'+
    '<h2 class="ugrad" id="u05h" style="'+at(84,24)+'font-size:'+u(150)+';line-height:'+u(168)+'">Research</h2>'+
    '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'u05-m','A traveller with a backpack in a station, surrounded by tilted interview quotes.')+'</div>'+
    '<ul class="u05q pn-sr2">'+['Guided tours feel rushed and scripted. Like ticking boxes instead of experiencing anything.','Wish I had explored smaller towns or villages outside the main cities. But I didn\u2019t know how to find them.','Some attractions were overhyped online. Waited in long queues only to feel like we wasted time.','I kept checking my phone for directions and missed what was around me.'].map(function(q){return '<li>\u201c'+q+'\u201d</li>';}).join('')+'</ul>'+
    '<h3 class="u-h3" style="'+at(990,86)+'font-size:'+u(22)+'">Interviews</h3>'+
    tx(989,167,540,'u-body',HB(['We conducted interviews with our target user group','to understand emotional patterns, behaviours, and','pain points.']))+
    '<div class="u05p" style="'+at(0,0,1,1)+'"><p class="u05pill" style="'+at(1010,302,246,68)+'">Problems</p><ul>'+[[504,'Over-commercialised Experiences'],[598,'Information Overload During Planning'],[692,'Rigid Itineraries'],[786,'Hesitation in Unfamiliar Environments'],[880,'Travel is planned, not discovered']].map(function(r){return '<li style="'+at(1045,r[0],360)+'">'+r[1]+'</li>';}).join('')+'</ul></div>'+
  '</section>';

  P['images/unmapped/06.jpg']=
  '<section class="pn pn-u" style="aspect-ratio:1600/1865" aria-labelledby="u06h">'+
    '<div class="pn-art" data-m-hide style="'+at(0,0,1600)+'">'+pic(D+'u06-plate','')+'</div>'+
    '<h2 class="ugrad" id="u06h" style="'+at(92,92)+'font-size:'+u(150)+';line-height:'+u(168)+'">Persona</h2>'+
    '<h3 class="u-h3" style="'+at(96,327)+'">Target Audience</h3>'+
    tx(97,380,900,'u-body',HB(['UNMAPPED is designed primarily for independent travellers','and explorers between their early 20s and mid-30s. These users are digitally confident,','experience-driven, and prefer authentic, flexible travel over rigid tour structures.']))+
    '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'u06-m1','Portrait of Anaya, smiling, in an orange jacket with a backpack and binoculars.')+'</div>'+
    '<blockquote class="u06q" style="'+at(764,612,700)+'">'+HB(['Guided tours feel rushed and scripted.','Like ticking boxes instead of experiencing anything.'])+'</blockquote>'+
    '<div class="u06id" style="'+at(0,0,1,1)+'"><p class="u06n" style="'+at(870,814)+'">Anaya K.</p><p class="u06r" style="'+at(873,921)+'">Software Engineer</p>'+
      '<dl style="'+at(704,1008,600)+'"><div><dt>Age:</dt><dd>24</dd></div><div><dt>Country:</dt><dd>India</dd></div><div><dt>Travel Style:</dt><dd>Solo-traveller</dd></div></dl></div>'+
    '<div class="u06c" style="'+at(0,0,1,1)+'"><p class="u06pill" style="'+at(108,1356,194,56)+'">Preferences</p>'+tx(230,1466,260,'u06t','<span class="hb">Loves slow travel</span> <span class="hb u06b">Enjoys immersive</span> <span class="hb">experiences</span>')+tx(230,1622,260,'u06t','Hates Tourist traps')+'</div>'+
    '<div class="u06c u06pl" style="'+at(0,0,1,1)+'"><p class="u06pill" style="'+at(606,1356,195,57)+'">Planning Style</p><ul style="'+at(628,1440,390)+'">'+['Prefers slow, immersive travel','Likes flexible itineraries','Enjoys organic exploration','Values local experiences','Researches cultural activities'].map(function(t){return '<li>'+t+'</li>';}).join('')+'</ul></div>'+
    '<div class="u06c u06pe" style="'+at(0,0,1,1)+'"><p class="u06pill" style="'+at(1104,1356,195,57)+'">Personality</p>'+[[1442,'Cautious','Care free'],[1522,'Spontaneous','Organised'],[1601,'Familiarity-seeker','Explorer']].map(function(r){return '<p class="u06sl" style="'+at(1111,r[0],367)+'"><span>'+r[1]+'</span><span>'+r[2]+'</span></p>';}).join('')+'</div>'+
  '</section>';
  var J7={"pills": [[38, 237], [261, 429], [454, 585], [610, 769], [793, 908], [932, 1030], [1054, 1247], [1272, 1561]], "y": [385, 442]};
  P['images/unmapped/07.jpg']=
  '<section class="pn pn-u" style="aspect-ratio:1600/1048" aria-labelledby="u07h">'+
    '<div class="pn-art" data-m-hide style="'+at(0,0,1600)+'">'+pic(D+'u07-plate','')+'</div>'+
    '<h2 class="ugrad" id="u07h" style="'+at(80,98)+'font-size:'+u(150)+';line-height:'+u(168)+'">Journey Map</h2>'+
    '<div class="pn-art pn-mob pn-wide" style="'+at(0,0,1,1)+'">'+pic(D+'u07-m','Journey map chart: the traveller\u2019s mood across seven phases, starting delighted at inspiration, dropping to frustrated while researching and booking a tour, rising during preparation and arrival, dipping to frustrated while following the itinerary, and recovering at the end. The research, preparation and itinerary stretches are highlighted.')+'</div>'+
    '<ol class="u07ph" aria-label="Journey phases">'+['Inspiration','Research','Book a Tour','Prepare','Arrive','Follow itinerary','Complete trip and reflect'].map(function(t,i){var r=J7.pills[i+1];return '<li style="'+at(r[0],J7.y[0],r[1]-r[0]+1,J7.y[1]-J7.y[0]+1)+'">'+t+'</li>';}).join('')+'</ol>'+
    '<ul class="u07em" aria-label="Mood scale">'+[[505,'Delighted'],[585,'Pleased'],[665,'Low'],[745,'Frustrated']].map(function(r){return '<li style="'+at(50,r[0],150)+'">'+r[1]+'</li>';}).join('')+'</ul>'+
    tx(262,868,800,'u-cap','The steps highlighted in red are the areas we chose to improve in our solution.')+
  '</section>';
  P['images/unmapped/08.jpg']=
  '<section class="pn pn-u" style="aspect-ratio:1600/1380" aria-labelledby="u08h">'+
    '<div class="pn-art" data-m-hide style="'+at(0,0,1600)+'">'+pic(D+'u08-plate','')+'</div>'+
    '<div class="u08ps" style="'+at(0,0,1,1)+'"><h2 id="u08h" style="'+at(202,110)+'">PROBLEM STATEMENT</h2><p style="'+at(591,97,860)+'">'+HB(['When travellers rely on pre-planned itineraries and screen-','based navigation to explore new destinations, travel becomes','rigid and search-driven, resulting in reduced spontaneity and','shallow engagement with authentic local experiences.'])+'</p></div>'+
    '<h3 class="ugrad" style="'+at(86,524)+'font-size:'+u(150)+';line-height:'+u(168)+'">LATCH Analysis</h3>'+
    tx(91,730,950,'u-cap',HB(['To explore different structural possibilities, the LATCH framework (Location, Alphabet, Time,','Category, Hierarchy) was applied.']))+
    '<ul class="u08l" style="'+at(0,0,1,1)+'">'+[[889,'Location','Useful for map-based interface but insufficient.','partial'],[971,'Alphabetic','Not suitable for task based navigation','rejected'],[1055,'Time','Strong journey logic (before, during, after)','used'],[1141,'Category','Clear grouping by user intent','used'],[1228,'Hierarchy','Needed for multi-device distribution','used']].map(function(r){return '<li style="'+at(128,r[0],320)+'"><b><span>'+r[1].charAt(0)+'</span>'+r[1].slice(1)+'</b><span>'+r[2]+'</span><i class="pn-sr2">('+r[3]+')</i></li>';}).join('')+'</ul>'+
    tx(682,1006,150,'u-cap u08mid',HB(['We created 7','categories by','which we can','organise our IA']))+
    '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'u08-m2','A hub diagram with seven categories around a centre: navigate, plan, community, remember, interact, learn and discover.')+'</div>'+
    '<ul class="u08c" aria-label="The seven categories">'+[[1207,928,'Navigate'],[1351,925,'Plan'],[1441,1041,'Community'],[1410,1180,'Remember'],[1279,1242,'Interact'],[1146,1178,'Learn'],[1113,1036,'Discover']].map(function(c){return '<li style="'+at(c[0]-60,c[1]-12,120)+'">'+c[2]+'</li>';}).join('')+'</ul>'+
  '</section>';

  function tree(nodes){return '<ul>'+nodes.map(function(n){return typeof n==='string'?'<li>'+n.replace(/&/g,'&amp;')+'</li>':'<li>'+n[0].replace(/&/g,'&amp;')+tree(n[1])+'</li>';}).join('')+'</ul>';}
  var IA10=[["Plan", [["Trip Planning", ["Destination Selection", "Itinerary Building", ["Budget Planning", ["Compare Prices", "Fare & Cost Breakdown"]]]], ["Preparation & Readiness", ["Packing Recommendations", "Weather Consideration", "Equipment Preparation"]]]], ["Navigate", [["Route Guidance", ["Directions", "Alternative Routes", ["Modes of Travel", ["Walk", "Trek", "Run", "Vehicle"]]]], ["Distance & Duration", ["Distance Between Destinations", "Estimated Duration", "Fare Estimates"]]]], ["Discover", [["Places", ["Restaurants", "Museums", "Nature Spots", "Shops", "Events", "Venues"]], ["Experiences", [["Side Quests", ["Activity Challenges"]], ["Immersive Storytelling", ["Themed Trails"]]]]]], ["Information & Context", [["Cultural Context", ["Cultural Insights", "Local Etiquette"]], ["Language & Communication", ["Language Assistance", "Signage Interpretation"]], ["Timings & Alerts", ["Opening Hours", "Weather Updates", "Travel Advisories"]]]], ["Community & Contributions", [["User Contributions", ["Reviews & Ratings", "Suggestions"]], ["Shared Knowledge", ["Shared Itineraries", "Community Recommendations"]]]], ["Recall & Reflect", [["Documentation", [["Digital Travel Journal", ["Notes", "Pictures"]]]], ["Digital Collectibles", ["Badges", "Stamps", "Souvenir Recommendations"]], ["Rewards & Milestones", ["Achievements", "Postcards"]]]]],SM11=[["Home", ["Today\u2019s Plan", "Nearby Places", "Quick Navigation", "Active Quests", ["Journal", ["Travel Entries", "Collectibles", "Rewards", "Postcards"]]]], ["Explore", ["Plan (opens Day-to-day Planning)", ["Places", ["Restaurants", "Museums", "Nature", "Shops", "Events"]], ["Experiences", ["Side Quests", "Immersive Storytelling"]]]], ["Day-to-day Planning", [["Trip Builder", ["Itinerary", "Budget", "Compare Prices"]], ["Preparation", ["Packing List", "Weather Forecast", "Equipment Checklist"]]]], ["Navigate", ["Search Destination", "Route Options", "Distance & Duration", "Mode of Travel"]], ["Community", ["Reviews", "Recommendations"]], ["Profile & Settings", ["Account", "Preferences", "Language", "Wearable Setup", "Tutorial / Help"]]];
  P['images/unmapped/09.jpg']=
  '<section class="pn pn-u" style="aspect-ratio:1600/1332" aria-labelledby="u09h">'+
    '<div class="pn-art" data-m-hide style="'+at(0,0,1600)+'">'+pic(D+'u09-plate','')+'</div>'+
    '<h2 class="ugrad" id="u09h" style="'+at(84,78)+'font-size:'+u(150)+';line-height:'+u(168)+'">Card Sorting</h2>'+
    '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'u09-m','A participant sorting digital cards on a laptop during a card sorting session, with the resulting tree of feature groups behind.')+'</div>'+
    '<div class="u09c" style="'+at(130,374,560)+'"><p>'+HB(['The majority of the participants in the card','sorting (open and closed) were able to','categorize the cards under the correct','feature menu.'])+'</p><p>'+HB(['We matched the <b><i>Users\u2019 Mental Model</i></b> and','tried to use terminology they were familiar','with, for feature names.'])+'</p></div>'+
    '<ul class="u09b" style="'+at(118,904,300)+'"><li><b>Digital Cards</b> created on Figjam</li><li><b>Core concept</b> explained to all participants <b>in brief</b></li><li><b>Observational notes</b> recorded</li></ul>'+
  '</section>';
  P['images/unmapped/10.jpg']=
  '<section class="pn pn-u" style="aspect-ratio:1600/987" aria-labelledby="u10h">'+
    '<div class="pn-art" data-m-hide style="'+at(0,0,1600)+'">'+pic(D+'u10-plate','Information architecture tree with six sections: Plan, Navigate, Discover, Information and Context, Community and Contributions, and Recall and Reflect, each split into groups and features.')+'</div>'+
    '<h2 id="u10h" class="u10h" style="'+at(84,62)+'font-size:'+u(150)+';line-height:'+u(141)+'"><span class="ugrad">Information</span> <span class="ugrad">Architecture</span></h2>'+
    '<div class="pn-art pn-mob pn-wide" style="'+at(0,0,1,1)+'">'+pic(D+'u10-m','Information architecture tree.')+'</div>'+
    '<div class="u-tree pn-sr2" aria-label="Information architecture">'+tree(IA10)+'</div>'+
  '</section>';
  P['images/unmapped/11.jpg']=
  '<section class="pn pn-u" style="aspect-ratio:1600/1007" aria-labelledby="u11h">'+
    '<div class="pn-art" data-m-hide style="'+at(0,0,1600)+'">'+pic(D+'u11-plate','Sitemap with six areas: Home, Explore, Day-to-day Planning, Navigate, Community, and Profile and Settings, each with its screens.')+'</div>'+
    '<h2 class="ugrad" id="u11h" style="'+at(84,34)+'font-size:'+u(150)+';line-height:'+u(168)+'">Sitemap</h2>'+
    '<div class="pn-art pn-mob pn-wide" style="'+at(0,0,1,1)+'">'+pic(D+'u11-m','Sitemap diagram.')+'</div>'+
    '<div class="u-tree pn-sr2" aria-label="Sitemap">'+tree(SM11)+'</div>'+
  '</section>';
  P['images/unmapped/12.jpg']=
  '<section class="pn pn-u" style="aspect-ratio:1600/792" aria-labelledby="u12h">'+
    '<div class="pn-art" style="'+at(0,0,1600)+'">'+pic(D+'u12-plate','A tilted collage of greyscale low-fidelity wireframes for the phone app: home, plans, lists, profile and settings screens, and map views.')+'</div>'+
    '<h2 class="ugrad" id="u12h" style="'+at(78,32)+'font-size:'+u(150)+';line-height:'+u(168)+'">Low-fi Screens</h2>'+
  '</section>';

  var NB13=[[308, 920, 464, 983], [1107, 876, 1339, 1001], [734, 1481, 908, 1547], [813, 1633, 956, 1700], [349, 2254, 613, 2357], [767, 2246, 944, 2384], [1186, 2245, 1441, 2380], [717, 2680, 883, 2796], [392, 2867, 625, 2942], [738, 2892, 862, 2912], [1056, 2872, 1230, 2911], [723, 3777, 877, 3845], [689, 3888, 940, 3951], [736, 4853, 911, 4920], [541, 5005, 715, 5074], [958, 5018, 1100, 5063], [951, 5696, 1107, 5761]],N13=[["Scroll", "Recommended", "Activities, etc."], ["Scroll for", "Timings and", "Information", "about nearby", "Destinations"], ["Navigate to", "\u2018Explore\u2019 tab", "\u2018Plan\u2019 Page opens"], ["Change to", "\u2018Places\u2019 tab on", "\u2018Explore\u2019 page"], ["Change to", "\u2018Experiences\u2019 tab", "on \u2018Explore\u2019 page"], ["Pick a Quest to", "open \u2018Navigation\u2019", "or access", "through", "\u2018Navigate\u2019 Tab in", "Navigation Bar"], ["Exit \u2018Quest", "Progress\u2019 pull up", "menu to access", "full screen map", "navigation"], ["Navigate to", "\u2018Community\u2019", "tab", "\u2018Recommendati", "ons\u2019 Page opens"], ["Navigate to", "\u2018Community\u2019 tab", "\u2018Chat\u2019 Page opens"], ["Open a chat"], ["Open Group chat", "information"], ["Tap on Profile", "picture to open", "User profile"], ["Scroll to find Badges", "and Permissions"], ["Navigate to \u2018Digital", "Journal\u2019 from", "Navigation Bar"], ["Tap on \u2018Edit", "Scrapbook\u2019 to", "open a new page"], ["Add elements", "and edit page"], ["Save Journal", "Page that can", "later be printed"]],CAP13=[[217, 1405, "Home Page", ""], [618, 1406, "Home Scroll", ""], [1022, 1409, "Explore Page - Planning", ""], [1426, 1412, "Trip Scheduling", "Recommendations based on|your interests!"], [266, 2187, "Activity Discovery", "Explore - Places tab"], [618, 2185, "Quest Selection", "Explore - Experiences tab"], [1033, 2184, "Navigation Screen", "with Quest Progress"], [1425, 2184, "Navigation Screen", "with Full screen Map"], [295, 3445, "Community Feed", ""], [610, 3451, "Community Chats", ""], [940, 3451, "Chat Page", ""], [1286, 3444, "Community Information", ""], [628, 4500, "User Profile", ""], [985, 4500, "Preferences", ""], [457, 5618, "Digital Journal", ""], [839, 5625, "Edit Scrapbook", ""], [1209, 5625, "Add Elements and", "Edit Page"], [839, 6313, "Save Journal Page", ""]],G13=[["u13-g1", "Home page, home scroll, the explore page for planning, and trip scheduling with recommendations.", [0, 1, 2], [0, 1, 2, 3]], ["u13-g2", "Activity discovery, quest selection, and navigation screens with quest progress and a full-screen map.", [3, 4, 5, 6], [4, 5, 6, 7]], ["u13-g3", "Community feed, community chats, a chat page and community information.", [7, 8, 9, 10], [8, 9, 10, 11]], ["u13-g4", "User profile with badges and stamps, and preferences.", [11, 12], [12, 13]], ["u13-g5", "Digital journal, edit scrapbook, and adding elements to a journal page.", [13, 14, 15], [14, 15, 16]], ["u13-g6", "Saving a journal page, with a save this page prompt.", [16], [17]]],NB15=[[850, 980, 1015, 1020], [618, 1446, 768, 1490], [870, 1747, 996, 1791], [686, 2129, 813, 2168], [810, 2541, 924, 2584], [624, 2920, 729, 2960], [831, 3231, 949, 3274], [618, 3706, 736, 3746], [842, 4064, 978, 4108]],N15=[["User voice input", "of destination"], ["Navigation", "arrows appear"], ["Travel Mood", "Adjustment"], ["System", "recalculates"], ["Contextual", "discovery"], ["Progress bar", "restarts"], ["User accepts", "side quest"], ["Destination", "reached"], ["User saves to", "journal"]],T15=[[374, 930, "Idle State"], [1230, 1253, "Route Confirmation"], [377, 1652, "Navigation Activated"], [1229, 1974, "Mood Change Choices"], [376, 2376, "Route Adjustment Loading"], [1229, 2695, "New trail activated"], [376, 3169, "Side quest pop-up"], [1230, 3496, "Route Adjusting to side quest"], [375, 3961, "Arrival Confirmation"], [1249, 4322, "Saved to Journal Confirmation"]];
  function note(b,lines){return '<p class="unote" style="'+at(b[0]-60,b[1]-3,b[2]-b[0]+120)+'">'+HB(lines)+'</p>';}
  function cap(c){return '<p class="ucap" style="'+at(c[0]-170,c[1]-2,340)+'"><b>'+c[2]+'</b>'+(c[3]?'<span>'+HB(c[3].split('|'))+'</span>':'')+'</p>';}
  P['images/unmapped/13.jpg']=
  '<section class="pn pn-u" style="aspect-ratio:1600/6987" aria-labelledby="u13h">'+
    '<div class="pn-art" data-m-hide style="'+at(0,0,1600)+'">'+pic(D+'u13-plate','')+'</div>'+
    '<h2 class="ugrad" id="u13h" style="'+at(70,98)+'font-size:'+u(150)+';line-height:'+u(168)+'">App UI</h2>'+
    tx(84,368,1060,'u-body u-big',HB(['The application interface supports travelers during the journey by providing','<b><i>recommendations catered to their interests</i></b> and providing <b><i>real-time</i></b>','<b><i>navigation.</i></b>','It allows users to <b><i>explore nearby areas</i></b> and <b><i>collect stories and badges</i></b>, as','well as <b><i>discounts with Quest Partners.</i></b>']))+
    [[305,722,'Home, Explore, Navigate',[0,1]],[561,2564,'Community',[2]],[585,3662,'User Profile',[3]],[510,4740,'Digital Journal',[4,5]]].map(function(h){return '<h3 class="ugrad u13s" style="'+at(h[0],h[1])+'">'+h[2]+'</h3>'+
      h[3].map(function(gi){var g=G13[gi];return '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+g[0],g[1])+'</div>'+g[3].map(function(k){return cap(CAP13[k]);}).join('')+'<div class="unotes">'+g[2].map(function(k){return note(NB13[k],N13[k]);}).join('')+'</div>';}).join('');}).join('')+
    tx(250,6580,1100,'u-body u-big',HB(['It allows for <b><i>interactions</i></b> with <b><i>other users and locals</i></b> creating a sense of','<b><i>Community.</i></b>','The application encourages <b><i>Post Journey Reflection</i></b> through the <b><i>Digital Journal</i></b>','feature, allowing them to add stamps, badges, stories and photographs collected','along their Journey.','The application is <b><i>connected</i></b> to the <b><i>Wearable XR Glasses</i></b>, that can be <b><i>controlled</i></b>','through the <b><i>app settings.</i></b>']))+
  '</section>';
  P['images/unmapped/14.jpg']=
  '<section class="pn pn-u" style="aspect-ratio:1600/903"><div class="pn-art" style="'+at(0,0,1600)+'">'+pic(D+'u14','A tilted grid of the finished Unmapped phone app screens: home with today\u2019s plan and active quests, explore pages, quest selection, navigation maps, community chats, the user profile and the digital journal.')+'</div></section>';
  P['images/unmapped/15.jpg']=
  '<section class="pn pn-u" style="aspect-ratio:1600/4940" aria-labelledby="u15h">'+
    '<div class="pn-art" data-m-hide style="'+at(0,0,1600)+'">'+pic(D+'u15-plate','')+'</div>'+
    '<h2 id="u15h" class="u10h" style="'+at(84,62)+'font-size:'+u(150)+';line-height:'+u(172)+'"><span class="ugrad">XR Navigation</span> <span class="ugrad">Experience</span></h2>'+
    tx(443,492,1080,'u-body u-big',HB(['The wearable interface supports travelers during the journey by providing <b><i>real-</i></b>','<b><i>time navigation</i></b> and <b><i>contextual prompts</i></b> directly in their field of view. Instead','of constantly checking their phones, users receive <b><i>directional cues</i></b>, <b><i>route</i></b>','<b><i>updates</i></b>, and <b><i>nearby discoveries</i></b> through subtle overlays on the glasses.']))+
    tx(443,692,1080,'u-body u-big',HB(['This allows travelers to stay present in their surroundings while still receiving','guidance, making exploration feel more <b><i>natural</i></b> and <b><i>less device-dependent</i></b>.']))+
    '<ol class="u15s">'+T15.map(function(t,i){return '<li><h4 style="'+at(t[0]-260,t[1]-4,520)+'">'+t[2]+'</h4><div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'u15-s'+i,'XR glasses view, state '+(i+1)+': '+t[2]+'.')+'</div>'+(i<9?note(NB15[i],N15[i]):'')+'</li>';}).join('')+'</ol>'+
    tx(62,4570,800,'u-body u-big u15end',HB(['The wearable enables travelers to navigate, discover, and','capture moments in real time without breaking the flow of','the journey.']))+
  '</section>';
  P['images/unmapped/16.jpg']=
  '<section class="pn pn-u" style="aspect-ratio:1600/903"><div class="pn-art" style="'+at(0,0,1600)+'">'+pic(D+'u16','A tilted grid of the finished XR glasses views across a street scene: idle state, route confirmation, navigation arrows, travel mood choices, a side quest pop-up, arrival and journal confirmations.')+'</div></section>';

  P['images/unmapped/17.jpg']=
  '<section class="pn pn-u" style="aspect-ratio:1600/1851" aria-labelledby="u17h">'+
    '<div class="pn-art" data-m-hide style="'+at(0,0,1600)+'">'+pic(D+'u17-plate','')+'</div>'+
    '<h2 id="u17h" class="u10h" style="'+at(66,126)+'font-size:'+u(150)+';line-height:'+u(130)+'"><span class="ugrad">Reflections &amp;</span> <span class="ugrad">Learnings</span></h2>'+
    [[120,'Key Insights','',['Users value confidence and clarity over having more options','Constant phone checking breaks immersion and disrupts the experience','Exploration drops significantly when users feel uncertain or unsure'],136],
     [622,'Constraints','dk',['Limited project timeline of one month to create a full system design','First-time designing for XR interactions and spatial interfaces','Unable to conduct real-world usability testing for XR experience'],632],
     [1106,'Design Decisions','',['Introduced side-quests to guide and structure exploration','Moved navigation from screens to XR-based overlays as assistive technology','Split the system into mobile for planning and XR for exploration'],1116]].map(function(c){
       return '<div class="u17c '+c[2]+'"><h3 style="'+at(c[0]+(c[0]===1106?94:80),546,230,34)+'">'+c[1]+'</h3><ul style="'+at(c[4],620,348)+'">'+c[3].map(function(t){return '<li>'+t+'</li>';}).join('')+'</ul></div>';}).join('')+
    [[293,'Aashika Vinod',['I started by thinking in terms of','screens as the main form of digital','experiences, but quickly shifted to','focusing on the system as a whole.','Working with XR pushed me to','consider space, movement, and','real-world context, and designing','across mobile and XR helped me','think more about connected','interactions'],1128],
     [764,'Angela Pearl',['This project was incredibly','rewarding. Analysing user','behaviour and decision-making','patterns offered fascinating','insights into how individuals','mentally structure their','experiences. Exploring the','emerging field of XR gave me a','compelling glimpse into the future','of immersive interactions.'],1128],
     [1274,'Ipshita Mishra',['Working with XR integration helped me','think in a new space, allowing me to','focus on systems and connections as a','whole rather than just individual','screens. Understanding users, their','mental models and their decision-','making gave me a clearer perspective','on User behaviour. These learnings will','be immensely valuable for exploring the','future of immersive interactive systems.'],1138]].map(function(p){
       return '<div class="u17t"><h4 style="'+at(p[0]-200,1060,400)+'">'+p[1]+'</h4><p style="'+at(p[0]-230,p[3],460)+'">'+HB(p[2])+'</p></div>';}).join('')+
    tx(200,1610,1200,'u17tag',HB(['UNMAPPED - A travel experience that seamlessly connects','planning and exploration through mobile and XR.']))+
  '</section>';
  window.PANELS=window.PANELS||{};
  for(var k in P) window.PANELS[k]=P[k];
})();
