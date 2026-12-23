/* ============================================================
   RESPECTLY PANELS, rebuilt as real HTML (see panels/panels.css).
   Keyed by the original panel image: a rebuilt panel replaces that
   image in place; panels not rebuilt yet keep their image.
   All numbers are panel pixels on the original 1600px design.
   ============================================================ */
(function(){
  function u(n){return 'calc('+n+'*var(--u))';}
  function at(l,t,w,h){return 'left:'+u(l)+';top:'+u(t)+';'+(w!=null?'width:'+u(w)+';':'')+(h!=null?'height:'+u(h)+';':'');}
  function pic(base,alt,style){return '<picture><source type="image/webp" srcset="'+base+'.webp"><img src="'+base+'.jpg" alt="'+alt+'" loading="lazy" decoding="async"'+(style?' style="'+style+'"':'')+'></picture>';}
  var D='images/respectly/pn/';
  var P={};
  P['images/respectly/02-metadata.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/879" aria-labelledby="r02h">'+
    '<p class="pn-label" style="'+at(52,56)+'">Project overview</p>'+
    '<h2 class="pn-h" id="r02h" style="'+at(52,136,840)+'font-size:'+u(64)+';line-height:'+u(87)+'">The <em>little moments</em> shape <span class="hb">the kind of world we live in.</span></h2>'+
    '<div style="'+at(52,346,790)+'font-size:'+u(16.5)+';line-height:'+u(26)+'">'+
      '<p>Respectly is a mobile learning platform that helps young men build empathy, social awareness, and respectful relationship skills through reflection and real-world practice.</p>'+
      '<p style="margin-top:'+u(26)+'">The experience encourages users to explore perspectives, understand consequences, and make more thoughtful choices in everyday interactions.</p>'+
      '<p style="margin-top:'+u(26)+'">Because the smallest moments often leave the biggest impact.</p></div>'+
    '<div class="pn-art" style="'+at(40,560,800)+'">'+pic(D+'p02-scene','Pencil illustration of young people walking and talking on a city street, with teal watercolour trees.')+'</div>'+
    '<div class="pn-vr" style="'+at(932,115,null,652)+'" aria-hidden="true"></div>'+
    '<dl class="pn-dl" style="'+at(981,140,600)+'">'+
      '<dt style="height:'+u(66)+'">Role</dt><dd style="height:'+u(122)+';padding-top:'+u(4)+'">Product Designer &amp;<br>UX Engineer</dd>'+
      '<dt style="height:'+u(66)+'">Duration</dt><dd style="height:'+u(118)+'"><ul><li>Phase 1: Sep-Oct 2025</li><li>Phase 2: Jun-Dec 2026</li></ul></dd>'+
      '<dt style="height:'+u(66)+'">Team</dt><dd style="height:'+u(122)+';padding-top:'+u(18)+'">Solo Project</dd>'+
      '<dt style="height:'+u(66)+'">Skills</dt><dd style="height:'+u(130)+'">UX Research &bull; Interaction Design &bull; Visual Design &bull; Prototyping &bull; Illustration &bull; Product Engineering</dd>'+
      '<dt style="height:'+u(66)+'">Tools</dt><dd>Figma &bull; FigJam &bull; Claude &bull; GitHub &bull; Procreate</dd>'+
    '</dl></section>';
  var tags03=[[780,20,172,'Takes the stairs instead<br>of waiting alone'],[106,66,156,'Stands near the doors<br>for a quicker exit'],[390,80,165,'Chooses seating near<br>other passengers'],
              [758,406,150,'Walks with friends or<br>other people around'],[592,652,102,'Gets judged<br>while driving'],[992,766,112,'Stays in visible<br>public areas'],[3,580,101,'Chooses<br>busier streets']];
  P['images/respectly/03-why-this-problem-matters.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/1015" aria-labelledby="r03h">'+
    '<p class="pn-label" style="'+at(52,57)+'">Why this problem matters</p>'+
    '<h2 class="pn-h" id="r03h" style="'+at(52,122,520)+'font-size:'+u(62)+';line-height:'+u(89)+'"><span class="hb">Every day,</span> <span class="hb">people make</span> <em class="hb">hundreds of</em> <em class="hb">small decisions</em></h2>'+
    '<div style="'+at(52,537,470)+'font-size:'+u(19)+';line-height:'+u(31)+'">'+
      '<p>Most of them go unnoticed.<br>Some are about convenience.<br>Some are about <span class="t">safety.</span></p>'+
      '<p style="margin-top:'+u(40)+'">And I wanted to understand<br><span class="t">what drives these choices.</span></p></div>'+
    '<div class="pn-art" style="'+at(420,60,1180)+'">'+pic(D+'p03-scene','Pencil and teal watercolour scenes of women moving through a city: on a train platform, climbing stairs, walking down busy streets, and sitting at a cafe.')+
      tags03.map(function(t){return '<p class="pn-tag" style="'+at(t[0],t[1],t[2])+'">'+t[3].split('<br>').map(function(x){return '<span class="hb">'+x+'</span>';}).join(' ')+'</p>';}).join('')+'</div>'+
    '<aside class="pn-callout" style="'+at(52,815,795,127)+'"><img loading="lazy" decoding="async" src="'+D+'p03-bulb.png" alt=""><span class="bar" aria-hidden="true"></span><p>Behind many of these choices is an unseen calculation:<br><span class="t">one that shapes how freely someone can move through the world.</span></p></aside>'+
  '</section>';

  function callout(l,t,w,h,icon,html){return '<aside class="pn-callout" style="'+at(l,t,w,h)+'"><img loading="lazy" decoding="async" src="'+D+icon+'.png" alt=""><span class="bar" aria-hidden="true"></span><p>'+html+'</p></aside>';}
  P['images/respectly/01-cover-page.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/1155;background:#FEFDFA" aria-label="Respectly cover">'+
    '<div class="pn-art" style="'+at(262,195,1068)+'">'+pic(D+'p01-logo','Respectly logo')+'</div>'+
    '<div class="pn-art" style="'+at(0,505,1600)+'">'+pic(D+'p01-scene','Pencil illustration of young people walking and talking in a city park, with teal watercolour trees and a skyline behind them.')+'</div>'+
    '<p class="pn-pill" style="'+at(62,1054,269,49)+'">UI/UX Design &amp; Engineering</p>'+
  '</section>';
  P['images/respectly/04-problem-space-explorations.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/1557" aria-labelledby="r04h">'+
    '<p class="pn-label" style="'+at(55,57)+'">Problem space explorations</p>'+
    '<h2 class="pn-h" id="r04h" style="'+at(55,136,640)+'font-size:'+u(64)+';line-height:'+u(88)+'"><span class="hb">Mapping the problem</span> <span class="hb">before narrowing in</span></h2>'+
    '<div style="'+at(55,346,610)+'font-size:'+u(16.5)+';line-height:'+u(27)+'">'+
      '<p>I began by mapping the <span class="t">broader ecosystem</span> surrounding women\u2019s safety in public spaces.</p>'+
      '<p style="margin-top:'+u(17)+'">Rather than viewing it as a single problem, I explored the <span class="t">social</span>, <span class="t">environmental</span>, <span class="t">cultural</span>, and <span class="t">behavioral</span> factors that influence how safe people feel and move through the world.</p></div>'+
    '<div class="pn-art" style="'+at(860,90,700)+'">'+pic(D+'p04-ecosystem','Ecosystem map with women\u2019s safety at the centre, surrounded by social norms and cultures, awareness and education, bystander behaviour, cultural attitudes, community and support systems, policy and law enforcement, technology, and public infrastructure.')+'</div>'+
    callout(54,604,772,123,'p04-bulb','The exploration made it clear: The issue extends beyond<br>individual incidents to the broader conditions that shape safety.')+
    '<h3 class="pn-h3" style="'+at(54,905,560)+'font-size:'+u(45)+';line-height:'+u(58)+'"><span class="hb">Exploring Where</span> <span class="hb">Interventions Exist</span> <span class="hb">(and where they don\u2019t)</span></h3>'+
    '<p style="'+at(54,1132,470)+'font-size:'+u(16.5)+';line-height:'+u(24)+'">To identify gaps and opportunities, I mapped <span class="t">existing interventions</span> based on when they act (before or after an incident) and their <span class="t">potential impact</span>.</p>'+
    callout(54,1280,618,193,'p04-target','While many solutions focus on responding to<br>unsafe situations, an underexplored<br>opportunity exists in <span class="t">prevention through<br>education, awareness, and behavior change.</span>')+
    '<div class="pn-art pn-wide" style="'+at(690,860,910)+'">'+pic(D+'p04-quadrant','Map of existing safety interventions by impact and approach. High impact, reactive: SOS apps, panic buttons, tracking apps, emergency hotlines. Low impact, reactive: safety wearables, crowdsourced reporting. High impact, preventative: awareness and empathy programmes, behaviour change interventions, beside the Respectly opportunity area, which asks whether educating and reinforcing respectful behaviour could create a preventative intervention for a safer society. Low impact, preventative: awareness campaigns, community workshops.')+'</div>'+
  '</section>';
  P['images/respectly/05-initial-hypotheses.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/714" aria-labelledby="r05h">'+
    '<p class="pn-label" style="'+at(55,57)+'">Initial hypotheses</p>'+
    '<h2 class="pn-h" id="r05h" style="'+at(54,136,600)+'font-size:'+u(64)+';line-height:'+u(88)+'"><span class="hb">A starting</span> <span class="hb">assumption</span></h2>'+
    '<div style="'+at(55,344,640)+'font-size:'+u(16.5)+';line-height:'+u(26)+'">'+
      '<p>Before conducting research, I assumed that <span class="t">improving safety tools and access to support systems</span> could help women feel safer in public spaces.</p>'+
      '<p style="margin-top:'+u(26)+'">Since many existing solutions focus on responding to incidents, I believed <span class="t">technology could strengthen these systems</span> and improve safety issues.</p></div>'+
    callout(54,535,637,122,'p05-target','Rather than seeking confirmation, the research<br>was designed to <span class="t">challenge my assumptions.</span>')+
    '<div class="pn-box" style="'+at(800,147,328,447)+'background:#EAF4F5">'+
      '<img loading="lazy" decoding="async" src="'+D+'p05-ico-a.png" alt="" style="'+at(26,37,108)+'">'+
      '<p class="pn-box-k t" style="'+at(35,175)+'">Assumption</p>'+
      '<p style="'+at(35,232,270)+'font-size:'+u(16)+';line-height:'+u(23)+'">Women feel unsafe because <span class="t">existing safety measures are often inadequate.</span></p>'+
      '<div class="pn-hr" style="'+at(35,338,258)+'" aria-hidden="true"></div>'+
      '<p style="'+at(35,365,270)+'font-size:'+u(15)+';line-height:'+u(30)+';display:flex;align-items:center;gap:'+u(10)+'"><img loading="lazy" decoding="async" src="'+D+'p05-gauge.png" alt="" style="position:static;width:'+u(40)+'">Confidence: Medium</p>'+
    '</div>'+
    '<p class="pn-arrow" aria-hidden="true" style="'+at(1150,362)+'font-size:'+u(30)+';color:#8a98a3">\u2192</p>'+
    '<div class="pn-box" style="'+at(1212,150,327,442)+'background:#FFF6E7">'+
      '<img loading="lazy" decoding="async" src="'+D+'p05-ico-q.png" alt="" style="'+at(24,34,108)+'">'+
      '<p class="pn-box-k am" style="'+at(33,172)+'">Question</p>'+
      '<p style="'+at(33,229,275)+'font-size:'+u(16)+';line-height:'+u(23)+'">Are current safety solutions addressing the <span class="am">root causes</span> of perceived unsafety?</p>'+
      '<div class="pn-hr" style="'+at(33,335,258)+'" aria-hidden="true"></div>'+
      '<p style="'+at(28,356,280)+'font-size:'+u(15)+';line-height:'+u(22)+';display:flex;align-items:center;gap:'+u(12)+'"><img loading="lazy" decoding="async" src="'+D+'p05-brain.png" alt="" style="position:static;width:'+u(42)+'"><span>Needs validation through<br>research</span></p>'+
    '</div>'+
  '</section>';

  function stat(cx,i,num,l1,l2){return '<div class="pn-stat" style="'+at(cx-80,447,160)+'"><img loading="lazy" decoding="async" src="'+D+'p06-ico'+i+'.png" alt="" style="position:static;width:'+u(92)+';margin:0 auto '+u(17)+'"><b>'+num+'</b><span>'+l1+'</span><span>'+l2+'</span></div>';}
  P['images/respectly/06-secondary-research.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/2172" aria-labelledby="r06h">'+
    '<p class="pn-label" style="'+at(54,57)+'">Secondary research</p>'+
    '<h2 class="pn-h" id="r06h" style="'+at(55,117,700)+'font-size:'+u(64)+';line-height:'+u(88)+'">Secondary Research</h2>'+
    '<div style="'+at(54,226,645)+'font-size:'+u(17.1)+';line-height:'+u(26.5)+'">'+
      '<p>To understand the broader landscape surrounding women\u2019s safety, I reviewed <span class="t">60+ sources</span> spanning <span class="t">academic literature, global reports, government publications, nonprofit research, and industry studies.</span></p>'+
      '<p style="margin-top:'+u(24)+'">The goal was not only to understand the scale of the issue, but to identify the <span class="t">factors shaping perceptions of safety</span> and <span class="t">the approaches currently being used</span> to address them.</p></div>'+
    '<div class="pn-stats" style="'+at(0,0,1,1)+'">'+stat(97,0,'60+','Sources','Reviewed')+stat(276,1,'25+','Academic','Papers')+stat(455,2,'15+','Global Reports &amp;','Surveys')+stat(635,3,'20+','Articles &amp; Case','Studies')+'</div>'+
    '<div class="pn-vr" style="'+at(771,111,null,570)+'" aria-hidden="true"></div>'+
    '<p class="pn-kicker" style="'+at(837,144)+'">Sources across multiple domains</p>'+
    '<div class="pn-art" style="'+at(826,185,736)+'">'+pic(D+'p06-logos','Logos of the sources reviewed: UN Women, the Ministry of Home Affairs, UNDP, ScienceDirect, Pew Research Center, the National Institute of Urban Affairs, ActionAid, the European Union Agency for Fundamental Rights, Human Rights Watch, the World Health Organization, ResearchGate and others.')+'</div>'+
    // 01
    '<p class="pn-num" style="'+at(54,748)+'" aria-hidden="true">01</p>'+
    '<h3 class="pn-h3" style="'+at(54,865,330)+'font-size:'+u(38)+';line-height:'+u(44)+'">Safety concerns influence <em class="t">everyday behavior.</em></h3>'+
    '<p style="'+at(55,1026,285)+'font-size:'+u(16.5)+';line-height:'+u(26)+'">Many women adjust their daily routines, choices, and movements in response to safety concerns.</p>'+
    '<p class="pn-h pn-big" style="'+at(470,850,350)+'font-size:'+u(176)+';line-height:'+u(190)+';color:var(--teal);text-align:center">68%</p>'+
    '<p style="'+at(460,1048,370)+'font-size:'+u(19)+';line-height:'+u(29)+';text-align:center">of girls and young women have <span class="t">changed their everyday behaviour</span> to avoid sexual harassment.</p>'+
    '<div class="pn-art" style="'+at(900,945,662)+'" data-m-hide>'+pic(D+'p06-figures','')+'</div>'+
    '<p class="pn-src" style="'+at(1231,1109,312,27)+'">Source: Girlguiding Girls\u2019 Attitudes Survey (2025).</p>'+
    // 02
    '<p class="pn-num" style="'+at(54,1216)+'" aria-hidden="true">02</p>'+
    '<h3 class="pn-h3" style="'+at(54,1338,330)+'font-size:'+u(38)+';line-height:'+u(45)+'">The problem is <em class="t hb">systemic.</em></h3>'+
    '<p style="'+at(54,1465,275)+'font-size:'+u(16.5)+';line-height:'+u(26)+'">Women\u2019s safety is shaped by interconnected social norms, environments, institutions, and behaviors rather than any single factor alone.</p>'+
    '<div class="pn-art pn-wide" style="'+at(420,1272,1145)+'">'+pic(D+'p06-factors','Four connected factors that shape safety. Social: norms, expectations, peer influence; what is socially acceptable influences what is tolerated. Behavioural: respect, awareness, bystander action; individual and collective behaviours shape safety outcomes. Environmental: lighting, transport, urban design; physical environments can enable or discourage safety. Institutional: policy, reporting, enforcement; systems and institutions determine access to justice and support.')+'</div>'+
    // 03
    '<p class="pn-num" style="'+at(54,1684)+'" aria-hidden="true">03</p>'+
    '<h3 class="pn-h3" style="'+at(54,1808,330)+'font-size:'+u(38)+';line-height:'+u(44)+'">Most interventions <span class="hb">are <em class="t">reactive.</em></span></h3>'+
    '<p style="'+at(55,1954,275)+'font-size:'+u(16.5)+';line-height:'+u(26)+'">Most existing interventions act after an incident occurs, while comparatively few focus on preventing harm through, education, awareness, or behavior change.</p>'+
    '<div class="pn-chart" style="'+at(0,0,1,1)+'">'+
      '<p class="pn-kicker" style="'+at(511,1814)+'">Sources across multiple domains</p>'+
      '<p style="'+at(512,1889)+'font-size:'+u(18)+'"><b style="font-weight:600">Reactive</b> (after an incident)</p>'+
      '<div class="pn-bar" style="'+at(902,1874,534,57)+'background:#FFF6E7" role="img" aria-label="Reactive: 70%"><i style="width:70%;background:#FE9900"></i></div>'+
      '<p style="'+at(1458,1890)+'font-size:'+u(18)+';font-weight:600">70%</p>'+
      '<p style="'+at(512,1994)+'font-size:'+u(18)+'"><b style="font-weight:600">Preventative</b> (before an incident)</p>'+
      '<div class="pn-bar" style="'+at(902,1978,534,59)+'background:#EAF4F5" role="img" aria-label="Preventative: 30%"><i style="width:30%;background:#248F95"></i></div>'+
      '<p style="'+at(1458,1995)+'font-size:'+u(18)+';font-weight:600">30%</p>'+
    '</div>'+
    '<p class="pn-src" style="'+at(1000,2088,554,27)+'">Source: Author\u2019s analysis of intervention categories reviewed during secondary research (n=10).</p>'+
  '</section>';

  function tcard(x,i,num,l1,l2,small){return '<div class="pn-box" style="'+at(x,110,183,243)+'background:#EAF4F5">'+
    '<img loading="lazy" decoding="async" src="'+D+'p07-ico'+i+'.png" alt="" style="'+at(24,24,68)+'">'+
    '<p style="'+at(28,106,150)+'font-size:'+u(17.5)+';line-height:'+u(19)+';font-weight:600"><span class="t">'+num+'</span> '+l1+'<br>'+l2+'</p>'+
    '<p class="pn-small" style="'+at(28,158,122)+'font-size:'+u(11.5)+';line-height:'+u(16)+'">'+small+'</p></div>';}
  function glance(x,bg,accent,circle,label,body){return '<div class="pn-box" style="'+at(x,849,329,393)+'background:'+bg+';border-radius:'+u(26)+'">'+circle+
    '<p style="'+at(33,160,262)+'font-size:'+u(16)+';line-height:'+u(26)+';font-weight:600;text-transform:uppercase;color:'+accent+'">'+label+'</p>'+
    '<div style="'+at(33,248,250)+'font-size:'+u(15.5)+';line-height:'+u(22.5)+'">'+body+'</div></div>';}
  function circ(txt,col){return '<p class="pn-circle" style="'+at(31,41,101,101)+'background:'+col+';font-size:'+u(34)+'">'+txt+'</p>';}
  function quote(x,y,cream,txt){var c=cream?'or':'t',bg=cream?'#FFF6E7':'#EAF4F5',qx=cream?37:29,tx=cream?72:64,tw=cream?160:180;
    return '<figure class="pn-box" style="'+at(x,y,298,150)+'background:'+bg+';border-radius:'+u(22)+'">'+
      '<span class="pn-qm '+c+'" aria-hidden="true" style="'+at(qx,28)+'font-size:'+u(46)+'">\u201C</span>'+
      '<blockquote class="pn-qt" style="'+at(tx,0,tw)+'margin:0;font-size:'+u(13.5)+';line-height:'+u(19.5)+'">'+txt+'</blockquote>'+
      '<span class="pn-qm '+c+'" aria-hidden="true" style="'+at(246,96)+'font-size:'+u(46)+'">\u201D</span></figure>';}
  function obs(img,y,iy,alt,title,ty,ly,items,lw){return '<div class="pn-art" style="'+at(img[0],iy,img[1])+'">'+pic(D+img[2],alt)+'</div>'+
    '<h4 style="'+at(1036,ty)+'font-size:'+u(19)+';font-weight:600">'+title+'</h4>'+
    '<ul class="pn-ul" style="'+at(1044,ly,lw||480)+'font-size:'+u(15)+';line-height:'+u(22.5)+'">'+items.map(function(t){return '<li>'+t+'</li>';}).join('')+'</ul>';}
  P['images/respectly/07-primary-research.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/2157" aria-labelledby="r07h">'+
    '<p class="pn-label" style="'+at(55,57)+'">Primary research</p>'+
    '<h2 class="pn-h" id="r07h" style="'+at(55,117,700)+'font-size:'+u(64)+';line-height:'+u(88)+'">Primary Research</h2>'+
    '<p style="'+at(54,232,548)+'font-size:'+u(17.1)+';line-height:'+u(26)+'">To understand how safety is experienced, perceived, and navigated in everyday life, I combined <span class="t">surveys, interviews, and contextual observations.</span></p>'+
    tcard(898,0,'63','survey','responses','34 women &amp; 28 men aged 18–24 in urban Bangalore, plus 1 incomplete.')+
    tcard(1134,1,'15','interviews','','8 women &amp; 7 men aged 18–24. Random, availability sampling of participants.')+
    tcard(1370,2,'8','contextual','observations','Public places such as Metro, mall, bus stops, food court')+
    '<h3 class="pn-h3" style="'+at(46,390)+'font-size:'+u(32)+';line-height:'+u(44)+'">Survey Highlights</h3>'+
    '<div class="pn-art" style="'+at(46,463,555)+'">'+pic(D+'p07-chart1','Bar chart: which public spaces do you feel least safe in? 33 responses, select all that apply. Streets and sidewalks 29 (87.9%), markets and crowded places 21 (63.6%), public transportation 19 (57.6%), parks and open areas 12 (36.6%).')+'</div>'+'<div class="pn-art" style="'+at(621,463,536)+'">'+pic(D+'p07-chart2','Bar chart: how do you usually respond if someone makes you uncomfortable in public? 34 responses. Ignore them or do nothing 27 (79.4%), move away if possible 25 (73.5%), call them out and tell them you feel uncomfortable 3 (8.8%), ask someone for help 2 (5.9%).')+'</div>'+'<div class="pn-art" style="'+at(1174,463,367)+'">'+pic(D+'p07-chart3','Pie chart: do you believe women feel safe in your city? 28 responses. Not sure 50%, no 42.9%, yes 7.1%.')+'</div>'+
    '<h3 class="pn-h3" style="'+at(46,773)+'font-size:'+u(32)+';line-height:'+u(44)+'">At a Glance</h3>'+
    glance(46,'#EAF4F5','var(--teal)',circ('88%','#248F95'),'Of women reported experiencing harassment.','<ul class="pn-ul" style="padding-left:'+u(10)+'"><li>staring (100%)</li><li>catcalling (80%)</li><li>physical contact (50%)</li><li>stalking (46%)</li></ul>')+
    glance(435,'#FFF6E7','#F29A0C',circ('90%','#FE9900'),'Of women regularly scan their surroundings.','<p>Many participants described continuously assessing people, routes, and environments while navigating public spaces.</p>')+
    glance(823,'#EAF4F5','var(--teal)',circ('67%','#248F95'),'Of men feel unsure how to intervene effectively.','<p>Mainly the fear of misjudgment, uncertainty, and lack of knowledge often prevented action in public.</p>')+
    glance(1212,'#FFF6E7','#F29A0C','<img loading="lazy" decoding="async" src="'+D+'p07-shield.png" alt="" style="'+at(28,39,104)+'">','<span style="display:block;padding-top:'+u(12)+'">Safety perception</span>','<p>Female participants generally felt safer during the day, but confidence dropped significantly after dark.</p>')+
    '<h3 class="pn-h3" style="'+at(47,1311)+'font-size:'+u(32)+';line-height:'+u(44)+'">Interviews: Voices from Real Experiences</h3>'+
    '<p style="'+at(46,1390)+'font-size:'+u(17)+';font-weight:600">WOMEN (8 PARTICIPANTS)</p>'+
    quote(46,1436,0,'A lot of harassment happens in \u2018grey areas\u2019 that people don\u2019t recognise as harassment.')+
    quote(46,1605,0,'Children need to learn from a young age about how to respect women.')+
    quote(46,1774,0,'I\u2019m always very conscious all the time, anywhere. Crowded public places specifically.')+
    '<p style="'+at(365,1390)+'font-size:'+u(17)+';font-weight:600">MEN (7 PARTICIPANTS)</p>'+
    quote(363,1436,1,'Sometimes guys also don\u2019t even know if women are feeling uncomfortable.')+
    quote(363,1605,1,'Men should be educated right from the beginning.')+
    quote(363,1774,1,'I feel like women have a lot to consider when they go out.')+
    '<h3 class="pn-h3" style="'+at(765,1311)+'font-size:'+u(32)+';line-height:'+u(44)+'">Observations: What I Saw on the Ground</h3>'+
    obs([775,231,'p07-obs1'],0,1385,'Sketch of a young woman on a metro seat, with a young man sitting pressed close beside her.','Metro',1392,1436,['Unwanted shoulder contact despite available space.','Men standing unnecessarily close during crowded periods.','Passive bystander responses to visible discomfort.'],425)+
    obs([775,218,'p07-obs2'],0,1588,'Sketch of two young men at a food court table watching a young woman who is looking at her phone.','Mall / Food Court',1584,1633,['Persistent indirect staring while pretending to be occupied.','Repeated attention directed toward women without interaction.','Limited intervention from surrounding individuals.'])+
    obs([780,214,'p07-obs3'],0,1776,'Sketch of a young woman at a bus stop, hemmed in by two young men.','Bus Stop',1786,1841,['Personal space repeatedly ignored despite visible discomfort.','Groups making suggestive remarks toward passing women.','Bystanders rarely respond or acknowledge the behavior.'])+
    '<aside class="pn-callout" style="'+at(46,1975,843,128)+'"><img loading="lazy" decoding="async" src="'+D+'p07-bulb.png" alt=""><span class="bar" aria-hidden="true"></span><p style="font-size:'+u(17.5)+';line-height:'+u(34)+'">The research shifted my perspective from designing solutions for<br>incidents to designing for the behaviors and conditions that shape them.</p></aside>'+
  '</section>';

  P['images/respectly/08-research-wall.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/579" aria-labelledby="r08h">'+
    '<h2 class="pn-label" id="r08h" style="'+at(55,57)+'font-weight:600">Research wall</h2>'+
    '<div class="pn-art" style="'+at(0,114,1600)+'">'+pic(D+'p08-wall','Corkboard research wall covered in handwritten sticky notes, grouped under cards titled Unsafe situations and triggers, Coping mechanisms, Changes required, Role of education on men\u2019s mindsets, Women\u2019s experiences of public safety, Attitudes towards men\u2019s awareness, Perception of women\u2019s safety, Reasons for not intervening to help, Men\u2019s perception of women\u2019s safety, Understanding boundaries, and Suggestions for improvement.')+'</div>'+
  '</section>';
  function theme(x,bg,accent,ins,title,items,insight){
    return '<div class="pn-box" style="'+at(x,400,214,295)+'background:'+bg+';border-radius:'+u(20)+'">'+
      '<h4 class="pn-theme" style="'+at(14,18,186,46)+'color:'+accent+'">'+title+'</h4>'+
      items.map(function(t,i){return '<p class="pn-it" style="'+at(27,97+i*63,185)+'font-size:'+u(14)+';line-height:'+u(19)+'">'+t+'</p>';}).join('')+
    '</div>'+
    '<p class="pn-ins" style="'+at(x+1,709,212,130)+'background:'+ins+'"><b>INSIGHT</b><span>'+insight+'</span></p>';}
  P['images/respectly/09-affinity-map-synthesis.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/894" aria-labelledby="r09h">'+
    '<p class="pn-label" style="'+at(55,57)+'">Information synthesis</p>'+
    '<h2 class="pn-h" id="r09h" style="'+at(54,116,700)+'font-size:'+u(64)+';line-height:'+u(88)+'">Affinity Maps</h2>'+
    '<p style="'+at(54,232,482)+'font-size:'+u(17.1)+';line-height:'+u(26)+'">Over 150 observations, quotes, and notes were grouped into <span class="t">recurring themes</span> before being synthesized into <span class="t">key research insights.</span></p>'+
    '<h3 style="'+at(54,356)+'font-size:'+u(17)+';font-weight:600">WOMEN</h3>'+
    theme(54,'#EAF4F5','var(--teal)','#248F95','Constant<br>vigilance',['Continuously checking surroundings','Keeping track of exits and nearby people','Staying alert in unfamiliar areas'],'Women described maintaining a constant state of awareness while navigating public spaces.')+
    theme(290,'#EAF4F5','var(--teal)','#248F95','Behavioral<br>adaptation',['Changing routes based on perceived safety','Planning activities around time and location','Choosing crowded spaces over convenience'],'Safety concerns regularly influence everyday decisions, routines, and movement patterns.')+
    theme(525,'#EAF4F5','var(--teal)','#248F95','Emotional/Mental<br>load',['Mental energy spent staying alert','Anticipating potentially unsafe situations','Persistent feelings of caution and anxiety'],'The burden of safety extends beyond physical risk and affects emotional wellbeing.')+
    '<h3 style="'+at(848,356)+'font-size:'+u(17)+';font-weight:600">MEN</h3>'+
    theme(848,'#FFF6E7','#F29A0C','#FE9900','Awareness gaps',['Difficulty recognizing subtle signs of discomfort','Normalization of certain intrusive behaviors','Limited understanding of how actions affect others'],'Many men underestimated the impact that everyday behaviors can have on others.')+
    theme(1084,'#FFF6E7','#F29A0C','#FE9900','Intervention<br>uncertainty',['Fear of making situations worse or uncomfortable','Uncertainty about when and how to step in','Hesitation due to social expectations'],'Recognizing discomfort does not always translate into confidence to act on it practically.')+
    theme(1320,'#FFF6E7','#F29A0C','#FE9900','Education &amp;<br>learning',['Learning primarily through peers and media','Limited formal education around boundaries','Lack of practical guidance on behavior'],'Understanding of respect and boundaries is often developed informally rather than intentionally taught.')+
  '</section>';

  function persona(o){var dy=o.row*527, men=o.men, X=function(w,m){return men?m:w;}, col=men?'#F29A0C':'var(--teal)';
    return '<p class="pn-h" aria-hidden="true" style="'+at(X(55,917),436+dy)+'font-size:'+u(60)+';line-height:'+u(60)+';color:'+col+'">'+o.num+'</p>'+
      '<h3 class="pn-h3" style="'+at(X(156,1018),444+dy,560)+'font-size:'+u(32)+';line-height:'+u(42)+'">'+o.name+' <em style="color:'+col+'">'+o.arch+'</em></h3>'+
      '<p style="'+at(X(156,1018),502+dy)+'font-size:'+u(16.5)+';letter-spacing:.01em">'+o.tag+'</p>'+
      '<div class="pn-art" style="'+at(o.img[1],o.img[2]+dy*0,o.img[3])+'">'+pic(D+o.img[0],o.alt)+'</div>'+
      '<dl class="pn-facts" style="'+at(X(346,1245),572+dy,330)+'font-size:'+u(15.5)+';line-height:'+u(29.7)+'">'+
        o.facts.map(function(f){return '<div><dt>'+f[0]+':</dt> <dd>'+f[1]+'</dd></div>';}).join('')+'</dl>'+
      '<div style="'+at(X(54,917),759+dy,400)+'font-size:'+u(15)+';line-height:'+u(22.5)+'"><h4 style="font-weight:700">Key Patterns:</h4><ul class="pn-dot">'+o.pat.map(function(t){return '<li>'+t+'</li>';}).join('')+'</ul></div>'+
      '<div style="'+at(X(462,1324),759+dy,240)+'font-size:'+u(15)+';line-height:'+u(22.5)+'"><h4 style="font-weight:700">Voice of the Archetype:</h4><blockquote style="margin:0">\u201C'+o.voice.replace(/<br>/g,' <br>')+'\u201D</blockquote></div>';}
  P['images/respectly/10-personas.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/1429" aria-labelledby="r10h">'+
    '<p class="pn-label" style="'+at(55,57)+'">User personas</p>'+
    '<h2 class="pn-h" id="r10h" style="'+at(55,117,800)+'font-size:'+u(64)+';line-height:'+u(88)+'">Research Archetypes</h2>'+
    '<p style="'+at(55,231,520)+'font-size:'+u(17.1)+';line-height:'+u(26.5)+'">From 15 interviews (8 women, 7 men), four archetypes emerged that represent recurring attitudes, behaviors, and needs observed throughout the research.</p>'+
    '<div class="pn-vr" style="'+at(760,370,null,1050)+'" aria-hidden="true"></div>'+
    '<h3 style="'+at(54,383)+'font-size:'+u(15.5)+';font-weight:600">WOMEN</h3>'+
    persona({row:0,num:'01',name:'Priya',arch:'The Vigilant Commuter',tag:'ALWAYS PLANNING AHEAD.',img:['p10-priya',51,540,259],alt:'Pencil sketch of Priya, a young woman with a backpack, glancing over her shoulder on a busy street.',
      facts:[['Age Group','<b>26-30</b>'],['Profile','<b>Working Professional</b>'],['Travel Pattern','<b>Daily Public Transport User</b>'],['BASED ON','<b>Women Interviews 2, 4, 8</b>']],
      pat:['Constantly scans surroundings','Prefers familiar or crowded spaces','Experiences mental fatigue from staying alert'],voice:'It takes up so much<br>mental energy to deal<br>with this every day.'})+
    persona({row:1,num:'02',name:'Aisha',arch:'The Independent Navigator',tag:'DETERMINED TO STAY INDEPENDENT.',img:['p10-aisha',58,1064,269],alt:'Pencil sketch of Aisha, a young woman with long curly hair looking ahead on a city street.',
      facts:[['Age Group','<b>18-22</b>'],['Profile','<b>Student / Early Professional</b>'],['Travel Pattern','<b>Independent Traveler</b>'],['BASED ON','<b>Women Interviews 1, 3, 7</b>']],
      pat:['Values freedom and independence','Speaks up when uncomfortable','Uses preventative safety strategies'],voice:'I shouldn\u2019t have to<br>constantly choose between<br>freedom and safety.'})+
    '<h3 style="'+at(917,383)+'font-size:'+u(15.5)+';font-weight:600">MEN</h3>'+
    persona({row:0,men:1,num:'03',name:'Arjun',arch:'The Willing Ally',tag:'WANTS TO HELP, BUT NEEDS GUIDANCE.',img:['p10-arjun',917,541,267],alt:'Pencil sketch of Arjun, a young man in glasses and a hoodie, looking to one side.',
      facts:[['Age Group','<b>18-22</b>'],['Profile','<b>Student / Young Professional</b>'],['Awareness Level','<b>High</b>'],['BASED ON','<b>Men Interviews 1, 2, 6</b>']],
      pat:['Notices discomfort in others','Wants to intervene appropriately','Unsure how or when to act','Believes change is possible through education'],voice:'Sometimes you know<br>something feels wrong,<br>but you\u2019re not sure if it\u2019s<br>your place to step in.'})+
    persona({row:1,men:1,num:'04',name:'Rohit',arch:'The Unaware Observer',tag:'NOT MALICIOUS. SIMPLY UNAWARE.',img:['p10-rohit',909,1052,296],alt:'Pencil sketch of Rohit, a young man in a collared shirt glancing sideways on a street.',
      facts:[['Age Group','<b>26-30</b>'],['Profile','<b>Working Professional</b>'],['Awareness Level','<b>Low-Moderate</b>'],['BASED ON','<b>Men Interviews 4, 5</b>']],
      pat:['Misses subtle signs of discomfort','Assumes some behaviors are harmless','Learns primarily through peers and media'],voice:'I haven\u2019t really seen women<br>uncomfortable. I\u2019m not that<br>observant in public places.'})+
  '</section>';

  function emap(men,rows){var cx=men?1100:54, col=men?'#F29A0C':'var(--teal)', w=men?245:335, k=men?'m':'w', ys=men?[596,812,1028,1245]:[592,809,1025,1242];
    return rows.map(function(r,i){var y=ys[i];
      return '<img loading="lazy" decoding="async" src="'+D+'p11-'+k+'-'+r[0].toLowerCase()+'.png" alt="" style="'+at(cx-2,y-2,101)+'">'+
        '<h4 style="'+at(cx+150,y+9)+'font-size:'+u(16.5)+';font-weight:600;color:'+col+'">'+r[0]+'</h4>'+
        '<ul class="pn-ul" style="'+at(cx+158,y+57,w+16)+'font-size:'+u(14.5)+';line-height:'+u(22.5)+'">'+r[1].map(function(t){return '<li>'+t+'</li>';}).join('')+'</ul>';}).join('');}
  function spine(img,iw,iy,word,wy,col,a,ay,b,by,arrowY){return '<div class="pn-spine" style="'+at(560,iy,480)+'">'+
      '<img loading="lazy" decoding="async" src="'+D+img+'.png" alt="" style="'+at(240-iw/2,0,iw)+'">'+
      '<p class="pn-h" style="'+at(0,wy-iy,480)+'font-size:'+u(37)+';line-height:'+u(44)+';text-align:center;color:'+col+'">'+word+'</p>'+
      '<p style="'+at(0,ay-iy,480)+'font-size:'+u(16.5)+';font-weight:600;text-align:center">'+a+'</p>'+
      '<img loading="lazy" decoding="async" src="'+D+'p11-arrow.png" alt="" style="'+at(231,arrowY-iy,19)+'">'+
      '<p style="'+at(0,by-iy,480)+'font-size:'+u(16.5)+';font-weight:600;text-align:center">'+b+'</p></div>';}
  var Q=function(t){return '\u201C'+t+'\u201D';};
  P['images/respectly/11-empathy-maps.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/1476" aria-labelledby="r11h">'+
    '<p class="pn-label" style="'+at(55,57)+'">Empathy maps</p>'+
    '<h2 class="pn-h" id="r11h" style="'+at(55,123,800)+'font-size:'+u(62)+';line-height:'+u(77)+'">Understanding <em>Their</em> <span class="hb">Perspective</span></h2>'+
    '<p style="'+at(54,305,440)+'font-size:'+u(17.1)+';line-height:'+u(26)+'">Empathy maps helped uncover the gap between <span class="t">observable behaviour</span> and <span class="t">internal experience</span>.</p>'+
    '<h3 style="'+at(54,449)+'font-size:'+u(16.5)+';font-weight:600">WOMEN</h3>'+
    '<p style="'+at(55,491)+'font-size:'+u(16.5)+'">Priya + Aisha</p>'+
    emap(0,[['SAYS',[Q('I avoid routes where I\u2019ve felt unsafe before.'),Q('It takes up so much mental energy.'),'<span class="hb">\u201CI shouldn\u2019t have to choose between</span> <span class="hb">freedom and safety.\u201D</span>']],
            ['DOES',['Plans routes around safety','Chooses crowded or familiar spaces','Adapts behaviour constantly','Uses preventative safety strategies']],
            ['THINKS',[Q('What if something happens?'),Q('Is this route the safest option?'),Q('Should I say something or ignore it?'),Q('Will anyone notice if I\u2019m uncomfortable?')]],
            ['FEELS',['Alert','Cautious','Frustrated','Mentally Drained']]])+
    spine('p11-woman',53,489,'Women',604,'var(--teal)','EXPERIENCE DISCOMFORT',688,'ADAPT BEHAVIOUR',841,731)+
    '<div class="pn-hr" style="'+at(580,960,452)+'" aria-hidden="true"></div>'+
    '<h3 style="'+at(1100,477)+'font-size:'+u(16.5)+';font-weight:600">MEN</h3>'+
    '<p style="'+at(1100,513)+'font-size:'+u(16.5)+'">Arjun + Rohit</p>'+
    emap(1,[['SAYS',[Q('Unsure how to help'),Q('I don\u2019t always notice'),Q('What\u2019s the right response?'),Q('Never thought about that')]],
            ['DOES',['Watches situations unfold','Avoids confrontation','Learns through personal experiences and peers']],
            ['THINKS',[Q('Was that inappropriate?'),Q('Should I step in?'),Q('Am I overreacting?'),Q('What if I make things worse?')]],
            ['FEELS',['Uncertain','Hesitant','Curious','Concerned']]])+
    spine('p11-man',43,1035,'Men',1152,'#F29A0C','NOTICE DISCOMFORT',1234,'UNSURE HOW TO RESPOND',1387,1277)+
  '</section>';

  var HB=function(lines){return lines.map(function(l){return '<span class="hb">'+l+'</span>';}).join(' ');};
  P['images/respectly/12-insight-extraction-and-reframing-the-problem.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/1650" aria-labelledby="r12h">'+
    '<p class="pn-label" style="'+at(55,57)+'">Insight extraction + problem reframing</p>'+
    '<h2 class="pn-h" id="r12h" style="'+at(54,122,800)+'font-size:'+u(62)+';line-height:'+u(78)+'"><em>Reframing</em> the <span class="hb">Problem</span></h2>'+
    '<p style="'+at(55,312,475)+'font-size:'+u(17.1)+';line-height:'+u(26)+'">Research revealed that the issue extended <span class="t">beyond isolated incidents</span>. <span class="t">Everyday behaviours</span>, <span class="t">social norms</span>, and <span class="t">awareness gaps</span> often shaped how safety was experienced long before harm occurred.</p>'+
    '<div class="pn-box pn-strikecard" style="'+at(53,453,505,424)+'background:#F4FAFA">'+
      '<img loading="lazy" decoding="async" src="'+D+'p12-grey.png" alt="" style="'+at(68,36,141)+'">'+
      '<p style="'+at(68,233,420)+'font-size:'+u(32)+';line-height:'+u(40)+';font-weight:600;color:#BDC1C2">INITIAL FRAMING</p>'+
      '<p style="'+at(68,302,330)+'font-size:'+u(21)+';line-height:'+u(31)+';color:#A9AEB0"><span class="pn-sr">Rejected: </span>Women need <span style="color:#CFE0E1">better tools</span> to stay safe.</p>'+
      '<svg class="pn-strike" viewBox="0 0 505 424" preserveAspectRatio="none" aria-hidden="true" style="'+at(0,0,505,424)+'"><line x1="38" y1="382" x2="478" y2="37" stroke="#F82B28" stroke-width="4" vector-effect="non-scaling-stroke"/></svg>'+
    '</div>'+
    '<img loading="lazy" decoding="async" class="pn-arrow" src="'+D+'p12-arrow.png" alt="" style="'+at(594,698,131)+'">'+
    '<div class="pn-box" style="'+at(760,453,773,539)+'background:#FFF6E7">'+
      '<img loading="lazy" decoding="async" src="'+D+'p12-orange.png" alt="" style="'+at(60,50,142)+'">'+
      '<h3 style="'+at(63,251,690)+'font-size:'+u(31)+';line-height:'+u(40)+';font-weight:600;color:#F29A0C">WHAT THE RESEARCH REVEALED</h3>'+
      '<p style="'+at(63,349,690)+'font-size:'+u(19)+';line-height:'+u(32)+'">The opportunity lies upstream.</p>'+
      '<p style="'+at(64,413,672)+'font-size:'+u(19)+';line-height:'+u(32)+'">Many of the factors that shape safety emerge before incidents occur through awareness, behaviour, and social norms.</p>'+
    '</div>'+
    '<h3 class="pn-h3" style="'+at(59,1088)+'font-size:'+u(30)+';line-height:'+u(40)+'">Reframed Problem Statement</h3>'+
    '<p class="pn-state" style="'+at(100,1167,1404)+'font-size:'+u(36)+';line-height:'+u(60)+';text-align:center">Women often experience <span class="t">discomfort in public spaces</span> because <span class="t">subtle boundary violations</span> and <span class="t">everyday behaviours go unnoticed</span>, creating a constant <span class="t">need for vigilance and adaptation</span>.</p>'+
    '<aside class="pn-callout" style="'+at(58,1469,844,127)+'"><img loading="lazy" decoding="async" src="'+D+'p12-bulb.png" alt=""><span class="bar" aria-hidden="true"></span><p style="font-size:'+u(17.5)+';line-height:'+u(34)+'">This reframing moved the focus from responding to incidents to<br>addressing the behaviours and awareness gaps that contribute to them.</p></aside>'+
  '</section>';
  function hmw(x,num,lead,rest,body){return '<p class="pn-h" aria-hidden="true" style="'+at(x,130)+'font-size:'+u(46)+';line-height:'+u(56)+';color:var(--teal)">'+num+'</p>'+
    '<h3 class="pn-h3" style="'+at(x,214,250)+'font-size:'+u(21.5)+';line-height:'+u(29.5)+'">'+HB([lead[0]+' <em class="t">'+lead[1]+'</em>'].concat(rest.map(function(r){return '<em class="t">'+r+'</em>';})))+'</h3>'+
    '<p style="'+at(x,364,240)+'font-size:'+u(14.5)+';line-height:'+u(22.4)+'">'+HB(body)+'</p>';}
  P['images/respectly/13-hmw.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/569" aria-labelledby="r13h">'+
    '<p class="pn-label" style="'+at(55,57)+'">Insight to opportunity</p>'+
    '<h2 class="pn-h" id="r13h" style="'+at(55,122,560)+'font-size:'+u(62)+';line-height:'+u(78)+'">Defining the <em class="hb">opportunity</em></h2>'+
    '<p style="'+at(54,305,400)+'font-size:'+u(17)+';line-height:'+u(26)+'">'+HB(['Three opportunity areas consistently','emerged across interviews, affinity','mapping, empathy mapping, and','synthesis activities. Together, they show','where design could intervene before','harmful situations occur.'])+'</p>'+
    '<div class="pn-vr" style="'+at(875,100,null,433)+'" aria-hidden="true"></div><div class="pn-vr" style="'+at(1228,100,null,433)+'" aria-hidden="true"></div>'+
    hmw(618,'01',['How might we','help'],['people recognise','discomfort before it','goes unnoticed?'],['Many participants','described subtle','behaviours that created','discomfort but were often','dismissed, overlooked, or','perceived as harmless.'])+
    hmw(948,'02',['How might we','help'],['men better understand','boundaries, social','cues, and impact?'],['Research revealed that','awareness of respectful','behaviour is often learned','informally, leaving many','people unsure of where','boundaries exist.'])+
    hmw(1305,'03',['How might we','help'],['people respond','confidently when they','witness discomfort?'],['Participants frequently','expressed uncertainty','around intervention, even','when they recognised that','something felt wrong in a','public setting.'])+
  '</section>';
  var IC={ok:'<svg viewBox="0 0 16 16" role="img" aria-label="Positive"><path d="M3 8.5l3 3 7-7" stroke="#22C55E" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
          warn:'<svg viewBox="0 0 16 16" role="img" aria-label="Caution"><path d="M8 2.2L14.8 13.8H1.2Z" fill="none" stroke="#F3B250" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 6.6v3.4M8 11.9v.1" stroke="#F3B250" stroke-width="1.5" stroke-linecap="round"/></svg>',
          no:'<svg viewBox="0 0 16 16" role="img" aria-label="Negative"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6" stroke="#EF4444" stroke-width="2.2" stroke-linecap="round"/></svg>'};
  function tlist(x,y,label,items){return '<div style="'+at(x,y,300)+'"><h5 style="font-size:'+u(12.5)+';font-weight:700;letter-spacing:.02em;margin:0 0 '+u(14)+'">'+label+'</h5>'+
    '<ul class="pn-tl" style="font-size:'+u(15)+';line-height:'+u(22.5)+'">'+items.map(function(it){return '<li>'+IC[it[0]]+it[1]+'</li>';}).join('')+'</ul></div>';}
  function idea(hx,hy,title,img,alt,c1x,c2x,ly,ct,sw){return '<div class="pn-art" style="'+at(img[1],img[2],img[3])+'">'+pic(D+img[0],alt)+'</div>'+
    '<h3 style="'+at(hx,hy)+'font-size:'+u(19)+';font-weight:600;color:var(--teal)">'+title+'</h3>'+
    tlist(c1x,ly,'CONSTRAINTS &amp; TRADEOFFS',ct)+tlist(c2x,ly,'STRENGTHS &amp; WEAKNESSES',sw);}
  P['images/respectly/14-ideations.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/1367" aria-labelledby="r14h">'+
    '<h2 class="pn-label" id="r14h" style="'+at(54,57)+'font-weight:600">Ideations</h2>'+
    idea(53,490,'CRAZY 8s',['p14-crazy8',54,136,482],'Crazy 8s sketch sheets: a learning app with levels, QR codes on posters, game-based learning, and government laws and awareness ideas.',53,375,527,
      [['ok','Scope too broad'],['ok','High implementation effort'],['warn','Limited long-term engagement'],['warn','Needed unified direction']],[['no','Scope too broad'],['warn','High implementation effort'],['warn','Limited long-term engagement'],['no','Needed unified direction']])+
    idea(783,498,'SAFE SPACE CERTIFICATION',['p14-safespace',664,136,872],'Storyboard for a safe space certification: an HR team notices a problem in an office, runs roleplay and feedback sessions, a review board assesses it, and the workplace is certified safe and inclusive.',782,1105,535,
      [['warn','Institutional adoption'],['ok','Tangible incentive'],['warn','Long-term recognition'],['no','User engagement']],[['ok','Scope too broad'],['warn','High implementation effort'],['no','Limited long-term engagement'],['warn','Needed unified direction']])+
    idea(53,1149,'GAMIFIED LEARNING APP',['p14-app',49,728,641],'Paper wireframes for a gamified learning app: levels, different modules, podcasts of true stories, graphical scenes, animated videos, lessons, quizzes and results screens.',53,375,1185,
      [['ok','Clear value proposition'],['warn','Organization dependent'],['no','Outside project scope'],['warn','Complex implementation']],[['ok','Meaningful motivation'],['warn','Workplace credibility'],['no','Limited scalability'],['warn','Strong awareness']])+
    idea(779,1146,'VR EXPERIENCE',['p14-vr',776,722,760],'Sketches for a VR experience: wireframes for choosing scenarios and a headset scene showing an everyday encounter from her perspective.',779,1101,1182,
      [['no','Hardware dependency'],['warn','Resource intensive'],['no','Low accessibility'],['ok','Valuable research insight']],[['ok','Perspective taking'],['warn','Emotional immersion'],['warn','Novel interaction'],['no','Narrow audience']])+
  '</section>';
  function step(cx,t,sub){return '<div class="pn-step" style="'+at(cx-80,727,160)+'"><b>'+t+'</b><span>'+sub+'</span></div>';}
  P['images/respectly/15-final-concept-justification.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/871" aria-labelledby="r15h">'+
    '<p class="pn-label" style="'+at(55,57)+'">Final concept</p>'+
    '<h2 class="pn-h" id="r15h" style="'+at(55,129,600)+'font-size:'+u(62)+';line-height:'+u(75)+'">Shine a Light on <span class="hb">What\u2019s <em>Unseen</em></span></h2>'+
    '<p style="'+at(55,305)+'font-size:'+u(17)+'">Respect can be learned.</p>'+
    '<p style="'+at(55,356,490)+'font-size:'+u(17)+';line-height:'+u(26)+'">Respectly helps <span class="t">young men build awareness</span> of how everyday <span class="t">behaviours</span>, <span class="t">choices</span>, and <span class="t">social interactions</span> affect others.</p>'+
    '<p style="'+at(54,459,490)+'font-size:'+u(17)+';line-height:'+u(26)+'">Through <span class="t">reflection</span>, <span class="t">real-world scenarios</span>, and small moments of practice, users develop the awareness and confidence needed to maintain respect in everyday life.</p>'+
    '<div class="pn-art" style="'+at(63,612,479)+'" data-m-hide><img loading="lazy" decoding="async" src="'+D+'p15-steps.png" alt="" style="width:100%"></div>'+
    '<div class="pn-steps" style="'+at(0,0,1,1)+'">'+step(108,'LEARN',HB(['Understand','what matters.']))+step(302,'REFLECT',HB(['See it from another','perspective.']))+step(495,'ACT',HB(['Choose respect,','every day.']))+'</div>'+
    '<div class="pn-art" style="'+at(633,182,891)+'">'+pic(D+'p15-beam','A beam of warm light runs from a young man, through icons for learning, reflection and connection, to a young woman standing in its glow.')+
      '<p class="pn-tag" style="'+at(-6,40,120)+'font-size:'+u(18.5)+';line-height:'+u(26)+';font-weight:700">YOU GROW</p>'+
      '<p class="pn-tag" style="'+at(4,88,100)+'font-size:'+u(12.5)+';line-height:'+u(15.5)+';font-weight:400"><span class="hb">Better choices.</span> <span class="hb">Real impact.</span></p>'+
      '<p class="pn-tag" style="'+at(684,82,135)+'font-size:'+u(18.5)+';line-height:'+u(26)+';font-weight:700">SHE THRIVES</p>'+
      '<p class="pn-tag" style="'+at(686,128,130)+'font-size:'+u(12.5)+';line-height:'+u(15.5)+';font-weight:400"><span class="hb">Comfort. Respect.</span> <span class="hb">Freedom. Safety</span></p>'+
    '</div>'+
    '<p class="pn-h3" style="'+at(900,686,400)+'font-size:'+u(22)+';line-height:'+u(30)+';text-align:center"><em class="t">Awareness is Respect in Action</em></p>'+
    '<p style="'+at(900,721,400)+'font-size:'+u(15)+';font-weight:600;text-align:center">Introducing Respectly.</p>'+
  '</section>';

  P['images/respectly/16-competitor-ladscape.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/958" aria-labelledby="r16h">'+
    '<p class="pn-label" style="'+at(54,57)+'">Competitor landscape</p>'+
    '<h2 class="pn-h" id="r16h" style="'+at(55,122,640)+'font-size:'+u(62)+';line-height:'+u(78)+'">'+HB(['Most solutions','respond to harm.','<em>Few help prevent it.</em>'])+'</h2>'+
    '<p style="'+at(55,396,488)+'font-size:'+u(17)+';line-height:'+u(26)+'">Most existing solutions focus on responding to incidents through reporting, emergency support, monitoring, or intervention.</p>'+
    '<p style="'+at(54,499,488)+'font-size:'+u(17)+';line-height:'+u(26)+'">While these tools play an important role, they often <span class="t">address harm after discomfort has already occurred</span>. Respectly explores a different opportunity: helping people <span class="t">build awareness before harm</span>ful situations arise.</p>'+
    '<aside class="pn-callout" style="'+at(54,706,564,198)+'"><img loading="lazy" decoding="async" src="'+D+'p16-target.png" alt=""><span class="bar" aria-hidden="true"></span><p style="font-size:'+u(17)+';line-height:'+u(34)+';font-weight:400"><b style="font-weight:600">Market Gap</b><br>'+HB(['Few solutions focus on helping men','develop the awareness and behavioural','skills that contribute to safer public spaces.'])+'</p></aside>'+
    '<div class="pn-art" style="'+at(682,97,854)+'">'+pic(D+'p16-map','Positioning map of safety solutions on two axes, reactive to educational and protective to preventative. SafetiPin sits on the reactive, preventative side; Hollaback! on the educational, preventative side; Noonlight, Safecity and bSafe on the reactive, protective side; Stand Up against street harassment on the educational, protective side; Respectly furthest into the educational, preventative corner.')+
      '<p class="pn-tag pn-axis" style="'+at(370,0,104)+'">Preventative</p>'+
      '<p class="pn-tag pn-axis" style="'+at(-2,425,72)+'">Reactive</p>'+
      '<p class="pn-tag pn-axis" style="'+at(760,425,96)+'">Educational</p>'+
      '<p class="pn-tag pn-axis" style="'+at(380,774,84)+'">Protective</p>'+
    '</div>'+
  '</section>';
  function pillar(x,num,title,sub,body,ci,cb,alt){return '<p class="pn-h" aria-hidden="true" style="'+at(x+1,318)+'font-size:'+u(50)+';line-height:'+u(60)+';color:var(--teal)">'+num+'</p>'+
    '<h3 class="pn-h3" style="'+at(x+2,394)+'font-size:'+u(19)+';line-height:'+u(26)+';color:var(--teal);letter-spacing:.02em">'+title+'</h3>'+
    '<p style="'+at(x+2,443,300)+'font-size:'+u(14.5)+';line-height:'+u(23)+';font-weight:700">'+HB(sub)+'</p>'+
    '<p style="'+at(x,505,300)+'font-size:'+u(15)+';line-height:'+u(22.4)+'">'+HB(body)+'</p>'+
    '<div class="pn-art" style="'+at(cb[0],cb[1],cb[2]-cb[0])+'">'+pic(D+'p17-chart'+ci,alt)+'</div>';}
  function stage(cx,v,time,tx,lx,items){return '<p class="pn-circle" style="'+at(cx,980,88,88)+'background:#248F95;font-family:Poppins,sans-serif;font-weight:600;font-size:'+u(26)+'">'+v+'</p>'+
    '<div style="'+at(tx,963,300)+'"><p style="font-size:'+u(14)+';margin-bottom:'+u(14)+'">'+time+'</p><ul class="pn-dot" style="font-size:'+u(19)+';line-height:'+u(23)+';padding-left:'+u(lx-tx)+'">'+items.map(function(t){return '<li>'+t+'</li>';}).join('')+'</ul></div>';}
  P['images/respectly/17-product-strategy.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/1203" aria-labelledby="r17h">'+
    '<p class="pn-label" style="'+at(55,57)+'">Product strategy</p>'+
    '<h2 class="pn-h" id="r17h" style="'+at(55,116,640)+'font-size:'+u(62)+';line-height:'+u(78)+'">Thinking Beyond <span class="hb">the <em>MVP</em></span></h2>'+
    '<p style="'+at(801,142,740)+'font-size:'+u(17)+';line-height:'+u(26)+'">'+HB(['Respectly is designed as more than a learning product. Long-term impact depends','on thoughtful adoption, measurable outcomes, ethical responsibility, and a scalable','growth model. This strategy outlines how the product could evolve from an individual','learning experience into a broader social impact platform.'])+'</p>'+
    '<div class="pn-vr" style="'+at(365,322,null,508)+'" aria-hidden="true"></div><div class="pn-vr" style="'+at(789,322,null,508)+'" aria-hidden="true"></div><div class="pn-vr" style="'+at(1213,322,null,508)+'" aria-hidden="true"></div>'+
    pillar(55,'01','ADOPTION',['MEETING USERS WHERE','LEARNING ALREADY HAPPENS.'],['Respectly is introduced','through environments where','personal growth, discussion,','and behavior formation are','already encouraged.'],0,[54,620,367],'Donut chart of planned adoption channels: universities and colleges 45%, workplace onboarding 35%, community programs 20%.')+
    pillar(452,'02','IMPACT',['MEASURING MEANINGFUL','OUTCOMES.'],['Success is not defined by screen','time or engagement metrics','alone. Respectly prioritizes','indicators that reflect learning,','awareness, and behavioral growth.'],1,[400,631,739],'Line chart of outcome improvement over time: awareness retention rises steadily while time spent stays nearly flat.')+
    pillar(877,'03','ETHICS',['DESIGNING FOR TRUST AND','ACCOUNTABILITY.'],['Products operating in sensitive','social spaces require clear ethical','boundaries. Respectly prioritises','learning environments that','encourage reflection like such.'],2,[849,653,1152],'Diagram with ethical design at the centre of a circle linking user agency, privacy and non-judgement.')+
    pillar(1299,'04','GROWTH',['SCALING IMPACT THROUGH','SYSTEMS.'],['Respectly intends to begin with','individual learning and gradually','expands into environments','capable of reinforcing long-term','behavioral change.'],3,[1260,632,1567],'Bar chart of growth stages rising from V1 individual learning to V2 facilitated discussion to V3 institutional adoption.')+
    '<h3 class="pn-h3" style="'+at(57,910)+'font-size:'+u(19)+';line-height:'+u(26)+';color:var(--teal);letter-spacing:.02em">GROWTH ROADMAP</h3>'+
    stage(57,'V1','(0–12 Months)',170,174,['Scenario-based lessons','Reflection prompts','Behavioral practice tools'])+
    '<img loading="lazy" decoding="async" class="pn-arrow" src="'+D+'p17-arrow.png" alt="" style="'+at(503,1010,57)+'">'+
    stage(624,'V2','(12–24 Months)',728,736,['Group discussion tools','Facilitator resources','Progress insights'])+
    '<img loading="lazy" decoding="async" class="pn-arrow" src="'+D+'p17-arrow.png" alt="" style="'+at(1064,1010,57)+'">'+
    stage(1189,'V3','(24+ Months)',1300,1306,['Workplace programs','University partnerships','Community initiatives'])+
    '<p style="'+at(58,1154,900)+'font-size:'+u(11.5)+'">*This strategy represents a conceptual roadmap and should not be interpreted as actual performance or adoption data.</p>'+
  '</section>';

  function iter(cx,num,label,title,desc,items){return '<p class="pn-circle" style="'+at(cx-44,267,88,88)+'background:#248F95;font-size:'+u(32)+'">'+num+'</p>'+
    '<h3 class="pn-h3" style="'+at(cx-120,375,240)+'font-size:'+u(17)+';line-height:'+u(24)+';color:var(--teal);text-align:center">'+label+'</h3>'+
    '<p style="'+at(cx-120,407,240)+'font-size:'+u(13)+';font-weight:700;text-align:center">'+title+'</p>'+
    '<p style="'+at(cx-115,429,230)+'font-size:'+u(12.5)+';line-height:'+u(16)+';text-align:center">'+HB(desc)+'</p>';}
  function verdicts(ix,items){return '<ul class="pn-vd" style="'+at(ix-11,530,214)+'">'+items.map(function(it){return '<li>'+IC[it[0]]+'<span>'+it[1]+'</span></li>';}).join('')+'</ul>';}
  P['images/respectly/18-concept-development.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/966" aria-labelledby="r18h">'+
    '<p class="pn-label" style="'+at(54,57)+'">Concept development</p>'+
    '<h2 class="pn-h" id="r18h" style="'+at(55,121,700)+'font-size:'+u(62)+';line-height:'+u(78)+'">Evolving the <em>idea</em></h2>'+
    '<p style="'+at(1005,77,540)+'font-size:'+u(17)+';line-height:'+u(26)+'">'+HB(['As the research evolved, so did the solution. Each concept','explored a different way to address the problem, gradually','revealing the components needed to create meaningful','behaviour change.'])+'</p>'+
    iter(141,'01','Initial Idea','AWARENESS APP',['An educational app focused on','teaching respect, boundaries,','and social awareness through','informational content.'])+
    verdicts(65,[['ok','AWARENESS'],['no','PASSIVE CONSUMPTION'],['no','LIMITED ENGAGEMENT'],['no','LOW REAL-WORLD APPLICATION']])+
    iter(413,'02','Iteration 01','LEARNING PLATFORM',['Structured lessons and','educational modules','designed to build','foundational understanding.'])+
    verdicts(322,[['ok','AWARENESS'],['ok','STRUCTURED LEARNING'],['no','KNOWLEDGE ALONE DOESN\u2019T CHANGE BEHAVIOUR'],['no','NO OPPORTUNITY TO PRACTICE']])+
    iter(686,'03','Iteration 02','SCENARIO-BASED LEARNING',['Interactive situations,','decision-making exercises,','and quizzes that encourage','active participation.'])+
    verdicts(598,[['ok','AWARENESS'],['ok','LEARNING'],['ok','PRACTICE'],['no','LIMITED PERSPECTIVE-TAKING'],['no','FOCUSED ON ACTIONS RATHER THAN EMPATHY']])+
    iter(958,'04','Iteration 03','PERSPECTIVE &amp; REFLECTION',['Experiences that help users','understand situations','through another person\u2019s','point of view.'])+
    verdicts(880,[['ok','AWARENESS'],['ok','LEARNING'],['ok','PRACTICE'],['ok','PERSPECTIVE'],['no','NO LONG-TERM REINFORCEMENT']])+
    [251,523,796,1069].map(function(x){return '<img loading="lazy" decoding="async" class="pn-arrow" src="'+D+'p18-arrow.png" alt="" style="'+at(x-2,299,57)+'">';}).join('')+
    '<aside class="pn-callout" style="'+at(54,784,768,128)+'"><img loading="lazy" decoding="async" src="'+D+'p18-bulb.png" alt=""><span class="bar" aria-hidden="true"></span><p style="font-size:'+u(17.5)+';line-height:'+u(34)+'">Research revealed that no single intervention was enough.<br>Meaningful change required several aspects working together.</p></aside>'+
    '<div class="pn-box" style="'+at(1215,268,320,503)+'background:#FFF6E7;border-radius:'+u(22)+'">'+
      '<img loading="lazy" decoding="async" src="'+D+'p18-orange.png" alt="" style="'+at(26,42,81)+'">'+
      '<p style="'+at(121,58)+'font-size:'+u(11)+';font-weight:700;color:#F29A0C">FINAL CONCEPT:</p>'+
      '<h3 style="'+at(121,80)+'font-size:'+u(16.5)+';font-weight:700;font-style:italic">RESPECTLY</h3>'+
      '<p style="'+at(36,154,275)+'font-size:'+u(16)+';line-height:'+u(22.5)+'">'+HB(['A learning platform that','combines awareness, reflection,','practice, perspective-taking,','and progress tracking into a','continuous growth experience.'])+'</p>'+
      '<div class="pn-hr" style="'+at(36,295,254)+'background:#DED6C8" aria-hidden="true"></div>'+
      '<h4 style="'+at(32,317)+'font-size:'+u(17)+';font-weight:600">Core Pillars:</h4>'+
      '<ul class="pn-pil" style="'+at(30,352,270)+'">'+['Learn with clarity','Practice in context','Understand perspectives','Track personal growth'].map(function(t){return '<li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" stroke="#F2A93B" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'+t+'</li>';}).join('')+'</ul>'+
    '</div>'+
  '</section>';
  function branch(cx,cardx,title,sub,items){return '<div class="pn-branch">'+
      '<h4 class="pn-h3" style="'+at(cx-140,1145,280)+'font-size:'+u(34)+';line-height:'+u(44)+';color:var(--teal);text-align:center">'+title+'</h4>'+
      '<p style="'+at(cx-140,1190,280)+'font-size:'+u(14.5)+';line-height:'+u(22)+';text-align:center">'+HB(sub)+'</p>'+
      '<ul class="pn-tree" style="'+at(cardx-24,1260,230)+'">'+items.map(function(t){return '<li>'+t+'</li>';}).join('')+'</ul></div>';}
  P['images/respectly/19-ia.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/1972" aria-labelledby="r19h">'+
    '<p class="pn-label" style="'+at(54,57)+'">Information architecture</p>'+
    '<h2 class="pn-h" id="r19h" style="'+at(55,113,600)+'font-size:'+u(62)+';line-height:'+u(78)+'">IA Structure</h2>'+
    '<p style="'+at(55,219,660)+'font-size:'+u(17)+';line-height:'+u(26)+'">'+HB(['Respectly\u2019s information architecture was designed around <span class="t">how people</span>','<span class="t">learn</span>, not just how they navigate. The structure separates understanding,','practice, reflection, and progress into <span class="t">distinct stages</span> to reduce cognitive','load and encourage long-term behaviour change.'])+'</p>'+
    '<div class="pn-vr" style="'+at(799,200,null,510)+'" aria-hidden="true"></div>'+
    '<p style="'+at(868,220,480)+'font-size:'+u(17)+';line-height:'+u(26)+'">'+HB(['<span class="t">LATCH analysis</span> and <span class="t">open card sorting</span> were used to','validate the structure, ensuring content was intuitive,','scalable, and easy to explore as the product grows.'])+'</p>'+
    '<p class="pn-h" aria-hidden="true" style="'+at(56,388)+'font-size:'+u(50)+';line-height:'+u(60)+';color:var(--teal)">01</p>'+
    '<h3 class="pn-h3" style="'+at(57,469)+'font-size:'+u(19)+';line-height:'+u(26)+';color:var(--teal);letter-spacing:.02em">LATCH ANALYSIS</h3>'+
    '<div class="pn-art" style="'+at(72,554,644)+'" data-m-hide><img loading="lazy" decoding="async" src="'+D+'p19-latch.png" alt="" style="width:100%"></div>'+
    '<ul class="pn-latch" style="'+at(0,0,1,1)+'">'+[[95,'Location','no'],[240,'Alphabet','no'],[386,'Time','ok'],[532,'Category','ok'],[684,'Hierarchy','ok']].map(function(l){return '<li style="'+at(l[0]-70,646,140)+'"><span>'+l[1]+'</span>'+IC[l[2]]+'</li>';}).join('')+'</ul>'+
    '<p class="pn-h" aria-hidden="true" style="'+at(848,388)+'font-size:'+u(50)+';line-height:'+u(60)+';color:var(--teal)">02</p>'+
    '<h3 class="pn-h3" style="'+at(848,469)+'font-size:'+u(19)+';line-height:'+u(26)+';color:var(--teal);letter-spacing:.02em">CARD SORTING</h3>'+
    '<div class="pn-art" style="'+at(856,555,361)+'" data-m-hide><img loading="lazy" decoding="async" src="'+D+'p19-sort.png" alt="" style="width:100%"></div>'+
    '<div class="pn-stats" style="'+at(0,0,1,1)+'">'+[[889,'8','participants'],[1038,'&gt;85%','agreement'],[1184,'2','iterations']].map(function(t){return '<div class="pn-stat" style="'+at(t[0]-80,640,160)+'"><b style="font-size:'+u(22)+';line-height:'+u(30)+'">'+t[1]+'</b><span style="font-size:'+u(15)+';line-height:'+u(22)+';margin-top:'+u(6)+'">'+t[2]+'</span></div>';}).join('')+'</div>'+
    '<p style="'+at(1301,578,262)+'font-size:'+u(14.5)+';line-height:'+u(22)+'">'+HB(['Participants organized content','into categories that felt intuitive to','them. Two rounds of refinement','helped validate and simplify the','final information architecture.'])+'</p>'+
    '<p class="pn-h" aria-hidden="true" style="'+at(56,796)+'font-size:'+u(50)+';line-height:'+u(60)+';color:var(--teal)">03</p>'+
    '<h3 class="pn-h3" style="'+at(63,856)+'font-size:'+u(19)+';line-height:'+u(26)+';color:var(--teal);letter-spacing:.02em">INFORMATION ARCHITECTURE</h3>'+
    '<div class="pn-art" style="'+at(159,896,1289)+'"><img loading="lazy" decoding="async" src="'+D+'p19-tree.png" alt="Respectly\u2019s app structure branches into five sections: Learn, Practice, Perspectives, Journey and Profile." style="width:100%"></div>'+
    branch(189,90,'Learn',['Build understanding,','one lesson at a time.'],['Foundations','Respect Basics','Understanding Others','Communication','Everyday Contexts','Digital Interactions','Key Takeaways'])+
    branch(478,388,'Practice',['Turn learning','into action.'],['Scenario Library','Public Spaces','Friendships','Dating','Workplace','Online Conversations','Group Settings','Review &amp; Outcomes'])+
    branch(807,704,'Perspectives',['See beyond your','own experience.'],['Your Perspective','Their Perspective','Compare Perspectives','Reflection Prompts','Empathy Builder','Key Insights'])+
    branch(1132,1030,'Journey',['Track progress beyond','completion.'],['Learning Path','Reflection Journal','Progress','Streaks','Milestones','Achievements','Weekly Insights'])+
    branch(1418,1326,'Profile',['Personalise your','experience.'],['Goals','Preferences','Notifications','Accessibility','Privacy','Help &amp; Support','Account Settings'])+
    '<h3 class="pn-h3" style="'+at(63,1717)+'font-size:'+u(19)+';line-height:'+u(26)+';color:var(--teal);letter-spacing:.02em">KEY IA PRINCIPLES</h3>'+
    '<div class="pn-stats" style="'+at(0,0,1,1)+'">'+[[199,'MENTAL MODEL ALIGNMENT',['Organized around how users','naturally expect to find and learn','information.']],[575,'PROGRESSIVE DISCLOSURE',['Content is introduced gradually','to reduce cognitive load and','support step-by-step learning.']],[985,'BEHAVIOR-CENTERED NAVIGATION',['The structure follows the user\u2019s','learning journey from understanding','to real-world application.']],[1409,'SCALABLE IA',['Designed to accommodate future','content, features, and growth','without disrupting the core structure.']]].map(function(p){return '<div class="pn-stat" style="'+at(p[0]-170,1800,340)+'"><b style="font-size:'+u(17.5)+';line-height:'+u(24)+';font-weight:700">'+p[1]+'</b><span style="font-size:'+u(15)+';line-height:'+u(22.5)+';margin-top:'+u(14)+'">'+HB(p[2])+'</span></div>';}).join('')+'</div>'+
  '</section>';

  function bstep(cx,word,title,items,lx){return '<p class="pn-circle" style="'+at(cx-44.5,197,89,89)+'background:#248F95;font-size:'+u(30)+'">'+word[0]+'</p>'+
    '<h3 class="pn-h3" style="'+at(cx-110,302,220)+'font-size:'+u(17)+';line-height:'+u(24)+';color:var(--teal);text-align:center">'+word[1]+'</h3>'+
    '<p style="'+at(cx-120,334,240)+'font-size:'+u(13)+';font-weight:700;text-align:center">'+title+'</p>'+
    '<ul class="pn-ul" style="'+at(lx,364,240)+'font-size:'+u(12.5)+';line-height:'+u(17)+'">'+items.map(function(t){return '<li>'+t+'</li>';}).join('')+'</ul>';}
  function flow(cx,t,sub){return '<div class="pn-step" style="'+at(cx-70,686,140)+'"><b style="font-size:'+u(12)+';margin-bottom:'+u(7)+'">'+t+'</b><span style="font-size:'+u(10.5)+';line-height:'+u(14.5)+'">'+HB(sub)+'</span></div>';}
  P['images/respectly/22-code-and-technical-build.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/937" aria-labelledby="r22h">'+
    '<p class="pn-label" style="'+at(54,57)+'">Code + technical build</p>'+
    '<h2 class="pn-h" id="r22h" style="'+at(55,120,640)+'font-size:'+u(62)+';line-height:'+u(78)+'">Engineering the <em class="hb">experience</em></h2>'+
    '<p style="'+at(55,306,600)+'font-size:'+u(17)+';line-height:'+u(25.2)+'">'+HB(['Respectly was designed as a <span class="t">component-first system in Figma</span>','before being engineered into a high-fidelity web prototype using a','modern front-end stack. Rather than treating AI as a design tool, it','was used as a <span class="t">development accelerator</span> for handling','implementation while design direction, UX decisions, accessibility,','motion and quality remained human-led.'])+'</p>'+
    bstep(861.5,['01','Design'],'FIGMA',['Components','Auto Layout','Variables &amp; Tokens','Responsive Constraints','Interactive Prototype'],802)+
    '<img loading="lazy" decoding="async" class="pn-arrow" src="'+D+'p22-arrow.png" alt="" style="'+at(971,231,53)+'">'+
    bstep(1134,['02','Development'],'CLAUDE',['React &amp; TypeScript','Component Architecture','Responsive UI','Motion System','Debug &amp; Optimise'],1070)+
    '<img loading="lazy" decoding="async" class="pn-arrow" src="'+D+'p22-arrow.png" alt="" style="'+at(1244,231,53)+'">'+
    bstep(1406.5,['03','Prototype'],'HTML \u2022 CSS \u2022 JAVASCRIPT',['Interactive Prototype','Responsive Design','WCAG 2.2 AA','Performance Tested','User Testing Ready'],1347)+
    '<h3 class="pn-h3" style="'+at(55,540)+'font-size:'+u(19)+';line-height:'+u(26)+';color:var(--teal);letter-spacing:.02em">IMPLEMENTATION WORKFLOW</h3>'+
    '<div class="pn-art" style="'+at(66,609,798)+'" data-m-hide><img loading="lazy" decoding="async" src="'+D+'p22-flow.png" alt="" style="width:100%"></div>'+
    '<div class="pn-steps pn-flow6" style="'+at(0,0,1,1)+'">'+flow(100.5,'DESIGN',['Component','system, Auto','Layout &amp;','Variables'])+flow(245,'BUILD',['React, TypeScript','&amp; AI-assisted','implementation'])+flow(390,'MOTION',['CSS Motion,','interactions &amp;','micro-','animations'])+flow(538.5,'QA',['Responsive','layouts &amp;','interaction','testing'])+flow(683.5,'A11Y',['WCAG 2.2 AA,','keyboard &amp;','screen reader','support'])+flow(828,'PERFORMANCE',['Optimisation,','code quality &amp;','production','polish'])+'</div>'+
    '<div class="pn-art" style="'+at(237,773,599)+'" data-m-hide><img loading="lazy" decoding="async" src="'+D+'p22-arc.png" alt="" style="width:100%"></div>'+
    '<p style="'+at(386,857,300)+'font-size:'+u(12)+';font-weight:700;color:#F29A0C;text-align:center">CONTINUOUS REFINEMENT</p>'+
    '<h3 class="pn-h3" style="'+at(964,540)+'font-size:'+u(19)+';line-height:'+u(26)+';color:var(--teal);letter-spacing:.02em">AI-ASSISTED DEVELOPMENT</h3>'+
    '<div class="pn-box" style="'+at(963,613,283,243)+'background:#EAF4F5;border-radius:'+u(20)+'"><h4 style="'+at(0,30,283)+'font-size:'+u(15)+';font-weight:600;color:var(--teal);text-align:center">AI-ASSISTED DEVELOPMENT</h4>'+
      '<ul class="pn-ul" style="'+at(27,66,250)+'font-size:'+u(15)+';line-height:'+u(22.5)+'">'+['Component scaffolding','Responsive layouts','Boilerplate generation','Animation implementation','Refactoring','Debugging'].map(function(t){return '<li>'+t+'</li>';}).join('')+'</ul></div>'+
    '<div class="pn-box" style="'+at(1275,613,270,243)+'background:#FFF6E7;border-radius:'+u(20)+'"><h4 style="'+at(0,30,270)+'font-size:'+u(15)+';font-weight:600;color:#F29A0C;text-align:center">HUMAN-LED DECISIONS</h4>'+
      '<ul class="pn-ul" style="'+at(32,66,235)+'font-size:'+u(15)+';line-height:'+u(22.5)+'">'+['Information Architecture','UX strategy','Accessibility','Motion direction','Visual refinement','Interaction quality'].map(function(t){return '<li>'+t+'</li>';}).join('')+'</ul></div>'+
  '</section>';
  function rcard(x,i,title,body){return '<div class="pn-box" style="'+at(x,402,446,180)+'background:#EAF4F5;border-radius:'+u(22)+'">'+
    '<img loading="lazy" decoding="async" src="'+D+'p26-ico'+i+'.png" alt="" style="'+at(39,39,94)+'">'+
    '<h3 style="'+at(164,23,270)+'font-size:'+u(17)+';line-height:'+u(22.5)+';font-weight:600;color:var(--teal)">'+HB(title)+'</h3>'+
    '<p style="'+at(164,84,270)+'font-size:'+u(15)+';line-height:'+u(23)+'">'+HB(body)+'</p></div>';}
  P['images/respectly/26-reflection.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/636" aria-labelledby="r26h">'+
    '<p class="pn-label" style="'+at(55,57)+'">Reflection</p>'+
    '<h2 class="pn-h" id="r26h" style="'+at(55,116,440)+'font-size:'+u(62)+';line-height:'+u(77)+'">'+HB(['More than a','case study.','<em>It\u2019s personal.</em>'])+'</h2>'+
    '<p style="'+at(518,118,580)+'font-size:'+u(17.5)+';line-height:'+u(27)+'">'+HB(['I chose this topic because I couldn\u2019t ignore the small things.','The route changes. The \u201Ctext me when you get home.\u201D The','everyday adjustments that slowly become normal.'])+'</p>'+
    '<p style="'+at(518,226,580)+'font-size:'+u(17.5)+';line-height:'+u(26)+'">'+HB(['Respectly changed the way I think about design. It\u2019s my way of','contributing to the world where understanding comes before','judgement. If this project leaves someone with one thought','they didn\u2019t have yesterday, I\u2019d consider that meaningful design.'])+'</p>'+
    '<div class="pn-vr" style="'+at(1176,100,null,256)+'" aria-hidden="true"></div>'+
    '<div class="pn-art" style="'+at(1246,100,240)+'"><img loading="lazy" decoding="async" src="'+D+'p26-note.png" alt="Handwritten note: Design should leave someone better than it found them." style="width:100%"></div>'+
    rcard(54,0,['Something I\u2019d always','noticed.'],['I grew up seeing these moments.','This project made me stop and ask','why they had become so normal.'])+
    rcard(577,1,['I let the research','lead.'],['Some of my favourite ideas','never made it into the final','product; and I\u2019m glad they didn\u2019t.'])+
    rcard(1100,2,['The product is only','one part.'],['Designing this taught me to think','beyond features and consider','the larger system they exist in.'])+
  '</section>';

  var B23=[[[360, 182, 643, 360], [664, 183, 948, 360], [968, 183, 1251, 361]], [[356, 467, 555, 806], [651, 467, 849, 804], [944, 467, 1149, 806]], [[360, 914, 640, 1091], [659, 914, 937, 1090], [955, 913, 1233, 1091]], [[360, 1195, 646, 1376], [665, 1194, 953, 1376], [975, 1195, 1260, 1377]], [[358, 1479, 617, 1829], [674, 1479, 928, 1829], [984, 1480, 1241, 1828]], [[353, 1936, 615, 2284], [655, 1934, 919, 2284], [958, 1934, 1220, 2284]]];
  var XI='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6" stroke="#EF4444" stroke-width="2.2" stroke-linecap="round"/></svg>';
  var CI='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" stroke="#22C55E" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function test(r,wc,num,title,prob,finds,alts,changed,princ){var b=B23[r],labels=['V1 - BEFORE','V2 - ITERATION','V3 - FINAL'];
    var ph=prob.length*20;
    var h='<p class="pn-h" aria-hidden="true" style="'+at(59,wc-8)+'font-size:'+u(46)+';line-height:'+u(56)+';color:var(--teal)">'+num+'</p>'+
      '<h3 class="pn-h3" style="'+at(59,wc+38,280)+'font-size:'+u(19)+';line-height:'+u(26)+';color:var(--teal)">'+title+'</h3>'+
      '<h4 style="'+at(59,wc+85,250)+'font-size:'+u(13.5)+';line-height:'+u(20)+';font-weight:700">'+HB(prob)+'</h4>'+
      '<ul class="pn-xl" style="'+at(59,wc+85+ph+4,290)+'"><li class="pn-sr">Findings:</li>'+finds.map(function(t){return '<li>'+XI+'<span>'+t+'</span></li>';}).join('')+'</ul>';
    for(var k=0;k<3;k++){var bx=b[k],cx=(bx[0]+bx[2])/2;
      h+='<p class="pn-vlab" style="'+at(cx-110,wc-4,220)+(k==2?'color:#22C55E':'')+'">'+labels[k]+'</p>'+
         '<div class="pn-art pn-shot" style="'+at(bx[0],bx[1],bx[2]-bx[0])+'">'+pic(D+'p23-r'+(r+1)+'-v'+(k+1),alts[k])+'</div>';}
    h+='<h5 class="pn-wc" style="'+at(1312,wc-2)+'">WHAT CHANGED</h5>'+
       '<ul class="pn-cl" style="'+at(1318,wc+20,260)+'">'+changed.map(function(t){return '<li>'+CI+'<span>'+t+'</span></li>';}).join('')+'</ul>'+
       '<h5 class="pn-wc" style="'+at(1312,wc+110)+'">PRINCIPLES</h5>'+
       '<ul class="pn-pr" style="'+at(1312,wc+134,260)+'">'+princ.map(function(t){return '<li>'+t+'</li>';}).join('')+'</ul>';
    return h;}
  P['images/respectly/23-usability-testing.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/2343" aria-labelledby="r23h">'+
    '<h2 class="pn-label" id="r23h" style="'+at(55,57)+'font-weight:600">Usability testing</h2>'+
    test(0,149,'01','JOURNEY - DESKTOP',['PROGRESS UNCLEAR'],['7 of 8 users hunted for the current <span class="hb">status and exact progress</span>','Signals scattered','Hard to gauge how far along'],
      ['Journey on desktop, V1: progress split between a streak card and a separate percentage card.','V2: streak and overall progress shown side by side.','V3: one consolidated panel with path, streak and percent together.'],['One consolidated panel','Path, streak and percent together','Reads at a glance'],['System status','Goal gradient','Hierarchy'])+
    test(1,436,'02','POV - MOBILE',['THE CORE FEATURE READ AS','A GENERIC CARD MENU'],['6 of 8 users unsure of what it <span class="hb">actually is and where to start</span>','Opened as 6 competing tools','The reveal was spent too early'],
      ['Perspectives on mobile, V1: the cafe joke moment above a menu of three perspective cards.','V2: a single real moment showing both quotes at once.','V3: one moment to step into, with his read shown, her side hidden, and the library of moments below.'],['A single moment to enter','Her side stays hidden','Library sits below'],['Hick\u2019s Law','Recognition Over Recall','Progressive Disclosure'])+
    test(2,884,'03','PRACTICE - DESKTOP',['THE LAYOUT LEFT USERS TO FEND','FOR THEMSELVES'],['5 of 8 stalled on choosing','A wall of scenarios','Choosing became the task'],
      ['Practice on desktop, V1: a featured scenario above a grid of scenario cards.','V2: the featured scenario with a shorter scenario library.','V3: one scenario a day, with the full library below.'],['One scenario a day','Full library still below','Clear pacing to begin'],['Hick\u2019s Law','Low Cognitive Load','Primary Action'])+
    test(3,1167,'04','POV - DESKTOP',['THE CONCEPT WAS UNDERPLAYED,','SO IT GOT MISREAD'],['Empty bands at width','No clear focal action','Felt generic on desktop'],
      ['Perspectives on desktop, V1: a moment card and a menu of perspective tools with empty space around them.','V2: both quotes in one moment, with more moments below.','V3: an immersive moment across the canvas above a structured moment library.'],['Immersive moment anchors it','Structured moment library','Uses the whole canvas'],['Hierarchy','Fitt\u2019s Law','Visual Balance'])+
    test(4,1449,'05','POV - TABLET',['DENSITY BURIED THE IMPACT'],['3 near identical routes','Same content, repeated','Extra taps and dead ends'],
      ['Perspectives on tablet, V1: a dense dark screen of repeated content.','V2: a single reveal card for his read.','V3: one flow with a curated library of moments.'],['Folded into one flow','Curated moment library','No duplicate routes'],['Consistency','Less redundancy','User control'])+
    test(5,1904,'06','POV - TABLET',['THE EXERCISE LANDED TOO','FAINTLY TO TEACH'],['8 of 8 missed the concept','Two abstract avatars, no context','A tap that carried no meaning'],
      ['Perspective exercise on tablet, V1: two abstract avatars and a single tap.','V2: a full illustrated scene with press and hold to cross.','V3: the refined illustrated scene with press and hold to cross.'],['A full, real scene','Press and hold to cross','Staying is the point'],['Real world match','Interaction as a metaphor','Immersion'])+
  '</section>';

  function bl(x,y,t,c){return '<p class="pn-bl" style="'+at(x,y)+(c?'color:'+c:'')+'">'+t+'</p>';}
  function line(x,y,w,h){return '<div class="pn-gl" aria-hidden="true" style="'+at(x,y,w,h)+'"></div>';}
  var SW=[['Deep Navy','#0F1C27','#0F1C27',65],['Teal','#249096','#249096',167],['Sage','#9CAA92','#9CAA92',272],['Amber','#F3B250','#F3B250',378],['Lavender','#B5B3EB','#B5B3EB',483],['Cream','#F7F4EF','#F7F4EF',588],['Stone','#E6E1D9','#E6E1D9',693],['Charcoal','#2B323B','#2B323B',798]];  /* brand five from the Respectly app tokens (globals.css); cream/stone/charcoal are brand-board only */
  var TY=[['Bold',254,700],['SemiBold',441,400],['Medium',628,400],['Regular',807,400]];
  P['images/respectly/21-branding.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/1067;background:#FCFBF9" aria-labelledby="r21h">'+
    line(0,464,1232,1.5)+line(0,609,1600,1.5)+line(0,759,999,1.5)+line(0,936,1600,1.5)+line(1232,0,1.5,609)+line(999,609,1.5,458)+
    '<h2 class="pn-label" id="r21h" style="'+at(55,57)+'font-weight:600">Branding and visual design</h2>'+
    '<div class="pn-art" style="'+at(116,115,1047)+'">'+pic(D+'p21-hero','Respectly logo: a dark navy R with a teal teardrop, beside the Respectly wordmark with a teal full stop.')+'</div>'+
    bl(1294,33,'APP ICON')+
    '<div class="pn-art" style="'+at(1300,52,245)+'">'+pic(D+'p21-icons','Two Respectly app icons: navy R on a white tile, and white R on a navy tile, each with the teal teardrop.')+'</div>'+
    bl(34,481,'PRIMARY LOGO VARIATIONS')+
    '<div class="pn-art" style="'+at(67,506,1163)+'">'+pic(D+'p21-variations','Four primary logo variations: the R mark in navy, teal, sage and amber, each beside the navy wordmark.')+'</div>'+
    bl(34,632,'MONOCHROME')+
    '<div class="pn-art" style="'+at(61,671,199)+'">'+pic(D+'p21-mono','Monochrome Respectly logo in black.')+'</div>'+
    '<div class="pn-art pn-rev" style="'+at(305,608,349)+'">'+pic(D+'p21-reversed','Reversed Respectly logo in white on deep navy.')+'</div>'+
    bl(350,632,'REVERSED','#fff')+
    bl(678,632,'LOGO MARK')+
    '<div class="pn-art" style="'+at(686,674,284)+'">'+pic(D+'p21-marks','The R logo mark in navy, teal, sage and amber.')+'</div>'+
    '<div class="pn-art" style="'+at(999,612,601)+'">'+pic(D+'p21-brandapp','Brand application mockups: the Respectly R as a phone splash screen, and the logo printed on a navy business card.')+
      '<p class="pn-tag pn-bl" style="'+at(33,12,160)+'text-align:left">BRAND APPLICATION</p></div>'+
    bl(34,777,'COLOR PALETTE')+
    '<ul class="pn-pal" style="'+at(0,0,1,1)+'">'+SW.map(function(c){return '<li style="'+at(c[3]-55,805,110)+'"><i style="background:'+c[2]+'"></i><b>'+c[0]+'</b><span>'+c[1]+'</span></li>';}).join('')+'</ul>'+
    bl(34,957,'TYPOGRAPHY')+
    '<p style="'+at(34,989)+'font-size:'+u(26)+';font-weight:700;line-height:'+u(36)+'">POPPINS</p>'+
    '<div class="pn-type" style="'+at(0,0,1,1)+'">'+[221,409,595,777].map(function(x){return line(x,972,1.5,57);}).join('')+
      TY.map(function(t){return '<div style="'+at(t[1],966,170)+'"><b>'+t[0]+'</b><span style="font-weight:'+t[2]+'">AaBbCcDdEeFfGg</span><span style="font-weight:'+t[2]+'">0123456789</span></div>';}).join('')+'</div>'+
    bl(1034,956,'CLEAR SPACE')+
    '<div class="pn-art" style="'+at(1196,948,142)+'"><picture style="display:contents"><source type="image/webp" srcset="'+D+'p21-clear.webp"><img loading="lazy" decoding="async" src="'+D+'p21-clear.jpg" alt="Clear space diagram: an x-height margin marked on all four sides of the R mark." style="width:100%"></picture></div>'+
    '<p style="'+at(1388,976,200)+'font-size:'+u(13)+';line-height:'+u(18.5)+'">'+HB(['Clear space around the logo','should be equal to the','height of the inner counter.'])+'</p>'+
  '</section>';

  function dsHead(x,y,num,t){return '<p class="pn-h" aria-hidden="true" style="'+at(x,y)+'font-size:'+u(58)+';line-height:'+u(66)+';color:var(--teal)">'+num+'</p>'+
    '<h3 class="pn-h3" style="'+at(x+1,y+86)+'font-size:'+u(19)+';line-height:'+u(26)+';color:var(--teal);letter-spacing:.02em">'+t+'</h3>';}
  var TS=[['Display','DM Serif Display','Regular',487,[['Display XL',501,'48 / 56','60 / 68','72 / 80'],['Display L',530,'40 / 48','48 / 56','60 / 68']]],
          ['Heading','Poppins','Semibold',598,[['Heading L',609,'28 / 36','32 / 40','40 / 48'],['Heading M',638,'24 / 32','28 / 36','32 / 40']]],
          ['Body','Poppins','Regular',706,[['Body M',717,'16 / 24','16 / 24','16 / 24'],['Body S',746,'14 / 22','14 / 22','14 / 22']]],
          ['Label','Poppins','Medium',814,[['Label S',825,'12 / 16','12 / 16','12 / 16'],['Label XS',854,'11 / 16','11 / 16','11 / 16']]],
          ['Caption','Poppins','Regular',922,[['Caption S',933,'12 / 16','12 / 16','12 / 16'],['Caption XS',962,'10 / 16','10 / 16','10 / 16']]]];
  function sw(x,y,name,hex,fill,line){return '<li style="'+at(x,y,140)+'"><i style="background:'+fill+(line?';box-shadow:inset 0 0 0 calc(1.2*var(--u)) #6B7280':'')+'"></i><b>'+name+'</b><span>'+hex+'</span></li>';}
  var SWX=[831,981,1132,1282,1432];
  function swRow(y,rows){return rows.map(function(r,i){return sw(SWX[i],y,r[0],r[1],r[2],r[3]);}).join('');}
  P['images/respectly/20-design-system.jpg']=
  '<section class="pn pn-r" style="aspect-ratio:1600/4419" aria-labelledby="r20h">'+
    '<h2 class="pn-label" id="r20h" style="'+at(55,57)+'font-weight:600">Design system</h2>'+
    dsHead(53,130,'01','TYPOGRAPHY')+
    '<div class="pn-tyspec" style="'+at(0,0,1,1)+'">'+
      '<p style="'+at(55,262)+'font-family:\'DM Serif Display\',serif;font-size:'+u(74)+';line-height:'+u(80)+'" aria-hidden="true">Aa</p>'+
      '<div style="'+at(170,278,190)+'"><b>DM Serif Display</b><span>Editorial serif for impactful headlines</span></div>'+
      '<p style="'+at(379,262)+'font-size:'+u(68)+';line-height:'+u(80)+'" aria-hidden="true">Aa</p>'+
      '<div style="'+at(504,271,190)+'"><b>Poppins</b><span>Modern geometric sans for interface and reading.</span></div>'+
    '</div>'+
    '<div class="pn-vr" style="'+at(169,372,null,644)+'" aria-hidden="true"></div><div class="pn-hr" style="'+at(43,443,605)+'background:#cfd3d8" aria-hidden="true"></div>'+
    '<div class="pn-tyscale" style="'+at(0,0,1,1)+'">'+
      [[283,'p20-dev0',21,316,'MOBILE','320–768 px'],[416,'p20-dev1',32,453,'TABLET','768–1024 px'],[550,'p20-dev2',40,590,'DESKTOP','&gt;= 1024 px']].map(function(d){return '<img loading="lazy" decoding="async" src="'+D+d[1]+'.png" alt="" style="'+at(d[0],384,d[2])+'"><p class="pn-dev" style="'+at(d[3],387)+'"><b>'+d[4]+'</b><span>'+d[5]+'</span></p>';}).join('')+
      [344,483,621].map(function(x){return '<p class="pn-tiny" style="'+at(x-70,462,140)+'" aria-hidden="true">Size / Line Height (px)</p>';}).join('')+
      TS.map(function(c){return '<div class="pn-tycat" style="'+at(55,c[3],120)+'"><b>'+c[0]+'</b><span>'+c[1]+'</span><span>'+c[2]+'</span></div>'+
        c[4].map(function(r){return '<p class="pn-tyrow" style="'+at(207,r[1]-8)+'">'+r[0]+'</p>'+[r[2],r[3],r[4]].map(function(v,i){return '<p class="pn-tyval" style="'+at([318,457,595][i],r[1]-11)+'">'+v+'</p>';}).join('');}).join('');}).join('')+
    '</div>'+
    dsHead(838,130,'02','COLOUR SYSTEM')+
    '<p class="pn-dsl" style="'+at(837,264)+'">BRAND COLOURS</p>'+
    '<p class="pn-dsl" style="'+at(837,519)+'">SEMANTIC COLOURS</p>'+
    '<p class="pn-dsl" style="'+at(837,774)+'">SURFACE COLOURS</p>'+
    '<ul class="pn-sw" style="'+at(0,0,1,1)+'">'+
      swRow(306,[['Deep Navy','#0F1C27','#0F1B27'],['Teal','#249096','#248F95'],['Amber','#F3B250','#F2B250'],['Lavender','#B5B3EB','#B4B3EC'],['Sage','#9CAA92','#9CAA91']])+
      swRow(561,[['Success','#22C55E','#23C55E'],['Info','#3B82F6','#3B82F6'],['Warning','#F59E0B','#F49E0B'],['Error','#EF4444','#EE4444'],['Neutral','#6B7280','#6B7380']])+
      swRow(815,[['Surface 0','#FFFFFF','#FFFFFF',1],['Surface 1','#FAFAF8','#FAFAF8',1],['Surface 2','#F3F4F6','#F3F4F6',1],['Surface 3','#E8EBEF','#E8EBF0',1],['Surface Inverse','#0F172A','#0F172A']])+
    '</ul>'+
    dsHead(53,1062,'03','BUTTONS')+
    '<div class="pn-box" style="'+at(54,1193,197,332)+'background:#EAF4F5;border-radius:'+u(22)+'">'+
      '<h4 style="'+at(18,46)+'font-size:'+u(14)+';font-weight:700;color:var(--teal)">ACTION PRINCIPLES</h4>'+
      [['Clear &amp; Purposeful','Make the primary action obvious',94],['Consistent','Same patterns everywhere',156],['Accessible','Readable and inclusive',218],['Responsive','Subtle feedback for interactions',279]].map(function(p){return '<p style="'+at(19,p[2],175)+'"><b style="display:block;font-size:'+u(13.5)+';font-weight:600;line-height:'+u(20)+'">'+p[0]+'</b><span style="display:block;font-size:'+u(10.5)+';line-height:'+u(15)+'">'+p[1]+'</span></p>';}).join('')+
    '</div>'+
    '<p class="pn-dsl" style="'+at(313,1132)+'">BUTTON VARIANTS</p>'+
    '<div class="pn-bv" style="'+at(0,0,1,1)+'">'+[['Primary',414],['Secondary',591],['Tertiary (Text)',771],['Destructive',924]].map(function(c){return '<p class="pn-bvh" style="'+at(c[1],1191)+'">'+c[0]+'</p>';}).join('')+
      [['Default',1253],['Hovered',1315],['Pressed',1378],['Loading',1441],['Disabled',1505]].map(function(r){return '<p class="pn-bvr" style="'+at(313,r[1])+'">'+r[0]+'</p>';}).join('')+'</div>'+
    '<div class="pn-art pn-wide" style="'+at(409,1235,656)+'"><img loading="lazy" decoding="async" src="'+D+'p20-buttons.png" alt="Button variants by state. Primary, teal fill; secondary, teal outline; tertiary, text link; destructive, red fill with a trash icon. Each shown default, hovered, pressed, loading with a spinner, and disabled in grey." style="width:100%"></div>'+
    '<p class="pn-dsl" style="'+at(1151,1132)+'">BUTTON SIZES</p>'+
    '<div class="pn-bv" style="'+at(0,0,1,1)+'">'+[['Primary',1238],['Secondary',1416]].map(function(c){return '<p class="pn-bvh" style="'+at(c[1],1191)+'">'+c[0]+'</p>';}).join('')+
      [['Large','H: 48px',1252],['Medium','H: 40px',1354],['Small','H: 32px',1456]].map(function(r){return '<p class="pn-bvr" style="'+at(1157,r[2])+'">'+r[0]+'<small>'+r[1]+'</small></p>';}).join('')+'</div>'+
    '<div class="pn-art" style="'+at(1227,1238,316)+'"><img loading="lazy" decoding="async" src="'+D+'p20-sizes.png" alt="Button sizes for primary and secondary buttons: large, 48px high, minimum width 160px; medium, 40px high, minimum width 140px; small, 32px high, minimum width 120px." style="width:100%"></div>'+
    dsHead(57,1600,'04','SPACING')+'<p style="'+at(160,1741,320)+'font-size:'+u(27)+';font-weight:600;text-align:center">4-Point Grid</p>'+'<div class="pn-art pn-wide" style="'+at(60,1825,552)+'"><img loading="lazy" decoding="async" src="'+D+'p20-spacing.png" alt="4-point spacing scale shown as teal squares growing from 4pt to 48pt in 4pt steps, then 52pt to 84pt." style="width:100%"></div>'+dsHead(683,1600,'05','RADIUS')+'<ul class="pn-rad" style="'+at(0,0,1,1)+'">'+[[690, 1763, 112, 115], [856, 1764, 112, 111], [1023, 1761, 111, 114], [1189, 1764, 112, 111], [1356, 1786, 151, 66]].map(function(b,i){var t=[['radius-xs','4','Chips, tags',6],['radius-sm','8','Inputs, fields',9],['radius-md','12','Sheets, tips',13],['radius-lg','20','Cards',20],['radius-full','999','Pills, buttons',999]][i],cx=b[0]+b[2]/2;return '<li><i aria-hidden="true" style="'+at(b[0],b[1],b[2],b[3])+'border-radius:'+(t[3]>100?'999px':u(t[3]))+'"></i><b style="'+at(cx-80,1898,160)+'">'+t[0]+'</b><span class="v" style="'+at(cx-80,1922,160)+'">'+t[1]+(t[1]==='999'?'':'<small>px</small>')+'</span><span style="'+at(cx-80,1948,160)+'">'+t[2]+'</span></li>';}).join('')+'</ul>'+dsHead(57,2040,'06','GRID &amp; LAYOUT')+'<div class="pn-art pn-gridimg" style="'+at(83,2200,158)+'"><img loading="lazy" decoding="async" src="'+D+'p20-grid0.png" alt="Mobile layout grid with 4 columns." style="width:100%"></div>'+'<div class="pn-art pn-gridimg" style="'+at(288,2230,240)+'"><img loading="lazy" decoding="async" src="'+D+'p20-grid1.png" alt="Tablet layout grid with 8 columns." style="width:100%"></div>'+'<div class="pn-art pn-gridimg" style="'+at(575,2260,388)+'"><img loading="lazy" decoding="async" src="'+D+'p20-grid2.png" alt="Desktop layout grid with a dark sidebar and 12 columns." style="width:100%"></div>'+'<div class="pn-gcap" style="'+at(0,0,1,1)+'">'+[[164,'Mobile','320–768 px','4 cols \u00b7 16 margin \u00b7 16 gutter'],[413,'Tablet','768–1024 px','8 cols \u00b7 24 margin \u00b7 24 gutter'],[779,'Desktop','\u2265 1024 px','12 cols \u00b7 32 margin \u00b7 24 gutter']].map(function(g){return '<p style="'+at(g[0]-130,2539,260)+'"><b>'+g[1]+'</b><span>'+g[2]+'</span><span>'+g[3]+'</span></p>';}).join('')+'</div>'+dsHead(1069,2066,'07','MOTION')+'<dl class="pn-mo" style="'+at(1069,2212,458)+'">'+[['ease \u00b7 settle','cubic-bezier(0.22, 1, 0.36, 1)'],['spring \u00b7 <span class="hb">hero</span>','stiffness 180 \u00b7 damping 24 \u00b7 mass <span class="hb">1.1</span>'],['spring \u00b7 interactive','stiffness 300 \u00b7 damping 30'],['stagger','60 ms'],['perspective','1400'],['duration','150 / 250 / 400 ms']].map(function(r){return '<div><dt>'+r[0]+'</dt><dd>'+r[1]+'</dd></div>';}).join('')+'</dl>'+dsHead(57,2702,'08','ICONOGRAPHY')+'<div class="pn-art" style="'+at(50,2830,510)+'"><img loading="lazy" decoding="async" src="'+D+'p20-icons.png" alt="Line icon set: home, book, chat, edit, profile, search, bookmark, calendar, bell, lock, trophy and settings." style="width:100%"></div>'+dsHead(714,2702,'09','PROGRESS')+'<p class="pn-dsl" style="'+at(714,2846)+'">LINEAR PROGRESS</p>'+'<div class="pn-lin" role="img" aria-label="Linear progress bar about a third full" style="'+at(714,2933,159,14)+'"><i style="width:37%"></i></div>'+'<p class="pn-dsl" style="'+at(986,2846)+'">CIRCULAR PROGRESS</p>'+'<div class="pn-art" style="'+at(975,2870,160)+'"><img loading="lazy" decoding="async" src="'+D+'p20-circ.png" alt="Circular progress ring at 72%." style="width:100%"></div>'+'<p class="pn-dsl" style="'+at(1240,2846)+'">STEP PROGRESS</p>'+'<div class="pn-art" style="'+at(1212,2918,378)+'"><img loading="lazy" decoding="async" src="'+D+'p20-steps.png" alt="Step progress with steps 1 to 4, step 4 current." style="width:100%"></div>'+dsHead(56,3100,'10','CARDS &amp; COMPONENTS')+'<p class="pn-cl2" style="'+at(56,3272)+'"><b>Reflection Card</b> \u2022 Mobile</p><div class="pn-art" style="'+at(48,3295,293)+'">'+pic(D+'p20-c-reflection','Reflection card on a cream notebook page: What did you notice about your reaction? with a write-your-thoughts field.')+'</div>'+'<p class="pn-cl2" style="'+at(435,3131)+'"><b>Lesson Card</b> \u2022 Mobile</p><div class="pn-art" style="'+at(424,3160,241)+'">'+pic(D+'p20-c-lesson','Lesson card: lesson 03, Body Language, people notice your posture before your words, 6 minutes.')+'</div>'+'<p class="pn-cl2" style="'+at(774,3131)+'"><b>Scenario Card</b> \u2022 Tablet</p><div class="pn-art" style="'+at(764,3159,441)+'">'+pic(D+'p20-c-scenario','Scenario card: your friends keep making fun of someone after they have asked everyone to stop. What is the most respectful response? with four options.')+'</div>'+'<p class="pn-cl2" style="'+at(1317,3131)+'"><b>Streak Card</b> \u2022 Mobile</p><div class="pn-art" style="'+at(1307,3159,233)+'">'+pic(D+'p20-c-streak','Streak card on navy: a 7 day streak with the week ticked off and Keep it going!')+'</div>'+'<p class="pn-cl2" style="'+at(56,3575)+'"><b>Tip Card</b> \u2022 Desktop</p><div class="pn-art" style="'+at(47,3600,768)+'">'+pic(D+'p20-c-tip','Tip card: Respect shows up in the small moments, with a listen, respond and respect cycle around an ear icon.')+'</div>'+'<p class="pn-cl2" style="'+at(879,3575)+'"><b>Progress Card</b> \u2022 Desktop</p><div class="pn-art" style="'+at(871,3600,669)+'">'+pic(D+'p20-c-progress','Progress card: 65% overall progress, you are doing great, along a path from start through basics, practice and growth to mastery.')+'</div>'+'<p class="pn-cl2" style="'+at(56,4065)+'"><b>Module Card</b> \u2022 Desktop</p><div class="pn-art" style="'+at(47,4102,383)+'">'+pic(D+'p20-c-module','Module card: Understanding Boundaries, learn how to understand boundaries with clarity.')+'</div>'+'<p class="pn-cl2" style="'+at(485,4065)+'"><b>Insight Card</b> \u2022 Mobile</p><div class="pn-art" style="'+at(476,4102,239)+'">'+pic(D+'p20-c-insight','Insight card on navy: respect is not just about what you say, it is about how you make others feel, with a save button.')+'</div>'+'<p class="pn-cl2" style="'+at(789,4065)+'"><b>Badge/Status Cards</b> \u2022 Tablet</p><div class="pn-art" style="'+at(778,4102,767)+'">'+pic(D+'p20-c-badges','Four badge cards: First Reflection unlocked, Building the Habit in progress, Active Learner level 2, and Kind Dialogue unlocked.')+'</div>'+
  '</section>';

  P['images/respectly/24-live-app-qr.png']=
  '<section class="pn pn-r" style="aspect-ratio:1600/477" aria-labelledby="r24h">'+
    '<p class="pn-label" style="'+at(55,57)+'">Design showcase</p>'+
    '<h2 class="pn-h" id="r24h" style="'+at(55,170,500)+'font-size:'+u(62)+';line-height:'+u(77)+'">Explore <em class="hb">Respectly</em></h2>'+
    '<p style="'+at(55,362,320)+'font-size:'+u(17)+';line-height:'+u(25)+'">'+HB(['Scan to experience the live','Respectly application.'])+'</p>'+
    '<div class="pn-art" style="'+at(672,44,294)+'"><img loading="lazy" decoding="async" src="'+D+'p24-qr.png" alt="QR code linking to the live Respectly web app." style="width:100%"></div>'+
    '<a class="pn-link" href="https://aashikavinod.github.io/Respectly" target="_blank" rel="noopener" style="'+at(674,365,320,54)+'"><img loading="lazy" decoding="async" src="'+D+'p24-link.png" alt="" style="width:'+u(54)+'">Deployed Web App<span class="pn-sr"> (opens in a new tab)</span></a>'+
    '<p style="'+at(1075,377,440)+'font-size:'+u(13)+';line-height:'+u(19)+'">'+HB(['Just exploring? You can sign in using a test username and any','temporary password to try the app. No personal details needed.'])+'</p>'+
  '</section>';
  var C1=[[68,390,32],[114,408,33],[161,421,33],[207,433,33],[254,435,33],[300,439,34],[346,439,34],[393,439,34]];
  P['images/respectly/25-pilot-results.png']=
  '<section class="pn pn-r" style="aspect-ratio:1600/945" aria-labelledby="r25h">'+
    '<p class="pn-label" style="'+at(55,57)+'">Respectly in practice</p>'+
    '<h2 class="pn-h" id="r25h" style="'+at(67,122,1000)+'font-size:'+u(49)+';line-height:'+u(62)+'">What changed in <em>seven days.</em></h2>'+
    '<p style="'+at(68,199,900)+'font-size:'+u(21.5)+';color:#3d4b55">A seven-day field pilot with 61 participants, men across age groups</p>'+
    '<div class="pn-vr" style="'+at(583,276,null,370)+'background:#E6E9EC" aria-hidden="true"></div><div class="pn-vr" style="'+at(1135,276,null,370)+'background:#E6E9EC" aria-hidden="true"></div>'+
    '<h3 class="pn-h3" style="'+at(68,268)+'font-size:'+u(28)+';line-height:'+u(34)+'"><em class="t">They stayed</em></h3>'+
    '<div class="pn-bars" role="img" aria-label="Participants per day across the seven-day pilot: 61 joined, falling gradually to 44 on day 7." style="'+at(0,0,1,1)+'">'+
      C1.map(function(b){return '<i style="'+at(b[0],b[1],b[2],561-b[1])+'"></i>';}).join('')+'<i class="on" style="'+at(440,438,33,124)+'"></i>'+
      '<span style="'+at(70,362)+'">61</span><span class="b" style="'+at(438,407)+'">44</span></div>'+
    '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'"><img loading="lazy" decoding="async" src="'+D+'p25-m1.png" alt="Participants per day across the seven-day pilot: 61 joined, falling gradually to 44 on day 7." style="width:100%"></div>'+'<p style="'+at(68,568)+'font-size:'+u(15.5)+'">Joined</p><p style="'+at(426,568)+'font-size:'+u(15.5)+';font-weight:600">Day 7</p>'+
    '<p style="'+at(68,598,520)+'font-size:'+u(19.5)+'"><b style="font-weight:600">44 of 61</b> (72%) completed all seven days.</p>'+
    '<p style="'+at(68,626,520)+'font-size:'+u(16.5)+';color:#4b5560">Everyone who finished Day 4 completed it.</p>'+
    '<h3 class="pn-h3" style="'+at(619,268)+'font-size:'+u(28)+';line-height:'+u(34)+'"><em class="t">They felt more confident</em></h3>'+
    '<div class="pn-bars" role="img" aria-label="Confident noticing her discomfort: 36% before, 89% after. Confident knowing how to help: 27% before, 86% after." style="'+at(0,0,1,1)+'">'+
      '<i style="'+at(644,501,61,64)+'"></i><i class="on" style="'+at(718,405,61,160)+'"></i><i style="'+at(859,517,62,48)+'"></i><i class="on" style="'+at(933,411,61,154)+'"></i>'+
      [[674,468,'36%'],[748,372,'89%'],[890,484,'27%'],[963,378,'86%']].map(function(v){return '<span class="v" style="'+at(v[0]-40,v[1],80)+'">'+v[2]+'</span>';}).join('')+'</div>'+
    '<div class="pn-art pn-mob" style="'+at(0,0,1,1)+'"><img loading="lazy" decoding="async" src="'+D+'p25-m2.png" alt="Confident noticing her discomfort: 36% before, 89% after. Confident knowing how to help: 27% before, 86% after." style="width:100%"></div>'+'<p style="'+at(612,571,200)+'font-size:'+u(16)+';line-height:'+u(20)+';text-align:center">'+HB(['Confident noticing','her discomfort'])+'</p>'+
    '<p style="'+at(826,571,200)+'font-size:'+u(16)+';line-height:'+u(20)+';text-align:center">'+HB(['Confident knowing','how to help'])+'</p>'+
    '<p style="'+at(619,624,520)+'font-size:'+u(17)+';color:#4b5560"><i class="pn-key"></i>Before <i class="pn-key on"></i>After \u00b7 share rating 4–5 of 5</p>'+
    '<p style="'+at(619,649,520)+'font-size:'+u(17)+';color:#4b5560">n = 44 finishers \u00b7 Fisher\u2019s exact, p &lt; 0.001</p>'+
    '<h3 class="pn-h3" style="'+at(1169,268)+'font-size:'+u(28)+';line-height:'+u(34)+'"><em class="t">They kept going</em></h3>'+
    '<div class="pn-art" style="'+at(1180,322,236)+'"><img loading="lazy" decoding="async" src="'+D+'p25-ring.png" alt="" style="width:100%"><p class="pn-tag pn-ring" style="'+at(0,90,236)+'">70%</p></div>'+
    '<p style="'+at(1169,580,420)+'font-size:'+u(20)+'">chose to do the optional Day 8.</p>'+
    '<p style="'+at(1169,606,420)+'font-size:'+u(17)+';color:#4b5560">31 of 44 finishers</p>'+
    '<div class="pn-hr" style="'+at(67,717,1436)+'background:#E6E9EC" aria-hidden="true"></div>'+
    '<figure class="pn-q2" style="'+at(67,731,700)+'"><blockquote>'+HB(['\u201Cwhen i went out in public, i started noticing the','scenarios, like on the metro\u201D'])+'</blockquote><figcaption>Pilot participant</figcaption></figure>'+
    '<figure class="pn-q2" style="'+at(863,731,700)+'"><blockquote>'+HB(['\u201Cthis was so informative. i wish i had learned this','back in 10th grade\u201D'])+'</blockquote><figcaption>Pilot participant</figcaption></figure>'+
    '<p style="'+at(67,865,1200)+'font-size:'+u(12.5)+';color:#3d4b55">Exploratory pilot; self-reported outcomes; before and after used different questions on the same themes. Long-term effects have not been established.</p>'+
  '</section>';
  window.PANELS=window.PANELS||{}; for(var k in P) window.PANELS[k]=P[k];
})();
