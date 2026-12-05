/* Game-style tree maps for the Bow and General (Path of Force) trees. Shared by the roadmap and endgame pages. */
(function(){
var CSS=".tmap{display:flex;flex-direction:column;gap:10px;min-width:0}"+
".tmap{--m-bg:#0a1018;--m-lit:#4ccc5c;--m-lit-ink:#8cf09a;--m-dim:#24402e;--m-dim-ink:#86a08f;--m-dash:#5a4d30;--m-next:#ff6b83;--m-later:#e8a748;--m-badge:#0a1018}"+
".tmap .tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:.78rem;color:var(--muted)}"+
".tmap .tools button{font:600 .78rem var(--f-body,system-ui);background:var(--bg2);color:var(--ink);border:1px solid var(--line);border-radius:6px;padding:5px 11px;cursor:pointer}"+
".tmap .tools button[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}"+
".tmap .tools button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}"+
".tmap .map{overflow:auto;max-height:78vh;border:1px solid var(--line);border-radius:8px;background:var(--m-bg)}"+
".tmap .map svg{display:block;height:auto}"+
".tmap .key{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:.78rem;color:var(--muted)}"+
".tmap .key i{display:inline-block;width:13px;height:13px;border-radius:50%;vertical-align:-2px;margin-right:6px;box-sizing:border-box}";
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
var EM=' font-family="Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif"';
var FH='font-family="Chakra Petch,Space Grotesk,system-ui,sans-serif"',FB='font-family="IBM Plex Sans,Inter,system-ui,sans-serif"';
var ALIAS={ms1:'marksmans_str_1',ms2:'marksmans_str_2',ms3:'marksmans_str_3',ms4:'marksmans_str_4',mp1:'marked_prey_1',mp2:'marked_prey_2',mp3:'marked_prey_3',mp4:'marked_prey_4',hm_pass:'hunters_mark',pa1:'parasitic_1',pa2:'parasitic_2',pa3:'parasitic_3',pa4:'parasitic_4',pierce:'pa_pierce',hemo:'pa_hemotoxin',hm1:'hunters_mark_1',hm2:'hunters_mark_2',hm3:'hunters_mark_3',hm4:'hunters_mark_4',quarry:'hm_quarry',st1:'sharpened_tip_1',st2:'sharpened_tip_2',st3:'sharpened_tip_3',st4:'sharpened_tip_4',rf1:'rapid_fire_1',rf2:'rapid_fire_2',rf3:'rapid_fire_3',rf4:'rapid_fire_4',serrated:'ps_serrated',downpour:'as_downpour',as4:'arrow_shower_4',ps2:'piercing_shot_2',ps3:'piercing_shot_3',apex:'apex_predator',sniper:'ps_sniper',crippling:'ps_crippling',mend:'ev_mend',dodge:'ev_dodge',soak:'as_soak',acid:'as_acid',leech:'pa_leech',festering:'pa_festering',quickshot:'pa_quick',heavy:'pa_heavy',exposed:'hm_exposed',lingering:'hm_lingering',aimed:'rf_aimed',salvo:'rf_salvo',overdraw:'rf_overdraw',phantom:'rf_phantom',killer_instinct:'ev_lasting'};
var A=function(k){return ALIAS[k]||k};
function fmtRanges(r){return r.map(function(x){return x[0]===x[1]?''+x[0]:x[0]+' to '+x[1]}).join(' · ')}
var R={passive:40,active:60,tier:60,tier4:76,cap:62,apex:92,imbue:78,junction:16};
var BOWD=[
['venom_tip','Venom Tip','🧪','imbue',97,745,1,1,'bow'],
['keen_eye','Keen Eye','👁️','passive',502,463,1,4,'venom_tip'],
['eagle_eye','Eagle Eye','🦅','passive',723,498,0,1,'keen_eye'],
['marked_prey_1','Marked Prey I','🐾','passive',945,390,0,1,'keen_eye'],
['marked_prey_2','Marked Prey II','🐾','passive',1165,390,0,1,'marked_prey_1'],
['marked_prey_3','Marked Prey III','🐾','passive',1385,390,0,1,'marked_prey_2'],
['marked_prey_4','Marked Prey IV','🐾','passive',1605,390,0,1,'marked_prey_3'],
['hunters_mark','Hunter\'s Mark','🎯','passive',1420,241,0,1,'marked_prey_4'],
['parasitic_1','Parasitic Arrow I','🧬','active',1237,95,1,1,'keen_eye'],
['parasitic_2','Parasitic Arrow II','🧬','tier',1605,166,1,1,'parasitic_1'],
['parasitic_3','Parasitic Arrow III','🧬','tier',1861,277,1,1,'parasitic_2'],
['parasitic_4','Parasitic Arrow IV','🧬','tier4',2302,276,1,1,'parasitic_3'],
['pa_leech','Leech','🩸','passive',1457,-16,0,1,'parasitic_2',1],
['pa_hemotoxin','Hemotoxin','☠️','passive',1561,-84,0,1,'parasitic_2',1],
['pa_festering','Festering','🦠','passive',1679,-54,0,1,'parasitic_2',1],
['pa_pierce','Pierce','🛡️','passive',1788,497,1,1,'parasitic_3',1],
['pa_quick','Quickshot','⚡','passive',2010,498,0,1,'parasitic_3',1],
['pa_heavy','Heavy','🔨','passive',2119,389,0,1,'parasitic_3',1],
['hunters_mark_1','Hunter\'s Mark I','🎯','active',1824,94,1,1,'parasitic_2'],
['hunters_mark_2','Hunter\'s Mark II','🎯','tier',2082,94,1,1,'hunters_mark_1'],
['hunters_mark_3','Hunter\'s Mark III','🎯','tier',2304,94,1,1,'hunters_mark_2'],
['hunters_mark_4','Hunter\'s Mark IV','🎯','tier4',2522,94,0,1,'hunters_mark_3'],
['hm_exposed','Exposed','💢','passive',1861,-92,0,1,'hunters_mark_2',1],
['hm_lingering','Lingering','⏳','passive',2082,-165,0,1,'hunters_mark_2',1],
['hm_quarry','Quarry','🎯','passive',2229,-154,1,1,'hunters_mark_2',1],
['rapid_draw','Killing Shot','💥','passive',392,757,1,4,'venom_tip'],
['steady_aim','Steady Aim','🏹','passive',539,683,0,1,'rapid_draw'],
['sharpened_tip_1','Sharpened Tip I','➤','passive',392,940,0,1,'rapid_draw',0,1012],
['sharpened_tip_2','Sharpened Tip II','➤','passive',577,978,0,1,'sharpened_tip_1',0,1049],
['sharpened_tip_3','Sharpened Tip III','➤','passive',760,1013,0,1,'sharpened_tip_2',0,1086],
['sharpened_tip_4','Sharpened Tip IV','➤','passive',943,1048,0,1,'sharpened_tip_3',0,1123],
['true_aim','True Aim','🎯','passive',1055,975,0,1,'sharpened_tip_4'],
['rapid_fire_1','Rapid Fire I','🏹','active',686,830,1,1,'rapid_draw'],
['rapid_fire_2','Rapid Fire II','🏹','tier',907,868,1,1,'rapid_fire_1'],
['rapid_fire_3','Rapid Fire III','🏹','tier',1201,939,1,1,'rapid_fire_2'],
['rapid_fire_4','Rapid Fire IV','🏹','tier4',1421,940,0,1,'rapid_fire_3'],
['rf_aimed','Aimed','✨','passive',870,607,0,1,'rapid_fire_2',1],
['rf_salvo','Salvo','🏹','passive',981,607,0,1,'rapid_fire_2',1],
['rf_overdraw','Overdraw','🏹','passive',797,718,0,1,'rapid_fire_2',1],
['rf_phantom','Phantom Volley','💨','passive',1054,718,0,1,'rapid_fire_2',1],
['evasion_1','Evasion I','💨','active',1276,755,0,1,'rapid_fire_2'],
['evasion_2','Evasion II','💨','tier',1459,755,0,1,'evasion_1'],
['evasion_3','Evasion III','💨','tier',1643,755,0,1,'evasion_2'],
['evasion_4','Evasion IV','💨','tier4',1826,790,0,1,'evasion_3'],
['ev_dodge','Dodge','💨','passive',1348,605,0,1,'evasion_2',1],
['ev_lasting','Killer Instinct','🗡️','passive',1459,535,0,1,'evasion_2',1],
['ev_mend','Mend','💚','passive',1569,572,0,1,'evasion_2',1],
['arrow_shower_1','Arrow Shower I','🔥','active',466,1198,1,1,'venom_tip'],
['wind_reader','Wind Reader','🌬️','passive',282,1273,1,1,'arrow_shower_1'],
['marksmans_str_1','Marksman\'s Strength I','💪','passive',540,1492,0,1,'arrow_shower_1'],
['marksmans_str_2','Marksman\'s Strength II','💪','passive',649,1640,0,1,'marksmans_str_1'],
['marksmans_str_3','Marksman\'s Strength III','💪','passive',723,1786,0,1,'marksmans_str_2'],
['marksmans_str_4','Marksman\'s Strength IV','💪','passive',900,1933,0,1,'marksmans_str_3'],
['eagle_sight','Eagle Sight','🦅','passive',1165,2005,0,1,'marksmans_str_4'],
['arrow_shower_2','Arrow Shower II','🔥','tier',981,1345,1,1,'arrow_shower_1'],
['as_downpour','Downpour','💧','passive',908,1170,1,1,'arrow_shower_2',1],
['as_soak','Soak','💧','passive',1054,1197,0,1,'arrow_shower_2',1],
['as_acid','Acid Rain','🧪','passive',797,1380,0,1,'arrow_shower_2',1],
['arrow_shower_3','Arrow Shower III','🔥','tier',1201,1418,1,1,'arrow_shower_2'],
['arrow_shower_4','Arrow Shower IV','🔥','tier4',1348,1603,1,1,'arrow_shower_3'],
['unbound','Unbound','♾️','cap',1568,1601,1,1,'arrow_shower_3'],
['martyr','Martyr','🩸','cap',1458,1235,0,1,'arrow_shower_3',1],
['precision','Precision','✴️','cap',1238,1160,0,1,'arrow_shower_3',1],
['single_arrow','Single Arrow','🎯','cap',1680,1375,0,1,'arrow_shower_3',1],
['piercing_shot_1','Piercing Shot I','🛡️','active',1014,1565,1,1,'arrow_shower_2'],
['piercing_shot_2','Piercing Shot II','🛡️','tier',1165,1713,1,1,'piercing_shot_1'],
['piercing_shot_3','Piercing Shot III','🛡️','tier',1386,1835,1,1,'piercing_shot_2'],
['piercing_shot_4','Piercing Shot IV','🛡️','tier4',1606,1970,1,1,'piercing_shot_3'],
['ps_sniper','Sniper','🔭','passive',906,1710,1,1,'piercing_shot_2',1],
['ps_serrated','Serrated','🩸','passive',1017,1823,0,1,'piercing_shot_2',1],
['ps_crippling','Crippling','🐌','passive',1239,1857,0,1,'piercing_shot_2',1],
['junction','','','junction',2193,1599,1,1,'parasitic_3'],
['apex_predator','Apex Predator','🦅','apex',2193,1823,1,1,'junction']
];
function shell(host,sizes,defW,keyHtml){
 host.className='tmap';
 host.innerHTML='<div class="tools" role="group" aria-label="Map size"><span>Map size</span>'+sizes.map(function(s){return '<button type="button" data-w="'+s[1]+'" aria-pressed="'+(s[1]===defW?'true':'false')+'">'+s[0]+'</button>'}).join('')+'</div>'+
  '<div class="map"><svg role="img" aria-label="Skill tree map" width="'+defW+'"></svg></div><div class="key">'+keyHtml+'</div>';
 var svg=host.querySelector('svg');
 host.querySelectorAll('.tools button').forEach(function(b){b.addEventListener('click',function(){svg.setAttribute('width',b.getAttribute('data-w'));host.querySelectorAll('.tools button').forEach(function(o){o.setAttribute('aria-pressed',o===b?'true':'false')});focusPlan(host)})});
 return svg}
function focusPlan(host){var box=host.querySelector('.map'),svg=host.querySelector('svg');var f=host._focus;if(!f)return;
 try{var vb=svg.viewBox.baseVal,sc=svg.getBoundingClientRect().width/vb.width;
  box.scrollLeft=Math.max(0,(f.x-vb.x)*sc-box.clientWidth/2);box.scrollTop=Math.max(0,(f.y-vb.y)*sc-box.clientHeight/2)}catch(e){}}
function bow(host,o){
 var taken={},pts={};Object.keys(o.taken||{}).forEach(function(k){taken[A(k)]=o.taken[k]});Object.keys(o.pts||{}).forEach(function(k){pts[A(k)]=o.pts[k]});
 var first=1e9;Object.keys(pts).forEach(function(k){first=Math.min(first,pts[k][0][0])});var lim=first+(o.next||8)-1;
 var svg=shell(host,[['Small',1100],['Medium',1500],['Large',2300]],1500,'<span><i style="border:3px solid var(--m-lit);background:var(--m-bg)"></i>Taken, rank in the badge</span><span><i style="border:3px solid var(--m-next)"></i>Next points (to '+lim+')</span><span><i style="border:2px dashed var(--m-later)"></i>Later points</span><span><i style="border:3px solid var(--m-dim)"></i>Not bought</span>');
 svg.setAttribute('viewBox','-400 -260 3050 2480');
 var idx={};BOWD.forEach(function(d){var rk=taken[d[0]]||0;if(d[0]==='junction')rk=taken.apex_predator||0;
  idx[d[0]]={id:d[0],lab:d[1],gl:d[2],kind:d[3],x:d[4],y:d[5],rank:rk,max:d[7],parent:d[8],dash:d[9],ly:d[10]}});
 idx.bow={id:'bow',x:-226,y:669,rank:1};
 var h='';
 Object.keys(idx).forEach(function(k){var n=idx[k];if(!n.parent)return;var p=idx[n.parent],own=n.rank>0,stroke,sw,dash='';
  if(own){stroke='var(--m-lit)';sw=7}else if(n.dash){stroke='var(--m-dash)';sw=5;dash=' stroke-dasharray="16 14"'}else{stroke='var(--m-dim)';sw=5}
  h+='<line x1="'+p.x+'" y1="'+p.y+'" x2="'+n.x+'" y2="'+n.y+'" stroke="'+stroke+'" stroke-width="'+sw+'" stroke-linecap="round"'+dash+'/>'});
 ['rapid_fire_3','arrow_shower_3'].forEach(function(k){var p=idx[k],j=idx.junction,own=idx.apex_predator.rank>0;
  h+='<line x1="'+p.x+'" y1="'+p.y+'" x2="'+j.x+'" y2="'+j.y+'" stroke="'+(own?'var(--m-lit)':'var(--m-dim)')+'" stroke-width="7" stroke-linecap="round"/>'});
 h+='<circle cx="-226" cy="669" r="130" fill="var(--m-bg)" stroke="var(--m-lit)" stroke-width="12"/><text x="-226" y="720" text-anchor="middle" font-size="150"'+EM+'>🏹</text><text x="-226" y="866" text-anchor="middle" font-size="58" font-weight="700" fill="var(--m-lit-ink)" '+FH+'>Bow</text><text x="-226" y="912" text-anchor="middle" font-size="34" fill="var(--m-lit-ink)" '+FH+'>Sustained DPS</text>';
 var fx=0,fy=0,fn=0;
 Object.keys(idx).forEach(function(k){var n=idx[k];if(k==='bow')return;var own=n.rank>0,r=R[n.kind]||40;
  if(n.kind==='junction'){h+='<circle cx="'+n.x+'" cy="'+n.y+'" r="'+r+'" fill="'+(own?'var(--m-lit)':'var(--m-dim)')+'" stroke="'+(own?'var(--m-lit)':'var(--m-dim)')+'" stroke-width="4"/>';return}
  var pr=pts[k],nx=pr&&pr[0][0]<=lim;
  if(pr){h+='<circle cx="'+n.x+'" cy="'+n.y+'" r="'+(r+13)+'" fill="none" stroke="'+(nx?'var(--m-next)':'var(--m-later)')+'" stroke-width="'+(nx?7:5)+'"'+(nx?'':' stroke-dasharray="12 9"')+'/>';if(nx){fx+=n.x;fy+=n.y;fn++}}
  h+='<circle cx="'+n.x+'" cy="'+n.y+'" r="'+r+'" fill="var(--m-bg)" stroke="'+(own?'var(--m-lit)':'var(--m-dim)')+'" stroke-width="'+(own?9:6)+'"/>';
  h+='<text x="'+n.x+'" y="'+(n.y+r*0.34)+'" text-anchor="middle" font-size="'+Math.round(r*0.95)+'"'+EM+(own?'':' opacity="0.4"')+'>'+n.gl+'</text>';
  if(own){var bx=n.x+r*0.72,by=n.y-r*0.72,txt=n.max>1?n.rank+'/'+n.max:''+n.rank,bw=n.max>1?30:20;
   h+='<rect x="'+(bx-bw)+'" y="'+(by-20)+'" width="'+(bw*2)+'" height="40" rx="20" fill="var(--m-badge)" stroke="var(--m-lit)" stroke-width="5"/><text x="'+bx+'" y="'+(by+9)+'" text-anchor="middle" font-size="26" font-weight="700" fill="#ffffff" '+FH+'>'+txt+'</text>'}
  var ly=n.ly||(n.y+r+34),lx=n.x,an='middle',py2=34;
  if(k==='hunters_mark'){lx=n.x-r-14;ly=n.y+8;an='end'}
  if(k==='ev_lasting'){ly=n.y-r-52;py2=-34}
  h+='<text x="'+lx+'" y="'+ly+'" text-anchor="'+an+'" font-size="25" fill="'+(own?'var(--m-lit-ink)':'var(--m-dim-ink)')+'" '+FB+'>'+n.lab+'</text>';
  if(pr){h+='<text x="'+lx+'" y="'+(ly+py2)+'" text-anchor="'+an+'" font-size="27" font-weight="700" fill="'+(nx?'var(--m-next)':'var(--m-later)')+'" '+FH+'>'+fmtRanges(pr)+'</text>'}});
 svg.innerHTML=h;
 host._focus=fn?{x:fx/fn,y:fy/fn}:{x:600,y:669};
 setTimeout(function(){focusPlan(host)},50)}
function general(host,o){
 var CW=96,RH=96,X0=232,Y0=70,RR=22;
 var px=function(c){return X0+c*CW},py=function(r){return Y0+(r+1)*RH};
 var ICON={P:'🔥',E:'🗡️',M:'💥',H:'⚡',A:'🎯','*':'⚔️'},NAME={E:'Edge',M:'Malice',H:'Haste',P:'Power',A:'Aim'};
 var N=[],idx={};
 function add(id,t,lab,rank,col,row,parent){var n={id:id,t:t,lab:lab||NAME[t],rank:rank,col:col,row:row,parent:parent};N.push(n);idx[id]=n;return id}
 function lane(prefix,col,row0,list,parent){var prev=parent;list.forEach(function(e,i){prev=add(prefix+'_'+i,e[0],e[2],e[1],col,row0+i,prev)});return prev}
 add('pof','*','Path of Force',1,2,-1,null);
 lane('c1',0,0,[['P',2],['A',1],['E',2],['M',2],['H',1],['P',2],['A',1],['E',2,'Edge Path'],['E',2],['E',2]],'pof');
 add('c1_L0','A',null,0,0,10,'c1_9');add('c1_L1','H',null,0,0.5,10,'c1_9');
 lane('c1m',-1,4,[['E',2],['M',2]],'c1_3');
 lane('c1a',-2,7,[['A',0,'Aim Path'],['A',0],['A',0]],'c1_6');
 add('c1a_L0','M',null,0,-2,10,'c1a_2');add('c1a_L1','P',null,0,-1,10,'c1a_2');
 lane('c2',1,0,[['E',2],['M',2],['H',1],['P',2],['H',1],['P',2]],'pof');
 lane('c2b',2,4,[['A',1],['E',1],['M',2],['M',2,'Malice Path'],['M',2],['M',2]],'c2_3');
 add('c2b_L0','E',null,2,2,10,'c2b_5');add('c2b_L1','P',null,2,2.5,10,'c2b_5');
 lane('c2c',4,7,[['E',2,'Edge Path'],['E',2],['E',2]],'c2b_2');
 add('c2c_L0','H',null,0,4,10,'c2c_2');add('c2c_L1','A',null,0,4.5,10,'c2c_2');
 lane('c3',2,0,[['H',1,'Haste Focus'],['A',0],['M',0],['P',0]],'pof');
 lane('c4',3,0,[['P',1,'Power Focus'],['E',2],['H',1],['A',0]],'pof');
 lane('c5',4,0,[['A',1],['E',2],['M',2],['H',1],['P',2],['A',1]],'pof');
 lane('c5b',3,4,[['M',1],['H',0]],'c5_3');
 add('c5c_0','E',null,2,6,6,'c5_5');
 lane('c5d',6,7,[['H',1,'Haste Path'],['H',1],['H',1]],'c5c_0');
 add('c5d_L0','A',null,0,5.5,10,'c5d_2');add('c5d_L1','M',null,2,6,10,'c5d_2');
 lane('c5e',7,7,[['P',2,'Power Path'],['P',2],['P',2]],'c5c_0');
 add('c5e_L0','E',null,2,7,10,'c5e_2');add('c5e_L1','H',null,0,7.5,10,'c5e_2');
 var my=o.my||{},pts=o.pts||{};
 var first=1e9;Object.keys(pts).forEach(function(k){first=Math.min(first,pts[k][0])});var lim=first+(o.next||8)-1;
 var svg=shell(host,[['Small',760],['Medium',1012],['Large',1500]],1012,'<span><i style="border:3px solid var(--m-lit);background:var(--m-lit)"></i>Taken, rank in the badge</span><span><i style="border:3px solid var(--m-next)"></i>Next points (to '+lim+')</span><span><i style="border:2px dashed var(--m-later)"></i>Later points</span><span><i style="border:3px solid var(--m-dim)"></i>Not bought</span>');
 svg.setAttribute('viewBox','0 0 1012 1240');
 function pos(n){return{x:px(n.col),y:py(n.row)}}
 N.forEach(function(n){n.rank=(my[n.id]!==undefined?my[n.id]:n.rank)});
 var h='';
 N.forEach(function(n){if(!n.parent)return;var a=pos(idx[n.parent]),b=pos(n),own=n.rank>0;
  h+='<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="'+(own?'var(--m-lit)':'var(--m-dim)')+'" stroke-width="'+(own?4:3)+'" stroke-linecap="round"/>'});
 var fx=0,fy=0,fn=0;
 N.forEach(function(n){var p=pos(n),own=n.rank>0,pl=pts[n.id];
  if(n.id==='pof'){h+='<circle cx="'+p.x+'" cy="'+p.y+'" r="'+(RR+2)+'" fill="var(--m-lit)"/><text x="'+p.x+'" y="'+(p.y+8)+'" text-anchor="middle" font-size="22"'+EM+'>⚔️</text><text x="'+(p.x+36)+'" y="'+(p.y+5)+'" font-size="13" font-weight="600" fill="var(--m-lit-ink)" '+FH+'>Path of Force</text>';return}
  var nxt=pl&&pl[0]<=lim;
  if(pl){h+='<circle cx="'+p.x+'" cy="'+p.y+'" r="'+(RR+7)+'" fill="none" stroke="'+(nxt?'var(--m-next)':'var(--m-later)')+'" stroke-width="'+(nxt?3.5:2.2)+'"'+(nxt?'':' stroke-dasharray="5 4"')+'/>';if(nxt){fx+=p.x;fy+=p.y;fn++}}
  h+='<circle cx="'+p.x+'" cy="'+p.y+'" r="'+RR+'" fill="'+(own?'var(--m-lit)':'var(--m-bg)')+'" stroke="'+(own?'var(--m-lit)':'var(--m-dim)')+'" stroke-width="3"/>';
  h+='<text x="'+p.x+'" y="'+(p.y+8)+'" text-anchor="middle" font-size="22"'+EM+(own?'':' opacity="0.38"')+'>'+ICON[n.t]+'</text>';
  if(own){h+='<circle cx="'+(p.x+17)+'" cy="'+(p.y-17)+'" r="10" fill="var(--m-badge)" stroke="var(--m-lit)" stroke-width="2"/><text x="'+(p.x+17)+'" y="'+(p.y-13)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" '+FH+'>'+n.rank+'</text>'}
  h+='<text x="'+p.x+'" y="'+(p.y+RR+16)+'" text-anchor="middle" font-size="11.5" fill="'+(own?'var(--m-lit-ink)':'var(--m-dim-ink)')+'" '+FB+'>'+n.lab+'</text>';
  if(pl){var txt=pl.length===2&&pl[1]===pl[0]+1?pl[0]+' · '+pl[1]:pl.length>2&&pl[pl.length-1]-pl[0]===pl.length-1?pl[0]+' to '+pl[pl.length-1]:pl.join(' · ');
   h+='<text x="'+p.x+'" y="'+(p.y+RR+31)+'" text-anchor="middle" font-size="12.5" font-weight="700" fill="'+(nxt?'var(--m-next)':'var(--m-later)')+'" '+FH+'>'+txt+'</text>'}});
 [[0,'Column 1'],[1,'Column 2'],[2,'Column 3'],[3,'Column 4'],[4,'Column 5']].forEach(function(c){h+='<text x="'+px(c[0])+'" y="'+(py(0)-34)+'" text-anchor="middle" font-size="12" font-weight="700" fill="var(--m-dim-ink)" '+FH+'>'+c[1]+'</text>'});
 var hy=py(10)+70;
 [[-1.5,'Aim Path branch'],[2.25,'Column 2 branch'],[4.25,'Edge Path branch'],[6,'Haste Path'],[7.25,'Power Path']].forEach(function(c){h+='<text x="'+px(c[0])+'" y="'+hy+'" text-anchor="middle" font-size="12" font-weight="700" fill="var(--m-lit-ink)" '+FH+'>'+c[1]+'</text>'});
 svg.innerHTML=h;
 host._focus=fn?{x:fx/fn,y:fy/fn}:{x:506,y:620};
 setTimeout(function(){focusPlan(host)},50)}
window.TreeMap={bow:bow,general:general};
})();
