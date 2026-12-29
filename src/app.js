/* OOOOOLabs site. Each page sets data-view (and data-theme on theme pages) on <body>. */
var PAGE=document.body.dataset.view, THEME=document.body.dataset.theme||null;
// Page addresses, relative to the site root set by <base href>.
var ROUTES={home:"./",case:"case/",moment:"case/moment/",going:"case/going/",why:"case/why/",scoreboard:"scoreboard/",measures:"scoreboard/measures/",method:"method/",themes:"themes/",ooooolabs:"ooooolabs/",about:"about/"};
function U(k){return ROUTES[k]||("themes/"+k+"/")}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function $(id){return document.getElementById(id)}
function plural(n,w){return n+" "+w+(n===1?"":"s")}
function inT(a,k){return !k||a.indexOf(k)>=0}

// The figure: one line per theme.
function X(f){return f>=0?16+f*84:16+Math.max(f,-.5)*32}
function vc(x){return x.s==="Moving away"?"away":x.c==="toward"?"to":"hold"}
function track(l,full,v){
  if(!l)return '<div class="trk"><span class="base none"></span></div>';
  var n=X(l.p), k=(v||(l.p<0?"away":"to")), kc=k==="away"?" bk":k==="hold"?" ink":"";
  return '<div class="trk"><span class="base"></span><span class="s"></span><span class="t"></span>'+
   (l.p>0?'<span class="cov" style="left:16%;width:'+(n-16)+'%"></span>':'')+
   (l.p<0?'<span class="lost" style="left:'+n+'%;width:'+(16-n)+'%"></span>':'')+
   (l.pace!=null?'<span class="pace" style="left:'+X(l.pace)+'%"></span>':'')+
   '<span class="now'+kc+'" style="left:'+n+'%"></span>'+
   '<span class="nv'+kc+'" style="left:'+Math.max(n,13)+'%">Now '+esc(l.now)+'</span></div>'+
   '<div class="ends"><span>Start <b>'+esc(l.s)+'</b></span><span>'+(l.as?'Our assumption':'Target')+' <b>'+esc(l.g)+'</b></span></div>';
}
function verdict(x){return '<span class="pct v '+vc(x)+'">'+esc(x.s)+'</span>'}
function pct(l){return !l?'<span class="pct" style="color:var(--light)">No lead measure yet</span>':l.p<0?'<span class="pct">Moved away</span>':'<span class="pct to">'+Math.round(l.p*100)+'% of the way</span>'}
function protList(x){return '<ul class="prot">'+x.prot.map(function(p){return '<li><i class="'+(p[0]?'on':'off')+'"></i><span>'+esc(p[1])+'</span><em>'+esc(p[2])+'</em></li>'}).join("")+'</ul>'}
var PSUM="Protections are law in a few places. None is law everywhere.";
function figRow(x,full){
  var l=x.lead, n=x.m.length;
  if(x.prot){
    if(full)return '<div class="frow"><div class="top"><h3 class="fh">'+esc(x.t)+'</h3></div><p class="fdef">'+esc(x.def)+'</p><p class="read">Six values stand behind this theme.</p><ul class="vals">'+VALS.map(function(v){return '<li><span><strong>'+v[0]+'</strong>'+v[1]+'</span></li>'}).join("")+'</ul><p class="dev"><b>Scoreboard under construction</b> These values are thinly protected in practice. The rules that exist are listed below, under “Innovations we are tracking”.</p></div>';
    return '<a class="frow c pr" href="'+U(x.k)+'"><h3 class="fh">'+esc(x.t)+'</h3><span class="pct">Protections</span><p class="fdef">'+esc(x.def)+'</p><div class="ft">'+protList(x)+'</div><p class="cap">'+PSUM+' <span>See AI\'s impact →</span></p></a>';
  }
  if(full)return '<div class="frow"><div class="top"><h3 class="fh">'+esc(x.t)+'</h3>'+pct(l)+'</div><p style="margin:6px 0 0"><span class="st left '+x.c+'">'+esc(x.s)+'</span></p><p class="fdef">'+esc(x.def)+'</p>'+
   '<p class="meas">'+(l?(n>1?'Lead measure, one of '+n+' we follow: ':'Lead measure: ')+esc(l.m):'The commitments set a direction here, with few numbers.')+'</p>'+track(l,true,vc(x))+
   (l?'<p class="read">'+esc(l.r)+'</p><p class="fsrc">'+esc(l.src)+'</p>':'')+'</div>';
  return '<a class="frow c" href="'+U(x.k)+'"><h3 class="fh">'+esc(x.t)+'</h3>'+(l?verdict(x):pct(l))+'<p class="fdef">'+esc(x.def)+'</p>'+
   '<div class="ft">'+track(l,false,l?vc(x):null)+'</div><p class="cap">'+(l?esc(l.m)+'.':'The commitments set a direction here, with few numbers. No lead measure chosen yet.')+
   ' <span>'+(l&&n>1?'One of '+n+' measures we follow':plural(n,'measure')+' we follow')+' →</span></p></a>';
}
var KNOW='<span><i class="k-now"></i>Where we are</span><span><i class="k-pace"></i>Where we should be by now</span>', KPROT='<span><i class="k-on"></i>Law in at least one place</span><span><i class="k-off"></i>No binding rule</span>';
var KEY='<div class="fkey">'+KNOW+'</div>';
// Cover: the framework, names and definitions only.
if($("fig-cover"))(function(){
  // The framework as one figure: seven equal circles that touch, held by a ring.
  var P=TK["institutions"], A=TK["governing-ai"], G=T.filter(function(x){return x!==P&&x!==A}), cx=300, r=84;
  var svg='<svg viewBox="0 0 600 600" role="img" aria-label="The framework: the person at the center, six goals touching it, inside the ring of safe and governed AI, which comes first."><defs><path id="fwarc" d="M 21 300 A 279 279 0 0 0 579 300"/></defs>'+
    '<a href="'+U(A.k)+'"><circle cx="300" cy="300" r="292" fill="#fff" stroke="#111" stroke-width="2.25"/><text class="rn"><textPath href="#fwarc" startOffset="50%" text-anchor="middle">'+esc(A.t)+'</textPath></text></a>'+
    '<circle cx="300" cy="300" r="253" fill="#fff" stroke="#111" stroke-width="1.25"/>';
  G.forEach(function(x,i){var an=(-90+60*i)*Math.PI/180, X=(cx+2*r*Math.cos(an)).toFixed(1), Y=cx+2*r*Math.sin(an), w=x.t.split(" ");
    svg+='<a href="'+U(x.k)+'"><circle cx="'+X+'" cy="'+Y.toFixed(1)+'" r="'+r+'" fill="#fff" stroke="#111" stroke-width="1.25"/>'+
      (w.length===1?'<text x="'+X+'" y="'+(Y+9).toFixed(1)+'" class="gn">'+esc(x.t)+'</text>':'<text x="'+X+'" y="'+(Y-6).toFixed(1)+'" class="gn">'+esc(w[0])+'</text><text x="'+X+'" y="'+(Y+24).toFixed(1)+'" class="gn">'+esc(w.slice(1).join(" "))+'</text>')+'</a>';});
  svg+='<a href="'+U(P.k)+'"><circle cx="300" cy="300" r="'+r+'" fill="#1F3A93"/>'+["Dignity,","rights and","institutions"].map(function(t,j){return '<text x="300" y="'+(279+j*28)+'" class="cn">'+t+'</text>'}).join("")+'</a></svg>';
  var li=function(x){return '<p><a href="'+U(x.k)+'"><b>'+esc(x.t)+'.</b></a> '+esc(x.def)+'</p>'};
  $("fig-cover").innerHTML=svg+'<div class="leg"><div><h4>'+GLAB["governing-ai"]+'</h4>'+li(A).replace('</p>',' Nothing inside it holds without this.</p>')+'</div><div><h4>'+GLAB.institutions+'</h4>'+li(P)+'</div><div><h4>'+GLAB.ecology+'</h4>'+G.map(li).join("")+'</div></div>';
})();
// Scoreboard
if($("sb-goals"))(function(){var W=["none","one","two","three","four","five","six","seven","eight"];
  var G=T.filter(function(x){return x.lead&&x.k!=="governing-ai"&&x.k!=="institutions"}), on=G.filter(function(x){return x.lead.pace!=null&&x.lead.p>=x.lead.pace}).length, AI=TK["governing-ai"], P=TK["institutions"];
  $("finding").textContent="The condition comes first, and it is "+(AI.lead.p>=1?"met.":"not met: no leading AI company earns a good grade for safety.")+" For the average person, rights and freedoms have "+(P.lead.p<0?"declined since 2015.":"improved since 2015.")+" Of the "+W[G.length]+" world goals we track, "+W[on]+(on===1?" is":on?" are":" is")+" on pace.";
  $("sb-key").innerHTML=KNOW;$("sb-goals").innerHTML=G.map(function(x){return figRow(x,false)}).join("");
  $("sb-ai").innerHTML=figRow(AI,false);
  $("sb-person").innerHTML='<div class="frow sbp"><h3 class="fh"><a href="'+U("institutions")+'" style="text-decoration:none">'+esc(P.t)+'</a></h3><p class="fdef">'+esc(P.def)+'</p>'+
   '<details class="allm"><summary>Six values stand behind this theme</summary><ul class="vals">'+VALS.map(function(v){return '<li><span><strong>'+v[0]+'</strong>'+v[1]+'</span></li>'}).join("")+'</ul></details>'+
   '<p class="meas">'+verdict(P)+' &nbsp; Lead measure: '+esc(P.lead.m)+'</p><div class="ft">'+track(P.lead,false,vc(P))+'</div><p class="cap"><a href="'+U("institutions")+'">See the theme →</a></p></div>';
})();

