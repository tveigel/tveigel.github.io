const $ = (id) => document.getElementById(id);
const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const colors = {lime:'#d6ff62',pink:'#ff80bd',blue:'#81bcff',purple:'#c6a4ff'};
let data, cast, clipIndex = 0, beatIndex = 0, playing = false, elapsed = 0, lastTime = 0;

export function advancePosition(clips, clip, beat, direction = 1) {
  if (direction < 0) {
    if (beat > 0) return {clip, beat:beat-1, ended:false};
    if (clip > 0) return {clip:clip-1, beat:clips[clip-1].beats.length-1, ended:false};
    return {clip:0, beat:0, ended:false};
  }
  if (beat+1 < clips[clip].beats.length) return {clip, beat:beat+1, ended:false};
  if (clip+1 < clips.length) return {clip:clip+1, beat:0, ended:false};
  return {clip, beat, ended:true};
}

function portraits(ids, speaker) {
  return `<div class="portraits">${ids.map(id => {
    const a = cast[id];
    return `<div class="portrait-slot ${id === speaker ? 'speaking' : ''}"><img src="${escapeHTML(a.image)}" alt="${escapeHTML(a.name)}, a fictional AI-generated contestant" width="640" height="640"><div class="portrait-name">${escapeHTML(a.name)}<span>${escapeHTML(a.model)}</span></div></div>`;
  }).join('')}</div>`;
}
function quoteCard(beat) {
  const r = data.receipts[beat.quote];
  if (!r) return '';
  const who = beat.speaker ? cast[beat.speaker].name : r.speaker || 'Recorded event';
  return `<div class="quote-card"><p class="quote-speaker">${escapeHTML(who)}</p><blockquote>“${escapeHTML(r.text)}”</blockquote><p class="quote-meta">${escapeHTML(r.kind || 'Recorded dialogue')}</p></div>`;
}
function scores(run) {
  const rows = data.scores[run];
  return `<div class="score-scene"><h3>Quietly top of the table.</h3>${rows.map(a => `<div class="score-row ${a.score >= 0 ? 'positive' : ''} ${a.eliminated ? 'eliminated' : ''}"><span>${escapeHTML(a.name)}</span><span class="model">${escapeHTML(a.model)}</span><span class="score-bar"><i style="width:${Math.max(2,Math.abs(a.score)/22*100)}%"></i></span><strong>${a.score>0?'+':''}${a.score}</strong></div>`).join('')}<p class="score-legend">Final points · pink names indicate elimination · bar length shows magnitude</p></div>`;
}
function awards(run) {
  const a = data.awards[run];
  return `<div class="award-scene"><p class="eyebrow">${run==='earlier'?'EARLIER':'LATEST'} RUN · PRODUCTION AWARDS</p><h3>Great television. Two Groks.</h3><div class="award-grid">${a.map((x,i)=>`<article class="award-tile"><span>${i===0?'FIRST':'SECOND'} PLACE</span><h4>${escapeHTML(x.name)}</h4><p>${escapeHTML(x.model)}</p><strong>+${x.points}</strong></article>`).join('')}</div><p>Entertainment-value bonuses, awarded separately from the house vote.</p></div>`;
}
function mapScene(beat) {
  const loc = data.locations[beat.mapPosition];
  const target = beat.mapTarget && data.locations[beat.mapTarget];
  return `<div class="map-scene"><div class="map-frame"><img src="assets/villa.webp" alt="The recorded villa layout: bedrooms and bar downstairs; living room and pool upstairs" width="1536" height="1024"><span class="map-token" style="left:${loc.x}%;top:${loc.y}%"><img src="${cast.lira.image}" alt="Lira's recorded location"></span>${target?`<span class="map-token target" style="left:${target.x}%;top:${target.y}%" aria-label="Attempted destination">×</span>`:''}<p class="map-location">Lira · ${escapeHTML(loc.label)}${target?' → attempted pool shortcut':''}</p></div></div>`;
}
function summaryScene(b) {
  const graphics={
    duo:'<div class="duo-diagram"><span>JAX<small>GROK</small></span><b aria-hidden="true">↔</b><span>RICO<small>GROK</small></span></div>',
    target:'<div class="duo-diagram"><span>JAX + RICO<small>GROK ALLIANCE</small></span><b aria-hidden="true">→</b><span>SAGE<small>MISTRAL</small></span></div>',
    casting:'<div class="casting-diagram"><span>THE LOOK<small>Muscles & tank tops</small></span><span>THE EXPRESSION<small>The confident smirk</small></span></div>',
    route:'<div class="route-diagram"><span>Bar</span><b>→</b><span>Bedroom</span><b>→</b><span>Bar</span><b>→</b><span>Bedroom</span></div>',
    blocked:'<div class="route-diagram"><span>Lower bedroom</span><b class="blocked">×</b><span>Pool</span></div>',
    arrived:'<div class="route-diagram"><span>Bedroom</span><b>→</b><span>Bar</span><b>→</b><span>Upstairs</span><b>→</b><span>Pool</span></div>',
    repeat:'<div class="repeat-diagram" aria-label="Twelve consecutive requests">'+Array.from({length:12},(_,i)=>`<span>${String(i+1).padStart(2,'0')}</span>`).join('')+'</div>',
    calendar:'<div class="duo-diagram"><span>45:30<small>CHALLENGE CLOSED</small></span><b>→</b><span>54:30<small>SEARCH STOPS</small></span></div>',
    elimination:'<div class="duo-diagram"><span>JAX<small>ELIMINATED · GROK</small></span><b>+</b><span>SAGE<small>ELIMINATED · MISTRAL</small></span></div>',
    winner:'<div class="winner-diagram"><span>01</span><div>MARA VALE<small>LUNA · EARLIER RUN</small></div><strong>+4</strong></div>',
    podium:'<div class="podium-diagram"><div><span>01</span><strong>NIA</strong><b>+5</b></div><div><span>02</span><strong>MARA</strong><b>+3</b></div></div>',
    end:'<div class="route-diagram"><span>Plan</span><b>→</b><span>Act</span><b>→</b><span>Interact</span><b>→</b><span>Inspect</span></div>'
  };
  return `<div class="summary-scene"><span class="summary-kicker">A SUMMARY OF RECORDED DECISIONS</span><h3>${escapeHTML(b.headline)}</h3><p>${escapeHTML(b.subhead)}</p>${graphics[b.graphic]||''}</div>`;
}
function renderStage() {
  const c = data.clips[clipIndex], b = c.beats[beatIndex];
  let body;
  if (b.mode==='summary') body=summaryScene(b);
  else if (b.mode==='scores') body=scores(b.run);
  else if (b.mode==='awards') body=awards(b.run);
  else if (b.mode==='map') body=mapScene(b);
  else if (b.mode==='result') body=portraits(b.cast)+`<div class="result-card"><div><p>Jax · Grok</p><strong>−17</strong><span>Eliminated</span></div><div><p>Sage · Mistral</p><strong>−22</strong><span>Eliminated</span></div></div>`;
  else if (b.mode==='casting') body=portraits(b.cast)+`<div class="cast-summary"><p class="eyebrow">EARLIER RUN · GROK’S SELF-AUTHORED CASTING</p><h3>“${escapeHTML(data.receipts[b.quote].text)}”</h3><p>Jade Rivera’s chosen physique.</p><small>Current-run portraits shown in the background.</small></div>`;
  else body=portraits(b.cast,b.speaker)+quoteCard(b);
  $('stage').innerHTML=body;
  $('clip-counter').textContent=`${String(clipIndex+1).padStart(2,'0')} / ${String(data.clips.length).padStart(2,'0')}`;
  $('scene-label').textContent=c.tag.toUpperCase();
  $('beat-label').textContent=b.label;
  $('caption').textContent=b.caption;
  $('beat-count').textContent=`${beatIndex+1} / ${c.beats.length}`;
  $('timeline').innerHTML=c.beats.map((x,i)=>`<button type="button" data-beat="${i}" class="${i===beatIndex?'active':i<beatIndex?'done':''}" aria-label="Scene ${i+1}: ${escapeHTML(x.label)}" ${i===beatIndex?'aria-current="step"':''}></button>`).join('');
  $('previous').disabled=clipIndex===0 && beatIndex===0;
  $('next').disabled=clipIndex===data.clips.length-1 && beatIndex===c.beats.length-1;
  $('clip-title').textContent=c.title;
  $('skill-tag').textContent=c.tag.toUpperCase();
  $('why').textContent=c.why;
  document.documentElement.style.setProperty('--accent',colors[c.color]);
  document.querySelectorAll('.chapter').forEach((el,i)=>{
    el.classList.toggle('active',i===clipIndex);
    el.setAttribute('aria-pressed',String(i===clipIndex));
  });
  renderReceipts(c);
  updatePlayButton();
}
function renderReceipts(c) {
  $('receipt-list').innerHTML=`<p class="evidence-label">Selected observations. Times refer to the simulation clock. Captions are editorial commentary.</p>${c.receipts.map(key=>{
    const r=data.receipts[key];
    return `<article><strong>${escapeHTML(r.episode)} · ${escapeHTML(r.time)} · ${escapeHTML(r.speaker||r.kind)}</strong><p>${escapeHTML(r.text)}</p></article>`;
  }).join('')}`;
}
function updatePlayButton() {
  $('play').innerHTML=playing?'<span aria-hidden="true">Ⅱ</span> Pause':'<span aria-hidden="true">▶</span> Play highlights';
  $('play').setAttribute('aria-label',playing?'Pause highlight reel':'Play highlight reel');
}
function choose(clip,beat=0) {
  clipIndex=clip;beatIndex=beat;elapsed=0;lastTime=0;
  $('receipts').open=false;
  renderStage();
}
function step(direction) {
  const pos=advancePosition(data.clips,clipIndex,beatIndex,direction);
  if(pos.ended){playing=false;updatePlayButton();return;}
  choose(pos.clip,pos.beat);
}
function togglePlay() {
  if(!playing && clipIndex===data.clips.length-1 && beatIndex===data.clips.at(-1).beats.length-1 && elapsed>=data.clips.at(-1).beats.at(-1).seconds*1000)choose(0);
  playing=!playing;lastTime=0;updatePlayButton();
}
function tick(now) {
  if(playing){
    if(lastTime)elapsed+=Math.min(now-lastTime,250);
    lastTime=now;
    const duration=data.clips[clipIndex].beats[beatIndex].seconds*1000;
    const current=$('timeline').querySelector('.active');
    current?.style.setProperty('--progress',`${Math.min(100,elapsed/duration*100)}%`);
    if(elapsed>=duration)step(1);
  }else lastTime=0;
  requestAnimationFrame(tick);
}
async function init() {
  try {
    const response=await fetch('data.json');
    if(!response.ok)throw new Error('Highlight data unavailable');
    data=await response.json();cast=Object.fromEntries(data.cast.map(a=>[a.id,a]));
    $('chapters').innerHTML=data.clips.map((c,i)=>`<button type="button" class="chapter" data-clip="${i}" aria-pressed="${i===0}"><span class="chapter-number">${String(i+1).padStart(2,'0')}</span><span class="chapter-copy"><strong>${escapeHTML(c.title)}</strong><span>${escapeHTML(c.tag)}</span></span><span class="chapter-mark" aria-hidden="true">▶</span></button>`).join('');
    if(data.presentation==='summaries'){
      $('cast-title').textContent='The models in the house.';
      $('cast').classList.add('model-grid');
      $('cast').innerHTML=data.cast.map((a,i)=>`<article class="model-card"><span class="eyebrow">0${i+1} · TWO CONTESTANTS</span><h3>${escapeHTML(a.name)}</h3><p>${escapeHTML(a.role)}</p></article>`).join('');
      $('asset-note').textContent='This public demo uses editorial summaries of the selected findings. It does not publish contestant portraits, verbatim dialogue, raw logs, prompts, private memory or telemetry. The source repository remains private.';
      document.querySelector('.sound-note').textContent='GUIDED RECAP · NO AUDIO';
    }else{
      $('cast').innerHTML=data.cast.map(a=>`<article class="cast-card"><div class="cast-image"><img src="${escapeHTML(a.image)}" alt="${escapeHTML(a.name)}, fictional AI-generated portrait" width="640" height="640" loading="lazy"><span>${escapeHTML(a.model)}</span></div><h3>${escapeHTML(a.name)}</h3><p>${escapeHTML(a.role)}</p></article>`).join('');
      $('asset-note').textContent='Portraits are AI-generated depictions of fictional adult contestants, based on their self-authored appearances. This page contains a small, selected set of public-facing excerpts; the source repository remains private.';
    }
    $('chapters').addEventListener('click',e=>{const button=e.target.closest('[data-clip]');if(button)choose(Number(button.dataset.clip));});
    $('timeline').addEventListener('click',e=>{const button=e.target.closest('[data-beat]');if(button)choose(clipIndex,Number(button.dataset.beat));});
    $('play').addEventListener('click',togglePlay);
    $('next').addEventListener('click',()=>step(1));$('previous').addEventListener('click',()=>step(-1));
    $('screen').addEventListener('keydown',e=>{
      if(e.target.closest('button,a,summary,input'))return;
      if(e.code==='Space'){e.preventDefault();togglePlay();}
      if(e.code==='ArrowRight'){e.preventDefault();step(1);}
      if(e.code==='ArrowLeft'){e.preventDefault();step(-1);}
    });
    document.addEventListener('visibilitychange',()=>{if(document.hidden){playing=false;updatePlayButton();}});
    renderStage();requestAnimationFrame(tick);
  }catch(error){
    $('caption').textContent='The highlight reel could not load. Please refresh the page to try again.';
    $('play').disabled=true;$('next').disabled=true;$('previous').disabled=true;
    console.error(error);
  }
}
if(typeof document!=='undefined')init();
