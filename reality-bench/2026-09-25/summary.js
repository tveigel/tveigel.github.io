// The article and all transcripts are readable without JavaScript.
function openBallot(id) {
  const target = document.getElementById(id);
  if (!(target instanceof HTMLDetailsElement) || !target.classList.contains('ballot-detail')) return;
  document.querySelectorAll('.ballot-detail[open]').forEach(other => {
    if (other !== target) other.open = false;
  });
  target.open = true;
  let parent = target.parentElement?.closest('details');
  while (parent) {
    parent.open = true;
    parent = parent.parentElement?.closest('details');
  }
  target.querySelector('summary').focus({preventScroll:true});
  target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
document.querySelectorAll('[data-ballot]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const id = link.dataset.ballot;
    history.pushState(null,'',`#${id}`);
    openBallot(id);
  });
});
function restoreHash() { openBallot(location.hash.slice(1)); }
addEventListener('hashchange',restoreHash);
addEventListener('popstate',restoreHash);
if (location.hash.startsWith('#ballot-')) restoreHash();
