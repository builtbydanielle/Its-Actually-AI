import { terms, deckConfig, topicContent, qTypes, livingPalettes } from './data.js';

let deck=[],currentIdx=0,status={},isFlipped=false;
let activeDeckCategory='__all__';
let quizAnswered=false,qCorrect=0,qWrong=0,qTotal=0;
let challengeStreak=0,globalStreak=0;
let challengedTerms=[...terms].sort(()=>Math.random()-0.5),challengePos=0;
let activeCategory='All';
let challengeScored=false,currentChallengeAnswer='';

const LS_KEY='its-actually-ai-progress-v1';
const PALETTE_KEY='its-actually-ai-palette';

function decodeEntities(value){
  const textarea=document.createElement('textarea');
  textarea.innerHTML=String(value ?? '');
  return textarea.value;
}

function normalizeContent(){
  terms.forEach(term=>{
    term.term=decodeEntities(term.term);
    term.def=decodeEntities(term.def);
    term.cat=decodeEntities(term.cat);
  });
  Object.values(topicContent).forEach(topic=>{
    topic.label=decodeEntities(topic.label);
  });
}

function saveProgress(){
  try{
    localStorage.setItem(LS_KEY,JSON.stringify({status,qCorrect,qWrong,qTotal,globalStreak}));
  }catch(e){}
}

function loadProgress(){
  try{
    const saved=JSON.parse(localStorage.getItem(LS_KEY));
    if(!saved)return;
    if(saved.status)Object.assign(status,saved.status);
    if(saved.qCorrect!=null)qCorrect=saved.qCorrect;
    if(saved.qWrong!=null)qWrong=saved.qWrong;
    if(saved.qTotal!=null)qTotal=saved.qTotal;
    if(saved.globalStreak!=null)globalStreak=saved.globalStreak;
  }catch(e){}
}

function init(){
  normalizeContent();
  terms.forEach((_,i)=>{status[i]=status[i]||'unseen';});
  loadProgress();
  document.getElementById('total-count').textContent=terms.length+' terms';
  const heroCount=document.getElementById('hero-term-count');if(heroCount)heroCount.textContent=terms.length;
  document.getElementById('all-deck-sub').textContent=terms.length+' cards · Full encyclopedia';
  buildDeckGrid();buildCatFilters();filterGlossary();nextChallenge();updateStats();
  initTabKeyboard();
}

function initTabKeyboard(){
  const tabs=[...document.querySelectorAll('[role="tab"]')];
  tabs.forEach((tab,index)=>{
    tab.tabIndex=tab.getAttribute('aria-selected')==='true'?0:-1;
    tab.addEventListener('keydown',event=>{
      let nextIndex=null;
      if(event.key==='ArrowRight'||event.key==='ArrowDown')nextIndex=(index+1)%tabs.length;
      if(event.key==='ArrowLeft'||event.key==='ArrowUp')nextIndex=(index-1+tabs.length)%tabs.length;
      if(event.key==='Home')nextIndex=0;
      if(event.key==='End')nextIndex=tabs.length-1;
      if(nextIndex===null)return;
      event.preventDefault();
      const nextTab=tabs[nextIndex];
      switchTab(nextTab.dataset.tab,nextTab);
      nextTab.focus();
    });
  });
}

function switchTab(name,btn){
  document.querySelectorAll('.panel').forEach(p=>{
    const selected=p.id==='panel-'+name;
    p.classList.toggle('active',selected);
    p.hidden=!selected;
  });
  document.querySelectorAll('.tab-btn').forEach(b=>{
    const selected=b===btn;
    b.classList.toggle('active',selected);
    b.setAttribute('aria-selected',selected?'true':'false');
    b.tabIndex=selected?0:-1;
  });
  btn.classList.add('active');
  document.getElementById('stats-bar').style.display = name==='flashcards' ? 'grid' : 'none';
  document.getElementById('reset-btn').style.display = name==='flashcards' ? 'flex' : 'none';
}



