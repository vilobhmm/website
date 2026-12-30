'use strict';

const icons = {
  scholar: '<path d="M2 8.5 12 3l10 5.5-10 5.4L2 8.5Z"/><path d="M6 11v5c3.8 3 8.2 3 12 0v-5M21 9v7"/>',
  github: '<path d="M9 19c-4 1.3-4-2-6-2.5m12 5v-3.3c0-1 .1-1.5-.5-2.1 3.3-.4 6.7-1.6 6.7-7.1 0-1.6-.6-2.9-1.7-3.9.2-.5.7-2-.2-3.9 0 0-1.4-.4-4.1 1.6a14 14 0 0 0-7.4 0C5.1.8 3.7 1.2 3.7 1.2c-.9 1.9-.4 3.4-.2 3.9C2.4 6.1 1.8 7.4 1.8 9c0 5.5 3.4 6.7 6.7 7.1-.5.5-.7 1.2-.7 2.1v3.3" transform="translate(2 1) scale(.85)"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7m0-10v.1M12 17v-7m0 3c0-4 6-4 6 0v4"/>',
  x: '<path d="m4 3 12 18h4L8 3H4Zm16 0L4 21"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="m8 14-2 7 6-3 6 3-2-7m-4-9 1.1 2.3 2.5.4-1.8 1.8.4 2.5-2.2-1.2-2.2 1.2.4-2.5-1.8-1.8 2.5-.4Z"/>',
  layers: '<path d="m3 8 9-5 9 5-9 5-9-5Zm0 5 9 5 9-5M3 18l9 5 9-5"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v13c0 4 16 4 16 0V5M4 11c0 4 16 4 16 0"/>',
  network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4H5v4m7-4h7v4"/>'
};

function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (icons[name] || '') + '</svg>';
}
document.querySelectorAll('[data-icon]').forEach(function (element) {
  element.innerHTML = icon(element.dataset.icon);
});

