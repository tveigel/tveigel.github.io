export function clock(seconds) {
  const whole = Math.max(0, Math.floor(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

export function houseClock(minutes) {
  return `${String(Math.floor(minutes)).padStart(2, '0')}:${String(Math.round((minutes % 1) * 60)).padStart(2, '0')}`;
}

export function flatten(chapters) {
  return chapters.flatMap(chapter => chapter.beats.map((beat, index) => ({
    ...beat, chapterId: chapter.id, chapterTitle: chapter.title, firstInChapter: index === 0
  })));
}

export function cueAt(beats, seconds) {
  let low = 0, high = beats.length - 1;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (beats[mid].start <= seconds) low = mid;
    else high = mid - 1;
  }
  return beats[low];
}

export function advance(seconds, elapsedMilliseconds, speed, duration) {
  return Math.min(duration, Math.max(0, seconds + Math.max(0, elapsedMilliseconds) / 1000 * speed));
}

export function cueProgress(beat, seconds) {
  return Math.max(0, Math.min(1, (seconds - beat.start) / beat.duration));
}