function toggleExpand(header){
  const expanded=header.getAttribute('aria-expanded')!=='true';
  const container=header.parentElement;
  const body=header.nextElementSibling;
  container.classList.toggle('open',expanded);
  header.setAttribute('aria-expanded',expanded?'true':'false');
  if(body)body.hidden=!expanded;
}

function openTopic(key){
  const topic=topicContent[key];
  if(!topic)return;
  document.getElementById('learn-home').style.display='none';
  const detail=document.getElementById('learn-detail');
  detail.style.display='block';
  document.getElementById('learn-detail-label').textContent=topic.label;
  document.getElementById('learn-detail-content').innerHTML=topic.html;
  document.querySelectorAll('#learn-detail-content .expandable-header').forEach((h,index)=>{
    const body=h.nextElementSibling;
    const bodyId='expandable-'+key+'-'+index;
    h.setAttribute('aria-expanded','false');
    h.setAttribute('aria-controls',bodyId);
    if(body){
      body.id=bodyId;
      body.hidden=true;
    }
    h.onclick=()=>toggleExpand(h);
  });
}

function closeTopic(){
  document.getElementById('learn-detail').style.display='none';
  document.getElementById('learn-home').style.display='block';
}

function updateStats(){
  document.getElementById('stat-seen').textContent=Object.values(status).filter(s=>s!=='unseen').length;
  document.getElementById('stat-known').textContent=Object.values(status).filter(s=>s==='known').length;
  document.getElementById('stat-learning').textContent=Object.values(status).filter(s=>s==='learning').length;
  document.getElementById('stat-streak').textContent=globalStreak;
  saveProgress();
}

function buildDeckGrid(){
  const cats=[...new Set(terms.map(t=>t.cat))];
  const grid=document.getElementById('deck-grid');grid.innerHTML='';
  cats.forEach(cat=>{
    const catTerms=terms.filter(t=>t.cat===cat);
    const indices=catTerms.map(t=>terms.indexOf(t));
    const known=indices.filter(i=>status[i]==='known').length;
    const pct=catTerms.length?Math.round(known/catTerms.length*100):0;
    const card=document.createElement('button');card.type='button';card.className='deck-card';
    card.innerHTML=`<span class="deck-name">${cat}</span><span class="deck-count">${catTerms.length} cards · ${pct}% known</span><span class="deck-progress-bar"><span class="deck-progress-fill" style="width:${pct}%"></span></span>`;
    card.onclick=()=>startDeck(cat);
    grid.appendChild(card);
  });
}

function startDeck(cat){
  const selectedCategory=cat==='__current__'?activeDeckCategory:cat;
  activeDeckCategory=selectedCategory;
  deck=selectedCategory==='__all__'?[...terms]:terms.filter(t=>t.cat===selectedCategory);
  deck=[...deck].sort(()=>Math.random()-0.5);
  currentIdx=0;
  document.getElementById('deck-select').style.display='none';
  const cs=document.getElementById('card-study');
  cs.style.display='block';
  cs.innerHTML=`
    <div class="deck-back-row">
      <button type="button" class="btn" onclick="backToDecks()">← Decks</button>
      <span class="deck-active-label">${selectedCategory==='__all__'?'All Terms — '+deck.length+' cards':selectedCategory+' — '+deck.length+' cards'}</span>
    </div>
    <div class="card-counter" id="fc-counter">Card 1 of ${deck.length}</div>
    <div class="progress-bar"><div class="progress-fill" id="fc-progress" style="width:0%"></div></div>
    <div class="flashcard-area">
      <button type="button" class="flashcard" id="flashcard" aria-pressed="false" aria-label="Reveal definition" onclick="flipCard()">
        <span class="card-face card-front" aria-hidden="false">
          <span class="card-label">Select to reveal definition</span>
          <span class="card-term" id="fc-term">—</span>
          <span class="card-hint" id="fc-category"></span>
        </span>
        <span class="card-face card-back" aria-hidden="true">
          <span class="card-label">Definition</span>
          <span class="card-definition" id="fc-def"></span>
          <span class="card-category" id="fc-cat-back"></span>
        </span>
      </button>
    </div>
    <div class="fc-controls">
      <button type="button" class="btn danger" onclick="markCard('learning')">Still Learning</button>
      <button type="button" class="btn" onclick="nextCard()">Skip →</button>
      <button type="button" class="btn success" onclick="markCard('known')">Got It ✓</button>
    </div>
    <div class="fc-controls">
      <button type="button" class="btn" onclick="shuffleCards()">Shuffle</button>
      <button type="button" class="btn primary" onclick="backToDecks()">← All Decks</button>
    </div>`;
  renderFlashcard();
}

