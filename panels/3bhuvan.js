/* ============================================================
   3BHUVAN PANELS, rebuilt as real HTML (see panels/panels.css).
   Keyed by the original panel image; numbers are panel pixels
   on the original 1600px design.
   ============================================================ */
(function(){
  function u(n){return 'calc('+n+'*var(--u))';}
  function at(l,t,w,h){return 'left:'+u(l)+';top:'+u(t)+';'+(w!=null?'width:'+u(w)+';':'')+(h!=null?'height:'+u(h)+';':'');}
  function pic(base,alt,style){return '<picture><source type="image/webp" srcset="'+base+'.webp"><img src="'+base+'.jpg" alt="'+alt+'" loading="lazy" decoding="async"'+(style?' style="'+style+'"':'')+'></picture>';}
  var HB=function(lines){return lines.map(function(l){return '<span class="hb">'+l+'</span>';}).join(' ');};
  var D='images/3bhuvan/pn/';
  var P={};
  function nav(on){var items=[['CONTEXT',117],['UNDERSTAND',283],['FIGURE OUT',434],['DESIGN',588],['HANDOFF',699],['BEYOND',825]];
    return '<nav class="bnav bm" aria-hidden="true" style="'+at(0,0,1,1)+'">'+items.map(function(it,i){return '<span class="'+(i===on?'on':'')+'" style="'+at(it[1]-15,63)+'"><i></i>'+it[0]+'</span>';}).join('')+
      (on===0?'<span class="bline" aria-hidden="true" style="'+at(196,69,58,1.5)+'background:var(--org)"></span>':'')+'</nav>';}
  P['images/3bhuvan/3b-01.jpg']=
  '<section class="pn pn-b" style="aspect-ratio:1600/1138;background:#FCF8ED" aria-labelledby="b01h">'+
    '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'b01-art','The 3Bhuvan dashboard on an isometric laptop in front of a temple tower drawn in linework.')+'</div>'+'<div class="pn-art" data-m-hide style="'+at(0,0,1600)+'">'+pic(D+'b01-plate','3Bhuvan cover: an isometric laptop showing the temple management dashboard, a receipt card and live-stream notice, in front of a temple tower drawn in architectural linework over an orange sun.')+'</div>'+
    '<p class="bm blabel" style="'+at(82,66)+'font-size:'+u(26.5)+';font-weight:700;letter-spacing:.03em;color:#737B8E;white-space:nowrap">PRODUCT DESIGN \u00b7 UX/UI \u00b7 COMPLEX SAAS SYSTEM</p>'+
    '<h2 class="bh btitle" id="b01h" style="'+at(70,288)+'font-size:'+u(268)+';line-height:1;font-weight:700;letter-spacing:-.045em;color:var(--brown);white-space:nowrap"><span class="b3">3</span>Bhuvan</h2>'+
    '<p class="bm bsub" style="'+at(83,612,560)+'font-size:'+u(34.5)+';line-height:'+u(44)+';font-weight:300;letter-spacing:0;text-transform:none;color:#727A8C">'+HB(['Enterprise SaaS platform','for temple operations'])+'</p>'+
    '<div class="bstats" style="'+at(0,0,1,1)+'">'+
      [[82,'AS REPORTED BY 3BHUVAN','10M<sup>+</sup>',['devotees managed','on the platform']],[282,'MY WORK','62',['frames designed','in the product']],[452,'MY WORK','4',['parts of the work I did:','product, website, brand,','social media']]].map(function(c){return '<div style="'+at(c[0],895,c[0]>400?240:190)+'"><p class="bm bo">'+c[1]+'</p><p class="bh">'+c[2]+'</p><p>'+HB(c[3])+'</p></div>';}).join('')+
      '<div class="bline" aria-hidden="true" style="'+at(257,908,1.5,134)+'"></div><div class="bline" aria-hidden="true" style="'+at(429,908,1.5,134)+'"></div>'+
    '</div>'+
  '</section>';
  var T02=[[1349,95,'DESIGN SUPERVISOR','c',''],[1350,116,'Guided the visual design work.','c','d'],[863,213,'MANAGING DIRECTOR','l',''],[863,234,'Co-founder, and my main stakeholder.','l','d'],
           [1382,347,'VISUAL FEEDBACK','l','o'],[1236,460,'THROUGHOUT','l','o'],[777,522,'BRIEFS + FEEDBACK','l','o'],[1451,600,'BRAND + WEBSITE','c',''],[1452,622,'Logo, identity, website, socials.','c','d'],
           [1147,642,'HANDOFF','l','o'],[1147,660,'UI, flows, specs','l','d'],[957,680,'PICKED UP,','r','o'],[957,699,'THEN EXPANDED','r','o'],[1019,733,'TIMELINES','l','o'],
           [760,882,'PREVIOUS DESIGNER','c',''],[760,904,'Left a few screens and a','c','d'],[760,922,'small design system.','c','d'],[1032,932,'HR, ACTING AS PM','c',''],[1050,952,'No dedicated PM on the team.','c','d'],
           [1350,894,'LEAD DEV + 1-2 DEVS','c',''],[1350,916,'I stayed on as UX advisor during the build.','c','d']];
  P['images/3bhuvan/3b-02.jpg']=
  '<section class="pn pn-b" style="aspect-ratio:1600/1000" aria-labelledby="b02h">'+nav(0)+
    '<p class="bm" style="'+at(105,190)+'font-size:'+u(11.5)+';color:var(--grey)">My contribution</p>'+
    '<h2 class="bh" id="b02h" style="'+at(104,220,520)+'font-size:'+u(64)+';line-height:'+u(80)+';font-weight:600">Where I fit in.</h2>'+
    '<p style="'+at(105,320,440)+'font-size:'+u(18.5)+';line-height:'+u(30)+';color:var(--muted)">'+HB(['I joined as an intern on the product UI. When I','moved to part-time, I advised on UX through','the build and took on the brand and socials.'])+'</p>'+
    '<div class="bline" aria-hidden="true" style="'+at(105,456,427,1.5)+'"></div><div class="bline" aria-hidden="true" style="'+at(105,557,427,1.5)+'"></div>'+
    '<div class="bstats2" style="'+at(0,0,1,1)+'">'+[[105,'8-9','MONTHS'],[255,'62','FRAMES'],[407,'4','DISCIPLINES']].map(function(c){return '<div style="'+at(c[0],470,140)+'"><p class="bh bo">'+c[1]+'</p><p class="bm">'+c[2]+'</p></div>';}).join('')+
      '<div class="bline" aria-hidden="true" style="'+at(235,456,1.5,101)+'"></div><div class="bline" aria-hidden="true" style="'+at(383,456,1.5,101)+'"></div></div>'+
    '<ol class="btl" style="'+at(104,590,440)+'">'+
      '<li><p class="bm bo">01 \u00b7 Intern</p><h3 class="bh">UI/UX &amp; Visual Designer</h3><p>Product IA, flows, UI and handoff</p></li>'+
      '<li class="on"><p class="bm bo">02 \u00b7 Part-time</p><h3 class="bh">+ Social Media Manager</h3><p>UX advisory through the build</p><p>Other UI projects, brand, website, socials</p></li></ol>'+
    '<p class="bm" style="'+at(104,851)+'font-size:'+u(11.5)+';color:var(--grey)">Tools</p>'+
    '<ul class="btools bm" style="'+at(104,877,470)+'">'+['Figma','Illustrator','Photoshop','Canva','Notion','ChatGPT','Claude','HTML/CSS'].map(function(t){return '<li class="bchip">'+t+'</li>';}).join('')+'</ul>'+
    '<div class="pn-art" style="'+at(640,86,960)+'">'+pic(D+'b02-diagram','Diagram of how I fit into the team: the managing director gave briefs and feedback, the design supervisor gave visual feedback, I picked up and expanded the previous designer\u2019s work, handed UI, flows and specs to the lead developer and one to two developers, stayed on as UX advisor, worked to timelines from HR acting as PM, and took on the brand and website.')+
      T02.map(function(t){var w=t[2].length*(t[4]==='d'?8.6:9.2)+20, x=t[3]==='c'?t[0]-w/2:(t[3]==='r'?t[0]-w:t[0]);
        return '<p class="pn-tag '+(t[4]==='d'?'bdesc':'btag bm'+(t[4]==='o'?' o':''))+'" style="'+at(x-640,t[1]-86,w)+'text-align:'+(t[3]==='c'?'center':(t[3]==='r'?'right':'left'))+'">'+t[2]+'</p>';}).join('')+
    '</div>'+
  '</section>';

  function navX(items,y,on,lineFirst){return '<nav class="bnav bm" aria-hidden="true" style="'+at(0,0,1,1)+'">'+items.map(function(it,i){return '<span class="'+(i===on?'on':'')+'" style="'+at(it[0],y)+'"><i></i>'+(i===on&&lineFirst?'<b class="bdash" aria-hidden="true"></b>':'')+it[1]+'</span>';}).join('')+'</nav>';}
  var CALL=[[651,165,'01',['TEMPLE','OPERATIONS']],[845,208,'02',['DEVOTEE &amp;','MEMBER SERVICES']],[1204,230,'04',['SMART MANAGEMENT','&amp; SECURITY']],[749,480,'03',['FINANCE &amp;','DONATIONS']],[1217,493,'05',['BRANDED','MOBILE APP']]];
  var ALSO=[['REAL-TIME','DASHBOARDS'],['REGIONAL','LANGUAGES'],['80G RECEIPTS +','COMPLIANCE'],['TALLY','INTEGRATION'],['ROLE-BASED','ACCESS'],['VOICE +','SENIOR-FRIENDLY UI']];
  P['images/3bhuvan/3b-03.jpg']=
  '<section class="pn pn-b" style="aspect-ratio:1600/599;background:#FBF5E9" aria-labelledby="b03h">'+
    '<div class="pn-art b03a" style="'+at(395,0,967)+'">'+pic(D+'b03-art','Isometric pencil drawing of a temple complex with its tower, halls, courtyards and water tank, with orange highlights marking where each part of the platform applies.')+
      CALL.map(function(c){return '<p class="pn-tag bcall" style="'+at(c[0]-395,c[1],200)+'"><b class="bh">'+c[2]+'</b><span class="bm">'+HB(c[3])+'</span></p>';}).join('')+'</div>'+
    '<div class="pn-art" data-m-hide style="'+at(1362,100,84)+'"><img loading="lazy" decoding="async" src="'+D+'b03-icons.png" alt="" style="width:100%"></div>'+
    '<div class="bline" aria-hidden="true" data-m-hide style="'+at(1363,60,1.5,40)+'"></div>'+
    navX([[57,'CONTEXT'],[187,'UNDERSTAND'],[318,'FIGURE OUT'],[449,'DESIGN'],[545,'HANDOFF'],[655,'BEYOND']],50,0,true)+
    '<h2 class="bh bt3" id="b03h" style="'+at(57,160,560)+'font-size:'+u(85)+';line-height:'+u(84)+';font-weight:700;letter-spacing:-.045em;color:var(--brown)"><span class="hb">So what is</span> <span class="hb"><span class="b3">3</span>Bhuvan?</span></h2>'+
    '<p style="'+at(60,352,420)+'font-size:'+u(25.5)+';line-height:'+u(32)+';font-weight:500;color:var(--ink)">'+HB(['Sacred management','for sacred spaces.'])+'</p>'+
    '<p style="'+at(60,440,440)+'font-size:'+u(16.4)+';line-height:'+u(26)+';color:#8C8F96">'+HB(['A digital platform for temple operations,','devotee services and the work behind them.'])+'</p>'+
    '<p class="bm bo b03b" style="'+at(1396,74)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.12em">Also built around</p>'+
    '<ul class="balso bm b03b" style="'+at(0,0,1,1)+'">'+ALSO.map(function(t,i){return '<li style="'+at(1452,[120,183,248,313,378,441][i],150)+'">'+HB(t)+'</li>';}).join('')+'</ul>'+
    '<p class="bm b03b" style="'+at(1401,520)+'font-size:'+u(9.5)+';color:#A9A39A;letter-spacing:.1em">As listed on 3bhuvan.com</p>'+
  '</section>';

  function sticky(x,y,w,h,lines,pad){return '<p class="bsticky" style="'+at(x+14,y+(pad||12),w-24)+'">'+HB(lines)+'</p>';}
  function col4(x,num,title,sub){return '<p class="bh bo" style="'+at(x,106)+'font-size:'+u(30)+';font-weight:600;line-height:'+u(36)+';letter-spacing:-.01em">'+num+'</p>'+
    '<h3 class="bm" style="'+at(x,150)+'font-size:'+u(15)+';font-weight:700;letter-spacing:.06em;color:var(--ink)">'+title+'</h3>'+
    '<p class="bm" style="'+at(x,180,330)+'font-size:'+u(10.5)+';line-height:'+u(18)+';color:#9A938A;letter-spacing:.12em">'+HB(sub)+'</p>';}
  P['images/3bhuvan/3b-04.jpg']=
  '<section class="pn pn-b" style="aspect-ratio:1600/1110" aria-labelledby="b04h">'+
    '<div class="pn-art" data-m-hide style="'+at(188,488,214)+'">'+pic(D+'b04-orn','')+'</div>'+
    navX([[65,'CONTEXT'],[223,'UNDERSTAND'],[359,'FIGURE OUT'],[497,'DESIGN'],[601,'HANDOFF'],[714,'BEYOND']],47,0,true)+
    '<p class="bm bo" style="'+at(64,111)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">The starting point</p>'+
    '<h2 class="bh" id="b04h" style="'+at(63,150,340)+'font-size:'+u(53)+';line-height:'+u(51)+';font-weight:700;letter-spacing:-.04em;color:var(--brown)">'+HB(['3Bhuvan','already existed','when I joined.'])+'</h2>'+
    '<p style="'+at(65,336,340)+'font-size:'+u(17.5)+';line-height:'+u(26.5)+';color:var(--muted)">'+HB(['3Bhuvan already had a working product,','a few screens and a long list of features','planned for later.'])+'</p>'+
    '<p style="'+at(65,431,340)+'font-size:'+u(17.5)+';line-height:'+u(26.5)+';color:var(--muted)">'+HB(['Nobody had worked out how it all fit','together yet, so <b style="color:var(--ink);font-weight:600">that became my job.</b>'])+'</p>'+
    '<div class="bline" aria-hidden="true" style="'+at(418,111,1.5,513)+'"></div><div class="bline" aria-hidden="true" style="'+at(803,111,1.5,513)+'"></div><div class="bline" aria-hidden="true" style="'+at(1188,111,1.5,513)+'"></div>'+
    col4(441,'01','THE BRIEF',['THE PROBLEM, PLUS A','LONG FEATURE LIST'])+
    '<div class="pn-art" data-m-hide style="'+at(436,226,356)+'">'+pic(D+'b04-c1','The brief: two blurred pages of the feature list, with key lines circled in orange.')+'</div>'+
    '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'b04-c1m','The brief: two blurred pages of the feature list, with key lines circled in orange.')+'</div>'+
    sticky(441,491,150,85,['18 modules,','72 features.','No priority order.'],11)+sticky(591,518,174,120,['Plans unlock 6, 14','or 18 modules, so','the nav had to work','for all three.'])+
    col4(826,'02','EXISTING SCREENS',['FROM THE DESIGNER','BEFORE ME'])+
    '<p class="bm btagx" style="'+at(997,457)+'">Sketch, not the actual UI</p>'+
    '<div class="pn-art" data-m-hide style="'+at(822,238,340)+'">'+pic(D+'b04-c2','Sketch of the existing screens: two disconnected windows with a question mark between them.')+'</div>'+
    '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'b04-c2m','Sketch of the existing screens: two disconnected windows with a question mark between them.')+'</div>'+
    sticky(826,488,171,65,['A few screens,','mostly core areas'],11)+sticky(972,523,176,65,['Nothing linking','them together yet'],11)+
    col4(1211,'03','EXISTING SYSTEM',['THE START OF A','DESIGN SYSTEM'])+
    '<p class="bm btagx" style="'+at(1497,457)+'">Sketch</p>'+
    '<div class="pn-art" data-m-hide style="'+at(1203,230,343)+'">'+pic(D+'b04-c3','Sketch of the existing system: a few colour swatches, a type sample, two buttons, and empty placeholders for components that did not exist yet.')+'</div>'+
    '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'b04-c3m','Sketch of the existing system: a few colour swatches, a type sample, two buttons, and empty placeholders for components that did not exist yet.')+'</div>'+
    sticky(1211,488,171,93,['Colours, type,','a handful of','components'],14)+sticky(1359,518,175,68,['Way smaller than','what was planned'],13)+
    '<div class="bline" aria-hidden="true" style="'+at(60,676,1499,1.5)+'"></div>'+
    '<p class="bm bo" style="'+at(64,706)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">What was missing</p>'+
    '<h3 class="bh" style="'+at(63,733,380)+'font-size:'+u(32)+';line-height:'+u(36)+';font-weight:700;letter-spacing:-.035em">'+HB(['The pieces were there,','but nothing connected them.'])+'</h3>'+
    '<div class="bline" aria-hidden="true" style="'+at(456,707,1.5,188)+'"></div>'+
    '<p style="'+at(482,724,560)+'font-size:'+u(17)+';line-height:'+u(27)+';color:var(--muted)">'+HB(['Before touching the UI, I had to work out where each feature','belonged and how people would reach it.'])+'</p>'+
    '<ul class="bchips2" style="'+at(0,0,1,1)+'">'+[[482,130,['Information','architecture']],[620,102,['User','flows']],[730,110,['Feature','priorities']],[848,94,['UI','design']]].map(function(c){return '<li style="'+at(c[0],797,c[1],60)+'">'+HB(c[2])+'</li>';}).join('')+'</ul>'+
    '<div class="bline" aria-hidden="true" style="'+at(60,880,862,1.5)+'"></div>'+
    '<p class="bm bo" style="'+at(63,907)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">What that meant</p>'+
    '<ol class="bmeant" style="'+at(0,0,1,1)+'">'+[[63,102,'01',['Sorting the list came first.'],['Some features mattered to','every temple. Others only to','the bigger ones.']],[358,404,'02',['Modules kept','overlapping.'],['Donations show up in profiles,','receipts and reports, so no','flow stood alone.']],[652,700,'03',['The old system set the','limits.'],['New screens had to match','what was built, and stay','realistic for a small dev team.']]].map(function(m){return '<li><span class="bh bo" style="'+at(m[0],936)+'">'+m[2]+'</span><h4 class="bh" style="'+at(m[1],938,230)+'">'+HB(m[3])+'</h4><p style="'+at(m[1],938+m[3].length*24+4,230)+'">'+HB(m[4])+'</p></li>';}).join('')+'</ol>'+
    '<div class="bline" aria-hidden="true" style="'+at(334,940,1.5,106)+'"></div><div class="bline" aria-hidden="true" style="'+at(630,940,1.5,106)+'"></div>'+
    '<div class="bline" aria-hidden="true" style="'+at(957,692,1.5,377)+'"></div>'+
    '<p class="bm bo" style="'+at(1338,712)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">The trade-off</p>'+
    '<h3 class="bh" style="'+at(1338,740,230)+'font-size:'+u(21.5)+';line-height:'+u(26)+';font-weight:700;letter-spacing:-.025em">'+HB(['Every decision was','a balance.'])+'</h3>'+
    '<p style="'+at(1339,800,260)+'font-size:'+u(16)+';line-height:'+u(22.5)+';color:var(--muted)">'+HB(['Most decisions came down to','balancing what users needed','against what the roadmap','promised and what the old','system could handle.'])+'</p>'+
    '<p style="'+at(1339,925,260)+'font-size:'+u(16)+';line-height:'+u(22.5)+';color:var(--muted)">'+HB(['A quick fix in one module usually','caused problems in the next, so I','had to think a few steps ahead.'])+'</p>'+
    '<div class="pn-art" style="'+at(972,702,332)+'">'+pic(D+'b04-scale','A balance scale with users on one pan and the roadmap on the other, standing on the existing system.')+
      '<p class="pn-tag bm bscl" style="'+at(40,193,80)+'text-align:left">USERS</p><p class="pn-tag bm bscl" style="'+at(266,173,80)+'text-align:left">ROADMAP</p><p class="pn-tag bm bscl g" style="'+at(98,262,200)+'text-align:left">THE EXISTING SYSTEM</p></div>'+
    '<p class="bm bnda" style="'+at(1320,1019,239,59)+'">'+HB(['<svg class="blk" viewBox="0 0 12 14" aria-hidden="true"><rect x="1.5" y="6.2" width="9" height="6.8" rx="1.6" fill="currentColor"/><path d="M3.7 6.2V4.4a2.3 2.3 0 0 1 4.6 0v1.8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>NDA \u00b7 Doc blurred on purpose.','Screens and system shown as','sketches.'])+'</p>'+
  '</section>';

  var CK='<svg viewBox="0 0 16 16" role="img" aria-label="Listed publicly"><path d="M3.5 8.5l3 3 6-6.5" stroke="#E8692A" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var NO='<span class="bno" role="img" aria-label="Not stated publicly">\u2013</span>';
  var TBL=[['Temple operations',[1,1,1,1,0,0]],['Seva / pooja booking',[1,1,1,1,1,1]],['Donations + finance',[1,1,1,1,0,0]],['Devotee records',[1,1,0,1,0,0]],['Regional languages',[1,1,0,0,1,1]],['Devotee mobile app',[1,1,1,0,1,1]]];
  var NOTES=[['OPERATIONS','#B2EFBB',['Sevas, priests, halls and|festivals all run at once','Festival days bring huge|crowds','A small temple and a big trust|need different tools']],
             ['MONEY','#FEE198',['Donations come in as cash,|UPI and online','80G receipts and Form 10BD|are legal musts','Trustees want clean, auditable|reports']],
             ['PEOPLE','#FEAEA4',['Office staff, counter staff,|volunteers, devotees','Not everyone is comfortable|with software','Each role needs different|things from the same product']],
             ['ACCESSIBILITY','#D8CDFC',['Some trustees are older and|new to screens','Staff read best in their own|language','Voice helps when typing is|slow']],
             ['HABITS','#B1F5EE',['A lot still happens on paper','The accounts live in Tally']],
             ['QUESTIONS I TOOK IN','#A8D9FD',['What does a small temple|need on day one?','Who uses what, and how|often?','Where do staff lose the most|time today?']]];
  var GX=[64,312,560,807,1055,1304],OFF=[1,11,5],NY=[933,1006,1080];
  function pcard(x,i,num,title,body,from){return '<div class="bcard" style="'+at(x,1225,333,284)+'">'+
    '<img loading="lazy" decoding="async" src="'+D+'b05-ico'+i+'.png" alt="" style="'+at([32,42,28][i],[18,18,33][i],[114,90,116][i])+'">'+
    '<p class="bh bnum" aria-hidden="true" style="'+at(200,24,110)+'">'+num+'</p>'+
    '<h4 class="bh" style="'+at(22,118,290)+'">'+HB(title)+'</h4>'+
    '<p style="'+at(22,178,305)+'">'+HB(body)+'</p>'+
    '<div class="bline" aria-hidden="true" style="'+at(22,240,290,1.5)+'"></div>'+
    '<p class="bm bfrom" style="'+at(22,256,300)+'">From '+from.map(function(t){return '<i style="background:'+t[1]+'"></i>'+t[0];}).join(' ')+'</p></div>';}
  P['images/3bhuvan/3b-05.jpg']=
  '<section class="pn pn-b" style="aspect-ratio:1600/1618" aria-labelledby="b05h">'+
    '<div class="pn-art" data-m-hide style="'+at(1352,34,224)+'"><img loading="lazy" decoding="async" src="'+D+'b05-orn.png" alt="" style="width:100%"></div>'+
    navX([[67,'CONTEXT'],[179,'UNDERSTAND'],[357,'FIGURE OUT'],[495,'DESIGN'],[601,'HANDOFF'],[712,'BEYOND']],47,1,true)+
    '<p class="bm bo" style="'+at(64,109)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">Research + discovery</p>'+
    '<h2 class="bh" id="b05h" style="'+at(63,140,760)+'font-size:'+u(53)+';line-height:'+u(57)+';font-weight:700;letter-spacing:-.04em;color:var(--brown)">'+HB(['First, I wanted to know what','temples were already using.'])+'</h2>'+
    '<div class="bline" aria-hidden="true" style="'+at(879,144,1.5,90)+'"></div>'+
    '<p style="'+at(910,142,470)+'font-size:'+u(17.5)+';line-height:'+u(26.5)+';color:var(--muted)">'+HB(['Before opening Figma, I spent time on the market','and on the people who\u2019d use this every day. Not all','of them were comfortable with software.'])+'</p>'+
    '<p class="bh bo bsn" style="'+at(64,294)+'">01</p><h3 class="bm bst" style="'+at(112,300)+'">The bigger picture</h3>'+
    '<p class="bsd" style="'+at(113,322,470)+'">'+HB(['Domestic travel had climbed back after the pandemic. For','temples, that meant busier days and more to keep track of.'])+'</p>'+
    '<p style="'+at(64,385)+'font-size:'+u(16)+';font-weight:600">Domestic tourist visits in India (million)</p>'+
    '<p class="bm" style="'+at(64,409)+'font-size:'+u(9.5)+';color:#9A938A;letter-spacing:.1em">All purposes, not only pilgrimage \u00b7 2023 provisional</p>'+
    '<div class="pn-art pn-wide" style="'+at(62,432,494)+'"><img loading="lazy" decoding="async" src="'+D+'b05-chart.png" alt="Line chart of domestic tourist visits in India: 2,321.98 million in 2019, 610.22 million in 2020, 677.63 million in 2021, 1,731.01 million in 2022 and 2,509.63 million in 2023." style="width:100%"></div>'+
    '<div class="bline" aria-hidden="true" style="'+at(64,659,499,1.5)+'"></div>'+
    '<p class="bh bo" style="'+at(63,655)+'font-size:'+u(46)+';font-weight:700;letter-spacing:-.04em;line-height:'+u(56)+'">+45%</p>'+
    '<p style="'+at(186,656,320)+'font-size:'+u(16.5)+';line-height:'+u(26)+';color:var(--muted)">'+HB(['in 2023 over 2022,','reaching 2,509.63 million visits.'])+'</p>'+
    '<p class="bm" style="'+at(64,727,500)+'font-size:'+u(9.5)+';color:#9A938A;letter-spacing:.08em;text-transform:none"><b style="color:var(--ink)">SOURCE</b>&nbsp; Ministry of Tourism, India Tourism Data Compendium 2024</p>'+
    '<div class="bline" aria-hidden="true" style="'+at(596,300,1.5,462)+'"></div>'+
    '<p class="bh bo bsn" style="'+at(626,294)+'">02</p><h3 class="bm bst" style="'+at(672,300)+'">The competitive landscape</h3>'+
    '<p class="bsd" style="'+at(672,322,600)+'">What other temple products covered, from their own public listings.</p>'+
    '<div class="btblw" style="'+at(627,365,908,287)+'"><table class="btbl"><caption class="pn-sr">Capabilities listed publicly by 3Bhuvan and five other temple products</caption><colgroup><col style="width:'+u(201)+'"><col style="width:'+u(108)+'"><col style="width:'+u(103)+'"><col style="width:'+u(114)+'"><col style="width:'+u(126)+'"><col style="width:'+u(131)+'"><col></colgroup>'+
      '<thead><tr><th scope="col" class="bm">Capability</th>'+['3Bhuvan','3ioSetu','Sopanam','ShlokERP','Templelinks','Devsthan'].map(function(n,i){return '<th scope="col"'+(i===0?' class="on"':'')+'>'+n+'</th>';}).join('')+'</tr></thead><tbody>'+
      TBL.map(function(r){return '<tr><th scope="row">'+r[0]+'</th>'+r[1].map(function(v,i){return '<td'+(i===0?' class="on"':'')+'>'+(v?CK:NO)+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table></div>'+
    '<p class="bm" style="'+at(627,662,908)+'font-size:'+u(8.8)+';color:#9A938A;letter-spacing:.08em">\u2713 Listed publicly \u00b7 \u2013 Not stated publicly, not necessarily missing \u00b7 Present-day snapshot, checked Nov 2026</p>'+
    '<p class="bnote" style="'+at(627,691,259,58)+'background:#FEE198">'+HB(['Booking and donations are','everywhere, so they\u2019re table stakes.'])+'</p>'+
    '<p class="bnote" style="'+at(902,691,270,58)+'background:#FAB0A7">'+HB(['Only a few cover both the temple','office and the devotee\u2019s phone'])+'</p>'+
    '<div class="bline" aria-hidden="true" style="'+at(64,800,1471,1.5)+'"></div>'+
    '<p class="bh bo bsn" style="'+at(64,830)+'">03</p><h3 class="bm bst" style="'+at(112,836)+'">My research notes</h3>'+
    '<p class="bsd" style="'+at(113,858,600)+'">Grouped into the themes that kept coming up.</p>'+
    NOTES.map(function(g,gi){var x=GX[gi];return '<div class="bgrp"><h4 class="bm" style="'+at(x,899)+'">'+g[0]+'</h4><div class="bdash2" aria-hidden="true" style="'+at(x-8,919,244,238)+'"></div>'+
      g[2].map(function(t,i){return '<p class="bnote" style="'+at(x+OFF[i],NY[i],218,57)+'background:'+g[1]+'">'+HB(t.split('|'))+'</p>';}).join('')+'</div>';}).join('')+
    '<div class="bbox" aria-hidden="true" style="'+at(64,1190,1472,356)+'"></div>'+
    '<p class="bm bo" style="'+at(102,1219)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">04 \u00b7 What I kept pushing for</p>'+
    '<h3 class="bh" style="'+at(101,1250,340)+'font-size:'+u(33)+';line-height:'+u(34.5)+';font-weight:700;letter-spacing:-.035em">'+HB(['Three things I brought','back into every','product discussion.'])+'</h3>'+
    '<p style="'+at(103,1368,320)+'font-size:'+u(16)+';color:var(--muted)">Each one traces back to the notes above.</p>'+
    pcard(466,0,'01',['Only add what a temple will','use.'],['A feature being on the list wasn\u2019t enough','reason to build it.'],[['Operations','#B2EFBB'],['Questions','#A8D9FD']])+
    pcard(816,1,'02',['Get the everyday tasks right','first.'],['Bookings, donations and receipts happen','at the counter every day. Those flows had','to follow how staff already worked.'],[['Money','#FEE198'],['Habits','#B1F5EE']])+
    pcard(1166,2,'03',['Make it work for everyone at','the counter.'],['Older trustees, first-time software users,','and staff who read best in their own','language.'],[['People','#FEAEA4'],['Accessibility','#D8CDFC']])+
    '<p class="bm" style="'+at(64,1568,1440)+'font-size:'+u(9.5)+';line-height:'+u(15)+';color:#9A938A;letter-spacing:.06em;text-transform:none"><b style="color:var(--ink)">SOURCES</b>&nbsp; Ministry of Tourism, India Tourism Data Compendium 2024 \u00b7 3bhuvan.com \u00b7 3ioSetu public site \u00b7 InIT Solutions (Sopanam), Kerala Startup Mission listing \u00b7 Techjockey listing for ShlokERP \u00b7 App Store listing for Templelinks \u00b7 Google Play listing for Devsthan</p>'+
  '</section>';

  var MODS=['Temple|Operations','Devotee|Services','Finance +|Donations','Smart Mgmt|+ Security','Mobile|App'],MX=[236,339,442,548,653],MY=[395,500,604],
      MCOL=['#B3EFBB','#FFAFA3','#FFE29A','#A8D9FF','#DACCFF'],MON=[[0,0,1,0,0],[1,1,1,0,0],[1,1,1,1,1]];
  var ROLES=[[820,365,'Temple admin',['Fast booking and','donation tracking,','time-saving dashboards']],[1092,363,'Trust manager',['Clean receipts, reports','and transparency']],[1367,364,'Front desk',['Quick updates for','members, smoother','queues']],
             [820,489,'Bookings coordinator',['Slots and confirmations','on event days']],[1368,490,'Temple committee',['Modern, but respectful','of tradition']],[880,611,'IT volunteer',['Easy setup,','well-structured modules']],[1307,610,'Devotees',['Book, pay and get a','receipt from anywhere']]];
  P['images/3bhuvan/3b-06.jpg']=
  '<section class="pn pn-b" style="aspect-ratio:1600/1600" aria-labelledby="b06h">'+
    navX([[67,'CONTEXT'],[179,'UNDERSTAND'],[316,'FIGURE OUT'],[495,'DESIGN'],[601,'HANDOFF'],[712,'BEYOND']],47,2,true)+
    '<p class="bm bo" style="'+at(64,109)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">Structure</p>'+
    '<h2 class="bh" id="b06h" style="'+at(63,141,760)+'font-size:'+u(53)+';line-height:'+u(51)+';font-weight:700;letter-spacing:-.04em;color:var(--brown)">'+HB(['Fitting 72 features','into one product.'])+'</h2>'+
    '<div class="bline" aria-hidden="true" style="'+at(960,147,1.5,58)+'"></div>'+
    '<p style="'+at(990,151,500)+'font-size:'+u(17.5)+';line-height:'+u(26.5)+';color:var(--muted)">'+HB(['Temples needed a lot from one product. The structure','had to hold all of it and still be easy to get around.'])+'</p>'+
    '<p class="bh bo bsn" style="'+at(64,294)+'">01</p><h3 class="bm bst" style="'+at(112,300)+'">A structure that grows</h3>'+
    '<p class="bsd" style="'+at(113,322,720)+'">'+HB(['Temples can start with donations and switch on more later. So the navigation couldn\u2019t assume','everything was on.'])+'</p>'+
    '<div class="pn-art" data-m-hide style="'+at(58,385,170)+'"><img loading="lazy" decoding="async" src="'+D+'b06-temples.png" alt="" style="width:100%"></div>'+
    '<div class="bmods" style="'+at(0,0,1,1)+'">'+['STARTS WITH','ADDS LATER','WHEN IT\u2019S READY'].map(function(lbl,r){return '<p class="bm bstage" style="'+at(64,MY[r]+76)+'">'+lbl+'</p>'+
      '<ul class="bmodrow" aria-label="'+lbl+'">'+MODS.map(function(m,c){var on=MON[r][c];return '<li class="'+(on?'on':'off')+'" style="'+at(MX[c],MY[r],[98,100,101,98,97][c],[82,81,82,78,77][c])+(on?'background:'+MCOL[c]:'')+'"><span>'+HB(m.split('|'))+'</span><i aria-hidden="true"></i><b class="pn-sr">'+(on?' (on)':' (off)')+'</b></li>';}).join('')+'</ul>';}).join('')+'</div>'+
    '<div class="bline" aria-hidden="true" style="'+at(790,296,1.5,430)+'"></div>'+
    '<p class="bh bo bsn" style="'+at(838,294)+'">02</p><h3 class="bm bst" style="'+at(884,300)+'">Who moves through it</h3>'+
    '<p class="bsd" style="'+at(884,322,600)+'">The roles named on 3Bhuvan\u2019s site, and what each one needs.</p>'+
    '<div class="pn-art" style="'+at(800,350,752)+'">'+pic(D+'b06-roles','Seven roles connected by dashed lines to a sketch of a temple at the centre, labelled 3Bhuvan.')+
      ROLES.map(function(r){return '<p class="pn-tag brole" style="'+at(r[0]-800+14,r[1]-350+13,190)+'"><b>'+r[2]+'</b>'+HB(r[3])+'</p>';}).join('')+
      '<p class="pn-tag bm bpill" style="'+at(336,197,115)+'">3Bhuvan</p></div>'+
    '<div class="bline" aria-hidden="true" style="'+at(64,756,1471,1.5)+'"></div>'+
    '<p class="bh bo bsn" style="'+at(64,786)+'">03</p><h3 class="bm bst" style="'+at(118,790)+'">Deciding what shows where</h3>'+
    '<p class="bsd" style="'+at(118,812,600)+'">What I traded off, and where each thing ended up.</p>'+
    '<p class="bm bsq" style="'+at(64,880)+'">Trade-offs</p>'+
    [[928,'How much should the dashboard show at once?',981,'Everything','Today\u2019s essentials',72,'Essentials first. The rest moved one layer down.'],[1078,'How long should booking feel?',1131,'One long form','Short steps',62,'Every field kept, split into short steps.'],[1229,'How should stock problems show up?',1282,'Full tables','Alerts',50,'Alerts first, with the full tables still there.']].map(function(q){
      return '<div class="bslider" style="'+at(64,q[0],432)+'"><p class="bq">'+q[1]+'</p><div class="btrack" role="img" aria-label="'+q[3]+' to '+q[4]+', set at '+q[5]+' percent"><i style="width:'+q[5]+'%"></i><b style="left:'+q[5]+'%"></b></div><p class="bends"><span>'+q[3]+'</span><span>'+q[4]+'</span></p><p class="bcap">'+q[6]+'</p></div>';}).join('')+
    '<p class="bm bsq" style="'+at(64,1376)+'">By the numbers</p>'+
    '<div class="bstats3" style="'+at(0,0,1,1)+'">'+[[64,'18 \u2192 7',['modules, grouped','into 7 sections']],[212,'3 \u2192 1',['surface controls,','now one page']],[363,'6–18',['modules per plan,','one navigation']]].map(function(n){return '<div style="'+at(n[0],1410,160)+'"><p class="bh bo">'+n[1]+'</p><p>'+HB(n[2])+'</p></div>';}).join('')+'</div>'+
    '<p class="bm bsq" style="'+at(576,880)+'">Three layers</p>'+
    '<div class="pn-art" style="'+at(557,912,575)+'">'+pic(D+'b06-layers','Three stacked layers of information: up front, one layer down, and its own place.')+
      [[253, 38, 114, 22, "Daily numbers"], [380, 38, 115, 23, "Booking steps"], [219, 72, 137, 23, "Low-stock alerts"], [367, 72, 138, 23, "Who can see what"], [254, 179, 151, 21, "Secondary insights"], [416, 179, 86, 21, "Sync logs"], [220, 213, 179, 21, "Full inventory records"], [252, 318, 219, 23, "App, kiosk + web visibility"], [218, 352, 197, 23, "Accounting sync settings"]].map(function(c){return '<p class="pn-tag bchip3" style="'+at(c[0],c[1],c[2],c[3])+'">'+c[4]+'</p>';}).join('')+'</div>'+
    '<div class="blyr" style="'+at(0,0,1,1)+'">'+[[960,'UP FRONT','seen every visit',3,'#E8692A'],[1101,'ONE LAYER DOWN','behind the main view',2,'#D9A43C'],[1242,'ITS OWN PLACE','apart from daily work',1,'#5BA4E0']].map(function(l){return '<div style="'+at(489,l[0],200)+'"><p class="bm">'+l[1]+'</p><p>'+l[2]+'</p>'+(l[1]==='UP FRONT'?'<p class="bm bhow">How often <span>'+[0,1,2].map(function(k){return '<i style="background:'+(k<l[3]?l[4]:'transparent')+';border-color:'+l[4]+'"></i>';}).join('')+'</span></p>':'<p class="bm bhow"><span>'+[0,1,2].map(function(k){return '<i style="background:'+(k<l[3]?l[4]:'transparent')+';border-color:'+l[4]+'"></i>';}).join('')+'</span></p>')+'</div>';}).join('')+'</div>'+
    '<p class="bh bkeep" style="'+at(576,1345,520)+'">'+HB(['Keep the information.','Change the order, and how much shows at once.'])+'</p>'+
    '<div class="pn-art" data-m-hide style="'+at(572,1402,418)+'"><img loading="lazy" decoding="async" src="'+D+'b06-underline.png" alt="" style="width:100%"></div>'+
    '<div class="bline" aria-hidden="true" style="'+at(1150,879,1.5,601)+'"></div>'+
    '<div class="pn-art" style="'+at(1160,866,385)+'">'+pic(D+'b06-right','Three visibility cards merged into one page with web, mobile and kiosk toggles; an accounting sync card split by scissors into settings, sync status and logs; and a crossed-out request dropped into a bin.')+
      [[17,8,'MERGED','bm bsqt'],[27,56,'Web visibility'],[34,88,'Mobile visibility'],[38,120,'Kiosk visibility'],[236,56,'One page','b'],[239,80,'Web'],[239,104,'Mobile'],[239,127,'Kiosk'],[17,171,'One place to control every surface.','cap'],[17,224,'SPLIT','bm bsqt'],[27,269,'Accounting sync','b'],[214,268,'Settings'],[214,304,'Sync status'],[214,342,'Logs'],[17,378,'Each part easier to read on its own.','cap'],[17,431,'CUT','bm bsqt'],[17,556,'A few requests<br>were dropped along the way.','cap']].map(function(t){return '<p class="pn-tag bcl '+(t[3]||'')+'" style="'+at(t[0],t[1],t[3]==='cap'?320:200)+'">'+t[2]+'</p>';}).join('')+'</div>'+
    '<p class="bm bnda bnda2" style="'+at(1235,1541,300,46)+'">'+HB(['<svg class="blk" viewBox="0 0 12 14" aria-hidden="true"><rect x="1.5" y="6.2" width="9" height="6.8" rx="1.6" fill="currentColor"/><path d="M3.7 6.2V4.4a2.3 2.3 0 0 1 4.6 0v1.8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>NDA \u00b7 High-level view only. Internal IA','and screens not shown.'])+'</p>'+
  '</section>';

  function ann(x,y,w,t,cls){return '<p class="pn-tag bann '+(cls||'')+'" style="'+at(x,y,w)+'">'+t+'</p>';}
  P['images/3bhuvan/3b-07.jpg']=
  '<section class="pn pn-b" style="aspect-ratio:1600/2218" aria-labelledby="b07h">'+
    navX([[67,'CONTEXT'],[179,'UNDERSTAND'],[316,'FIGURE OUT'],[495,'DESIGN'],[601,'HANDOFF'],[712,'BEYOND']],47,2,true)+
    '<p class="bm bo" style="'+at(64,110)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">Figure out</p>'+
    '<h2 class="bh" id="b07h" style="'+at(63,138,700)+'font-size:'+u(56)+';line-height:'+u(60)+';font-weight:700;letter-spacing:-.04em;color:var(--brown)">Wireframes.</h2>'+
    '<div class="bline" aria-hidden="true" style="'+at(960,150,1.5,77)+'"></div>'+
    '<p style="'+at(990,152,520)+'font-size:'+u(17.5)+';line-height:'+u(27)+';color:var(--muted)">'+HB(['I worked out the main screens in greyscale first and reviewed','them with the stakeholders before moving on to visual design.','Much of the prioritisation happened here.'])+'</p>'+
    '<p class="bm bo" style="'+at(64,269)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">How it moved</p>'+
    '<div class="pn-art" style="'+at(55,292,1477)+'">'+pic(D+'b07-time','A timeline from first thoughts to wireframes, stakeholder review and hi-fi UI, with five early ideas branching off and crossed out.')+
      [[18,24,'01 First thoughts','Ideas from the feature list','l'],[585,24,'<span class="bo">02 Wireframes</span>','This page','c'],[954,24,'03 Stakeholder review','Reviewed before any UI','c'],[1335,24,'04 Hi-fi UI','Design system and final screens','c']].map(function(st){return '<p class="pn-tag bstep" style="'+at(st[4]==='c'?st[0]-150:st[0],st[1],300)+'text-align:'+(st[4]==='c'?'center':'left')+'"><b>'+st[2]+'</b><span>'+st[3]+'</span></p>';}).join('')+
      '<p class="pn-tag bm bo bdrop" style="'+at(10,171,90)+'">Dropped</p>'+
      [[124,'Every metric at equal weight'],[385,'All insights at once'],[582,'One long booking form'],[786,'Payment upfront'],[947,'Table-first inventory']].map(function(d){return '<p class="pn-tag bstruck" style="'+at(d[0],168,220)+'"><s>'+d[1]+'</s></p>';}).join('')+'</div>'+
    '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'b07-dashm','Lo-fi dashboard wireframe: a total donations header, two bar charts circled in orange, three grouped summary cards and four secondary insight cards.')+'</div>'+
    '<div class="pn-art bwide" style="'+at(36,532,1216)+'">'+pic(D+'b07-dash','Lo-fi dashboard wireframe with placeholder text: a total donations header, two bar charts circled in orange, three grouped summary cards and four secondary insight cards.')+
      ann(138,13,200,'DASHBOARD','bm bwl')+ann(808,107,320,'Built for a quick daily check')+ann(805,186,320,'<s>Every metric given equal weight</s>','bstruck')+ann(808,214,420,'Up front: the numbers checked daily')+ann(807,385,420,'Related information grouped together')+
      ann(805,502,320,'<s>All insights visible at once</s>','bstruck')+ann(809,532,400,'Secondary insights moved lower')+'</div>'+
    '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'b07-bookm','Lo-fi devotion and pooja booking wireframe, marked steps 1 to 3.')+'</div>'+
    '<div class="pn-art bwide" style="'+at(46,1222,1516)+'">'+pic(D+'b07-book','Lo-fi wireframes: devotion and pooja booking with three seva cards and devotee detail fields, marked steps 1 to 3; and inventory insights with low-stock cards circled above a full table.')+
      ann(126,13,260,'DEVOTION &amp; POOJA BOOKING','bm bwl')+ann(626,46,320,'<s>One long form with payment upfront</s>','bstruck')+
      ann(628,91,300,'1&nbsp; Choose the seva','bbig')+ann(628,125,300,'2&nbsp; Enter devotee details','bbig')+ann(628,161,420,'3&nbsp; Pay, once the details are complete','bbig')+ann(628,202,300,'The same fields, split into steps','bink')+ann(629,253,420,'Image, details and price grouped for each seva')+
      ann(1053,43,320,'<s>Open on the full inventory table</s>','bstruck')+ann(1055,69,320,'Alerts and low stock come first','bbig2')+ann(1055,479,220,'INVENTORY INSIGHTS','bm bwl')+ann(1054,505,420,'Table designed for quick scanning and bulk actions')+'</div>'+
    '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'b07-invm','Lo-fi inventory insights wireframe: low-stock cards circled above a full table.')+'</div>'+
    '<div class="bline" aria-hidden="true" style="'+at(64,1808,1490,1.5)+'"></div>'+
    '<p class="bm bo" style="'+at(64,1859)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">What changed</p>'+
    '<h3 class="bh" style="'+at(192,1845,600)+'font-size:'+u(26)+';line-height:'+u(32)+';font-weight:700;letter-spacing:-.03em">Before and after the wireframes.</h3>'+
    '<div class="bwc" style="'+at(0,0,1,1)+'"><div style="'+at(64,1903,250)+'"><p class="bh bo">7</p><p>first ideas changed before any UI</p></div><div style="'+at(64,1999,250)+'"><p class="bh bo">2</p><p>'+HB(['wireframes carried straight into','the final screens (dashboard,','booking)'])+'</p></div></div>'+
    [334,635,935,1236].map(function(x){return '<div class="bline" aria-hidden="true" style="'+at(x,1902,1.5,207)+'"></div>';}).join('')+
    '<div class="bba" style="'+at(0,0,1,1)+'">'+[[360,'DASHBOARD','Every metric at equal weight',['3 levels: daily, grouped,','secondary']],[660,'BOOKING FORM','One long form',['3 short steps']],[961,'PAYMENT','Upfront, at step 1',['Last, at step 3']],[1261,'INVENTORY','Full table first',['Alerts first, table below']]].map(function(c){return '<div style="'+at(c[0],1903,270)+'"><h4 class="bm">'+c[1]+'</h4><p class="bm bbe">Before</p><p class="bbt"><s>'+c[2]+'</s></p><p class="bo barr" aria-hidden="true">\u2193</p><p class="bm bbe bo">After</p><p class="bat">'+HB(c[3])+'</p></div>';}).join('')+'</div>'+
    '<p class="bm bnda bnda2" style="'+at(1236,2148,300,46)+'">'+HB(['<svg class="blk" viewBox="0 0 12 14" aria-hidden="true"><rect x="1.5" y="6.2" width="9" height="6.8" rx="1.6" fill="currentColor"/><path d="M3.7 6.2V4.4a2.3 2.3 0 0 1 4.6 0v1.8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>NOTE \u00b7 Lo-fi wireframes from the project.','Placeholder text is original.'])+'</p>'+
  '</section>';

  function bubble(y,h,kind,lines){return '<div class="bbub" style="'+at(64,y,329,h)+'"><p class="bm">'+kind+'</p><p>'+HB(lines)+'</p></div>';}
  function prin(icon,y,tag,name,desc){return '<div class="bprin" style="'+at(65,y,360)+'"><img loading="lazy" decoding="async" src="'+D+'b08-ic'+icon+'.png" alt="" style="'+at(0,0,33)+'">'+(tag?'<p class="bm bo">'+tag+'</p>':'')+'<p class="bm bpn">'+name+'</p><p class="bpd">'+HB(desc)+'</p></div>';}
  function drow(R,o){return '<p class="bm bo" style="'+at(65,R-4)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">'+o.label+'</p>'+
    '<h3 class="bh" style="'+at(65,R+21,340)+'font-size:'+u(24)+';line-height:'+u(30)+';font-weight:700;letter-spacing:-.03em">'+HB(o.title)+'</h3>'+o.left+
    '<div class="pn-art" style="'+at(o.sk[0],o.sk[1],o.sk[2])+'">'+pic(D+'b08-sk'+o.i,o.alt)+'</div>'+
    '<p class="bm bo" style="'+at(1074,R-3)+'font-size:'+u(10)+';font-weight:700;letter-spacing:.12em">Decision</p>'+
    '<p style="'+at(1075,R+21,470)+'font-size:'+u(15.5)+';line-height:'+u(24)+';color:var(--ink)">'+HB(o.dec)+'</p>'+o.card+
    '<p class="bm bo" style="'+at(1074,R+o.to-3)+'font-size:'+u(10)+';font-weight:700;letter-spacing:.12em">Trade-off</p>'+
    '<p style="'+at(1075,R+o.to+21,470)+'font-size:'+u(15.5)+';color:var(--ink)">'+o.trade+'</p>';}
  P['images/3bhuvan/3b-08.jpg']=
  '<section class="pn pn-b" style="aspect-ratio:1600/1505" aria-labelledby="b08h">'+
    navX([[67,'CONTEXT'],[179,'UNDERSTAND'],[316,'FIGURE OUT'],[453,'DESIGN'],[601,'HANDOFF'],[712,'BEYOND']],47,3,true)+
    '<p class="bm bo" style="'+at(64,110)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">Design</p>'+
    '<h2 class="bh" id="b08h" style="'+at(63,138,700)+'font-size:'+u(56)+';line-height:'+u(60)+';font-weight:700;letter-spacing:-.04em;color:var(--brown)">Design decisions.</h2>'+
    '<div class="bline" aria-hidden="true" style="'+at(960,150,1.5,55)+'"></div>'+
    '<p style="'+at(990,153,480)+'font-size:'+u(17.5)+';line-height:'+u(26.5)+';color:var(--muted)">'+HB(['Three problems from the research, and how each one','changed a screen.'])+'</p>'+
    drow(304,{i:0,label:'Booking form',title:['Booking was one long form.'],sk:[434,300,588],alt:'Hand-drawn wireframes: the booking form split into three screens, seva and slot, then details, then pay, with the note pay = last step.',
      left:bubble(371,63,'Mental model',['Pick a pooja, pick a time, then pay.'])+prin(0,456,'','Progressive disclosure',['Show what a step needs, hold the rest back.'])+prin(1,508,'Nielsen #2','Match with the real world',['Steps follow the order people book in.']),
      dec:['I split the form into sections that follow the task: seva and time','slot, then devotee details, then payment. Payment only shows','once the required details are in.'],
      card:'<div class="pn-art" style="'+at(1075,413,460)+'"><img loading="lazy" decoding="async" src="'+D+'b08-ba.png" alt="" style="width:100%">'+
        [[16,15,'BEFORE','bm bcl2'],[165,15,'AFTER','bm bcl2'],[16,145,'one long form','bsm'],[165,115,'1\u00b7seva + slot','bsm'],[259,115,'2\u00b7details','bsm'],[369,115,'3\u00b7pay','bsm'],[165,144,'same fields, split into steps','bsm bo bb']].map(function(t){return '<p class="pn-tag '+t[3]+'" style="'+at(t[0],t[1],220)+'">'+t[2]+'</p>';}).join('')+'</div>',
      to:311,trade:'More screens overall, with less on each one.'})+
    '<div class="bline" aria-hidden="true" style="'+at(64,672,1471,1.5)+'"></div>'+
    drow(704,{i:1,label:'Roles and permissions',title:['It wasn\u2019t clear who could','access what.'],sk:[434,703,596],alt:'Hand-drawn wireframes: a people list with a role tag beside each person, and a preview of the product as the front desk would see it, with the note preview, check, give access.',
      left:bubble(800,64,'Mental model',['What will this person be able to see?'])+prin(2,884,'Nielsen #6','Recognition over recall',['Each person\u2019s role is on screen, not in','someone\u2019s head.'])+prin(3,971,'Nielsen #5','Error prevention',['Check a role\u2019s view before giving access.']),
      dec:['I added a role tag next to each person, and a preview that shows','the product the way that role would see it.'],
      card:'<div class="bifc" style="'+at(1075,789,460,116)+'"><p><span class="bx">\u2715</span><b class="bm">IF</b><span class="bcond">roles aren\u2019t visible</span><i aria-hidden="true">\u2192</i><span class="bres">admins have to rely on memory</span></p>'+
        '<p><span class="bck">\u2713</span><b class="bm">IF</b><span class="bcond">they can preview a role</span><i aria-hidden="true">\u2192</i><span class="bres b">they can check before giving access</span></p></div>',
      to:225,trade:'It adds one more control for admins to learn.'})+
    '<div class="bline" aria-hidden="true" style="'+at(64,1072,1471,1.5)+'"></div>'+
    drow(1104,{i:2,label:'Accounting sync',title:['Settings, sync status and','logs were all in one place.'],sk:[474,1099,520],alt:'Hand-drawn wireframes: a sync status bar with a sync now button, and a logs table with an export button, with the note export in each table.',
      left:bubble(1199,85,'User goal',['Check the sync worked, and run it again if','it didn\u2019t.'])+prin(4,1310,'Gestalt','Proximity',['Actions sit next to what they affect.'])+prin(5,1377,'Nielsen #1','Visibility of system status',['Sync status gets its own clear space.']),
      dec:['I separated settings, sync status and logs, and put each action','beside the data it acts on: manual sync next to the status, export','on the logs.'],
      card:'<div class="bflow" style="'+at(1075,1212,460,85)+'"><span>'+HB(['Check the sync','status'])+'</span><i aria-hidden="true">\u2192</i><span>'+HB(['It needs to run','again'])+'</span><i aria-hidden="true">\u2192</i><span class="on">'+HB(['Sync now is','right there'])+'</span></div>',
      to:216,trade:'Actions are spread out instead of grouped in one toolbar.'})+
    '<p class="bm bnda bnda2" style="'+at(1235,1434,300,46)+'">'+HB(['<svg class="blk" viewBox="0 0 12 14" aria-hidden="true"><rect x="1.5" y="6.2" width="9" height="6.8" rx="1.6" fill="currentColor"/><path d="M3.7 6.2V4.4a2.3 2.3 0 0 1 4.6 0v1.8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>NDA \u00b7 My hand-drawn wireframes from the','process. Not the actual screens.'])+'</p>'+
  '</section>';

  function crop09(n,b,alt){return '<div class="pn-art'+((b[2]-b[0])>700?' pn-wide':'')+'" style="'+at(b[0],b[1],b[2]-b[0])+'">'+pic(D+n,alt)+'</div>';}
  var SW9=[['Surface','#FAFAFA',608,384,1],['Accent','#F05522',726,384],['Border','#E6E6E6',845,384],['Default Text','#737791',964,384],['Success','#34C759',608,532],['Warning','#FFCC00',726,532],['Error','#FF383C',845,532],['Info','#0088FF',964,532]];
  var TY9=[['Heading 1',32,600,'#F05522','32px, SemiBold, #F05522',373],['Heading 2',24,500,'#F77A26','24px, Medium, #F77A26',416],['Heading 3',18,500,'#F05522','18px, Medium, #F05522',458],['Body 1',14,400,'#737791','14px, Regular, #737791',496],['Body 2',12,400,'#737791','12px, Regular, #737791',529],['Label',10,400,'#737791','10px, Regular, #737791',561]];
  P['images/3bhuvan/3b-09.jpg']=
  '<section class="pn pn-b" style="aspect-ratio:1600/2514" aria-labelledby="b09h">'+
    navX([[68,'CONTEXT'],[184,'UNDERSTAND'],[317,'FIGURE OUT'],[453,'DESIGN'],[599,'HANDOFF'],[709,'BEYOND']],47,3,true)+
    '<p class="bm bo" style="'+at(64,110)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">Design</p>'+
    '<h2 class="bh" id="b09h" style="'+at(63,138,700)+'font-size:'+u(56)+';line-height:'+u(60)+';font-weight:700;letter-spacing:-.04em;color:var(--brown)">Design system.</h2>'+
    '<div class="bline" aria-hidden="true" style="'+at(961,153,1.5,48)+'"></div>'+
    '<p style="'+at(990,153,580)+'font-size:'+u(17.5)+';line-height:'+u(26.5)+';color:var(--muted)">'+HB(['The colours, type, spacing and components behind the screens,','shown with placeholder content.'])+'</p>'+
    '<h3 class="bds" style="'+at(78,268)+'">1. Colour Styles</h3>'+
    crop09('b09-colours',[63,308,409,579],'Primary colour #F77A26, used for primary buttons, key metrics (totals, counts), active navigation states, CTAs and emphasis. Background colour #FFF7E7, used for secondary buttons, hover states, subtle highlights inside cards and progress indicators.')+
    '<ul class="bsw9" style="'+at(0,0,1,1)+'">'+SW9.map(function(c){return '<li><b style="'+at(c[2]-70,c[3]-68,140)+'">'+c[0]+'</b><i style="'+at(c[2]-40,c[3]-40,80,80)+'background:'+c[1]+(c[4]?';box-shadow:inset 0 0 0 1px #3B1F12':'')+'"><span>'+c[1]+'</span></i></li>';}).join('')+'</ul>'+
    '<h3 class="bds" style="'+at(1074,268)+'">2. Typography</h3>'+
    '<p class="bpop" style="'+at(1069,314)+'font-size:'+u(17)+';font-weight:600">Font Family: Poppins</p>'+
    '<div class="bty9" style="'+at(0,0,1,1)+'">'+TY9.map(function(t){return '<p class="bpop" style="'+at(1069,t[5]-t[1]*0.7)+'font-size:'+u(t[1])+';font-weight:'+t[2]+';color:'+t[3]+';line-height:'+u(t[1]*1.4)+'">'+t[0]+'</p><p class="bpop bsp" style="'+at(1269,t[5]-9)+'">'+t[4]+'</p>';}).join('')+'</div>'+
    '<h3 class="bds" style="'+at(1074,602)+'">3. Spacing &amp; Layout</h3>'+
    '<div class="bspc bpop" style="'+at(1071,656,435,253)+'"><ul><li><b>8px</b> grid system for consistent spacing</li><li><b>16px</b> padding within content areas</li><li><b>24px</b> spacing between sections</li><li><b>48px</b> table row height for scannability</li></ul><p>'+HB(['Spacing tokens can be multiplied for','pattern consistency.'])+'</p></div>'+
    '<h3 class="bds" style="'+at(1071,985)+'">4. Components</h3>'+
    '<h4 class="bpop bdh" style="'+at(80,602)+'">Message</h4>'+crop09('b09-msg',[70,638,914,820],'Message component: a notes box with two helper tips.')+
    '<h4 class="bpop bdh" style="'+at(75,851)+'">Tables</h4>'+crop09('b09-t1',[58,883,917,1317],'List table: ID, name and email, date, amount, status (active or pending) and action icons for download, print, email and WhatsApp.')+
    crop09('b09-t2',[58,1331,917,1804],'Events table with a search field, an add new button and status filters (all events, published, draft); rows show name, date, duration, views, status and a view or edit button.')+
    '<h4 class="bpop bdh" style="'+at(68,1821)+'">Cards</h4>'+crop09('b09-cards',[58,1872,914,2104],'Card components: a notice card, a task card with an in-progress tag, a metric card showing 87, and a bookable item card with price and book now button.')+
    '<h4 class="bpop bdh" style="'+at(70,2130)+'">Results</h4>'+crop09('b09-results',[59,2162,919,2245],'Pagination bar: showing 1 to 12 of 48 results, with page buttons 1, 2 and 3.')+
    '<h4 class="bpop bdh" style="'+at(68,2266)+'">Filters</h4>'+crop09('b09-filters',[58,2298,916,2429],'Filter bar with two inputs, two checkboxes and an apply filters button.')+
    crop09('b09-dd',[1058,1026,1460,1269],'Dropdown and date picker inputs.')+crop09('b09-input',[1058,1330,1448,1573],'Input field and checkboxes, with two of three items checked.')+
    '<h4 class="bpop bdh" style="'+at(1075,1640)+'">Charts / Graphs</h4>'+crop09('b09-chart',[1064,1681,1479,2021],'Bar chart of weekly totals: Monday 56k, Tuesday 64k, Wednesday 76k, Thursday 78k, Friday 70k, Saturday 37k.')+
    crop09('b09-break',[1064,2082,1495,2424],'Breakdown bars: option A 65%, option B 55%, option C 45%, option D 30%.')+
    '<p class="bm bnda bnda2" style="'+at(1166,2456,370,34)+'">NOTE \u00b7 Placeholder text. Sample content is not real data.</p>'+
  '</section>';

  var B10={"notes": [["Changed:", ["a row of quick actions", "went in at the top, for the tasks", "done most often."]], ["From research:", ["data-heavy screens", "overwhelmed people during routine", "tasks, so the dashboard is built for", "quick checks, not deep analysis."]], ["Constraint:", ["built on the existing", "design system, so new screens reuse", "its cards, fields and buttons."]], ["Changed:", ["seva details got their own", "section, separate from the devotee\u2019s", "details."]], ["From research:", ["terminology was hard for", "some users, so buttons name the action:", "Select Package, Proceed to Payment,", "Test Connection."]], ["Something I\u2019d fix now:", ["the Net", "Banking field is labelled \u201cCard", "Number\u201d. A small slip, but exactly the", "kind that trips people up."]], ["Changed:", ["payment moved to the", "end, after the devotee and seva", "details. UPI, card and net banking", "are all offered."]], ["From research:", ["people feared irreversible", "mistakes. Rows only offer Edit, so there\u2019s", "no one-click delete."]], ["Constraint:", ["research said existing tools were", "hard to replace, so this syncs with Tally instead of", "replacing it."]]], "calls": [[305, 258, "l", ["Says what you can search by"], "Recognition over recall"], [964, 562, "l", ["The change is shown right beside", "the total"], "Numbers with context"], [134, 699, "l", ["Today\u2019s total is stamped", "with a time"], "Visibility of system status"], [944, 747, "l", ["Trends and breakdowns sit below the", "daily totals"], "Hierarchy"], [327, 1527, "l", ["Sets expectations before anyone starts"], "Microcopy"], [89, 1696, "l", ["The current section stays highlighted"], "Wayfinding"], [385, 1762, "l", ["What\u2019s included, when, and how much", "on every card, before anyone picks"], "Compare at a glance"], [1486, 1693, "r", ["Full cost, tax included, before you pay"], "No surprises"], [630, 2296, "r", ["Access written in plain words"], "Plain language"], [255, 2451, "l", ["A word and a colour, not colour alone"], "Accessibility"], [447, 2617, "r", ["Updates can be scheduled, with a message", "written for the people using it"], "Controlled rollout"], [1405, 2343, "r", ["Failures counted over the last 7 days"], "A number with a window"], [1016, 2448, "l", ["Test first, recover after"], "Error prevention"], [1275, 2550, "r", ["What failed, when, and what to check"], "Error recovery"]], "order": [["ADMIN DASHBOARD", 64, 341, "b10-m1", "The admin dashboard, blurred for the NDA, with a search bar, quick actions, daily totals and trend charts.", [0, 1, 2, 3], [0, 1, 2]], ["BOOKING \u00b7 CHOOSE A SEVA", 64, 1485, "b10-m2", "Booking screen to choose a seva, blurred for the NDA, with sidebar navigation and seva cards.", [4, 5, 6], [3, 4]], ["BOOKING \u00b7 DETAILS AND PAYMENT", 874, 1375, "b10-m3", "Booking details and payment screen, blurred for the NDA, with a net banking field and a payment summary.", [7], [5, 6]], ["MEDIA CENTRE", 64, 2173, "b10-m4", "Media centre screen, blurred for the NDA, with access settings and scheduled updates.", [8, 9, 10], [7]], ["TALLY LEDGER SYNC", 880, 2173, "b10-m5", "Tally ledger sync screen, blurred for the NDA, with failed sync count, sync actions and an error log.", [11, 12, 13], [8]]], "geo": [[933, 410, 1204, 511, 1.59], [1233, 396, 1524, 519, -1.48], [1073, 968, 1374, 1066, 1.43], [1173, 1201, 1473, 1300, -1.43], [89, 1301, 420, 1423, -1.04], [882, 1952, 1195, 2076, 1.93], [1235, 1961, 1526, 2082, -1.18], [110, 2730, 439, 2829, -1.3], [999, 2739, 1380, 2842, 1.58]]};
  function call10(c){var w=520;return '<p class="bcall10" style="'+at(c[2]==='r'?c[0]-w:c[0],c[1]-3,w)+'text-align:'+(c[2]==='r'?'right':'left')+'"><b>'+HB(c[3])+'</b><span class="bm">'+c[4]+'</span></p>';}
  function note10(i){var g=B10.geo[i],n=B10.notes[i];return '<p class="bnote10" style="'+at(g[0]+15,g[1]+14,g[2]-g[0]-26)+'transform:rotate('+g[4]+'deg);transform-origin:0 0"><span class="hb"><b>'+n[0]+'</b> '+n[1][0]+'</span> '+HB(n[1].slice(1))+'</p>';}
  P['images/3bhuvan/3b-10.jpg']=
  '<section class="pn pn-b" style="aspect-ratio:1600/2969" aria-labelledby="b10h">'+
    '<div class="pn-art" data-m-hide style="'+at(36,232,1524)+'">'+pic(D+'b10-r1','')+'</div>'+
    '<div class="pn-art" data-m-hide style="'+at(36,1190,1524)+'">'+pic(D+'b10-r2','')+'</div>'+
    '<div class="pn-art" data-m-hide style="'+at(36,2150,1524)+'">'+pic(D+'b10-r3','')+'</div>'+
    navX([[68,'CONTEXT'],[179,'UNDERSTAND'],[317,'FIGURE OUT'],[454,'DESIGN'],[601,'HANDOFF'],[712,'BEYOND']],47,3,true)+
    '<p class="bm bo" style="'+at(64,110)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">Design</p>'+
    '<h2 class="bh" id="b10h" style="'+at(63,138,700)+'font-size:'+u(56)+';line-height:'+u(60)+';font-weight:700;letter-spacing:-.04em;color:var(--brown)">Final screens.</h2>'+
    '<div class="bline" aria-hidden="true" style="'+at(961,150,1.5,55)+'"></div>'+
    '<p style="'+at(990,153,560)+'font-size:'+u(17.5)+';line-height:'+u(26.5)+';color:var(--muted)">'+HB(['The final UI is blurred for the NDA. A few small details are left','sharp, because that\u2019s where a lot of the UX work actually sits.'])+'</p>'+
    B10.order.map(function(o){return '<p class="bm bscr" style="'+at(o[1],o[2])+'">'+o[0]+'</p>'+
      '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+o[3],o[4])+'</div>'+
      o[5].map(function(k){return call10(B10.calls[k]);}).join('')+o[6].map(note10).join('');}).join('')+
    '<p class="bm bnda bnda2" style="'+at(1237,2898,298,45)+'">'+HB(['<svg class="blk" viewBox="0 0 12 14" aria-hidden="true"><rect x="1.5" y="6.2" width="9" height="6.8" rx="1.6" fill="currentColor"/><path d="M3.7 6.2V4.4a2.3 2.3 0 0 1 4.6 0v1.8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>NDA \u00b7 Screens blurred on purpose. Sharp','details contain sample data only.'])+'</p>'+
  '</section>';

  P['images/3bhuvan/3b-11.jpg']=
  '<section class="pn pn-b" style="aspect-ratio:1600/785" aria-labelledby="b11h">'+
    '<div class="pn-art" data-m-hide style="'+at(40,240,1520)+'">'+pic(D+'b11-art','')+'</div>'+
    navX([[67,'CONTEXT'],[179,'UNDERSTAND'],[317,'FIGURE OUT'],[454,'DESIGN'],[556,'HANDOFF'],[712,'BEYOND']],47,4,true)+
    '<p class="bm bo" style="'+at(64,110)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">Handoff</p>'+
    '<h2 class="bh" id="b11h" style="'+at(63,138,900)+'font-size:'+u(56)+';line-height:'+u(60)+';font-weight:700;letter-spacing:-.04em;color:var(--brown)">Handing over to the dev team.</h2>'+
    '<div class="bline" aria-hidden="true" style="'+at(961,151,1.5,51)+'"></div>'+
    '<p style="'+at(990,153,560)+'font-size:'+u(17.5)+';line-height:'+u(26.5)+';color:var(--muted)">'+HB(['I took the product from a long feature list to the final UI, and','stayed on as a UX advisor while the dev team built it.'])+'</p>'+
    '<p class="bm bscr" style="'+at(64,336)+'">My part</p>'+
    '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'b11-m','The flow I owned: a feature list, then wireframes, then the design system, then the final screens, with an arrow from each to the next.')+'</div>'+
    '<ol class="bflow11" aria-label="My part, in order" style="'+at(0,0,1,1)+'">'+[[64,613,'FEATURE LIST'],[234,576,'WIREFRAMES'],[485,615,'DESIGN SYSTEM'],[745,587,'FINAL SCREENS']].map(function(l){return '<li class="bm bscr" style="'+at(l[0],l[1])+'">'+l[2]+'</li>';}).join('')+'</ol>'+
    '<p class="bh bo b62" style="'+at(752,307)+'">62 frames designed</p>'+
    '<p class="bm bo" style="'+at(969,258)+'font-size:'+u(11)+';font-weight:700;letter-spacing:.12em">Handoff</p>'+
    '<p class="bm bscr" style="'+at(1056,305)+'">After handoff</p>'+
    '<div class="bafter" style="'+at(1082,368,470)+'"><p class="bm bo">Dev team</p><h3 class="bh">Built the product.</h3><p>A lead developer and one or two developers.</p></div>'+
    '<div class="bafter" style="'+at(1082,555,470)+'"><p class="bm bo">Me</p><h3 class="bh">'+HB(['Stayed on as a UX advisor','during the build.'])+'</h3><p>Alongside: website, brand and social media.</p></div>'+
    '<p class="bnote10" style="'+at(615,673,303)+'transform:rotate(-1.3deg);transform-origin:0 0"><span class="hb"><b>Handed over:</b> the final screens and the</span> <span class="hb">design system they\u2019re built on.</span></p>'+
    '<p class="bm bnda bnda2" style="'+at(1226,714,310,46)+'">'+HB(['<svg class="blk" viewBox="0 0 12 14" aria-hidden="true"><rect x="1.5" y="6.2" width="9" height="6.8" rx="1.6" fill="currentColor"/><path d="M3.7 6.2V4.4a2.3 2.3 0 0 1 4.6 0v1.8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>NDA \u00b7 Internal implementation details and','development discussions are not shown.'])+'</p>'+
  '</section>';

  var B12={"geo": [[984, 458, 1403, 515, -1.23], [1012, 554, 1415, 633, 1.07], [984, 656, 1407, 732, -0.81], [993, 747, 1423, 847, 1.0], [637, 1230, 900, 1351, 1.63], [593, 1438, 830, 1579, -1.09]], "notes": [["I made:", ["a mid-fidelity design of the website."]], ["The dev team:", ["built most of it, and changed the", "design throughout."]], ["Only I could:", ["translate the product\u2019s data into the", "website."]], ["Decision:", ["a product this broad gets explained in a", "conversation, so every path ends in Book a Demo or", "Request Quote."]], ["Constraint:", ["show enough", "features to explain the product,", "without giving competitors a", "blueprint."]], ["May differ from my design:", ["", "layout, section order and", "visuals. The dev team", "changed the design", "throughout."]]], "calls": [[334, 262, "l", ["20+ modules, five named areas"], "From the product"], [984, 329, "l", ["Book a Demo sits in the nav", "on every page"], ""], [605, 767, "l", ["One message, two actions"], ""], [639, 999, "l", ["Features named per plan,", "prices read \u201cCustom\u201d"], ""], [639, 1082, "l", ["Each plan builds on the last"], "Modules switch on as a temple grows"], [778, 1146, "l", ["Four things a demo covers,", "listed before the form"], ""], [84, 1280, "l", ["Every plan ends in the same action: Request Quote"], ""], [1097, 1330, "l", ["Seven fields and one button"], ""], [74, 1726, "l", ["Trust is a pillar, echoing the research finding", "that temples need financial transparency"], "From the research"], [604, 1677, "l", ["Questions sorted", "into three groups"], ""]], "groups": [["b12-m1", "The 3Bhuvan home page: Sacred Management for Sacred Spaces, with Book a Demo and Explore Features buttons over a temple photo.", [[850, 328]], [0, 1, 2], [0, 1, 2, 3], true], ["b12-m2", "The pricing page: Basic, Standard and Enterprise plans, each priced Custom, listing their modules and ending in a Request Quote button.", [[508, 879]], [3, 4, 6], [4], false], ["b12-m3", "The contact page: See 3BHUVAN In Action, four things a demo covers, and a request form with seven fields and a Book My Demo button.", [[1476, 940]], [5, 7], [], false], ["b12-m4", "The about page: The Pillars of 3BHUVAN, with authenticity, trust and guidance cards.", [[470, 1440]], [8], [5], false], ["b12-m5", "The FAQ page: general questions sorted into three category groups, with a need help box.", [[1465, 1478]], [9], [], false]]};
  function call12(c){var w=560;return '<p class="bcall10" style="'+at(c[0],c[1]-1,w)+'"><b>'+HB(c[3])+'</b>'+(c[4]?'<span class="bm">'+c[4]+'</span>':'')+'</p>';}
  function note12(i){var g=B12.geo[i],n=B12.notes[i],first=n[1][0];return '<p class="bnote10" style="'+at(g[0]+15,g[1]+14,g[2]-g[0]-26)+'transform:rotate('+g[4]+'deg);transform-origin:0 0"><span class="hb"><b>'+n[0]+'</b>'+(first?' '+first:'')+'</span> '+HB(n[1].slice(1))+'</p>';}
  P['images/3bhuvan/3b-12.jpg']=
  '<section class="pn pn-b" style="aspect-ratio:1600/1979" aria-labelledby="b12h">'+
    '<div class="pn-art" data-m-hide style="'+at(40,255,1520)+'">'+pic(D+'b12-art','')+'</div>'+
    navX([[68,'CONTEXT'],[179,'UNDERSTAND'],[316,'FIGURE OUT'],[454,'DESIGN'],[556,'HANDOFF'],[668,'BEYOND']],47,5,true)+
    '<p class="bm bo" style="'+at(64,110)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">Beyond the product</p>'+
    '<h2 class="bh" id="b12h" style="'+at(63,138,800)+'font-size:'+u(56)+';line-height:'+u(60)+';font-weight:700;letter-spacing:-.04em;color:var(--brown)">I designed the website.</h2>'+
    '<div class="bline" aria-hidden="true" style="'+at(960,150,1.5,103)+'"></div>'+
    '<p style="'+at(990,153,540)+'font-size:'+u(17.5)+';line-height:'+u(26.5)+';color:var(--muted)">'+HB(['I made a mid-fidelity design of the 3Bhuvan website and handed','it to the dev team. They built most of it and changed the design','throughout, so these screenshots show the live site as they made','it, not my design.'])+'</p>'+
    B12.groups.map(function(g){return '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+g[0],g[1])+'</div>'+
      g[2].map(function(t){return '<p class="bm blive" style="'+at(t[0],t[1])+'">Live site</p>';}).join('')+
      g[3].map(function(k){return call12(B12.calls[k]);}).join('')+
      (g[5]?'<p class="bm bo" style="'+at(984,432)+'font-size:'+u(11)+';font-weight:700;letter-spacing:.12em">Who did what</p>':'')+
      g[4].map(note12).join('');}).join('')+
    '<p class="bm bdisc" style="'+at(63,1867,901,96)+'"><b><svg class="blk" viewBox="0 0 12 14" aria-hidden="true"><rect x="1.5" y="6.2" width="9" height="6.8" rx="1.6" fill="currentColor"/><path d="M3.7 6.2V4.4a2.3 2.3 0 0 1 4.6 0v1.8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>DISCLOSURE</b> \u00b7 These are screenshots of the live 3Bhuvan website, which belongs to AgroZone Technology Pvt. Ltd. and is run by its team. I made a mid-fidelity design for the website and handed it to the dev team, who built most of it and changed the design throughout. What is shown is their version, not my design. The text, figures and claims on the site are the company\u2019s own; I have not verified them and I am not responsible for them or for later changes to the site. Captured November 2026.</p>'+
  '</section>';

  function lb13(x,y,t,cls,st){return '<p class="'+(cls||'')+'" style="'+at(x,y)+(st||'')+'">'+t+'</p>';}
  function rt13(x,y,w,t,cls){return '<p class="'+(cls||'')+'" style="'+at(x-w,y,w)+'text-align:right">'+t+'</p>';}
  P['images/3bhuvan/3b-13.jpg']=
  '<section class="pn pn-b" style="aspect-ratio:1600/2811" aria-labelledby="b13h">'+
    '<div class="pn-art" data-m-hide style="'+at(40,290,1520)+'">'+pic(D+'b13-top','')+'</div>'+
    navX([[67,'CONTEXT'],[178,'UNDERSTAND'],[317,'FIGURE OUT'],[453,'DESIGN'],[557,'HANDOFF'],[668,'BEYOND']],47,5,true)+
    '<p class="bm bo" style="'+at(65,109)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">Brand and social</p>'+
    '<h2 class="bh" id="b13h" style="'+at(63,140,700)+'font-size:'+u(53)+';line-height:'+u(53)+';font-weight:700;letter-spacing:-.04em;color:var(--brown)">'+HB(['I also built the visual','side of 3Bhuvan.'])+'</h2>'+
    '<div class="bline" aria-hidden="true" style="'+at(962,151,1.5,75)+'"></div>'+
    '<p style="'+at(990,153,540)+'font-size:'+u(17.5)+';line-height:'+u(26.5)+';color:var(--muted)">'+HB(['I designed the logo and made the social media posts for','3Bhuvan, working from a content calendar. The identity had to','feel like modern software and still make sense in a temple.'])+'</p>'+
    '<p class="bm bo" style="'+at(65,292)+'font-size:'+u(11)+';font-weight:700;letter-spacing:.12em">The mark</p>'+
    '<div class="b13c">'+lb13(86,350,'Logo','bm bk')+
      '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'b13-mlogo','The 3Bhuvan logo: a gold numeral 3, a diya with a pink flame, a faded temple behind the serif wordmark BHUVAN, and one brown stroke wrapping it.')+'</div>'+
      '<div class="b13l" style="'+at(88,382,200)+'"><p class="bm bo">Diya</p><p>'+HB(['A lamp with a pink','flame'])+'</p></div>'+
      '<div class="b13l" style="'+at(88,495,200)+'"><p class="bm bo">Numeral</p><p>'+HB(['Gold, with a soft','gradient'])+'</p></div>'+
      '<div class="b13l" style="'+at(88,589,200)+'"><p class="bm bo">Wordmark</p><p>'+HB(['Warm orange serif','capitals'])+'</p></div>'+
      '<div class="b13l br" style="'+at(741,379,200)+'"><p class="bm bo">Temple</p><p>Faded behind the type</p></div>'+
      '<div class="b13l br" style="'+at(741,472,200)+'"><p class="bm bo">Line</p><p>'+HB(['One brown stroke','wraps the wordmark'])+'</p></div></div>'+
    '<div class="b13c">'+lb13(1003,350,'The name','bm bk')+
      '<h3 class="bh b13name" style="'+at(1003,372,520)+'"><span style="color:#F5A80F">3</span> + Bhuvan = <span class="bo">Tribhuvan</span></h3>'+
      '<p class="b13d" style="'+at(1005,430,560)+'">'+HB(['Read aloud, the name is Tribhuvan, Sanskrit for \u201cthe three worlds\u201d: earth, sky','and the heavens in Hindu belief. The numeral stands in for \u201ctri\u201d.'])+'</p>'+
      lb13(1003,528,'Where each part sits','bm bk')+
      '<ol class="b13sc" aria-label="From tradition to technology">'+[[1021,557,'Temple'],[1102,603,'Diya'],[1153,557,'Serif wordmark'],[1293,603,'Brown stroke'],[1436,557,'Numeral']].map(function(t){return '<li style="'+at(t[0],t[1])+'">'+t[2]+'</li>';}).join('')+'</ol>'+
      lb13(1003,626,'Tradition','bm bk')+rt13(1515,626,140,'Technology','bm bk')+'</div>'+
    '<div class="b13c">'+lb13(86,696,'Brand notes','bm bk')+
      [[89,'The tension',['Temples had to trust it before','they\u2019d see it as software.'],['So the identity starts from what they','already recognise, and the modern cues','sit quietly underneath.']],
       [456,'Who decides',['Trustees and administrators, many','of them cautious with new','technology.'],['So it had to look calm and dependable,','with nothing flashy.']],
       [825,'The promise',['Simplicity is the promise, so the','brand has to look simple too.'],['One tagline, and a feed built on four layouts','that repeat.']],
       [1193,'The voice',['It had to feel warm to devotees and','still be exact for the accounts team.'],['Short lines that reassure: \u201cEvery contribution','recorded. Every devotee assured.\u201d']]].map(function(c){return '<div class="b13n" style="'+at(c[0],727,330)+'"><p class="bm bo">'+c[1]+'</p><h4>'+HB(c[2])+'</h4></div><p class="b13d b13nd" style="'+at(c[0],837,340)+'">'+HB(c[3])+'</p>';}).join('')+'</div>'+
    '<div class="b13c">'+lb13(86,957,'Colour','bm bk')+
      '<ul class="b13sw">'+[[86,'Gold',['Warmth,','prosperity'],0],[166,'Orange',['Energy,','the sacred'],0],[247,'Brown',['Grounded,','dependable'],1],[326,'Pink',['One bright','accent'],1],[406,'Cream',['Calm,','quiet'],0]].map(function(p){return '<li style="'+at(p[0]+8,1106,66)+(p[3]?'color:#fff':'')+'"><b>'+p[1]+'</b><span>'+HB(p[2])+'</span></li>';}).join('')+'</ul>'+
      lb13(86,1186,'Meanings are general associations','bm bk b13tiny')+
      lb13(500,985,'Measured across 14 posts','bm bk')+
      '<ul class="b13lg bm">'+[['74%','Cream'],['10%','Gold and orange'],['7%','Brown'],['9%','Photos, illustration'],['<0.1%','Pink']].map(function(r,i){return '<li style="'+at(516,[1056,1075,1094,1113,1133][i])+'"><b>'+r[0].replace('<','&lt;')+'</b>&nbsp; '+r[1]+'</li>';}).join('')+'</ul>'+
      '<p class="b13d" style="'+at(501,1161,280)+'">'+HB(['Pink only ever appears in the logo\u2019s','flame.'])+'</p></div>'+
    '<div class="b13c">'+lb13(841,957,'Type','bm bk')+
      '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'b13-mtype','Type specimens: Archivo Black, shown as Aa and the headline CONNECT WITH DEVOTEES in gold and brown, and Poppins, shown as Aa.')+'</div>'+
      lb13(841,1050,'Archivo Black','b13tn')+lb13(841,1076,'Headlines','bm bk')+
      lb13(1205,1050,'Poppins','b13tn')+lb13(1205,1076,'Body and lead-ins','bm bk')+
      '<p class="bpop b13w" style="'+at(1205,1104)+'"><span style="font-weight:300">Light</span><span>Regular</span><span style="font-weight:700">Bold</span></p>'+
      '<p class="bpop b13d" style="'+at(1205,1133,320)+'">'+HB(['<b style="font-weight:600">Scheduled Messaging</b> \u2013 Automate','messages for important dates and events.'])+'</p></div>'+
    '<p class="bm bo" style="'+at(65,1289)+'font-size:'+u(11)+';font-weight:700;letter-spacing:.12em">Process</p>'+
    '<h3 class="bh" style="'+at(64,1316,600)+'font-size:'+u(40)+';line-height:'+u(46)+';font-weight:700;letter-spacing:-.035em;color:var(--brown)">How I made the posts</h3>'+
    '<p style="'+at(990,1298,540)+'font-size:'+u(17.5)+';line-height:'+u(26.5)+';color:var(--muted)">'+HB(['I made over 50 posts for 3Bhuvan, working from a content','calendar with one product area per post. Instead of starting each','one from scratch, I set up a few template structures and reused','them, adjusting each to fit how much the post had to say.'])+'</p>'+
    '<div class="pn-art" data-m-hide style="'+at(0,1410,1600)+'">'+pic(D+'b13-rest','')+'</div>'+
    [[86,252,'A','Checklist',['For lots of small','features: a bold lead-','in, then one plain line','each.'],3,'a lead-in heading with a list of points'],[459,627,'B','Icon row',['For four quick','benefits that read at a','glance.'],4,'four icon tiles in a row'],[834,1001,'C','Hero visual',['For one big idea, with','an illustration or a','screen at the centre.'],3,'one large central visual'],[1208,1375,'D','Visual and list',['For a feature with a','story: a visual, a short','paragraph, then the','list.'],4,'an image beside a short paragraph and a list']].map(function(t,i){
      return '<div class="b13t"><p class="bm bk" style="'+at(t[0],1440)+'">Template '+t[2]+'</p><div class="pn-art pn-mob" style="'+at(0,0,1,1)+'">'+pic(D+'b13-tp'+i,'Template '+t[2]+' layout: '+t[6]+'.')+'</div><h4 style="'+at(t[1],1472,170)+'">'+t[3]+'</h4><p class="b13d" style="'+at(t[1],1500,160)+'">'+HB(t[4])+'</p><p class="bm bo b13u" style="'+at(t[1],1617)+'">Used in '+t[5]+' posts</p></div>';}).join('')+
    (function(){var G=[[64, 1720, 353, 1837, -1.49, "#FEE299"], [376, 1738, 638, 1834, 0.98, "#FED9C7"], [660, 1717, 921, 1811, -0.66, "#D8EEC8"]],T=[['Decision:',['match the template to the','content. Long feature lists went into a','checklist, four quick benefits into an','icon row.']],['Decision:',['keep the frame fixed,','so the feed reads as one brand','even when the layout changes.']],['Decision:',['one product area per','post, adjusted to fit the content','calendar.']]];
      return G.map(function(g,i){return '<p class="bnote10 b13dn" style="'+at(g[0]+12,g[1]+14,g[2]-g[0]-16)+'transform:rotate('+g[4]+'deg);transform-origin:0 0;--np:'+g[5]+'"><span class="hb"><b>'+T[i][0]+'</b> '+T[i][1][0]+'</span> '+HB(T[i][1].slice(1))+'</p>';}).join('');})()+
    '<p class="bm bo" style="'+at(980,1726)+'font-size:'+u(10)+';font-weight:700;letter-spacing:.14em">The fixed frame</p>'+
    '<p class="b13d" style="'+at(981,1742,600)+'font-size:'+u(15.2)+';line-height:'+u(22.5)+';white-space:nowrap">'+HB(['The logo top-right and the contact bar sit on every post. All but the launch post','carry the rangoli border, and most close on a brown line that sums the post up.'])+'</p>'+
    '<p class="bm bo" style="'+at(64,1954)+'font-size:'+u(11)+';font-weight:700;letter-spacing:.12em">The feed \u00b7 A selection from 50+ posts</p>'+
    '<div class="pn-art pn-mob pn-wide" style="'+at(0,0,1,1)+'">'+pic(D+'b13-feed','A collage of 3Bhuvan social posts: Introducing 3Bhuvan; Compliance and legal; Cashless donations, simplified; Transparent temple donations; Connect every devotee; Effortless festival management; 80G donation receipts; Pooja bookings made simple; Donation and fund management; Tradition meets technology; Connect with devotees; HR and volunteer management; Inventory and shop control; Roles and access, simplified.')+'</div>'+
    '<div class="b13ig" style="'+at(1381,2486,165)+'"><p class="bm bo">Instagram</p><h4>'+HB(['The 3Bhuvan','feed'])+'</h4><p>'+HB(['A selection from the','50+ posts I designed for','the brand\u2019s Instagram.'])+'</p><p class="bm bk">'+HB(['Social media \u00b7 Graphic','design'])+'</p></div>'+
    '<p class="bm bnda bnda2" style="'+at(1117,2742,418,44)+'">'+HB(['<svg class="blk" viewBox="0 0 12 14" aria-hidden="true"><rect x="1.5" y="6.2" width="9" height="6.8" rx="1.6" fill="currentColor"/><path d="M3.7 6.2V4.4a2.3 2.3 0 0 1 4.6 0v1.8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>NOTE \u00b7 Made for 3Bhuvan\u2019s social channels. Product claims and','contact details in the posts belong to the company.'])+'</p>'+
  '</section>';

  function st14(x,y,num,lbl,sub,right){return '<div class="bst14'+(right?' r':'')+'" style="'+at(right?x-360:x,y,360)+'"><p class="bh">'+num+'<sup class="bo">+</sup></p><p class="bl">'+lbl+'</p>'+(sub?'<p class="bm bk">'+sub+'</p>':'')+'</div>';}
  P['images/3bhuvan/3b-14.jpg']=
  '<section class="pn pn-b" style="aspect-ratio:1600/882" aria-labelledby="b14h">'+
    navX([[67,'CONTEXT'],[178,'UNDERSTAND'],[316,'FIGURE OUT'],[453,'DESIGN'],[556,'HANDOFF'],[668,'BEYOND']],47,5,true)+
    '<p class="bm bo" style="'+at(64,110)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">The product today</p>'+
    '<h2 class="bh" id="b14h" style="'+at(63,138,800)+'font-size:'+u(56)+';line-height:'+u(60)+';font-weight:700;letter-spacing:-.04em;color:var(--brown)">Where 3Bhuvan is now.</h2>'+
    '<p class="bm bo" style="'+at(64,215)+'font-size:'+u(10.5)+';font-weight:700;letter-spacing:.14em">As reported by 3Bhuvan \u00b7 Not independently verified</p>'+
    '<div class="pn-art" style="'+at(300,228,1045)+'">'+pic(D+'b14-art','A sketch of a South Indian temple complex with towers, courtyards, a central tank and trees, under an orange sun, with dotted lines leading to each figure.')+'</div>'+
    '<div class="bst14w" style="'+at(0,0,1,1)+'">'+
      st14(64,287,'10M','devotees managed','10,000,000')+st14(64,448,'20M','rituals and donations booked','Seva and donations')+st14(64,604,'100K','livestream views','100,000')+
      st14(1536,239,'360','temples digitised','',1)+st14(1536,397,'\u20b93.15B','in transactions a year','\u20b93,150,000,000',1)+st14(1536,595,'9,000','hours saved a year','',1)+'</div>'+
    '<div class="bdisc14" style="'+at(64,783,1472,80)+'"><img loading="lazy" decoding="async" src="'+D+'b14-lock.png" alt="" style="'+at(22,19,16)+'"><p class="bm">Disclosure</p><p>Reported by AgroZone Technology Pvt Ltd for the 3Bhuvan platform. Not independently verified, and not a measure of my design work. 1 crore is 10 million, so \u20b9315 crore is \u20b93.15 billion.</p></div>'+
  '</section>';

  P['images/3bhuvan/3b-15.jpg']=
  '<section class="pn pn-b" style="aspect-ratio:1600/1000" aria-labelledby="b15h">'+
    '<div class="pn-art" style="'+at(0,440,1600)+'">'+pic(D+'b15-art','A sketch of a temple with tall carved towers, palms and flowering trees under an orange sun, framed by a thin arc with two small stars.')+'</div>'+
    navX([[67,'CONTEXT'],[178,'UNDERSTAND'],[316,'FIGURE OUT'],[453,'DESIGN'],[556,'HANDOFF'],[668,'BEYOND']],47,5,true)+
    '<p class="bm bo" style="'+at(64,120)+'font-size:'+u(11.5)+';font-weight:700;letter-spacing:.1em">Last thought</p>'+
    '<h2 class="bh" id="b15h" style="'+at(61,137,700)+'font-size:'+u(77)+';line-height:'+u(84)+';font-weight:700;letter-spacing:-.05em;color:var(--brown)">Reflection.</h2>'+
    '<p style="'+at(64,239)+'font-size:'+u(18)+';color:var(--muted)">Thanks for reading.</p>'+
    '<div class="brefl" style="'+at(0,0,1,1)+'">'+[[112,'Ownership',['I was trusted with far more than I expected as an intern.'],['A designer had made a small start before I joined, and the devs took it over','at the end. For everything in between, I was the only one working in the','Figma file.']],
      [271,'The team',['Working with the stakeholders and the devs taught me','the most.'],['We worked well together, and that\u2019s a big part of why this project meant so','much to me.']],
      [429,'The constraint',['There was no budget for user research or testing.'],['It was a startup, so I designed from what we knew and never got to test my','decisions with real users.']],
      [586,'Next time',['I\u2019d test with users, even if it\u2019s informal.'],['I\u2019d also pull the devs in earlier, while changes are still cheap.']]].map(function(r){return '<div style="'+at(1000,r[0],550)+'"><p class="bm bo">'+r[1]+'</p><h3 class="bh">'+HB(r[2])+'</h3><p>'+HB(r[3])+'</p></div>';}).join('')+'</div>'+
  '</section>';
  window.PANELS=window.PANELS||{}; for(var k in P) window.PANELS[k]=P[k];
})();