// Themes page: one page, filtered.
var VF=null, cur=null, f1="all", f2="all", sort2="moved", n1=5, n2=5;
function evRow(e){
  var th=e[4].map(function(k){return '<a href="'+U(k)+'">'+esc(TK[k].t)+'</a>'}).join(", ");
  var src=e[7]?(e[8]?'<span class="rep">'+esc(e[8])+'</span> ':'')+'<a href="'+e[7]+'">'+esc(e[6])+" ↗"+'</a>':esc(e[6])+' <span class="quiet">· link to add</span>';
  return '<li class="'+e[2]+'"><span class="d">'+esc(e[1])+'</span><span class="b"><span class="kind '+e[2]+'">'+({harm:"Harm",advance:"Advance",noeffect:"No effect found"}[e[2]])+'</span>'+esc(e[3])+
   '<button type="button" class="tagl vt" data-vf="'+esc(e[5])+'">'+({harm:"Works against",advance:"Supports",noeffect:"Tested for"}[e[2]])+': '+esc(e[5])+'</button></span><span class="th">'+th+'</span><span class="sr">'+src+'</span></li>';
}
function stage(n){var s='<span class="pips" aria-hidden="true">';for(var i=0;i<5;i++)s+='<i class="'+(i<=n?'f':'')+'"></i>';return s+'</span>'+STAGES[n]}
function inRow(r){
  var link=r[9]?'<a href="'+r[9]+'">'+"Read it ↗"+'</a>':'<span class="quiet">Link to add</span>';
  return '<li><span class="b"><strong>'+esc(r[0])+(r[11]?' <span class="cm" title="Commons candidate">C</span>':'')+'</strong><span class="off">'+esc(r[1])+'</span>'+
   (r[2]==="Policy"?'<button type="button" class="tagl vt" data-vf="'+esc(r[3])+'">Protects: '+esc(r[3])+'</button>':'<span class="tagl">Aims to: '+esc(r[3])+'</span>')+(r[10]?'<span class="tagl">Answers: '+esc(r[10])+'</span>':'')+'</span>'+
   '<span class="ty"><span class="code '+(r[2]==="Policy"?"pol":"bld")+'">'+r[2]+'</span></span><span class="wh">'+esc(r[4])+'</span>'+
   '<span class="stg">'+stage(r[5])+'<small>'+(r[6]==="To add"?"Date to add":"Moved "+esc(r[6]))+'</small></span><span class="sr">'+link+'</span></li>';
}
function seg(id,opts,val){return '<div class="seg" role="group">'+opts.map(function(o){return '<button type="button" data-set="'+id+'" data-val="'+o[0]+'"'+(o[0]===val?' aria-pressed="true"':'')+'>'+o[1]+'</button>'}).join("")+'</div>'}
function renderThemes(){
  var k=cur?cur.k:null;
  var ev=E.filter(function(e){return inT(e[4],k)&&(!VF||e[5]===VF)}), inn=N.filter(function(r){return inT(r[8],k)&&(!VF||(r[2]==="Policy"&&r[3]===VF))});
  $("vf").innerHTML=VF?'<span>Showing one value across '+(k?"this theme":"all themes")+':</span><button type="button" class="vchip" data-vf="">'+esc(VF)+' ×</button>':"";
  $("chips").innerHTML='<a href="'+U("themes")+'"'+(!k?' aria-current="true"':'')+'>All</a>'+T.map(function(x){return '<a href="'+U(x.k)+'"'+(k===x.k?' aria-current="true"':'')+'>'+esc(x.t)+'</a>'}).join("");
  var H=ev.filter(function(e){return e[2]==="harm"}).length, A=ev.length-H;
  $("thead").innerHTML=cur?
    '<div class="fig one">'+(cur.prot?'':KEY)+figRow(cur,true)+'</div><details class="allm"'+(cur.prot?' hidden':'')+'><summary>'+(cur.m.length>1?'All '+plural(cur.m.length,"measure"):'The measure')+' for this theme</summary><div class="scroll"><table class="t"><tr><th>Measure</th><th>Target</th><th>Latest reading</th></tr>'+
     cur.m.map(function(m){return '<tr><td>'+esc(m[0])+'</td><td>'+esc(m[1])+'</td><td class="m"'+(m[2]==="Reading to add"?' style="color:var(--light)"':'')+'>'+esc(m[2])+'</td></tr>'}).join("")+'</table></div>'+
     (cur.full?'<p class="more">The commitment tracks many more. <a href="'+cur.full+'">See the full official set ↗</a></p>':'<p class="more">No official set of measures exists for this theme.</p>')+'<p class="more"><a href="'+U("measures")+'?first='+cur.k+'">See all measures across the eight themes →</a></p>'+'</details>'
    :'<p class="lede">Choose a theme to see where it stands.</p>';
  var e1=ev.filter(function(e){return f1==="all"||e[2]===f1}).sort(function(a,b){return a[0]<b[0]?1:-1});
  $("l1c").innerHTML=seg("f1",[["all","All"],["harm","Harms"],["advance","Advances"],["noeffect","No effect"]],f1);
  $("l1").innerHTML=e1.length?e1.slice(0,n1).map(evRow).join(""):'<li class="none">'+(VF?'Nothing on file for this value here.':'In preparation.')+'</li>';
  $("l1m").hidden=e1.length<=n1; $("l1n").textContent=e1.length?"Showing "+Math.min(n1,e1.length)+" of "+e1.length:"";
  var P=inn.filter(function(r){return r[2]==="Policy"}).length;
  var i2=inn.filter(function(r){return f2==="all"||r[2]===f2}).sort(function(a,b){return sort2==="stage"?(b[5]-a[5])||(a[7]<b[7]?1:-1):(a[7]<b[7]?1:-1)});
  $("l2c").innerHTML=seg("f2",[["all","All"],["Policy","Policy"],["Build","Build"]],f2)+seg("sort2",[["moved","Recently moved"],["stage","By stage"]],sort2);
  $("l2").innerHTML=i2.length?i2.slice(0,n2).map(inRow).join(""):'<li class="none">'+(VF?'Nothing on file for this value here.':'In preparation.')+'</li>';
  $("l2m").hidden=i2.length<=n2; $("l2n").textContent=i2.length?"Showing "+Math.min(n2,i2.length)+" of "+i2.length:"";
}
if($("chips"))document.querySelector("main").addEventListener("click",function(e){
  var b=e.target.closest("button"); if(!b)return;
  if(b.dataset.vf!==undefined){VF=b.dataset.vf||null;n1=5;n2=5}
  else if(b.dataset.set==="f1"){f1=b.dataset.val;n1=5}
  else if(b.dataset.set==="f2"){f2=b.dataset.val;n2=5}
  else if(b.dataset.set==="sort2"){sort2=b.dataset.val}
  else if(b.id==="l1m"){n1+=10}
  else if(b.id==="l2m"){n2+=10}
  else return;
  renderThemes();
});