function backToDecks(){
  document.getElementById('card-study').style.display='none';
  document.getElementById('deck-select').style.display='block';
  buildDeckGrid();
}

function renderFlashcard(){
  if(currentIdx>=deck.length){showDeckComplete();return;}
  const card=deck[currentIdx];
  isFlipped=false;
  const fc=document.getElementById('flashcard');
  if(fc){
    fc.classList.remove('flipped');
    fc.setAttribute('aria-pressed','false');
    fc.setAttribute('aria-label','Reveal definition for '+card.term);
    const front=fc.querySelector('.card-front');
    const back=fc.querySelector('.card-back');
    if(front)front.setAttribute('aria-hidden','false');
    if(back)back.setAttribute('aria-hidden','true');
  }
  const t=document.getElementById('fc-term');if(t)t.textContent=card.term;
  const c=document.getElementById('fc-category');if(c)c.textContent='Category: '+card.cat;
  const d=document.getElementById('fc-def');if(d)d.textContent=card.def;
  const cb=document.getElementById('fc-cat-back');if(cb)cb.textContent=card.cat;
  const p=document.getElementById('fc-progress');if(p)p.style.width=Math.max(1,Math.round(currentIdx/deck.length*100))+'%';
  const ct=document.getElementById('fc-counter');if(ct)ct.textContent='Card '+(currentIdx+1)+' of '+deck.length;
  const oi=terms.indexOf(card);
  if(status[oi]==='unseen'){status[oi]='seen';updateStats();}
}

function flipCard(){
  isFlipped=!isFlipped;
  const fc=document.getElementById('flashcard');
  if(!fc)return;
  fc.classList.toggle('flipped',isFlipped);
  fc.setAttribute('aria-pressed',isFlipped?'true':'false');
  fc.setAttribute('aria-label',isFlipped?'Show term':'Reveal definition');
  const front=fc.querySelector('.card-front');
  const back=fc.querySelector('.card-back');
  if(front)front.setAttribute('aria-hidden',isFlipped?'true':'false');
  if(back)back.setAttribute('aria-hidden',isFlipped?'false':'true');
}
function nextCard(){currentIdx=(currentIdx+1)%deck.length;renderFlashcard();}
function markCard(s){
  const oi=terms.indexOf(deck[currentIdx]);status[oi]=s;
  if(s==='known')globalStreak++;else globalStreak=0;
  updateStats();
  if(currentIdx+1>=deck.length)showDeckComplete();else nextCard();
}
function shuffleCards(){deck=[...deck].sort(()=>Math.random()-0.5);currentIdx=0;renderFlashcard();}
function showDeckComplete(){
  const cs=document.getElementById('card-study');
  cs.innerHTML=`<div class="deck-complete"><h2>Deck Complete ✓</h2><p>All ${deck.length} cards. You're becoming dangerous.</p></div>
  <div class="fc-controls"><button type="button" class="btn" onclick="backToDecks()">← All Decks</button><button type="button" class="btn primary" onclick="startDeck('__current__')">Reshuffle ↺</button></div>`;
}


