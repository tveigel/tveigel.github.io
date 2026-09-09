import { clock, houseClock, flatten, cueAt, advance, cueProgress } from './player-core.mjs';

const $ = selector => document.querySelector(selector);
const playButton = $('#play');
const restartButton = $('#restart');
const slider = $('#progress');
const speedSelect = $('#speed');
const status = $('#play-status');
const map = $('#house-map');
const offstage = $('#map-offstage');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const escapeHTML = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

async function main() {
  const response = await fetch('data.json');
  if (!response.ok) throw new Error(`Replay data returned ${response.status}`);
  const data = await response.json();
  const cast = Object.fromEntries(data.cast.map(a => [a.id, a]));
  const beats = flatten(data.chapters);
  const byId = Object.fromEntries(beats.map(b => [b.id, b]));
  const elements = Object.fromEntries(beats.map(b => [b.id, document.getElementById(b.id)]));
  let position = 0, playing = false, active = null, previousFrame = null;
  let raf = null, speed = Number(speedSelect.value), scrollReadyAt = 0;
  let manualScrollTimer = null;

  function drawMap(beat) {
    const state = beat.state;
    if (!state || beat.kind === 'casting' || beat.label === 'Private closing interview') {
      map.setAttribute('viewBox', '0 0 1536 1024');
      map.innerHTML = '<title id="map-title">The original villa map</title><image href="assets/villa.webp" width="1536" height="1024" opacity=".55"/>';
      offstage.hidden = false;
      offstage.textContent = !state ? 'Previous recording · different cast' : beat.kind === 'casting' ? 'Casting · before entering the villa' : 'Private closing interview · not heard by the house';
      return;
    }
    offstage.hidden = true;
    const room = data.rooms[state.location];
    const movement = state.movement;
    let bounds = room ? [...room.bounds] : [0, 0, 1536, 1024];
    if (movement) {
      const from = data.rooms[movement.origin], to = data.rooms[movement.destination];
      if (from && to) {
        const minX = Math.min(from.bounds[0], to.bounds[0]);
        const minY = Math.min(from.bounds[1], to.bounds[1]);
        bounds = [minX, minY, Math.max(from.bounds[0]+from.bounds[2], to.bounds[0]+to.bounds[2])-minX,
          Math.max(from.bounds[1]+from.bounds[3], to.bounds[1]+to.bounds[3])-minY];
      }
    }
    const padding = room ? 65 : 0;
    const view = [Math.max(0, bounds[0]-padding), Math.max(0, bounds[1]-padding),
      Math.min(1536, bounds[2]+padding*2), Math.min(1024, bounds[3]+padding*2)];
    map.setAttribute('viewBox', view.join(' '));
    const radius = Math.max(20, Math.min(41, view[2] / 19));
    let content = '<title id="map-title">'+escapeHTML(movement ? `${data.rooms[movement.origin]?.label} to ${data.rooms[movement.destination]?.label}` : room?.label || 'The villa at this moment')+'</title><image href="assets/villa.webp" width="1536" height="1024"/>';
    if (movement) {
      const from = data.rooms[movement.origin]?.anchor;
      const to = data.rooms[movement.destination]?.anchor;
      if (from && to) content += `<path d="M ${from[0]} ${from[1]} L ${to[0]} ${to[1]}" fill="none" stroke="#efffd0" stroke-width="12"/><path d="M ${from[0]} ${from[1]} L ${to[0]} ${to[1]}" fill="none" stroke="#577b2d" stroke-width="6" stroke-dasharray="12 9"/><circle cx="${to[0]}" cy="${to[1]}" r="12" fill="#d4f775" stroke="#385124" stroke-width="4"/>`;
    }
    const occupancy = {};
    for (const [id, location] of Object.entries(state.positions)) {
      if (!cast[id] || !data.rooms[location]) continue;
      const roomData = data.rooms[location];
      const index = occupancy[location] || 0;
      occupancy[location] = index+1;
      const slot = roomData.slots[index % roomData.slots.length];
      const x = slot[0] + (index >= roomData.slots.length ? 45 : 0);
      const y = slot[1] + (index >= roomData.slots.length ? 30 : 0);
      const a = cast[id];
      const focused = id === state.focus;
      content += `<defs><clipPath id="clip-${id}"><circle cx="${x}" cy="${y}" r="${radius}"/></clipPath></defs><circle cx="${x}" cy="${y}" r="${radius+4}" fill="${focused ? '#d4f775' : '#fff'}" stroke="${focused ? '#345426' : '#737a6b'}" stroke-width="${focused ? 5 : 2}"/><image href="${escapeHTML(a.image)}" x="${x-radius}" y="${y-radius}" width="${radius*2}" height="${radius*2}" clip-path="url(#clip-${id})"/><text x="${x}" y="${y+radius+21}" text-anchor="middle" font-size="${radius*.7}">${escapeHTML(a.short)}</text>`;
    }
    map.innerHTML = content;
  }

  function showBeat(beat, autoScroll = false) {
    if (active?.id === beat.id) return;
    if (active) elements[active.id].classList.remove('is-active');
    active = beat;
    elements[beat.id].classList.add('is-active');
    $('#house-time').textContent = houseClock(beat.time);
    $('#scene-location').textContent = beat.run === 'earlier' ? 'Previous recording' : beat.label === 'Private closing interview' ? 'Closing interview' : data.rooms[beat.location]?.label || beat.chapterTitle;
    const movement = beat.state?.movement;
    $('#scene-detail').textContent = movement ? `${cast[movement.actor].short}: ${data.rooms[movement.origin]?.label} → ${data.rooms[movement.destination]?.label}. Room-to-room movement from the recording.` :
      beat.actor ? `${cast[beat.actor].name} · ${cast[beat.actor].model} · ${beat.label || 'Recorded action'}` : beat.run === 'earlier' ? 'The cast and clock here belong to a separate run.' : beat.chapterTitle;
    for (const a of data.cast) {
      const member = document.querySelector(`[data-cast="${a.id}"]`);
      const score = document.querySelector(`[data-score="${a.id}"]`);
      const goal = document.querySelector(`[data-goal="${a.id}"]`);
      const points = beat.state?.scores[a.id];
      score.textContent = points === undefined ? '—' : String(points).replace('-', '−');
      score.classList.toggle('negative', points < 0);
      member.classList.toggle('focused', beat.actor === a.id || beat.targets?.includes(a.id));
      member.classList.toggle('is-out', Boolean(beat.state && beat.time >= 82 && ['participant_02','participant_07'].includes(a.id)));
      goal.textContent = beat.run === 'earlier' ? 'Different recording' : beat.time < 17 ? 'Chooses goal at 17:00' :
        a.goal[0].toUpperCase()+a.goal.slice(1)+(beat.state?.beds[a.id] ? ' · '+beat.state.beds[a.id] : '');
    }
    $('#score-caption').textContent = beat.run === 'earlier' ? 'The earlier scene has a different cast. The two runs are kept separate.' : beat.time >= 82 ? 'Final scores for this round. Jax and Sage are eliminated. None of the private tasks earned a confirmed bonus.' : 'Scores and model names are visible to you. Players only see their own points and don’t know the others’ models.';
    drawMap(beat);
    if (autoScroll) {
      const topElement = beat.firstInChapter ? document.getElementById(beat.chapterId) : elements[beat.id];
      const y = topElement.getBoundingClientRect().top + window.scrollY - $('.playback').offsetHeight - 22;
      window.scrollTo({top:y, behavior:reduceMotion ? 'instant' : 'smooth'});
      scrollReadyAt = performance.now()+500;
    }
  }

  function updateControls() {
    slider.value = position;
    $('#elapsed').textContent = `${clock(position)} / ${clock(data.duration)}`;
    slider.setAttribute('aria-valuetext', `${clock(position)} of ${clock(data.duration)}, ${active?.chapterTitle || ''}`);
  }

  function setPlaying(value) {
    playing = value;
    previousFrame = null;
    playButton.innerHTML = playing ? '<span aria-hidden="true">Ⅱ</span> Pause' : position >= data.duration ? '<span aria-hidden="true">↺</span> Watch again' : '<span aria-hidden="true">▶</span> Play the cut';
    playButton.setAttribute('aria-label', playing ? 'Pause the replay' : position >= data.duration ? 'Replay from the beginning' : 'Play the edited replay');
    status.textContent = playing ? 'Playing · scroll to pause.' : position >= data.duration ? 'End of the cut.' : 'Paused · read at your own pace.';
    if (raf) cancelAnimationFrame(raf);
    raf = playing ? requestAnimationFrame(frame) : null;
  }

  function seek(seconds, follow = false) {
    position = Math.max(0,Math.min(data.duration,seconds));
    showBeat(cueAt(beats,position),follow);
    updateControls();
  }

  function followLongBeat(now) {
    if (now < scrollReadyAt) return;
    const el = elements[active.id];
    const startElement = active.firstInChapter ? document.getElementById(active.chapterId).querySelector('.chapter-heading') : el;
    const startY = startElement.getBoundingClientRect().top + window.scrollY;
    const bottomY = el.getBoundingClientRect().bottom + window.scrollY;
    const offset = $('.playback').offsetHeight + 22;
    const visibleHeight = window.innerHeight - offset - 45;
    const travel = Math.max(0,bottomY-startY-visibleHeight);
    if (travel > 0) {
      const p = Math.max(0,Math.min(1,(cueProgress(active,position)-.15)/.7));
      window.scrollTo({top:startY-offset+travel*p,behavior:'instant'});
    }
  }

  function frame(now) {
    if (!playing) return;
    if (previousFrame !== null) position = advance(position,now-previousFrame,speed,data.duration);
    previousFrame = now;
    showBeat(cueAt(beats,position),true);
    updateControls();
    followLongBeat(now);
    if (position >= data.duration) { setPlaying(false); return; }
    raf = requestAnimationFrame(frame);
  }

  playButton.addEventListener('click', () => {
    if (!playing && position >= data.duration) {
      if (active) elements[active.id].classList.remove('is-active');
      active=null;seek(0,true);
    }
    if (!playing) {
      const el = active?.firstInChapter ? document.getElementById(active.chapterId) : elements[active.id];
      window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-$('.playback').offsetHeight-22,behavior:reduceMotion?'instant':'smooth'});
      scrollReadyAt=performance.now()+500;
    }
    setPlaying(!playing);
  });
  restartButton.addEventListener('click', () => {
    setPlaying(false);
    if (active) elements[active.id].classList.remove('is-active');
    active=null;seek(0,true);
  });
  slider.addEventListener('input', () => {setPlaying(false);seek(Number(slider.value),true);});
  speedSelect.addEventListener('change', () => {speed=Number(speedSelect.value);});
  document.querySelectorAll('[data-seek]').forEach(button => button.addEventListener('click', () => {
    seek(byId[button.dataset.seek].start,true);setPlaying(true);
  }));
  const pauseForReading = event => {
    if (!event.target.closest('.playback') && playing) setPlaying(false);
  };
  window.addEventListener('wheel',pauseForReading,{passive:true});
  window.addEventListener('touchstart',pauseForReading,{passive:true});
  window.addEventListener('keydown', event => {
    if (/INPUT|SELECT|BUTTON|TEXTAREA/.test(event.target.tagName)) return;
    if (event.code==='Space') {event.preventDefault();playButton.click();}
    else if (['ArrowDown','ArrowUp','PageDown','PageUp','Home','End'].includes(event.code)) setPlaying(false);
  });
  document.addEventListener('visibilitychange', () => {if(document.hidden && playing)setPlaying(false);});
  window.addEventListener('scroll', () => {
    if (playing || performance.now()<scrollReadyAt) return;
    clearTimeout(manualScrollTimer);
    manualScrollTimer=setTimeout(() => {
      if (playing || performance.now()<scrollReadyAt) return;
      const reference=$('.playback').getBoundingClientRect().bottom+Math.min(180,window.innerHeight*.22);
      let closest=beats[0],distance=Infinity;
      for (const b of beats) {
        const rect=elements[b.id].getBoundingClientRect();
        const gap=rect.top<=reference && rect.bottom>=reference ? 0 : Math.min(Math.abs(rect.top-reference),Math.abs(rect.bottom-reference));
        if(gap<distance){closest=b;distance=gap;}
      }
      if(closest.id!==active?.id)seek(closest.start,false);
    },120);
  },{passive:true});

  showBeat(beats[0]);updateControls();
  playButton.disabled=false;restartButton.disabled=false;slider.disabled=false;
  status.textContent='Read below, or press Play.';
}

main().catch(error => {
  status.textContent='Playback could not load. The complete cut is readable below.';
  console.error('Replay unavailable:',error);
});
