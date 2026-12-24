{
const pt = window.PT || {}, en = {};
const els = document.querySelectorAll('[data-i]');
els.forEach(e => en[e.dataset.i] = e.innerHTML);
const set = l => {
  const d = l === 'pt' ? pt : en;
  els.forEach(e => { if (d[e.dataset.i] != null) e.innerHTML = d[e.dataset.i]; });
  document.documentElement.lang = l === 'pt' ? 'pt-BR' : 'en';
  document.getElementById('en').setAttribute('aria-pressed', l === 'en');
  document.getElementById('pt').setAttribute('aria-pressed', l === 'pt');
  try { localStorage.setItem('lang', l); } catch (e) {}
};
document.getElementById('en').addEventListener('click', () => set('en'));
document.getElementById('pt').addEventListener('click', () => set('pt'));
let saved = 'en';
try { saved = localStorage.getItem('lang') || 'en'; } catch (e) {}
if (saved === 'pt') set('pt');
const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('video.wimg').forEach(v => { if (!mq.matches) { v.autoplay = true; v.play().catch(() => {}); } });
const tick = () => document.querySelectorAll('.clock').forEach(c => c.textContent = fmt.format(new Date()));
tick(); setInterval(tick, 15000);
}