function nextQuiz(){
  quizAnswered=false;
  document.getElementById('quiz-feedback').style.display='none';
  document.getElementById('quiz-next-btn').textContent='Next Question →';
  const type=qTypes[Math.floor(Math.random()*3)];
  const ci=Math.floor(Math.random()*terms.length);
  const correct=terms[ci];
  let qText,correctAnswer;
  if(type==='define'){qText='Define: "'+correct.term+'"';correctAnswer=correct.def;document.getElementById('quiz-type-label').textContent='What does it mean?';}
  else if(type==='reverse'){qText=correct.def;correctAnswer=correct.term;document.getElementById('quiz-type-label').textContent='Name this term';}
  else{qText='Which category does "'+correct.term+'" belong to?';correctAnswer=correct.cat;document.getElementById('quiz-type-label').textContent='Which category?';}
  document.getElementById('quiz-question-text').textContent=qText;
  let wrong=terms.filter((_,i)=>i!==ci).sort(()=>Math.random()-0.5).slice(0,3);
  let opts;
  if(type==='define')opts=[correct.def,...wrong.map(t=>t.def)];
  else if(type==='reverse')opts=[correct.term,...wrong.map(t=>t.term)];
  else{const cats=[...new Set(terms.map(t=>t.cat))].filter(c=>c!==correct.cat).sort(()=>Math.random()-0.5).slice(0,3);opts=[correct.cat,...cats];}
  opts=opts.sort(()=>Math.random()-0.5);
  const letters=['A','B','C','D'];
  const container=document.getElementById('quiz-options');container.innerHTML='';
  opts.forEach((opt,i)=>{
    const btn=document.createElement('button');btn.className='quiz-option';
    btn.innerHTML=`<span class="opt-letter">${letters[i]}</span><span>${opt}</span>`;
    btn.onclick=()=>selectOpt(btn,opt,correctAnswer,correct);
    container.appendChild(btn);
  });
}
function selectOpt(btn,selected,correct,term){
  if(quizAnswered)return;quizAnswered=true;qTotal++;
  document.getElementById('q-total').textContent=qTotal;
  document.querySelectorAll('.quiz-option').forEach(b=>b.disabled=true);
  const fb=document.getElementById('quiz-feedback');fb.style.display='block';
  const oi=terms.indexOf(term);
  if(selected===correct){btn.classList.add('correct');qCorrect++;globalStreak++;document.getElementById('q-correct').textContent=qCorrect;fb.className='quiz-feedback';fb.innerHTML='<strong>Correct.</strong>';status[oi]='known';}
  else{btn.classList.add('wrong');qWrong++;globalStreak=0;document.getElementById('q-wrong').textContent=qWrong;fb.className='quiz-feedback wrong';fb.innerHTML='<strong>Not quite.</strong> Correct: <em>'+correct+'</em>';document.querySelectorAll('.quiz-option').forEach(b=>{if(b.querySelector('span:last-child').textContent===correct)b.classList.add('correct');});status[oi]='learning';}
  updateStats();
}

function buildCatFilters(){
  const cats=['All',...new Set(terms.map(t=>t.cat))];
  const c=document.getElementById('cat-filters');c.innerHTML='';
  cats.forEach(cat=>{
    const btn=document.createElement('button');btn.className='cat-chip'+(cat==='All'?' active':'');btn.textContent=cat;
    btn.onclick=()=>{activeCategory=cat;document.querySelectorAll('.cat-chip').forEach(b=>b.classList.remove('active'));btn.classList.add('active');filterGlossary();};
    c.appendChild(btn);
  });
}
function filterGlossary(){
  const q=(document.getElementById('glossary-search')||{value:''}).value.toLowerCase();
  const grid=document.getElementById('glossary-grid');grid.innerHTML='';
  const filtered=terms.filter(t=>(activeCategory==='All'||t.cat===activeCategory)&&(!q||t.term.toLowerCase().includes(q)||t.def.toLowerCase().includes(q)));
  const ce=document.getElementById('gloss-count');if(ce)ce.textContent='Showing '+filtered.length+' of '+terms.length+' terms';
  if(!filtered.length){grid.innerHTML='<div class="empty">No terms match.</div>';return;}
  filtered.forEach(t=>{
    const item=document.createElement('button');item.type='button';item.className='gloss-item';
    const definitionId='gloss-def-'+terms.indexOf(t);
    item.setAttribute('aria-expanded','false');
    item.setAttribute('aria-controls',definitionId);
    item.innerHTML=`<span class="gloss-term-row"><span class="gloss-term">${t.term}</span><span class="cat-badge">${t.cat}</span></span><span class="gloss-def" id="${definitionId}">${t.def}</span>`;
    item.onclick=()=>{
      const expanded=item.classList.toggle('open');
      item.setAttribute('aria-expanded',expanded?'true':'false');
    };
    grid.appendChild(item);
  });
}

