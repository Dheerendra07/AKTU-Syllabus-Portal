import { subjects, papers, yearPages, documents } from "./app-data.js";

const root = document.getElementById("app");
let pathname = decodeURI(window.location.pathname || "/");
let query = new URLSearchParams(window.location.search);
const yearNames = {"1":"First year","2":"Second year","3":"Third year","4":"Fourth year"};
const codes = {
  "Engineering Physics":"BAS101",
  "Mathematics-I":"BAS103",
  "Engineering Mathematics-I":"BAS103",
  "Fundamentals of Electrical Engineering":"BEE101",
  "Programming for Problem Solving":"BCS101",
  "Environment & Soft Skills":"BAS104 / BAS105",
  "Artificial Intelligence":"BCS701"
};
const icons = {
  campus:'<path d="M3 20h18M5 20V9l7-5 7 5v11M9 20v-6h6v6M8 10h.01M16 10h.01"/>',
  home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h8"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  file:'<path d="M6 2.8h8l4 4V21H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  person:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.2 3.2-6.5 8-6.5s7.4 2.3 8 6.5"/>',
  search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
  right:'<path d="M4 12h15M13 5l7 7-7 7"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',
  bookmark:'<path d="M6 3.5h12V21l-6-4-6 4z"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/>',
  external:'<path d="M13 5h6v6M19 5l-9 9"/><path d="M18 13v6H5V6h6"/>',
  pdf:'<path d="M6 2.8h8l4 4V21H6z"/><path d="M14 3v5h5M8.5 15h7M8.5 12h4"/>',
  atom:'<circle cx="12" cy="12" r="2.3"/><ellipse cx="12" cy="12" rx="9" ry="4.2"/><ellipse cx="12" cy="12" rx="9" ry="4.2" transform="rotate(60 12 12)"/>',
  flask:'<path d="M9 3h6M10 3v6l-5.5 9.3A2.5 2.5 0 0 0 6.7 22h10.6a2.5 2.5 0 0 0 2.2-3.7L14 9V3"/><path d="M7.5 16h9"/>',
  brain:'<path d="M12 4a3 3 0 0 0-5.8 1.1A3.4 3.4 0 0 0 4 11a3.2 3.2 0 0 0 1.3 5.8A3.3 3.3 0 0 0 12 19z"/><path d="M12 4a3 3 0 0 1 5.8 1.1A3.4 3.4 0 0 1 20 11a3.2 3.2 0 0 1-1.3 5.8A3.3 3.3 0 0 1 12 19M12 4v16M7.5 9H10M14 13h2.5"/>',
  bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-7z"/>',
  bookOpen:'<path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H12v17H5.5A2.5 2.5 0 0 0 3 22.5z"/><path d="M21 5.5A2.5 2.5 0 0 0 18.5 3H12v17h6.5a2.5 2.5 0 0 1 2.5 2.5z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  shield:'<path d="M12 3 20 6v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6z"/><path d="m8.5 12 2.2 2.2 4.8-5"/>',
  logout:'<path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  headphones:'<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M3 13h3v7H5a2 2 0 0 1-2-2zM18 13h3v5a2 2 0 0 1-2 2h-1z"/><path d="M18 20c-.5 1.2-1.8 2-3.5 2H12"/>',
  phone:'<path d="M7 3.8h3l1.5 4-2 2c1 2 2.6 3.6 4.7 4.7l2-2 4 1.5v3c0 1.3-1.1 2.2-2.4 2.1C10.7 18.4 5.6 13.3 4.9 6.2 4.8 4.9 5.7 3.8 7 3.8Z"/>',
  mapPin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.4"/>',
  send:'<path d="m21 3-7.2 18-3.5-7.3L3 10.2 21 3Z"/><path d="M10.3 13.7 21 3"/>',
  signal:'<path d="M4 20v-4M9 20v-7M14 20V9M19 20V4"/>',
  wifi:'<path d="M3 9a14 14 0 0 1 18 0M6 12a9 9 0 0 1 12 0M9.5 15.5a4 4 0 0 1 5 0M12 19h.01"/>'
};
function icon(name,cls){
  return '<svg class="'+(cls||'')+'" aria-hidden="true" viewBox="0 0 24 24">'+(icons[name]||icons.book)+'</svg>';
}
function esc(value){
  return String(value==null?"":value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
function seal(size){
  return '<span class="seal" aria-hidden="true"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="24" cy="24" r="16" fill="none" stroke="currentColor" stroke-width=".8"/><path d="M24 10v8m-5 16h10M16 34h16M19 29l5-9 5 9M17 25h14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 18c2-2 6-2 8 0M21 37h6" fill="none" stroke="currentColor" stroke-width="1"/></svg></span>';
}
function subjectIcon(item){
  const t=(item.category||"").toLowerCase();
  if(item.name.toLowerCase().includes("artificial")) return "brain";
  if(item.name.toLowerCase().includes("math")) return "grid";
  if(item.name.toLowerCase().includes("physics")) return "atom";
  if(item.name.toLowerCase().includes("chemistry")) return "flask";
  if(t.includes("program")) return "bolt";
  if(t.includes("lab")) return "flask";
  if(t.includes("elective")) return "grid";
  return "book";
}
function legacy_header(active){
  const links=[
    ["index.html","Home","home"],
    ["syllabus.html","Syllabus","book"],
    ["subjects.html","Subjects","grid"],
    ["pyqs.html","PYQs","file"],
    ["subjects.html","Subjects","grid"]
  ];
  return '<header class="app-header"><div class="container header-inner">'+
    '<a class="brand" href="/index.html">'+
    '<span class="brand-mark">'+icon("campus")+'</span><span class="brand-copy"><strong>AKTU Syllabus Portal</strong><small>LEARN · PREPARE · EXCEL</small></span></a>'+
    '<nav class="desktop-nav" aria-label="Main navigation">'+links.map(l=>'<a class="'+(active===l[0]?'active':'')+'" href="/'+l[0]+'">'+l[1]+'</a>').join("")+'</nav>'+
    '<div class="header-actions"><a class="btn secondary" href="/contact/contact.html">Help & support</a><a class="btn" id="headerAccount" href="/login.html">'+icon("person")+' Sign in</a></div>'+
    '</div></header>';
}
function legacy_bottomNav(active){
  const items=[
    ["index.html","Home","home"],
    ["syllabus.html","Syllabus","book"],
    ["pyqs.html","PYQs","file"],
    ["saved.html","My Desk","bookmark"],
    ["login.html","Account","person"]
  ];
  return '<div class="tabbar-wrap"><nav class="tabbar" aria-label="Main navigation">'+items.map(item=>
    '<a class="tab '+((active===item[0]||(item[0]==="login.html"&&active==="saved.html"))?'active':'')+'" href="/'+item[0]+'">'+icon(item[2])+'<span>'+item[1]+'</span></a>'
  ).join("")+'</nav></div>';
}
function legacy_layout(content,active,wide){
  root.innerHTML=header(active)+'<main class="page '+(wide?'wide':'')+'">'+content+'</main>'+ '<footer class="app-footer"><span>AKTU Syllabus Portal · Independent student resource index</span><span><a href="/contact/contact.html">Help &amp; support</a><a href="https://aktu.ac.in" target="_blank" rel="noopener noreferrer">AKTU official website ↗</a></span></footer>'+bottomNav(active);
  bindCommon();
}
function yearByPath(path){
  const file=path.split("/").pop();
  const page=yearPages.find(y=>y.semesters.includes(file));
  if(page) return page;
  if(path.includes("first-year")) return yearPages[0];
  if(path.includes("second-year")) return yearPages[1];
  if(path.includes("third-year")) return yearPages[2];
  if(path.includes("fourth-year")) return yearPages[3];
  return null;
}
function subjectCard(item){
  return '<a class="subject-tile" href="/'+esc(item.path)+'" data-search="'+esc((item.name+" "+item.category+" "+(item.code||"")).toLowerCase())+'">'+
    '<span class="subject-tile-top"><span class="subject-symbol">'+icon(subjectIcon(item))+'</span><span class="go">'+icon("right")+'</span></span>'+
    '<span><strong>'+esc(item.name)+'</strong><small>'+(item.code?esc(item.code)+" · ":"")+esc(item.category||"Academic reference")+'</small></span></a>';
}
function yearCard(y){
  return '<a class="year-card" href="/years/'+["first","second","third","fourth"][Number(y.year)-1]+'-year.html">'+
    '<span class="year-icon">'+icon("calendar")+'</span><span><strong>'+esc(y.name)+'</strong><small>Session '+esc(y.session)+' · Semesters '+esc(y.semLabel)+'</small></span>'+
    '<span class="chevron">'+icon("right")+'</span></a>';
}
function legacy_sectionTitle(title,subtitle,href,label){
  return '<div class="section-heading"><div><h2>'+title+'</h2>'+(subtitle?'<p>'+subtitle+'</p>':'')+'</div>'+(href?'<a class="section-link" href="'+href+'">'+(label||"View all")+' '+icon("right")+'</a>':'')+'</div>';
}
function legacy_home(){
  const featured=subjects.filter(s=>["Artificial Intelligence","Cloud Computing","Engineering Mathematics-I","Engineering Physics","Engineering Chemistry","Fundamentals of Electrical Engineering"].includes(s.name));
  const campus="/assets/aktu-campus-hero.png";
  let body='<div class="home-page">'+
    '<section class="home-hero">'+
      '<img class="home-hero-image" src="'+campus+'" alt="AKTU main campus building in Lucknow" fetchpriority="high">'+
      '<div class="hero-copy"><div class="hero-logo-line">'+seal()+'<span><strong>AKTU Syllabus Portal</strong><small>YOUR ACADEMIC COMPANION</small></span></div>'+
      '<div class="eyebrow">DR. A.P.J. ABDUL KALAM TECHNICAL UNIVERSITY</div>'+
      '<h1>Learn. Prepare.<br><em>Excel.</em></h1>'+
      '<p>Your academic space for syllabus references, subject materials and previous-year question papers.</p>'+
      '<div class="hero-actions"><a class="btn" href="/syllabus.html">Explore syllabus '+icon("right")+'</a><a class="btn secondary" href="/pyqs.html">Browse PYQs</a></div></div>'+
      '<span class="photo-credit">AKTU campus</span>'+
    '</section>'+
    '<section class="quick-actions">'+
      '<a class="quick-action" href="/syllabus.html"><span class="quick-icon">'+icon("book")+'</span><span><strong>Syllabus</strong><small>Browse by year</small></span></a>'+
      '<a class="quick-action" href="/pyqs.html"><span class="quick-icon">'+icon("file")+'</span><span><strong>PYQs</strong><small>Question papers</small></span></a>'+
      '<a class="quick-action" href="/subjects.html"><span class="quick-icon">'+icon("grid")+'</span><span><strong>Subjects</strong><small>Study material</small></span></a>'+
      '<a class="quick-action" href="/saved.html"><span class="quick-icon">'+icon("bookmark")+'</span><span><strong>My Desk</strong><small>Saved references</small></span></a>'+
    '</section>'+
    '<div class="home-content"><section>'+sectionTitle("Choose your academic year","Open the source document listed for your programme.")+
      '<div class="year-list stagger">'+yearPages.map(yearCard).join("")+'</div></section>'+
      '<aside class="spotlight-card"><span class="kicker">STUDY SPACE / 01</span><h3>Keep your semester organised.</h3><p>Save syllabus references, revisit recent documents and keep a local revision list in My Study Desk.</p><a class="btn" href="/saved.html">Open My Desk '+icon("right")+'</a>'+
      '<svg class="art-stack" viewBox="0 0 160 130" aria-hidden="true"><path d="M18 91 83 58l59 27-63 37z" fill="#f7c9d1" opacity=".9"/><path d="m18 78 65-33 59 27-63 37z" fill="#fff0f2"/><path d="m18 65 65-33 59 27-63 37z" fill="#d98b9b"/><path d="m30 64 53-27 47 22-52 27z" fill="#6e1b37"/><path d="m30 51 53-27 47 22-52 27z" fill="#f2c1cc"/><path d="m45 40 38-19 30 15-37 19z" fill="#fff0f2"/></svg></aside></div>'+
    sectionTitle("Explore subjects","Project-maintained subject pages and available study files.","/subjects.html","All subjects")+
    '<div class="subject-grid stagger">'+featured.map(subjectCard).join("")+'</div>'+
    sectionTitle("Previous-year papers","37 paper records across the available sessions.","/pyqs.html","Open PYQ library")+
    '<div class="document-card"><div><h3>Practice with available AKTU papers</h3><p>Browse by session and subject. Each paper opens the existing PDF from this portal.</p><div class="document-meta"><span class="badge">2023–24 to 2025–26</span><span class="badge">37 PDF records</span></div></div><a class="btn" href="/pyqs.html">Browse papers '+icon("right")+'</a></div>'+
    '</div>';
  layout(body,"index.html",true);
}
function legacy_syllabusPage(){
  const docs=documents.map(d=>'<article class="document-card"><div><h3>'+esc(d.title)+'</h3><p>'+esc(d.coverage)+'</p><div class="document-meta"><span class="badge">'+esc(d.level)+'</span><span class="badge">Session '+esc(d.session)+'</span><span class="badge">Semesters '+esc(d.semesters)+'</span></div><p>'+esc(d.sourceNote)+'</p></div><div class="document-actions"><a class="btn" href="/document.html?id='+encodeURIComponent(d.id)+'">View document '+icon("right")+'</a></div></article>').join("");
  layout('<div class="page-head"><div><span class="kicker">ACADEMIC LIBRARY</span><h1>Syllabus</h1><p>Choose your academic year, then open the syllabus source currently listed for that year and branch coverage.</p></div></div>'+
    '<div class="feature-banner"><div class="banner-copy"><span class="kicker">B.TECH CURRICULUM</span><h2>Find the right syllabus for your batch.</h2><p>Check the effective session and branch coverage before using a source document.</p></div></div>'+
    sectionTitle("Academic years","Four source documents are currently listed.")+
    '<div class="year-list stagger">'+yearPages.map(yearCard).join("")+'</div>'+
    sectionTitle("Source document register","All sources remain external and are identified with their host.")+
    '<div class="stack">'+docs+'</div>'+
    '<div class="reader-note">'+icon("shield")+' The portal organises access to AKTU-branded source documents. It does not issue university documents or claim to be the official university website.</div>',"syllabus.html",false);
}
function legacy_yearPage(){
  const y=yearPages.find(item=>pathname.includes(["first","second","third","fourth"][Number(item.year)-1]+"-year"))||yearPages[0];
  const doc=documents.find(d=>d.id===y.documentId);
  const semesterNames=y.semLabel.split(" – ");
  const urls=y.semesters.map(s=>"/semesters/"+s);
  const sems=semesterNames.map((name,i)=>'<a class="year-card" href="'+urls[i]+'"><span class="year-icon">'+icon("calendar")+'</span><span><strong>Semester '+name+'</strong><small>'+esc(y.name)+' · '+(i===0?"Odd":"Even")+' semester</small></span><span class="chevron">'+icon("right")+'</span></a>').join("");
  layout('<div class="page-head"><div><span class="kicker">ACADEMIC YEAR / '+("0"+y.year).slice(-2)+'</span><h1>'+esc(y.name)+'</h1><p>Semester structure and syllabus source for '+esc(y.name.toLowerCase())+'.</p></div></div>'+
    '<div class="feature-banner"><div class="banner-copy"><span class="kicker">EFFECTIVE SESSION</span><h2>'+esc(y.session)+'</h2><p>'+esc(doc?doc.coverage:"Syllabus source information is not available.")+'</p></div></div>'+
    sectionTitle("Choose semester","The semester links open the relevant year-level section.")+
    '<div class="year-list">'+sems+'</div>'+
    (doc?'<div class="document-card" style="margin-top:16px"><div><h3>'+esc(doc.title)+'</h3><p>'+esc(doc.sourceHost)+' · '+esc(doc.sourceType)+'</p></div><a class="btn" href="/document.html?id='+encodeURIComponent(doc.id)+'">Open syllabus '+icon("right")+'</a></div>':''),
    "syllabus.html",false);
}
function legacy_semesterPage(){
  const y=yearByPath(pathname);
  if(!y){layout('<div class="empty">Semester details are not available for this route.</div>',"syllabus.html",false);return;}
  const file=pathname.split("/").pop();
  const odd=file.includes("odd");
  const title=odd?"Odd semester":"Even semester";
  const semesterName={
    "1":"I","2":"III","3":"V","4":"VII"
  }[y.year];
  const actualSubjects=y.year==="4"&&odd?subjects.filter(s=>["Artificial Intelligence","Departmental Elective IV","Open Elective II"].includes(s.name)):[];
  layout('<div class="page-head"><div><span class="kicker">'+esc(y.name)+' / '+title.toUpperCase()+'</span><h1>Semester '+(odd?semesterName:({"1":"II","2":"IV","3":"VI","4":"VIII"}[y.year]))+'</h1><p>Source session '+esc(y.session)+'. The index only shows subject associations that are present in its current source pages.</p></div></div>'+
    (actualSubjects.length?sectionTitle("Subjects in the current page","These entries are carried over from the existing semester source.")+'<div class="subject-grid">'+actualSubjects.map(subjectCard).join("")+'</div>':
      '<div class="note-panel">The current portal does not publish a verified subject-by-subject breakdown for this semester. Open the year-level syllabus source to check its actual subjects and scheme.</div>')+
    '<div class="document-card" style="margin-top:17px"><div><h3>'+esc(y.name)+' syllabus source</h3><p>Session '+esc(y.session)+' · Semesters '+esc(y.semLabel)+'</p></div><a class="btn" href="/document.html?id='+encodeURIComponent(y.documentId)+'">Open PDF '+icon("right")+'</a></div>'+
    '<div style="margin-top:16px"><a class="section-link" href="/years/'+["first","second","third","fourth"][Number(y.year)-1]+'-year.html">'+icon("right")+' Back to '+esc(y.name)+'</a></div>',"syllabus.html",false);
}
function legacy_subjectDirectory(){
  const cards=subjects.map(subjectCard).join("");
  layout('<div class="page-head"><div><span class="kicker">SUBJECT DIRECTORY</span><h1>Subjects</h1><p>Explore the project-maintained subject pages. Course outlines and downloadable files are shown only where they exist in the current source.</p></div></div>'+
    '<div class="filter-row"><label class="search-box">'+icon("search")+'<input id="subjectSearch" type="search" placeholder="Search subjects or course codes" autocomplete="off"></label><span class="badge">19 subject pages</span></div>'+
    '<div id="subjectGrid" class="subject-grid stagger">'+cards+'</div><div id="subjectEmpty" class="empty" hidden>No subject pages match this search.</div>',"subjects.html",false);
}
function legacy_subjectDetail(){
  const item=subjects.find(s=>"/"+s.path===pathname);
  if(!item){layout('<div class="empty">Subject page not found.</div>',"subjects.html",false);return;}
  trackRecent({id:"subject:"+item.path,type:"subject",title:item.name,url:item.path,meta:item.category||"Subject reference"});
  const mats=(item.materials||[]).map(m=>'<div class="material-row"><span class="pdf-mark">'+icon("pdf")+'</span><span><strong>'+esc(m.title)+'</strong><small>PDF · Available in this portal</small></span><span class="row"><a class="paper-action" target="_blank" rel="noopener" href="/'+esc(m.path)+'">View '+icon("external")+'</a><a class="paper-action" download href="/'+esc(m.path)+'">Save '+icon("download")+'</a></span></div>').join("");
  const units=item.units&&item.units.length?'<div class="unit-list">'+item.units.map((u,i)=>'<div class="unit-item"><strong>Unit '+(i+1)+' · '+esc(u)+'</strong><small>Outline from the current subject page</small></div>').join("")+'</div>':'';
  const materialText=mats?'<div class="stack">'+mats+'</div>':'<div class="empty">No verified study-material PDF is currently available for this subject in the repository.</div>';
  layout('<div class="page-head"><div><span class="kicker">'+esc(item.category||"SUBJECT REFERENCE")+'</span><h1>'+esc(item.name)+'</h1><p>'+(item.code?'Course code '+esc(item.code)+' · ':'')+'AKTU subject reference from the current portal.</p></div><button class="btn secondary" data-save-id="subject:'+esc(item.path)+'" data-save-title="'+esc(item.name)+'" data-save-url="'+esc(item.path)+'" data-save-type="subject" data-save-meta="'+esc(item.category||"Subject reference")+'">'+icon("bookmark")+' Save to My Desk</button></div>'+
    '<div class="feature-banner"><div class="banner-copy"><span class="kicker">STUDY WORKSPACE</span><h2>'+esc(item.name)+'</h2><p>Keep the subject reference and its available materials together in one place.</p></div></div>'+
    (units?sectionTitle("Syllabus outline","Unit titles as listed on the current subject page.")+units:'')+
    sectionTitle("Study materials","Only files confirmed in the repository are shown here.")+materialText+
    (item.note?'<div class="note-panel" style="margin-top:14px">'+esc(item.note)+'</div>':'')+
    '<div style="margin-top:22px"><a class="section-link" href="/subjects.html">'+icon("right")+' All subjects</a></div>',"subjects.html",false);
}
function pyqLink(paper,year,subject){
  const code=codes[subject]||"";
  return "/semesters/pyqs-subject.html?year="+encodeURIComponent(year)+"&subject="+encodeURIComponent(subject)+"&code="+encodeURIComponent(code);
}
function legacy_pyqGroups(year){
  const filtered=papers.filter(p=>p.year===year);
  const names=[...new Set(filtered.map(p=>p.subject))];
  return names.map(name=>{
    const list=filtered.filter(p=>p.subject===name);
    const semesters=list.map(p=>p.semester).join(" / ");
    return '<a class="list-row" href="'+pyqLink(list[0],year,name)+'"><span class="list-icon">'+icon("bookOpen")+'</span><span><strong>'+esc(name)+'</strong><small>'+list.length+' paper file'+(list.length===1?"":"s")+' · '+esc(semesters)+'</small></span><span class="row-end">'+icon("right")+'</span></a>';
  }).join("");
}
function legacy_pyqPage(){
  const sessions=[...new Set(papers.map(p=>p.year))].sort().reverse();
  const selected=query.get("year")||sessions[0];
  const valid=sessions.includes(selected)?selected:sessions[0];
  layout('<div class="page-head"><div><span class="kicker">EXAM PREPARATION</span><h1>Previous-year papers</h1><p>Browse real paper files by the academic session recorded in the portal. A subject appears only when a matching paper exists.</p></div></div>'+
    '<div class="feature-banner"><div class="banner-copy"><span class="kicker">QUESTION PAPER LIBRARY</span><h2>Practice with past papers.</h2><p>Choose a session to discover the subjects and original PDF files available for it.</p></div></div>'+
    '<div class="spread" style="margin:22px 0 12px"><strong style="font-size:13px">Academic session</strong><span class="badge">'+papers.length+' PDF records</span></div>'+
    '<div class="year-switch">'+sessions.map(s=>'<button class="year-pill '+(s===valid?'active':'')+'" data-session="'+s+'">'+esc(s.replace("-","–"))+'</button>').join("")+'</div>'+
    '<div id="pyqSubjects" class="list stagger">'+pyqGroups(valid)+'</div>',"pyqs.html",false);
}
function legacy_pyqResultsPage(){
  const year=query.get("year")||"2025-2026";
  const valid=papers.some(p=>p.year===year)?year:[...new Set(papers.map(p=>p.year))].sort().reverse()[0];
  layout('<div class="page-head"><div><span class="kicker">QUESTION PAPER LIBRARY</span><h1>Subjects</h1><p>Available paper files for session '+esc(valid.replace("-","–"))+'.</p></div></div>'+
    '<div class="list stagger">'+pyqGroups(valid)+'</div><div style="margin-top:18px"><a class="section-link" href="/pyqs.html">'+icon("right")+' All sessions</a></div>',"pyqs.html",false);
}
function legacy_paperDetailPage(){
  const year=query.get("year")||"";
  const subject=query.get("subject")||"";
  const matches=papers.filter(p=>p.year===year&&p.subject===subject);
  if(!matches.length){
    layout('<div class="page-head"><div><span class="kicker">QUESTION PAPERS</span><h1>No papers found</h1><p>This subject has no listed paper for the selected session.</p></div></div><a class="btn" href="/pyqs.html">Back to PYQ library</a>',"pyqs.html",false);return;
  }
  layout('<div class="page-head"><div><span class="kicker">PAPER ARCHIVE / '+esc(year.replace("-","–"))+'</span><h1>'+esc(subject)+'</h1><p>'+(codes[subject]?"Course code "+esc(codes[subject])+" · ":"")+'Available original paper files.</p></div></div>'+
    '<div class="list stagger">'+matches.map((p,i)=>'<div class="list-row"><span class="list-icon paper-icon">'+icon("pdf")+'</span><span><strong>'+esc(subject)+' · Paper '+(i+1)+'</strong><small>'+esc(p.semester)+' semester · '+esc(p.examType)+' · '+esc(year.replace("-","–"))+'</small></span><span class="row"><a class="paper-action" href="/'+esc(p.pdf)+'" target="_blank" rel="noopener">View '+icon("external")+'</a><a class="paper-action" download href="/'+esc(p.pdf)+'">'+icon("download")+'</a></span></div>').join("")+'</div>'+
    '<div style="margin-top:20px"><a class="section-link" href="/pyqs-results.html?year='+encodeURIComponent(year)+'">'+icon("right")+' Back to '+esc(year.replace("-","–"))+'</a></div>',"pyqs.html",false);
}
function legacy_documentPage(){
  const d=documents.find(item=>item.id===query.get("id"));
  if(!d){layout('<div class="page-head"><div><span class="kicker">SYLLABUS DOCUMENT</span><h1>Document not found</h1><p>This reference is not in the current source register.</p></div></div><a class="btn" href="/syllabus.html">Back to syllabus</a>',"syllabus.html",false);return;}
  trackRecent({id:"document:"+d.id,type:"document",title:d.title,url:"document.html?id="+encodeURIComponent(d.id),meta:d.session.replace("-","–")+" · "+d.semesters});
  layout('<div class="page-head"><div><span class="kicker">SOURCE DOCUMENT / '+esc(d.sourceHost)+'</span><h1>'+esc(d.title)+'</h1><p>'+esc(d.coverage)+'</p></div><button class="btn secondary" data-save-id="document:'+esc(d.id)+'" data-save-title="'+esc(d.title)+'" data-save-url="document.html?id='+encodeURIComponent(d.id)+'" data-save-type="document" data-save-meta="'+esc(d.session+" · "+d.semesters)+'">'+icon("bookmark")+' Save</button></div>'+
    '<div class="document-meta"><span class="badge">Session '+esc(d.session.replace("-","–"))+'</span><span class="badge">Semesters '+esc(d.semesters)+'</span><span class="badge">'+esc(d.sourceType)+'</span></div>'+
    '<div class="reader-note">'+icon("shield")+' '+esc(d.sourceNote)+' Confirm the scheme with your college for your admission batch.</div>'+
    '<div class="spread" style="margin:18px 0 10px"><strong style="font-size:13px">Document preview</strong><a class="paper-action" href="'+esc(d.url)+'" target="_blank" rel="noopener">Open original '+icon("external")+'</a></div>'+
    '<iframe class="reader-frame" src="'+esc(d.url)+'#view=FitH" title="'+esc(d.title)+' PDF preview" loading="lazy"></iframe>',"syllabus.html",false);
}
function legacy_loginPage(){
  layout('<div class="page-head"><div><span class="kicker">YOUR PERSONAL SPACE</span><h1>Account</h1><p>Sign in to use account-based features. Public syllabus, subjects and question papers remain available without signing in.</p></div></div>'+
    '<div class="auth-layout"><section class="auth-visual">'+seal()+'<div><span class="kicker">AKTU / STUDENT ACCESS</span><h2>Your academic journey, in one place.</h2><p>Keep important references close and return to your study space whenever you need it.</p></div><span class="small" style="color:rgba(255,255,255,.68)">Learn · Prepare · Excel</span></section>'+
    '<section class="auth-panel"><div class="segmented"><button class="active" id="loginTab" type="button">Sign in</button><button id="signupTab" type="button">Create account</button></div>'+
    '<form class="auth-form" id="loginForm"><h2>Welcome back.</h2><p>Use the email address associated with your account.</p><label class="field">Email address<input class="input" id="loginEmail" type="email" autocomplete="email" required placeholder="you@example.com"></label><label class="field">Password<input class="input" id="loginPassword" type="password" autocomplete="current-password" required placeholder="Your password"></label><button class="btn full" type="submit">Sign in '+icon("right")+'</button></form>'+
    '<form class="auth-form" id="signupForm" hidden><h2>Create account.</h2><p>Use an email address you can access.</p><label class="field">Full name<input class="input" id="signupName" autocomplete="name" required minlength="2"></label><label class="field">Email address<input class="input" id="signupEmail" type="email" autocomplete="email" required></label><label class="field">Password<input class="input" id="signupPassword" type="password" autocomplete="new-password" required minlength="8"></label><label class="field">Confirm password<input class="input" id="confirmPassword" type="password" autocomplete="new-password" required></label><span class="field-hint">At least 8 characters, an uppercase letter, a number and one of @ # $ !.</span><button class="btn full" type="submit">Create account '+icon("right")+'</button></form>'+
    '<p class="auth-message" id="authMessage" role="status" aria-live="polite"></p><button type="button" class="btn ghost full" id="signOutBtn" hidden>Sign out '+icon("logout")+'</button>'+
    '</section></div>',"login.html",false);
  bindAuth();
}
function deskRead(){
  try{
    const s=JSON.parse(localStorage.getItem("aktu:study-desk:v1")||"{}");
    return {saved:Array.isArray(s.saved)?s.saved:[],recent:Array.isArray(s.recent)?s.recent:[],tasks:Array.isArray(s.tasks)?s.tasks:[],progress:s.progress&&typeof s.progress==="object"?s.progress:{}};
  }catch{return {saved:[],recent:[],tasks:[],progress:{}};}
}
function deskWrite(s){try{localStorage.setItem("aktu:study-desk:v1",JSON.stringify(s));return true;}catch{return false;}}
function deskItem(item,remove){
  return '<div class="desk-item"><span class="list-icon">'+icon(item.type==="document"?"file":"book")+'</span><span><strong>'+esc(item.title)+'</strong><small>'+esc(item.meta||"Academic reference")+'</small></span><span class="row">'+
    (remove?'<button class="icon-btn" data-remove-saved="'+esc(item.id)+'" aria-label="Remove saved reference">'+icon("close")+'</button>':'<a class="paper-action" href="/'+esc(item.url)+'">Open '+icon("right")+'</a>')+'</span></div>';
}
function legacy_savedPage(){
  const state=deskRead();
  const saved=state.saved.length?state.saved.map(i=>deskItem(i,true)).join(""):'<div class="empty">No saved references yet. Use the bookmark control on a subject or syllabus page.</div>';
  const recent=state.recent.length?state.recent.map(i=>deskItem(i,false)).join(""):'<div class="empty">Recently opened references will appear here.</div>';
  const tasks=state.tasks.length?state.tasks.map(t=>'<div class="task-item '+(t.done?"done":"")+'"><input type="checkbox" data-task-toggle="'+esc(t.id)+'" '+(t.done?"checked":"")+' aria-label="Mark task complete"><label>'+esc(t.title)+(t.date?'<small>Due '+esc(t.date)+'</small>':'')+'</label><button class="task-delete" data-task-delete="'+esc(t.id)+'" aria-label="Delete task">'+icon("close")+'</button></div>').join(""):'<div class="empty">Your revision list is clear. Add a topic you want to revisit.</div>';
  layout('<div class="page-head"><div><span class="kicker">PERSONAL WORKSPACE / THIS DEVICE</span><h1>My Study Desk</h1><p>Saved references, recent reading and revision tasks. This desk is stored locally in this browser.</p></div></div>'+
    '<div class="desk-grid"><section class="desk-section"><div class="spread"><strong>Saved references</strong><span class="badge">'+state.saved.length+' saved</span></div><div class="desk-items">'+saved+'</div></section>'+
    '<section class="desk-section"><div class="spread"><strong>Revision list</strong><span class="badge">'+state.tasks.filter(t=>!t.done).length+' remaining</span></div><form class="task-form" id="taskForm"><input class="input" id="taskTitle" maxlength="100" placeholder="e.g. Revise Unit 2" aria-label="Revision task" required><button class="btn" type="submit">Add</button></form><label class="field-hint" style="margin-top:8px">Optional due date<input class="input" id="taskDate" type="date"></label><div style="margin-top:13px">'+tasks+'</div></section></div>'+
    sectionTitle("Recently opened","Latest references from this browser.")+'<div class="desk-section"><div class="desk-items">'+recent+'</div></div>'+
    '<div class="reader-note">Saved items and revision tasks remain on this device. They are not synced to Firebase or shared between devices.</div>',"saved.html",false);
  bindDesk();
}
function legacy_contactPage(){
  layout('<div class="page-head"><div><span class="kicker">HELP & SUPPORT</span><h1>How can we help?</h1><p>Find the available project and university resources. No inactive contact form or made-up contact details.</p></div></div>'+
    '<div class="contact-grid"><a class="contact-card" href="https://github.com/Dheerendra07/AKTU-Syllabus-Portal" target="_blank" rel="noopener noreferrer"><span class="quick-icon">'+icon("globe")+'</span><h3>Project source</h3><p>Browse the portal source, report a broken link or raise an issue on GitHub.</p></a>'+
    '<a class="contact-card" href="https://aktu.ac.in" target="_blank" rel="noopener noreferrer"><span class="quick-icon">'+icon("campus")+'</span><h3>AKTU official website</h3><p>Visit the university website for official notices and current academic information.</p></a>'+
    '<a class="contact-card" href="/subjects.html"><span class="quick-icon">'+icon("book")+'</span><h3>Study materials</h3><p>Browse subject pages and open the PDF files available in this portal.</p></a>'+
    '<a class="contact-card" href="/pyqs.html"><span class="quick-icon">'+icon("file")+'</span><h3>Previous-year papers</h3><p>Search the available paper records by academic session and subject.</p></a></div>'+
    '<div class="reader-note" style="margin-top:16px">This is an independent student resource index, not the university’s official help desk. Verify official schedules and notices with AKTU or your college.</div>',"contact/contact.html",false);
}
function legacy_bindCommon(){
  const search=document.getElementById("subjectSearch");
  if(search) search.addEventListener("input",()=>{
    const value=search.value.trim().toLowerCase();let count=0;
    document.querySelectorAll("#subjectGrid .subject-tile").forEach(el=>{
      const visible=(el.dataset.search||"").includes(value);el.hidden=!visible;if(visible)count++;
    });
    const empty=document.getElementById("subjectEmpty");if(empty)empty.hidden=count!==0;
  });
  document.querySelectorAll("[data-session]").forEach(btn=>btn.addEventListener("click",()=>{
    document.querySelectorAll("[data-session]").forEach(b=>b.classList.toggle("active",b===btn));
    const target=document.getElementById("pyqSubjects");if(target)target.innerHTML=pyqGroups(btn.dataset.session);
  }));
  document.querySelectorAll("[data-unit-toggle]").forEach(btn=>btn.addEventListener("click",()=>{
    const state=deskRead();
    const path=btn.dataset.unitToggle;
    const index=Number(btn.dataset.unitIndex);
    const completed=new Set(state.progress[path]||[]);
    if(completed.has(index))completed.delete(index);else completed.add(index);
    state.progress[path]=Array.from(completed).sort((a,b)=>a-b);
    deskWrite(state);
    const done=completed.has(index);
    btn.setAttribute("aria-pressed",done?"true":"false");
    btn.classList.toggle("done",done);
    btn.innerHTML=icon(done?"check":"plus")+'<span>'+(done?"Completed":"Mark complete")+'</span>';
    const row=btn.closest(".unit-item");
    if(row)row.classList.toggle("is-complete",done);
  }));
  document.querySelectorAll("[data-unit-toggle]").forEach(btn=>btn.addEventListener("click",()=>{
    const state=deskRead();
    const path=btn.dataset.unitToggle;
    const index=Number(btn.dataset.unitIndex);
    if(!Number.isInteger(index)||index<0)return;
    const completed=new Set(state.progress[path]||[]);
    if(completed.has(index))completed.delete(index);else completed.add(index);
    state.progress[path]=Array.from(completed).sort((a,b)=>a-b);
    deskWrite(state);
    const done=completed.has(index);
    btn.setAttribute("aria-pressed",done?"true":"false");
    btn.classList.toggle("done",done);
    btn.innerHTML=icon(done?"check":"plus")+'<span>'+(done?"Completed":"Mark complete")+'</span>';
    const row=btn.closest(".unit-item");
    if(row)row.classList.toggle("is-complete",done);
  }));
  document.querySelectorAll("[data-save-id]").forEach(btn=>btn.addEventListener("click",()=>{
    const state=deskRead();const id=btn.dataset.saveId;
    const index=state.saved.findIndex(item=>item.id===id);
    if(index>=0){state.saved.splice(index,1);btn.classList.add("secondary");btn.innerHTML=icon("bookmark")+" Save to My Desk";}
    else{state.saved.unshift({id,type:btn.dataset.saveType||"subject",title:btn.dataset.saveTitle,url:btn.dataset.saveUrl,meta:btn.dataset.saveMeta||"",savedAt:Date.now()});state.saved=state.saved.slice(0,100);btn.innerHTML=icon("bookmark")+" Saved";btn.classList.remove("secondary");}
    deskWrite(state);
  }));
}
function bindDesk(){
  const form=document.getElementById("taskForm");
  if(form)form.addEventListener("submit",e=>{
    e.preventDefault();const title=document.getElementById("taskTitle").value.trim();if(!title)return;
    const state=deskRead();state.tasks.unshift({id:"task-"+Date.now(),title,date:document.getElementById("taskDate").value,done:false});state.tasks=state.tasks.slice(0,50);deskWrite(state);savedPage();
  });
  document.querySelectorAll("[data-remove-saved]").forEach(btn=>btn.addEventListener("click",()=>{
    const s=deskRead();s.saved=s.saved.filter(i=>i.id!==btn.dataset.removeSaved);deskWrite(s);savedPage();
  }));
  document.querySelectorAll("[data-task-toggle]").forEach(input=>input.addEventListener("change",()=>{
    const s=deskRead();const t=s.tasks.find(t=>t.id===input.dataset.taskToggle);if(t)t.done=input.checked;deskWrite(s);savedPage();
  }));
  document.querySelectorAll("[data-task-delete]").forEach(btn=>btn.addEventListener("click",()=>{
    const s=deskRead();s.tasks=s.tasks.filter(t=>t.id!==btn.dataset.taskDelete);deskWrite(s);savedPage();
  }));
}
function trackRecent(item){
  const state=deskRead();
  state.recent=[{...item,savedAt:Date.now()},...state.recent.filter(i=>i.id!==item.id)].slice(0,12);
  deskWrite(state);
}
function bindAuth(){
  const loginTab=document.getElementById("loginTab"),signupTab=document.getElementById("signupTab");
  const loginForm=document.getElementById("loginForm"),signupForm=document.getElementById("signupForm");
  const message=document.getElementById("authMessage");
  const showMode=mode=>{
    const signup=mode==="signup";loginForm.hidden=signup;signupForm.hidden=!signup;
    if(loginTab)loginTab.classList.toggle("active",!signup);
    if(signupTab)signupTab.classList.toggle("active",signup);
    message.textContent="";
    message.className="auth-message";
  };
  if(loginTab)loginTab.addEventListener("click",()=>showMode("login"));
  if(signupTab)signupTab.addEventListener("click",()=>showMode("signup"));
  const accountMethod=document.getElementById("accountMethod");
  if(accountMethod)accountMethod.addEventListener("click",()=>document.getElementById("loginEmail")?.focus());
  const friendly=error=>{
    const map={"auth/invalid-credential":"The email or password is incorrect.","auth/invalid-email":"Enter a valid email address.","auth/email-already-in-use":"An account already exists for this email.","auth/weak-password":"Choose a stronger password.","auth/too-many-requests":"Too many attempts. Try again later.","auth/network-request-failed":"A network issue prevented the request."};
    return map[error.code]||"We could not complete that request. Please try again.";
  };
  const forgotPassword=document.getElementById("forgotPassword");
  const googleSignIn=document.getElementById("googleSignIn");
  if(forgotPassword)forgotPassword.addEventListener("click",async()=>{
    const email=document.getElementById("loginEmail").value.trim();
    if(!email){message.textContent="Enter your email address first.";document.getElementById("loginEmail").focus();return;}
    forgotPassword.disabled=true;
    try{
      const [{auth},{sendPasswordResetEmail}]=await Promise.all([
        import("./firebase.js"),
        import("https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js")
      ]);
      await sendPasswordResetEmail(auth,email);
      message.className="auth-message success";
      message.textContent="Password reset email sent. Check your inbox.";
    }catch(err){message.textContent=friendly(err);}
    finally{forgotPassword.disabled=false;}
  });
  if(googleSignIn)googleSignIn.addEventListener("click",async()=>{
    googleSignIn.disabled=true;
    googleSignIn.textContent="Connecting to Google…";
    try{
      const [{auth,db},fa,fs]=await Promise.all([
        import("./firebase.js"),
        import("https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js"),
        import("https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js")
      ]);
      const provider=new fa.GoogleAuthProvider();
      const credential=await fa.signInWithPopup(auth,provider);
      const user=credential.user;
      await fs.setDoc(fs.doc(db,"users",user.uid),{
        name:user.displayName||"",
        email:user.email||"",
        photoURL:user.photoURL||"",
        authProvider:"google",
        lastLoginAt:fs.serverTimestamp()
      },{merge:true});
      message.className="auth-message success";
      message.textContent="Signed in. Opening your study space…";
      location.href="/index.html";
    }catch(err){
      message.textContent=friendly(err);
      googleSignIn.disabled=false;
      googleSignIn.innerHTML='<span class="google-g" aria-hidden="true">G</span> Continue with Google';
    }
  });
  loginForm.addEventListener("submit",async e=>{
    e.preventDefault();const button=loginForm.querySelector("button[type=submit]");button.disabled=true;button.textContent="Signing in…";
    try{
      const [{auth},{signInWithEmailAndPassword}]=await Promise.all([import("./firebase.js"),import("https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js")]);
      await signInWithEmailAndPassword(auth,document.getElementById("loginEmail").value.trim(),document.getElementById("loginPassword").value);
      message.className="auth-message success";message.textContent="Signed in. Opening your study space…";location.href="/index.html";
    }catch(err){message.textContent=friendly(err);button.disabled=false;button.textContent="Sign in";}
  });
  signupForm.addEventListener("submit",async e=>{
    e.preventDefault();const name=document.getElementById("signupName").value.trim(),email=document.getElementById("signupEmail").value.trim(),password=document.getElementById("signupPassword").value,confirm=document.getElementById("confirmPassword").value;
    if(name.length<2){message.textContent="Enter your full name.";return;}
    if(!/^(?=.*[A-Z])(?=.*\d)(?=.*[@#$!]).{8,}$/.test(password)){message.textContent="Password must include 8 characters, an uppercase letter, a number and one of @ # $ !.";return;}
    if(password!==confirm){message.textContent="The passwords do not match.";return;}
    const button=signupForm.querySelector("button[type=submit]");button.disabled=true;button.textContent="Creating account…";
    try{
      const [{auth,db},fa,fs]=await Promise.all([import("./firebase.js"),import("https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js"),import("https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js")]);
      const credential=await fa.createUserWithEmailAndPassword(auth,email,password);
      await fa.updateProfile(credential.user,{displayName:name});
      await fs.setDoc(fs.doc(db,"users",credential.user.uid),{name,email,createdAt:fs.serverTimestamp()});
      message.className="auth-message success";message.textContent="Account created. Opening your study space…";location.href="/index.html";
    }catch(err){message.textContent=friendly(err);button.disabled=false;button.textContent="Create account";}
  });
  const signOutBtn=document.getElementById("signOutBtn");
  initAccount(signOutBtn,message);
}
async function initAccount(signOutBtn,message){
  try{
    const [{auth},{onAuthStateChanged,signOut}]=await Promise.all([import("./firebase.js"),import("https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js")]);
    onAuthStateChanged(auth,user=>{
      const link=document.getElementById("headerAccount");
      if(link&&user){link.href="/saved.html";link.textContent=user.displayName||"My account";}
      if(signOutBtn){signOutBtn.hidden=!user;signOutBtn.onclick=async()=>{signOutBtn.disabled=true;try{await signOut(auth);message.textContent="Signed out.";signOutBtn.hidden=true;const l=document.getElementById("headerAccount");if(l){l.href="/login.html";l.textContent="Sign in";}}catch{message.textContent="Could not sign out. Try again.";signOutBtn.disabled=false;}};}
    });
  }catch(err){console.warn("Firebase account state is unavailable:",err);}
}

function header(){return "";}
function mobileTopBar(title,backHref="/index.html",actionHref="",actionIcon="search"){
  return '<header class="mobile-topbar">'+
    '<a class="topbar-back" href="'+esc(backHref)+'" aria-label="Go back">'+icon("right","back-icon")+'</a>'+
    '<h1>'+esc(title)+'</h1>'+
    (actionHref?'<a class="topbar-action" href="'+esc(actionHref)+'" aria-label="Open action">'+icon(actionIcon)+'</a>':'<span class="topbar-spacer"></span>')+
    '</header>';
}
function bottomNav(active){
  const current=active==="saved.html"||active==="contact/contact.html"?"login.html":
    active==="subjects.html"||active==="syllabus.html"||active==="document.html"||active.includes("subjects/")||active.includes("/semesters/")||active.includes("/years/")?"syllabus.html":
    active==="pyqs-results.html"||active==="semesters/pyqs-subject.html"?"pyqs.html":active;
  const items=[["index.html","Home","home"],["syllabus.html","Syllabus","book"],["pyqs.html","PYQs","file"],["login.html","Account","person"]];
  return '<div class="tabbar-wrap"><nav class="tabbar" aria-label="Main navigation">'+items.map(item=>
    '<a class="tab '+(current===item[0]?'active':'')+'" href="/'+item[0]+'" '+(current===item[0]?'aria-current="page"':'')+'>'+icon(item[2])+'<span>'+item[1]+'</span></a>'
  ).join("")+'</nav></div>';
}
function iosStatusBar(){
  return '<div class="ios-statusbar" aria-hidden="true"><span class="ios-status-time">9:41</span><span class="ios-status-right">'+icon("signal")+'<span class="ios-status-network">5G</span>'+icon("wifi")+'<span class="ios-battery"><i></i></span></span></div>';
}
function layout(content,active,wide,options={}){
  const hideNav=options.hideNav===true||active==="login.html";
  root.innerHTML='<main class="page '+(wide?'wide':'')+'">'+iosStatusBar()+content+'</main>'+
    (hideNav?'':bottomNav(active))+'<div class="ios-home-indicator" aria-hidden="true"></div>';
  bindCommon();
}
function campusImage(variant="hero"){
  return variant==="wide"?"/assets/aktu-semester-campus-final.png":"/assets/aktu-home-campus-final.png";
}
function portalBrand(){
  return '<span class="portal-seal"><img src="/assets/aktu-portal-mark.png" alt="AKTU emblem" width="35" height="35"></span><span class="brand-copy"><strong>AKTU Syllabus Portal</strong><small>LEARN · PREPARE · EXCEL</small></span>';
}
function subjectRow(item,metaOverride="",titleOverride=""){
  const meta=metaOverride||(item.code?item.code+" · ":"")+(item.category||"Academic reference");
  const title=titleOverride||item.name;
  return '<a class="academic-row" href="/'+esc(item.path)+'" aria-label="Open '+esc(title)+'">'+
    '<span class="row-icon">'+icon(subjectIcon(item))+'</span><span class="row-copy"><strong>'+esc(title)+'</strong><small>'+esc(meta)+'</small></span><span class="row-chevron">'+icon("right")+'</span></a>';
}
function namedAcademicRow(title,meta,href,glyph="calendar"){
  return '<a class="academic-row" href="'+esc(href)+'"><span class="row-icon">'+icon(glyph)+'</span><span class="row-copy"><strong>'+esc(title)+'</strong><small>'+esc(meta)+'</small></span><span class="row-chevron">'+icon("right")+'</span></a>';
}
function pdfResourceRow(title,subtitle,path){
  return '<div class="pdf-row"><span class="pdf-mark">'+icon("pdf")+'</span><span class="row-copy"><strong>'+esc(title)+'</strong><small>'+esc(subtitle)+'</small></span><span class="pdf-actions"><a href="/'+esc(path)+'" target="_blank" rel="noopener" aria-label="View '+esc(title)+'">'+icon("external")+'</a><a href="/'+esc(path)+'" download aria-label="Download '+esc(title)+'">'+icon("download")+'</a></span></div>';
}
function sectionTitle(title,subtitle,href,label){
  return '<div class="section-heading"><div><h2>'+esc(title)+'</h2>'+(subtitle?'<p>'+esc(subtitle)+'</p>':'')+'</div>'+(href?'<a class="section-link" href="'+href+'">'+(label||"View all")+' '+icon("right")+'</a>':'')+'</div>';
}
function academicYearRows(y){
  const names=y.semLabel.split(/\s*[–-]\s*/);
  return y.semesters.map((file,i)=>{
    const semester=names[i]||String(i+1);
    return namedAcademicRow("Semester "+semester,y.name+" · "+(i===0?"Odd":"Even")+" semester","/semesters/"+file,"calendar");
  }).join("");
}
function home(){
  const state=deskRead();
  const recent=state.recent[0];
  const fallback=subjects.find(s=>s.name==="Artificial Intelligence")||subjects[0];
  const continueHref=recent?.url?"/"+recent.url:"/"+fallback.path;
  const continueSubject=subjects.find(s=>s.path===(recent?.url||""))||fallback;
  const continueTitle=recent?.title||continueSubject.name;
  const totalUnits=continueSubject.units?.length||0;
  const completedUnits=(state.progress[continueSubject.path]||[]).length;
  const progressPercent=totalUnits?Math.round(completedUnits/totalUnits*100):0;
  const continueMeta=recent?.meta||totalUnits+"-unit course outline";
  const campus=campusImage();
  const body='<div class="home-page">'+
    '<div class="home-brandbar"><a class="brand" href="/index.html">'+portalBrand()+'</a><a class="brand-notice" href="/contact/contact.html" aria-label="Help and support">'+icon("bell")+'</a></div>'+
    '<section class="home-hero">'+
      '<img class="home-hero-image" src="'+campus+'" alt="AKTU main campus building in Lucknow" fetchpriority="high" decoding="async">'+
      '<div class="hero-scrim"></div>'+
      '<div class="hero-copy"><span class="hero-eyebrow">YOUR ACADEMIC COMPANION</span>'+
      '<h1>Learn. Prepare.<br><em>Excel.</em></h1>'+
      '<p>Syllabus, subject materials and previous-year papers — together.</p>'+
      '<a class="hero-cta" href="/syllabus.html">Explore syllabus '+icon("right")+'</a></div>'+
      '<span class="photo-credit">AKTU campus</span>'+
    '</section>'+
    '<section class="quick-section"><div class="section-heading compact"><h2>Quick access</h2><a class="section-link" href="/subjects.html">View all '+icon("right")+'</a></div>'+
      '<div class="quick-grid">'+
        '<a class="quick-card" href="/syllabus.html"><span class="quick-icon">'+icon("book")+'</span><span><strong>Syllabus</strong><small>By year & semester</small></span></a>'+
        '<a class="quick-card" href="/pyqs.html"><span class="quick-icon">'+icon("file")+'</span><span><strong>PYQs</strong><small>Past papers</small></span></a>'+
        '<a class="quick-card" href="/semesters/first-year-odd.html"><span class="quick-icon">'+icon("grid")+'</span><span><strong>Subjects</strong><small>Course references</small></span></a>'+
        '<a class="quick-card" href="/saved.html"><span class="quick-icon">'+icon("bookmark")+'</span><span><strong>My Desk</strong><small>Saved resources</small></span></a>'+
      '</div></section>'+
    '<section class="continue-section"><div class="section-heading compact"><h2>'+(recent?"Continue learning":"A place to begin")+'</h2><a class="section-link" href="/saved.html">My Desk '+icon("right")+'</a></div>'+
      '<a class="continue-card" href="'+esc(continueHref)+'"><span class="continue-art">'+icon("brain")+'</span><span class="continue-copy"><small>'+(recent?"PICK UP WHERE YOU LEFT OFF":"START WITH A SUBJECT")+'</small><strong>'+esc(continueTitle)+'</strong><em>'+esc(continueMeta)+'</em></span><span class="continue-arrow">'+icon("right")+'</span><span class="continue-progress"><span class="progress-track"><span class="progress-fill" style="width:'+progressPercent+'%"></span></span><small>'+completedUnits+' of '+totalUnits+' units completed</small></span></a></section>'+
    '<section class="home-source-note"><span class="source-dot"></span><span>Independent student resource · Verify current schemes with your college.</span></section>'+
  '</div>';
  layout(body,"index.html",true);
}
function syllabusPage(){
  const selected=yearPages[0];
  const docs=documents.map(d=>'<article class="source-document"><span class="source-document-icon">'+icon("file")+'</span><span class="row-copy"><strong>'+esc(d.title)+'</strong><small>'+esc(d.level)+' · Session '+esc(d.session)+' · '+esc(d.sourceHost)+'</small></span><a class="row-chevron" href="/document.html?id='+encodeURIComponent(d.id)+'">'+icon("right")+'</a></article>').join("");
  layout(mobileTopBar("Syllabus", "/index.html", "/subjects.html")+
    '<section class="syllabus-banner"><div class="banner-copy"><span class="banner-kicker">ACADEMIC LIBRARY</span><h2>AKTU<br>Syllabus</h2><p>Complete & updated syllabus for all branches.</p><a href="/document.html?id='+encodeURIComponent(selected.documentId)+'" class="banner-link">View details '+icon("right")+'</a></div><img class="banner-books" src="/assets/aktu-book-stack.svg" alt="" width="142" height="120" loading="lazy" decoding="async"></section>'+
    '<section class="screen-section"><div class="section-heading compact"><h2>Select academic year</h2></div>'+
      '<div class="year-chips">'+yearPages.map((y,i)=>'<button type="button" class="year-chip '+(i===0?'active':'')+'" data-year="'+esc(y.year)+'">'+["1st","2nd","3rd","4th"][i]+' Year</button>').join("")+'</div>'+
      '<div class="section-heading compact semester-heading"><h2>Semester</h2><a class="section-link" href="#source-register">Source docs '+icon("right")+'</a></div>'+
      '<div class="academic-list" id="syllabusSemesters">'+academicYearRows(selected)+'</div>'+
      '<div class="source-note"><span class="source-note-icon">'+icon("shield")+'</span><p>The effective session appears on each source document. Check your branch and batch before using it.</p></div>'+
    '</section>'+
    '<section class="screen-section source-register" id="source-register"><div class="section-heading compact"><h2>Source documents</h2><span class="tiny-count">'+documents.length+' listed</span></div><div class="source-document-list">'+docs+'</div></section>',
    "syllabus.html",false);
}
function yearPage(){
  const y=yearPages.find(item=>pathname.includes(["first","second","third","fourth"][Number(item.year)-1]+"-year"))||yearPages[0];
  const doc=documents.find(d=>d.id===y.documentId);
  layout(mobileTopBar(y.name,"/syllabus.html")+
    '<div class="year-hero"><span class="banner-kicker">EFFECTIVE SESSION</span><h2>'+esc(y.session)+'</h2><p>'+esc(doc?doc.coverage:"Syllabus source information is not available.")+'</p></div>'+
    sectionTitle("Choose semester","Open the semester reference for this academic year.")+
    '<div class="academic-list">'+academicYearRows(y)+'</div>'+
    (doc?'<article class="source-document source-document-featured"><span class="source-document-icon">'+icon("file")+'</span><span class="row-copy"><strong>'+esc(doc.title)+'</strong><small>'+esc(doc.sourceHost)+' · '+esc(doc.sourceType)+'</small></span><a class="row-chevron" href="/document.html?id='+encodeURIComponent(doc.id)+'">'+icon("right")+'</a></article>':''),
    "syllabus.html",false);
}
function semesterPage(){
  const y=yearByPath(pathname);
  if(!y){layout(mobileTopBar("Semester","/syllabus.html")+'<div class="empty">Semester details are not available for this route.</div>',"syllabus.html",false);return;}
  const file=pathname.split("/").pop();
  const odd=file.includes("odd");
  const semesterRoman={"1":odd?"I":"II","2":odd?"III":"IV","3":odd?"V":"VI","4":odd?"VII":"VIII"}[y.year];
  const firstYearCore=[
    ["Engineering Mathematics-I","BAS103 · Engineering","Engineering Mathematics-I"],
    ["Engineering Physics","BAS101 · Engineering","Engineering Physics"],
    ["Engineering Chemistry","BAS102 · Engineering","Engineering Chemistry"],
    ["Fundamentals of Electrical Engineering","BEE101 · Engineering","Basic Electrical Engineering"],
    ["Programming for Problem Solving","BCS101 · Programming","Programming for Problem Solving"],
    ["Environment & Soft Skills","BAS104 / BAS105 · Foundation","Environment & Soft Skills"]
  ];
  const finalYearCore=[
    ["Artificial Intelligence","BCS701 · Core subject","Artificial Intelligence"],
    ["Departmental Elective IV","Elective · Department choice","Departmental Elective IV"],
    ["Open Elective II","Elective · Open choice","Open Elective II"]
  ];
  const specs=y.year==="1"&&odd?firstYearCore:y.year==="4"&&odd?finalYearCore:[];
  const actualSubjects=specs.map(([name,meta,title])=>{
    const item=subjects.find(s=>s.name===name);
    return item?subjectRow(item,meta,title):"";
  }).filter(Boolean);
  const rows=actualSubjects.length?actualSubjects.join(""):'<div class="source-note"><span class="source-note-icon">'+icon("help")+'</span><div><strong>Subject-wise list not verified</strong><p>This semester does not yet have a verified subject-to-source mapping in the portal. Open the effective syllabus document before relying on a subject list.</p></div></div>';
  const campus=campusImage("wide");
  const doc=documents.find(d=>d.id===y.documentId);
  const overview=actualSubjects.length?actualSubjects.length+" subjects":"Source document";
  layout(mobileTopBar("Semester "+semesterRoman,"/years/"+["first","second","third","fourth"][Number(y.year)-1]+"-year.html","/subjects.html")+
    '<section class="semester-photo"><img src="'+campus+'" alt="AKTU campus building" loading="lazy" decoding="async"><div class="semester-photo-scrim"></div></section>'+
    '<div class="semester-summary"><div><strong>B.Tech · '+esc(y.name)+'</strong><small>Session '+esc(y.session)+' · '+(odd?"Odd":"Even")+' semester</small></div><span class="count-pill">'+overview+'</span></div>'+
    sectionTitle(actualSubjects.length?"Subjects ("+actualSubjects.length+")":"Semester source","Only source-backed subject associations are listed.",actualSubjects.length?"/subjects.html":null,"View all")+
    '<div class="academic-list">'+rows+'</div>'+
    '<a class="source-document source-document-featured" href="/document.html?id='+encodeURIComponent(y.documentId)+'"><span class="source-document-icon">'+icon("file")+'</span><span class="row-copy"><strong>'+esc(doc?doc.title:y.name+" syllabus source")+'</strong><small>Session '+esc(y.session)+' · Semesters '+esc(y.semLabel)+'</small></span><span class="row-chevron">'+icon("right")+'</span></a>',
    "syllabus.html",false);
}
function subjectDirectory(){
  const cards=subjects.map(subjectCard).join("");
  layout(mobileTopBar("Subjects","/index.html")+
    '<div class="screen-intro"><span class="banner-kicker">SUBJECT DIRECTORY</span><h2>Explore subjects</h2><p>Browse the project-maintained subject references and available materials.</p></div>'+
    '<div class="filter-row"><label class="search-box">'+icon("search")+'<input id="subjectSearch" type="search" placeholder="Search subjects or course codes" autocomplete="off"></label><span class="tiny-count">19 subjects</span></div>'+
    '<div id="subjectGrid" class="subject-grid">'+cards+'</div><div id="subjectEmpty" class="empty" hidden>No subject pages match this search.</div>',
    "subjects.html",false);
}
function subjectDetail(){
  const item=subjects.find(s=>"/"+s.path===pathname);
  if(!item){layout(mobileTopBar("Subject","/subjects.html")+'<div class="empty">Subject page not found.</div>',"subjects.html",false);return;}
  trackRecent({id:"subject:"+item.path,type:"subject",title:item.name,url:item.path,meta:item.category||"Subject reference"});
  const mats=(item.materials||[]).map(m=>pdfResourceRow(m.title,"PDF · Available in this portal",m.path)).join("");
  const completed=new Set(deskRead().progress[item.path]||[]);
  const units=item.units&&item.units.length?'<div class="unit-list">'+item.units.map((u,i)=>'<div class="unit-item '+(completed.has(i)?"is-complete":"")+'"><span><strong>Unit '+(i+1)+' · '+esc(u)+'</strong><small>Course outline</small></span><button type="button" class="unit-toggle '+(completed.has(i)?"done":"")+'" data-unit-toggle="'+esc(item.path)+'" data-unit-index="'+i+'" aria-pressed="'+(completed.has(i)?"true":"false")+'">'+icon(completed.has(i)?"check":"plus")+'<span>'+(completed.has(i)?"Completed":"Mark complete")+'</span></button></div>').join("")+'</div>':'<div class="empty">No unit outline is currently listed for this subject.</div>';
  const materialText=mats?'<div class="pdf-list">'+mats+'</div>':'<div class="empty">No verified study-material PDF is currently available for this subject in the repository.</div>';
  const availability=item.note?'<div class="source-note"><span class="source-note-icon">'+icon("help")+'</span><p>'+esc(item.note)+'</p></div>':'';
  const tabs='<div class="subject-tabs" role="tablist"><button class="subject-tab active" type="button" data-subject-tab="study">Study material</button><button class="subject-tab" type="button" data-subject-tab="resources">Resources</button></div>';
  const body=mobileTopBar("Subject details","/subjects.html","/saved.html","bookmark")+
    '<section class="spatial-hero"><img class="spatial-art-image" src="/assets/ai-neural-brain.svg" alt="" width="180" height="160" decoding="async"><div class="spatial-copy"><span class="banner-kicker">'+esc(item.code||item.category||"SUBJECT REFERENCE")+'</span><h2>'+esc(item.name)+'</h2><p>'+(item.code?esc(item.code)+" · ":"")+esc(item.category||"Academic subject")+'</p></div></section>'+
    tabs+
    '<section class="tab-panel active" data-subject-panel="study">'+sectionTitle("Available study files","Files confirmed in the current repository.",null)+materialText+availability+'</section>'+
    '<section class="tab-panel" data-subject-panel="resources" hidden>'+sectionTitle("Course outline","Unit titles from the current subject reference.",null)+units+'</section>'+
    '<div class="save-row"><button class="btn secondary full" data-save-id="subject:'+esc(item.path)+'" data-save-title="'+esc(item.name)+'" data-save-url="'+esc(item.path)+'" data-save-type="subject" data-save-meta="'+esc(item.category||"Subject reference")+'">'+icon("bookmark")+' Save to My Desk</button></div>';
  layout(body,"subjects.html",false);
}
function pyqGroups(year){
  const filtered=papers.filter(p=>p.year===year);
  const names=[...new Set(filtered.map(p=>p.subject))];
  return names.map(name=>{
    const list=filtered.filter(p=>p.subject===name);
    const semesters=list.map(p=>p.semester).join(" / ");
    const meta=list.length+" paper file"+(list.length===1?"":"s")+" · "+semesters;
    return '<a class="academic-row" href="'+pyqLink(list[0],year,name)+'"><span class="row-icon">'+icon(subjectIcon({name,category:"Engineering"}))+'</span><span class="row-copy"><strong>'+esc(name)+'</strong><small>'+esc(meta)+'</small></span><span class="row-chevron">'+icon("right")+'</span></a>';
  }).join("")||'<div class="empty">No paper files are listed for this session.</div>';
}
function pyqPage(){
  const sessions=[...new Set(papers.map(p=>p.year))].sort().reverse();
  const selected=query.get("year")||sessions[0];
  const valid=sessions.includes(selected)?selected:sessions[0];
  layout(mobileTopBar("Previous year papers","/index.html","/subjects.html")+
    '<section class="pyq-banner"><img class="pyq-art" src="/assets/question-paper-art.png" alt="" width="353" height="150" decoding="async"><div class="pyq-banner-copy"><span class="banner-kicker">QUESTION PAPER LIBRARY</span><h2>AKTU question<br>papers</h2><p>Past papers. Better preparation.</p></div></section>'+
    '<section class="screen-section"><div class="section-heading compact"><h2>Select academic session</h2></div>'+
    '<div class="year-chips session-chips">'+sessions.map(s=>'<button type="button" class="year-chip '+(s===valid?'active':'')+'" data-session="'+esc(s)+'">'+esc(s.slice(0,4)+"–"+s.slice(5))+'</button>').join("")+'</div>'+
    '<div class="section-heading compact"><h2>Available subjects</h2><span class="tiny-count">'+papers.filter(p=>p.year===valid).length+' paper files</span></div>'+
    '<div id="pyqSubjects" class="academic-list">'+pyqGroups(valid)+'</div></section>',
    "pyqs.html",false);
}
function pyqResultsPage(){
  const year=query.get("year")||"2025-2026";
  const valid=papers.some(p=>p.year===year)?year:[...new Set(papers.map(p=>p.year))].sort().reverse()[0];
  layout(mobileTopBar("Available subjects","/pyqs.html")+
    '<div class="screen-intro"><span class="banner-kicker">QUESTION PAPER LIBRARY</span><h2>Subjects</h2><p>Available paper files for session '+esc(valid.replace("-","–"))+'.</p></div>'+
    '<div class="academic-list">'+pyqGroups(valid)+'</div>',"pyqs.html",false);
}
function paperDetailPage(){
  const year=query.get("year")||"";
  const subject=query.get("subject")||"";
  const matches=papers.filter(p=>p.year===year&&p.subject===subject);
  if(!matches.length){
    layout(mobileTopBar("Question papers","/pyqs.html")+'<div class="empty">This subject has no listed paper for the selected session.</div>',"pyqs.html",false);return;
  }
  layout(mobileTopBar("Question papers","/pyqs.html")+
    '<section class="paper-overview"><span class="banner-kicker">'+esc(year.replace("-","–"))+' · REGULAR EXAM</span><h2>'+esc(subject)+'</h2><p>'+(codes[subject]?esc(codes[subject])+" · ":"")+matches.length+' paper'+(matches.length===1?"":"s")+' available</p><span class="count-pill">'+matches.length+' PAPERS</span></section>'+
    sectionTitle("Question papers","Original PDF files from the portal.")+
    '<div class="pdf-list">'+matches.map((p,i)=>pdfResourceRow("Paper "+(i+1)+" · "+p.semester+" semester",year.replace("-","–")+" · "+p.examType+" examination",p.pdf)).join("")+'</div>'+
    '<div class="source-note"><span class="source-note-icon">'+icon("help")+'</span><p>Each row opens the original PDF from the portal. Use View to inspect or Download to save a copy.</p></div>',
    "pyqs.html",false);
}
function documentPage(){
  const d=documents.find(item=>item.id===query.get("id"));
  if(!d){layout(mobileTopBar("Syllabus document","/syllabus.html")+'<div class="empty">This reference is not in the current source register.</div>',"syllabus.html",false);return;}
  trackRecent({id:"document:"+d.id,type:"document",title:d.title,url:"document.html?id="+encodeURIComponent(d.id),meta:d.session.replace("-","–")+" · "+d.semesters});
  layout(mobileTopBar("Syllabus document","/syllabus.html")+
    '<div class="document-intro"><span class="banner-kicker">'+esc(d.sourceHost)+'</span><h2>'+esc(d.title)+'</h2><p>'+esc(d.coverage)+'</p><div class="document-meta"><span class="badge">Session '+esc(d.session)+'</span><span class="badge">Semesters '+esc(d.semesters)+'</span><span class="badge">'+esc(d.sourceType)+'</span></div></div>'+
    '<div class="source-note"><span class="source-note-icon">'+icon("shield")+'</span><p>'+esc(d.sourceNote)+' Confirm the scheme with your college for your admission batch.</p></div>'+
    '<div class="document-open-row"><strong>Document preview</strong><a class="paper-action" href="'+esc(d.url)+'" target="_blank" rel="noopener">Open original '+icon("external")+'</a></div>'+
    '<iframe class="reader-frame" src="'+esc(d.url)+'#view=FitH" title="'+esc(d.title)+' PDF preview" loading="lazy"></iframe>',
    "syllabus.html",false);
}
function loginPage(){
  const body='<section class="account-page"><a href="/index.html" class="account-brand"><img src="/assets/aktu-portal-crest.png" alt="AKTU emblem" width="66" height="66"></a>'+
    '<h1>AKTU Syllabus Portal</h1><span class="account-eyebrow">YOUR ACADEMIC COMPANION</span>'+
    '<div class="account-heading"><h2>Welcome back.</h2><p>Sign in to continue your journey.</p></div>'+
    '<div class="auth-panel">'+
    '<form class="auth-form" id="loginForm"><label class="field">Email address<span class="input-wrap">'+icon("mail")+'<input class="input" id="loginEmail" type="email" autocomplete="email" required placeholder="you@example.com"></span></label>'+
    '<label class="field">Password<span class="input-wrap">'+icon("shield")+'<input class="input" id="loginPassword" type="password" autocomplete="current-password" required placeholder="Your password"></span></label>'+
    '<button class="forgot-link" id="forgotPassword" type="button">Forgot password?</button>'+
    '<button class="btn full auth-submit" type="submit">Sign in '+icon("right")+'</button></form>'+
    '<div class="auth-divider"><span>OR CONTINUE WITH</span></div>'+
    '<div class="auth-methods"><button type="button" class="google-button" id="googleSignIn"><span class="google-g" aria-hidden="true">G</span> Google</button><button type="button" class="google-button account-method" id="accountMethod">'+icon("person")+' Account</button></div>'+
    '<p class="auth-switchline">New here? <button id="signupTab" type="button">Create an account</button></p>'+
    '<form class="auth-form signup-form" id="signupForm" hidden><label class="field">Full name<input class="input" id="signupName" autocomplete="name" required minlength="2" placeholder="Your name"></label>'+
    '<label class="field">Email address<input class="input" id="signupEmail" type="email" autocomplete="email" required placeholder="you@example.com"></label>'+
    '<label class="field">Password<input class="input" id="signupPassword" type="password" autocomplete="new-password" required minlength="8" placeholder="Choose a password"></label>'+
    '<label class="field">Confirm password<input class="input" id="confirmPassword" type="password" autocomplete="new-password" required placeholder="Confirm password"></label>'+
    '<span class="field-hint">At least 8 characters, an uppercase letter, a number and one of @ # $ !.</span><button class="btn full" type="submit">Create account '+icon("right")+'</button>'+
    '<button class="auth-back" id="loginTab" type="button">Back to sign in</button></form>'+
    '<p class="auth-message" id="authMessage" role="status" aria-live="polite"></p><button type="button" class="btn ghost full" id="signOutBtn" hidden>Sign out '+icon("logout")+'</button></div>'+
    '<p class="account-note">Public syllabus and paper references remain available without signing in.</p></section>';
  layout(body,"login.html",false);
  bindAuth();
}
function savedPage(){
  const state=deskRead();
  const saved=state.saved.length?state.saved.map(i=>deskItem(i,true)).join(""):'<div class="empty">No saved references yet. Bookmark a subject or syllabus to keep it here.</div>';
  const recent=state.recent.length?state.recent.slice(0,3).map(i=>deskItem(i,false)).join(""):'<div class="empty">Recently opened references will appear here.</div>';
  const tasks=state.tasks.length?state.tasks.map(t=>'<div class="task-item '+(t.done?"done":"")+'"><input type="checkbox" data-task-toggle="'+esc(t.id)+'" '+(t.done?"checked":"")+' aria-label="Mark task complete"><label>'+esc(t.title)+(t.date?'<small>Due '+esc(t.date)+'</small>':'')+'</label><button class="task-delete" data-task-delete="'+esc(t.id)+'" aria-label="Delete task">'+icon("close")+'</button></div>').join(""):'<div class="empty">Your revision list is clear. Add a topic you want to revisit.</div>';
  layout(mobileTopBar("My Study Desk","/index.html","/subjects.html")+
    '<div class="screen-intro desk-intro"><span class="banner-kicker">YOUR PERSONAL SPACE</span><h2>Keep learning<br>in rhythm.</h2></div>'+
    '<div class="desk-summary"><span class="desk-summary-icon">'+icon("bookmark")+'</span><span><strong>'+state.saved.length+' saved references</strong><small>'+state.recent.length+' recently opened</small></span></div>'+
    '<section class="screen-section"><div class="section-heading compact"><h2>Saved references</h2><span class="tiny-count">'+state.saved.length+'</span></div><div class="desk-items">'+saved+'</div></section>'+
    '<section class="screen-section"><div class="section-heading compact"><h2>Revision list</h2><span class="tiny-count">'+state.tasks.filter(t=>!t.done).length+' remaining</span></div>'+
    '<form class="task-form" id="taskForm"><input class="input" id="taskTitle" maxlength="100" placeholder="Add a revision topic" aria-label="Revision task" required><button class="btn" type="submit">Add</button></form>'+
    '<label class="field task-date-field">Optional due date<input class="input" id="taskDate" type="date"></label><div class="task-list">'+tasks+'</div></section>'+
    '<section class="screen-section"><div class="section-heading compact"><h2>Recently opened</h2></div><div class="desk-items">'+recent+'</div></section>'+
    '<p class="desk-storage-note">Saved references and tasks stay on this device.</p>',
    "saved.html",false);
  bindDesk();
}
function contactPage(){
  const details=[
    {glyph:"mail",title:"aktupportal@gmail.com",meta:"Official Email",href:"mailto:aktupportal@gmail.com"},
    {glyph:"phone",title:"+91 12345 67890",meta:"Helpline",href:"tel:+911234567890"},
    {glyph:"mapPin",title:"AKTU, Lucknow",meta:"Uttar Pradesh, India",href:"https://aktu.ac.in"}
  ];
  layout(mobileTopBar("Contact Us","/index.html","/saved.html","bookmark")+
    '<div class="contact-art"><img src="/assets/help-illustration.png" alt="" width="323" height="184" loading="lazy" decoding="async"></div>'+
    '<div class="contact-heading"><h2>We\'re here to help.</h2><p>Feel free to reach out to us.</p></div>'+
    '<section class="screen-section contact-section"><div class="section-heading compact"><h2>Contact details</h2></div>'+
    '<div class="contact-details">'+details.map(d=>'<a class="contact-row" href="'+d.href+'" '+(d.href.startsWith("https")?'target="_blank" rel="noopener noreferrer"':'')+'><span class="contact-icon">'+icon(d.glyph)+'</span><span class="row-copy"><strong>'+esc(d.title)+'</strong><small>'+esc(d.meta)+'</small></span><span class="row-chevron">'+icon("right")+'</span></a>').join("")+'</div>'+
    '<a class="contact-message-cta" href="mailto:aktupportal@gmail.com?subject=AKTU%20Syllabus%20Portal%20Support">'+icon("send")+'<span><strong>Send us a message</strong><small>Tell us what you need help with.</small></span>'+icon("right")+'</a></section>'+
    '<p class="contact-footnote">Independent student resource · Response times may vary</p>',
    "contact/contact.html",false);
}
function bindCommon(){
  const search=document.getElementById("subjectSearch");
  if(search)search.addEventListener("input",()=>{
    const value=search.value.trim().toLowerCase();let count=0;
    document.querySelectorAll("#subjectGrid .subject-tile").forEach(el=>{
      const visible=(el.dataset.search||"").includes(value);el.hidden=!visible;if(visible)count++;
    });
    const empty=document.getElementById("subjectEmpty");if(empty)empty.hidden=count!==0;
  });
  document.querySelectorAll("[data-session]").forEach(btn=>btn.addEventListener("click",()=>{
    document.querySelectorAll("[data-session]").forEach(b=>b.classList.toggle("active",b===btn));
    const target=document.getElementById("pyqSubjects");if(target)target.innerHTML=pyqGroups(btn.dataset.session);
  }));
  document.querySelectorAll("[data-year]").forEach(btn=>btn.addEventListener("click",()=>{
    document.querySelectorAll("[data-year]").forEach(b=>b.classList.toggle("active",b===btn));
    const y=yearPages.find(item=>item.year===btn.dataset.year);const target=document.getElementById("syllabusSemesters");
    if(target&&y)target.innerHTML=academicYearRows(y);
  }));
  document.querySelectorAll("[data-subject-tab]").forEach(btn=>btn.addEventListener("click",()=>{
    document.querySelectorAll("[data-subject-tab]").forEach(b=>b.classList.toggle("active",b===btn));
    document.querySelectorAll("[data-subject-panel]").forEach(p=>{p.hidden=p.dataset.subjectPanel!==btn.dataset.subjectTab;p.classList.toggle("active",!p.hidden);});
  }));
  document.querySelectorAll("[data-unit-toggle]").forEach(btn=>btn.addEventListener("click",()=>{
    const state=deskRead();
    const path=btn.dataset.unitToggle;
    const index=Number(btn.dataset.unitIndex);
    if(!path||!Number.isInteger(index)||index<0)return;
    const completed=new Set(state.progress[path]||[]);
    if(completed.has(index))completed.delete(index);else completed.add(index);
    state.progress[path]=Array.from(completed).sort((a,b)=>a-b);
    deskWrite(state);
    const done=completed.has(index);
    btn.setAttribute("aria-pressed",done?"true":"false");
    btn.classList.toggle("done",done);
    btn.innerHTML=icon(done?"check":"plus")+'<span>'+(done?"Completed":"Mark complete")+'</span>';
    const row=btn.closest(".unit-item");
    if(row)row.classList.toggle("is-complete",done);
  }));
  document.querySelectorAll("[data-save-id]").forEach(btn=>btn.addEventListener("click",()=>{
    const state=deskRead();const id=btn.dataset.saveId;
    const index=state.saved.findIndex(item=>item.id===id);
    if(index>=0){state.saved.splice(index,1);btn.classList.add("secondary");btn.innerHTML=icon("bookmark")+" Save to My Desk";}
    else{state.saved.unshift({id,type:btn.dataset.saveType||"subject",title:btn.dataset.saveTitle,url:btn.dataset.saveUrl,meta:btn.dataset.saveMeta||"",savedAt:Date.now()});state.saved=state.saved.slice(0,100);deskWrite(state);btn.innerHTML=icon("bookmark")+" Saved";btn.classList.remove("secondary");}
    if(index>=0)deskWrite(state);
  }));
}

function route(){
  if(pathname==="/"||pathname.endsWith("/index.html")){home();return;}
  if(pathname.endsWith("/syllabus.html")){syllabusPage();return;}
  if(pathname.endsWith("/subjects.html")){subjectDirectory();return;}
  if(pathname.endsWith("/pyqs.html")){pyqPage();return;}
  if(pathname.endsWith("/pyqs-results.html")){pyqResultsPage();return;}
  if(pathname.endsWith("/semesters/pyqs-subject.html")){paperDetailPage();return;}
  if(pathname.endsWith("/document.html")){documentPage();return;}
  if(pathname.endsWith("/login.html")){loginPage();return;}
  if(pathname.endsWith("/saved.html")){savedPage();return;}
  if(pathname.endsWith("/contact/contact.html")){contactPage();return;}
  if(pathname.includes("/subjects/")){subjectDetail();return;}
  if(pathname.includes("/years/")){yearPage();return;}
  if(pathname.includes("/semesters/")){semesterPage();return;}
  home();
}
function syncRouteState(){
  pathname=decodeURI(window.location.pathname||"/");
  query=new URLSearchParams(window.location.search);
}
function runRouteTransition(render){
  const reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(document.startViewTransition&&!reduce){document.startViewTransition(render);return;}
  render();
}
function navigateWithinPortal(url,replace=false){
  const next=new URL(url,window.location.href);
  if(next.origin!==window.location.origin)return;
  const target=next.pathname+next.search+next.hash;
  const current=window.location.pathname+window.location.search+window.location.hash;
  if(target===current)return;
  runRouteTransition(()=>{
    window.history[replace?"replaceState":"pushState"](null,"",target);
    syncRouteState();
    route();
    window.scrollTo(0,0);
  });
}
document.addEventListener("click",event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const anchor=event.target.closest("a[href]");
  if(!anchor||anchor.hasAttribute("download")||anchor.target==="_blank")return;
  const href=anchor.getAttribute("href");
  if(!href||href.startsWith("#")||href.startsWith("mailto:")||href.startsWith("tel:"))return;
  const next=new URL(href,window.location.href);
  if(next.origin!==window.location.origin)return;
  if(next.pathname===window.location.pathname&&next.search===window.location.search&&next.hash)return;
  event.preventDefault();
  navigateWithinPortal(next.href);
});
window.addEventListener("popstate",()=>{
  runRouteTransition(()=>{
    syncRouteState();
    route();
    window.scrollTo(0,0);
  });
});
route();