// Scoreboard and method tables
function chg(v){var w={better:"Better",worse:"Worse"}[v[1]]||"";return esc(v[0])+(w?'<span class="chg '+v[1]+'">'+w+'</span>':'')}
var MF=new URLSearchParams(location.search).get("first");
function renderMeasures(){
  var order=T.slice(); if(MF&&TK[MF]){order=[TK[MF]].concat(T.filter(function(x){return x.k!==MF}))}
  var q=function(v){return v[1]===""||v[1]==="nc"?' style="color:var(--light)"':''};
  $("sbt").innerHTML='<tr class="hd"><th>Measure</th><th>Target</th><th>Latest</th><th>vs last reading</th><th>vs five years ago</th><th>Pace needed</th></tr>'+order.map(function(x){
    return '<tr class="grp"><td colspan="6"><a href="'+U(x.k)+'">'+esc(x.t)+'</a>'+(x.prot?'<span class="st left">Scoreboard under construction</span>':'<span class="st left '+x.c+'">'+esc(x.s)+'</span>')+'</td></tr>'+x.m.map(function(m,i){
      var lead=x.lead&&i===0, last=x.sb.last, five=x.sb.five;
      return '<tr><td>'+esc(m[0])+(lead?' <span class="leadm">Lead measure</span>':'')+'</td><td data-l="Target">'+esc(m[1])+'</td>'+(!lead?'<td class="m" data-l="Latest" colspan="4">'+esc(m[2])+'</td></tr>':'<td class="m" data-l="Latest">'+esc(m[2])+'</td><td class="m" data-l="Last reading"'+q(last)+'>'+chg(last)+'</td><td class="m" data-l="Five years ago"'+q(five)+'>'+chg(five)+'</td><td class="m" data-l="Pace needed">'+esc(x.sb.pace)+'</td></tr>')}).join("")+
      '<tr class="off"><td colspan="6">'+(x.full?'<a href="'+x.full+'">The full official set for this commitment ↗</a>':'No official set of measures exists for this theme.')+'</td></tr>';
  }).join("");
}
if($("vmap"))$("vmap").innerHTML=T.map(function(x){return '<tr><td><a href="'+U(x.k)+'">'+esc(x.t)+'</a></td><td>'+esc(x.v)+'</td></tr>'}).join("");