function nextChallenge(){
  challengeScored=false;
  document.getElementById('challenge-reveal').style.display='none';
  document.getElementById('challenge-verdict').style.display='none';
  document.getElementById('challenge-input').value='';
  document.getElementById('challenge-input').disabled=false;
  document.getElementById('challenge-btn-row').innerHTML=`<button type="button" class="btn primary" onclick="revealChallenge()">Reveal Answer</button>`;
  if(challengePos>=challengedTerms.length){challengedTerms=[...terms].sort(()=>Math.random()-0.5);challengePos=0;}
  const t=challengedTerms[challengePos++];
  document.getElementById('challenge-term').textContent=t.term;
  document.getElementById('challenge-cat').textContent='Category: '+t.cat;
  document.getElementById('challenge-answer').textContent=t.def;
  currentChallengeAnswer=t.def;
}

function scoreSimilarity(typed,actual){
  if(!typed||typed.trim().length<3)return 0;
  const stop=new Set(['that','this','with','from','have','which','they','their','used','uses','using','into','over','when','where','what','will','been','more','also','both','each','such','than','then','are','for','the','and','can','not','its','has','how','any','all','one','two','very','most']);
  const norm=s=>s.toLowerCase().replace(/[^a-z0-9\s]/g,'').split(/\s+/).filter(w=>w.length>3&&!stop.has(w));
  const ak=norm(actual),tk=norm(typed);
  if(!ak.length)return 0;
  return ak.filter(aw=>tk.some(tw=>tw.includes(aw)||aw.includes(tw))).length/ak.length;
}

function revealChallenge(){
  if(challengeScored)return;
  challengeScored=true;
  const typed=document.getElementById('challenge-input').value;
  document.getElementById('challenge-input').disabled=true;
  document.getElementById('challenge-reveal').style.display='block';
  const score=scoreSimilarity(typed,currentChallengeAnswer);
  const correct=score>=0.3;
  if(correct){challengeStreak++;globalStreak++;}else{challengeStreak=0;globalStreak=0;}
  document.getElementById('challenge-streak').textContent=challengeStreak;
  updateStats();
  const verdict=document.getElementById('challenge-verdict');
  verdict.style.display='block';
  if(!typed||typed.trim().length<3){verdict.textContent='no answer entered';verdict.style.color='var(--theme-muted-text)';}
  else if(score>=0.5){verdict.textContent='✓ solid — key concepts covered';verdict.style.color='var(--success)';}
  else if(score>=0.3){verdict.textContent='~ partial — some concepts matched';verdict.style.color='var(--theme-primary-text)';}
  else{verdict.textContent='✗ key concepts missing';verdict.style.color='var(--danger)';}
  document.getElementById('challenge-btn-row').innerHTML=`<button type="button" class="btn primary" onclick="nextChallenge()">Next Term →</button>`;
}