// An original neural-network illustration, drawn as a clipped vector network.
function neuralArtwork() {
  const outline='M101 153 C84 142 88 121 101 110 C97 92 111 75 129 71 C138 52 159 44 179 48 C197 32 222 35 239 43 C257 34 283 40 297 52 C319 46 341 57 352 72 C375 73 392 87 397 104 C418 112 429 129 425 148 C438 166 425 190 405 197 C391 211 369 217 346 215 C332 228 311 232 292 224 C274 235 249 230 231 219 C212 226 190 217 178 206 C156 209 137 197 130 184 C114 183 100 171 101 153 Z';
  const stem='M287 201 C305 204 327 210 340 222 C343 236 351 246 360 254 L344 267 C326 253 315 239 302 229 C294 224 282 220 273 218 Z';
  let seed=1729;
  function random(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
  const nodes=[];
  for(let i=0;i<360;i++) nodes.push([89+random()*342,35+random()*199,random()]);
  let edges='', dots='';
  nodes.forEach(function(n,i){
    const neighbors=nodes.map(function(m,j){return {j:j,d:(n[0]-m[0])**2+(n[1]-m[1])**2};})
      .filter(function(v){return v.j!==i&&v.d<850;}).sort(function(a,b){return a.d-b.d;}).slice(0,4);
    neighbors.forEach(function(v){
      if(v.j<i)return;
      const m=nodes[v.j];
      edges+='<path d="M'+n[0].toFixed(1)+' '+n[1].toFixed(1)+'L'+m[0].toFixed(1)+' '+m[1].toFixed(1)+'" stroke="'+(n[2]>.73?'#e4ccff':'#ab93ec')+'" stroke-opacity=".53" stroke-width=".8" fill="none"/>';
    });
    const bright=n[2]>.91;
    if(bright)dots+='<circle cx="'+n[0].toFixed(1)+'" cy="'+n[1].toFixed(1)+'" r="4.5" fill="#e8cfff" opacity=".38"/>';
    dots+='<circle cx="'+n[0].toFixed(1)+'" cy="'+n[1].toFixed(1)+'" r="'+(bright?2.1:1.15)+'" fill="'+(bright?'#fff3ff':'#c5b2ff')+'" opacity=".92"/>';
  });
  const folds=[
    'M116 134 C132 118 145 126 152 108 S173 84 190 88 S205 70 217 63',
    'M128 163 C144 150 161 156 170 142 S180 117 199 113 S221 92 223 80',
    'M156 188 C171 177 184 184 199 173 S217 150 236 148 S257 129 257 115',
    'M194 202 C207 190 228 198 242 183 S259 170 273 164',
    'M240 54 C251 66 242 81 253 92 S278 102 284 118 S278 141 282 155',
    'M275 57 C293 69 290 87 304 94 S327 104 332 120 S323 138 327 149',
    'M319 70 C332 83 344 86 353 100 S358 120 373 127 S392 147 389 164',
    'M297 180 C311 169 323 169 337 176 S359 177 368 165',
    'M350 199 C366 188 382 193 397 180 S414 162 414 148'
  ];
  let grooves=folds.map(function(d){return '<path d="'+d+'" fill="none" stroke="#352455" stroke-opacity=".5" stroke-width="4.5" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="#d7bfff" stroke-opacity=".85" stroke-width="1.5" stroke-linecap="round"/>';}).join('');
  return '<svg viewBox="0 0 520 310" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="brain-fill" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8e6ac8"/><stop offset=".48" stop-color="#57418f"/><stop offset="1" stop-color="#302452"/></linearGradient><clipPath id="brain-clip"><path d="'+outline+'"/></clipPath></defs><g fill="none" stroke="#8876ad" stroke-opacity=".36" stroke-width="1"><ellipse cx="260" cy="152" rx="209" ry="79" transform="rotate(-11 260 152)"/><ellipse cx="260" cy="152" rx="185" ry="104" transform="rotate(12 260 152)"/></g><ellipse cx="260" cy="263" rx="154" ry="9" fill="#79629c" opacity=".14"/><path d="'+stem+'" fill="#644a9a" stroke="#493471" stroke-width="1.5"/><path d="M319 209 C331 193 362 192 378 204 C388 219 368 237 346 238 C332 236 319 225 319 209 Z" fill="#7155aa" stroke="#493471" stroke-width="1.5"/><g fill="none" stroke="#bba7ec" stroke-width="1" opacity=".8">'+Array.from({length:6},function(_,i){return '<path d="M'+(327+i*2)+' '+(209+i*4)+' Q350 '+(200+i*5)+' '+(375-i*2)+' '+(208+i*4)+'"/>';}).join('')+'</g><path d="'+outline+'" fill="url(#brain-fill)" stroke="#50367c" stroke-width="2"/><g clip-path="url(#brain-clip)">'+edges+dots+grooves+'</g><path d="'+outline+'" fill="none" stroke="#6c4f9e" stroke-width="1.5"/><g fill="#795bad"><circle cx="62" cy="145" r="2"/><circle cx="455" cy="110" r="2"/><circle cx="406" cy="55" r="2"/></g></svg>';
}

function starArt() {
  let lines='';
  for(let i=0;i<26;i++){
    const s=1-i*.031, x=210,y=78,w=135*s,h=70*s;
    lines+='<path d="M'+x+' '+(y-h)+' Q'+(x+18*s)+' '+(y-15*s)+' '+(x+w)+' '+y+' Q'+(x+18*s)+' '+(y+15*s)+' '+x+' '+(y+h)+' Q'+(x-18*s)+' '+(y+15*s)+' '+(x-w)+' '+y+' Q'+(x-18*s)+' '+(y-15*s)+' '+x+' '+(y-h)+'Z" fill="none" stroke="url(#star-spectrum)" stroke-width="1.05" opacity=".87"/>';
  }
  return '<svg viewBox="0 0 420 156" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="star-bg"><stop stop-color="#49376e"/><stop offset="1" stop-color="#1b1936"/></radialGradient><linearGradient id="star-spectrum"><stop stop-color="#80b5ff"/><stop offset=".48" stop-color="#b997ff"/><stop offset="1" stop-color="#ffacb5"/></linearGradient></defs><rect width="420" height="156" fill="url(#star-bg)"/><g opacity=".25" fill="#d2bbff">'+Array.from({length:43},function(_,i){return '<circle cx="'+((i*79+13)%420)+'" cy="'+((i*41+9)%156)+'" r=".8"/>';}).join('')+'</g>'+lines+'</svg>';
}
function duoArt() {
  let lines='';
  for(let i=0;i<34;i++){
    const path=[];
    for(let j=0;j<=100;j++){
      const t=j/100*2*Math.PI, r=1-i*.0175;
      const x=210+133*r*Math.cos(t)+23*r*Math.sin(2*t);
      const y=78+45*r*Math.sin(t)+15*r*Math.cos(2*t)+(i-16)*.45;
      path.push((j?'L':'M')+x.toFixed(1)+' '+y.toFixed(1));
    }
    lines+='<path d="'+path.join('')+'" fill="none" stroke="'+(i%3===0?'#ffc688':'#b8a6e9')+'" stroke-width="1" opacity=".82"/>';
  }
  return '<svg viewBox="0 0 420 156" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="duo-bg" x2="1" y2="1"><stop stop-color="#29364a"/><stop offset="1" stop-color="#29223f"/></linearGradient><pattern id="duo-grid" width="19" height="19" patternUnits="userSpaceOnUse"><path d="M19 0H0V19" fill="none" stroke="#aeb4cf" stroke-opacity=".15"/></pattern></defs><rect width="420" height="156" fill="url(#duo-bg)"/><rect width="420" height="156" fill="url(#duo-grid)"/>'+lines+'</svg>';
}
function gemmaArt() {
  let layers='';
  for(let i=8;i>=0;i--){
    const y=29+i*9;
    layers+='<path d="M130 '+y+' 211 '+(y-25)+' 290 '+y+' 210 '+(y+25)+'Z" fill="'+(i%2?'#d9c9f1':'#eee5ff')+'" fill-opacity=".74" stroke="#705698" stroke-width="1.1"/>';
  }
  return '<svg viewBox="0 0 420 156" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="gemma-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#9e88ba" stroke-opacity=".25"/></pattern></defs><rect width="420" height="156" fill="#e8dff5"/><rect width="420" height="156" fill="url(#gemma-grid)"/>'+layers+'</svg>';
}
function systemsArt() {
  let paths='';
  for(let i=0;i<9;i++){
    const x=55+i*38;
    paths+='<path d="M'+x+' 0 V'+(30+(i%3)*28)+' H'+(x+18)+' V156" fill="none" stroke="#836aa7" stroke-width="1.3"/><circle cx="'+(x+18)+'" cy="'+(30+(i%3)*28)+'" r="3" fill="#684e91"/>';
  }
  return '<svg viewBox="0 0 420 156" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="420" height="156" fill="#ece6f5"/>'+paths+'</svg>';
}
function waveArt() {
  let paths='';
  for(let i=0;i<25;i++){
    const y=20+i*5;
    paths+='<path d="M0 '+y+' C95 '+(y-34)+' 116 '+(y+42)+' 210 '+y+' S320 '+(y-35)+' 420 '+y+'" fill="none" stroke="#c7b4ec" stroke-width="1.1" opacity=".85"/>';
  }
  return '<svg viewBox="0 0 420 156" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="420" height="156" fill="#393051"/>'+paths+'</svg>';
}

const papers = [
  {name:'Gemini 2.5',title:'Gemini 2.5: Pushing the Frontier with Advanced Reasoning, Multimodality, Long Context, and Next Generation Agentic Capabilities',year:2025,category:'ai',tag:'Frontier AI',description:'Technical report on reasoning, multimodal understanding, long context, and agentic capabilities.',url:'https://arxiv.org/abs/2507.06261',art:starArt,source:'Google DeepMind'},
  {name:'DuoDiscover',title:'DuoDiscover: Scaling Autonomous Discovery Beyond the Evaluation Bottleneck',year:2026,category:'ai',tag:'AI agents',description:'A search system that co-discovers optimization targets and fast, fidelity-tested evaluators.',url:'https://arxiv.org/abs/2610.17184',art:duoArt,source:'arXiv'},
  {name:'Gemma 2',title:'Gemma 2: Improving Open Language Models at a Practical Size',year:2024,category:'ai',tag:'Open models',description:'An open-weight language model family designed for quality and efficiency at practical sizes.',url:'https://arxiv.org/abs/2408.00118',art:gemmaArt,source:'Google'},
  {name:'Gemini 3.1 Flash TTS',title:'Gemini 3.1 Flash TTS: the next generation of expressive AI speech',year:2026,category:'ai',tag:'Speech',description:'A Google announcement of expressive text-to-speech generation with fine-grained audio controls.',url:'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-flash-tts/',art:waveArt,source:'Google blog'},
  {name:'Gemma on Google Cloud',title:'Performance deep dive of Gemma on Google Cloud',year:2024,category:'ai',tag:'ML infrastructure',description:'A performance study of Gemma training and inference on Google Cloud accelerators.',url:'https://cloud.google.com/blog/products/ai-machine-learning/performance-deepdive-of-gemma-on-google-cloud',art:waveArt,source:'Google Cloud blog'},
  {name:'Parallel filesystems',title:'Can a Decentralized Metadata Service Layer Benefit Parallel Filesystems?',year:2011,category:'systems',tag:'Distributed systems',description:'Research on decentralized metadata services for scalable parallel filesystems.',url:'https://doi.org/10.1109/CLUSTER.2011.85',art:systemsArt,source:'IEEE CLUSTER'},
  {name:'Checkpoint / restart',title:'Can Checkpoint/Restart Mechanisms Benefit from Hierarchical Data Staging?',year:2011,category:'systems',tag:'HPC',description:'An investigation of hierarchical data staging for high-performance computing checkpoint and restart.',url:'https://doi.org/10.1007/978-3-642-29740-3_35',art:systemsArt,source:'Euro-Par Workshops'}
];
let currentFilter='all', expanded=false, activePaper=null;
const grid=document.getElementById('publication-grid');
const more=document.getElementById('more-button');
const dialog=document.getElementById('paper-dialog');

let artworkId=0;
function artwork(paper) {
  const prefix='art-'+(++artworkId)+'-';
  return paper.art().replace(/id="([^"]+)"/g,function(_,id){return 'id="'+prefix+id+'"';})
    .replace(/url\(#([^)]*)\)/g,function(_,id){return 'url(#'+prefix+id+')';});
}
function showPaper(paper) {
  activePaper=paper;
  document.getElementById('dialog-art').innerHTML=artwork(paper);
  document.getElementById('dialog-meta').textContent=paper.source+' · '+paper.year+' · '+paper.tag;
  document.getElementById('dialog-title').textContent=paper.title;
  document.getElementById('dialog-description').textContent=paper.description;
  document.getElementById('dialog-link').href=paper.url;
  document.querySelector('.copy-status').textContent='';
  dialog.showModal();
}
function renderPapers() {
  const matches=papers.filter(function(p){return currentFilter==='all'||p.category===currentFilter;});
  const visible=expanded?matches:matches.slice(0,3);
  grid.replaceChildren();
  visible.forEach(function(p){
    const card=document.createElement('article');
    card.className='paper-card';
    card.innerHTML='<div class="paper-art">'+artwork(p)+'</div><div class="paper-body"><div class="paper-meta"><span class="paper-tag">'+p.tag+'</span><span>'+p.year+'</span></div><button type="button" class="paper-title"></button><p class="paper-description"></p><button type="button" class="paper-action">Publication details</button></div>';
    const title=card.querySelector('.paper-title');
    title.textContent=p.name;
    card.querySelector('.paper-description').textContent=p.description;
    title.addEventListener('click',function(){showPaper(p);});
    card.querySelector('.paper-action').addEventListener('click',function(){showPaper(p);});
    grid.appendChild(card);
  });
  more.parentElement.hidden=matches.length<=3;
  more.setAttribute('aria-expanded',String(expanded));
  more.innerHTML=expanded?'Show fewer publications':'View more publications';
}
document.querySelectorAll('.filter').forEach(function(button){
  button.addEventListener('click',function(){
    currentFilter=button.dataset.filter; expanded=false;
    document.querySelectorAll('.filter').forEach(function(b){
      const selected=b===button;
      b.classList.toggle('active',selected); b.setAttribute('aria-pressed',String(selected));
    });
    renderPapers();
  });
});
more.addEventListener('click',function(){expanded=!expanded;renderPapers();});
document.querySelector('.dialog-close').addEventListener('click',function(){dialog.close();});
dialog.addEventListener('click',function(event){if(event.target===dialog)dialog.close();});
document.getElementById('copy-citation').addEventListener('click',async function(){
  if(!activePaper)return;
  const citation=activePaper.title+'. '+activePaper.source+', '+activePaper.year+'. '+activePaper.url;
  const status=document.querySelector('.copy-status');
  try {await navigator.clipboard.writeText(citation);status.textContent='Citation copied.';}
  catch(error){status.textContent='Clipboard unavailable. Publication link: '+activePaper.url;}
});
const menu=document.querySelector('.menu-toggle');
const nav=document.getElementById('site-nav');
menu.addEventListener('click',function(){
  const open=nav.classList.toggle('open');
  menu.setAttribute('aria-expanded',String(open));
});
nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');});});
document.getElementById('hero-visual').innerHTML=neuralArtwork();
document.getElementById('year').textContent=new Date().getFullYear();
renderPapers();