var B=[["Canals, 1836–41",0.66],["Railroads, 1870–90",2.24],["Electrification, 1905–25",0.50],["Highways, 1956–73",1.13],["Telecom and fiber, 1996–2003",1.10],["AI, 2026 estimate",1.90,1],["AI, projected 2025–32",3.22,2]];
var x0=230,w=440,g="";
B.forEach(function(b,i){var y=14+i*38,len=b[1]/3.6*w,ai=b[2];
  g+='<text x="'+(x0-12)+'" y="'+(y+14)+'" text-anchor="end"'+(ai?' font-weight="600"':'')+'>'+b[0]+'</text><rect x="'+x0+'" y="'+(ai===2?y+.75:y)+'" width="'+len+'" height="'+(ai===2?18.5:20)+'" fill="'+(ai===1?'#111':ai===2?'#fff':'#B5B5B5')+'"'+(ai===2?' stroke="#111" stroke-width="1.5" stroke-dasharray="4 3"':'')+'/><text x="'+(x0+len+8)+'" y="'+(y+14)+'" font-family="IBM Plex Mono, monospace"'+(ai?' font-weight="600"':'')+'>'+(ai===2?'3.2%':b[1].toFixed(2)+'%')+'</text>';});
g+='<line x1="'+x0+'" y1="8" x2="'+x0+'" y2="280" stroke="#111" stroke-width="1"/>';
if($("bars")){
  if(window.innerWidth<700){ // phone: label above each bar, readable at 1:1
    var sv=$("bars").closest("svg")||$("bars"), W=340, g2="";
    B.forEach(function(b,i){var y=8+i*50,len=b[1]/3.6*(W-64),ai=b[2];
      g2+='<text x="0" y="'+(y+13)+'" font-size="14"'+(ai?' font-weight="600"':'')+'>'+b[0]+'</text><rect x="0" y="'+(y+20)+'" width="'+len+'" height="16" fill="'+(ai===1?'#111':ai===2?'#fff':'#B5B5B5')+'"'+(ai===2?' stroke="#111" stroke-width="1.5" stroke-dasharray="4 3"':'')+'/><text x="'+(len+8)+'" y="'+(y+33)+'" font-size="14" font-family="IBM Plex Mono, monospace"'+(ai?' font-weight="600"':'')+'>'+(ai===2?'3.2%':b[1].toFixed(2)+'%')+'</text>';});
    sv.setAttribute("viewBox","0 0 "+W+" 356"); $("bars").innerHTML=g2;
  } else $("bars").innerHTML=g;
}

// Page start-up
if($("mcount"))$("mcount").textContent=T.reduce(function(s,x){return s+x.m.length},0);
if($("sbt"))renderMeasures();
if($("chips")){cur=THEME?TK[THEME]:null;renderThemes()}
document.querySelectorAll("header nav a").forEach(function(a){
  if(a.dataset.nav.split(" ").indexOf(PAGE)>=0)a.setAttribute("aria-current","page");});

document.addEventListener("keydown",function(e){if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches("span.n")){e.preventDefault();e.target.click()}});
document.addEventListener("click",function(e){
  var n=e.target.closest(".n");
  if(n){e.preventDefault();$("srctext").textContent=n.dataset.src;$("src").classList.add("on")}
  else if(e.target.id==="srcclose"){$("src").classList.remove("on")}
});