function resetProgress(){
  if(!confirm('Reset all progress? This cannot be undone.')) return;
  status={};
  qCorrect=0;qWrong=0;qTotal=0;
  globalStreak=0;challengeStreak=0;
  terms.forEach((_,i)=>{status[i]='unseen';});
  try{localStorage.removeItem(LS_KEY);}catch(e){}
  document.getElementById('q-correct').textContent='0';
  document.getElementById('q-wrong').textContent='0';
  document.getElementById('q-total').textContent='0';
  document.getElementById('challenge-streak').textContent='0';
  buildDeckGrid();
  updateStats();
}



function activateMode(name){
  const button=document.querySelector('.tab-btn[data-tab="'+name+'"]');
  if(!button)return;
  switchTab(name,button);
  document.querySelector('.workspace').scrollIntoView({behavior:'smooth',block:'start'});
}

function openFromHero(mode,topic){
  activateMode(mode);
  window.setTimeout(function(){
    if(topic&&typeof openTopic==='function')openTopic(topic);
  },420);
}

function initExperience(){
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer=window.matchMedia('(pointer: fine)').matches;

  if(!reduced){
    document.querySelectorAll('.title-inner').forEach(function(element,index){
      element.animate(
        [{opacity:.01,transform:'translateY(24px)'},{opacity:1,transform:'translateY(0)'}],
        {duration:760,delay:120+index*100,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'}
      );
    });

    document.querySelectorAll('.hero-kicker,.hero-desc,.hero-actions,.hero-meta,.site-header').forEach(function(element,index){
      element.animate(
        [{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],
        {duration:680,delay:80+index*95,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'}
      );
    });

    document.querySelectorAll('.lab-node:not(.node-glossary)').forEach(function(element,index){
      element.animate(
        [{opacity:0,transform:'translateY(18px) scale(.88)'},{opacity:1,transform:'translateY(0) scale(1.03)'},{opacity:1,transform:'translateY(0) scale(1)'}],
        {duration:820,delay:360+index*85,easing:'cubic-bezier(.2,.9,.3,1.2)',fill:'both'}
      );
    });
    document.querySelectorAll('.lab-core,.node-glossary').forEach(function(element,index){
      element.animate(
        [{opacity:0},{opacity:1}],
        {duration:760,delay:420+index*100,easing:'ease-out',fill:'both'}
      );
    });
  }

  const prism=document.getElementById('glassPrism');
  const lab=document.getElementById('prismLab');
  if(prism&&lab&&finePointer&&!reduced){
    let prismFrame=0;
    let prismX=0;
    let prismY=0;
    const renderPrism=function(){
      lab.style.transform='perspective(1300px) rotateY('+(prismX*3.2)+'deg) rotateX('+(-prismY*2.8)+'deg) translateZ(0)';
      prismFrame=0;
    };
    prism.addEventListener('pointermove',function(event){
      const rect=prism.getBoundingClientRect();
      prismX=(event.clientX-rect.left)/rect.width-.5;
      prismY=(event.clientY-rect.top)/rect.height-.5;
      if(!prismFrame)prismFrame=requestAnimationFrame(renderPrism);
    },{passive:true});
    prism.addEventListener('pointerleave',function(){
      prismX=0;
      prismY=0;
      if(!prismFrame)prismFrame=requestAnimationFrame(renderPrism);
    },{passive:true});
  }

  const revealTargets=document.querySelectorAll('.topic-card,.deck-card,.learn-card,.tool-card,.expandable,.gloss-item,.quiz-header,.challenge-wrap');
  revealTargets.forEach(function(element){element.classList.add('reveal-item')});
  const observer=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}
    });
  },{threshold:.08,rootMargin:'0px 0px -40px 0px'});
  revealTargets.forEach(function(element){observer.observe(element)});

}




function setThemeVariable(name,value){
  document.documentElement.style.setProperty(name,value);
}

function applyLivingPalette(name){
  const fallbackName='auroraBlossom';
  const theme=livingPalettes[name]||livingPalettes[fallbackName];
  const activeName=livingPalettes[name]?name:fallbackName;
  const colors=theme.colors;

  colors.forEach(function(color,index){
    setThemeVariable('--palette-'+(index+1),color);
  });

  const themeVars={
    '--theme-darkest':theme.darkest,
    '--theme-deep':theme.deep,
    '--theme-primary':theme.primary,
    '--theme-accent':theme.accent,
    '--theme-highlight':theme.highlight,
    '--theme-surface':theme.surface,
    '--theme-surface-2':theme.surface2,
    '--theme-ink':theme.ink,
    '--theme-ink-soft':theme.inkSoft,
    '--theme-muted':theme.muted,
    '--theme-primary-text':theme.primaryText,
    '--theme-muted-text':theme.mutedText,
    '--theme-control':theme.control,

    // Map the new theme into the existing design tokens so every component changes.
    '--deep-space':theme.darkest,
    '--deep-space-2':theme.deep,
    '--yale':theme.deep,
    '--baltic':theme.primary,
    '--blue-bell':theme.accent,
    '--aqua':theme.highlight,
    '--ink':theme.ink,
    '--ink-soft':theme.inkSoft,
    '--muted':theme.muted,
    '--page':theme.surface,
    '--page-deep':theme.surface2,
    '--paper':theme.surface,
    '--paper-2':theme.surface2,
    '--paper-3':theme.highlight,
    '--line':'color-mix(in srgb, '+theme.darkest+' 16%, transparent)',
    '--line-2':'color-mix(in srgb, '+theme.primary+' 30%, transparent)',
    '--success':theme.deep,
    '--success-bg':'color-mix(in srgb, '+theme.accent+' 12%, transparent)',
    '--shadow':'0 28px 80px color-mix(in srgb, '+theme.darkest+' 18%, transparent)',
    '--shadow-soft':'0 14px 34px color-mix(in srgb, '+theme.darkest+' 11%, transparent)',
    '--card-back':theme.darkest
  };

  Object.entries(themeVars).forEach(function(entry){
    setThemeVariable(entry[0],entry[1]);
  });

  document.documentElement.dataset.theme=activeName;
  const metaTheme=document.querySelector('meta[name="theme-color"]');
  if(metaTheme)metaTheme.setAttribute('content',theme.darkest);

  document.querySelectorAll('.palette-choice').forEach(function(button){
    const buttonTheme=livingPalettes[button.dataset.palette];
    const swatch=button.querySelector('.palette-swatch');
    if(buttonTheme&&swatch){
      swatch.style.background='linear-gradient(135deg,'+buttonTheme.colors.join(',')+')';
    }
    const selected=button.dataset.palette===activeName;
    button.setAttribute('aria-pressed',selected?'true':'false');
    button.title=buttonTheme?buttonTheme.label:'';
  });

  try{localStorage.setItem(PALETTE_KEY,activeName)}catch(error){}
}

document.querySelectorAll('.palette-choice').forEach(function(button){
  button.addEventListener('click',function(){applyLivingPalette(button.dataset.palette)});
});

let savedLivingPalette='auroraBlossom';
try{
  const saved=localStorage.getItem(PALETTE_KEY);
  savedLivingPalette=livingPalettes[saved]?saved:'auroraBlossom';
}catch(error){}
applyLivingPalette(savedLivingPalette);

Object.assign(window,{
  saveProgress,
  loadProgress,
  init,
  initTabKeyboard,
  switchTab,
  toggleExpand,
  openTopic,
  closeTopic,
  updateStats,
  buildDeckGrid,
  startDeck,
  backToDecks,
  renderFlashcard,
  flipCard,
  nextCard,
  markCard,
  shuffleCards,
  showDeckComplete,
  nextQuiz,
  selectOpt,
  buildCatFilters,
  filterGlossary,
  nextChallenge,
  scoreSimilarity,
  revealChallenge,
  resetProgress,
  activateMode,
  openFromHero,
  initExperience,
  applyLivingPalette
});

init();
initExperience();
