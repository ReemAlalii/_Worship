
var aside = document.querySelector('aside');
var btn = document.querySelector('.fa-bars');

btn.addEventListener('click', (e) => {
  e.preventDefault()
  aside.classList.toggle('open');
})


var links = aside.querySelectorAll('a');
links.forEach(link => {
  link.addEventListener('click', () => {
    aside.classList.remove('open')
  })
})


const TOTAL_BEADS = 33;

const BEAD_SIZE = 18;


const COLORS = [
  { text: 'سبحان الله', color: '#0DB7D1', weak: '#AFD4D7' }, // أخضر (خس/خيار)
  { text: 'الحمد لله', color: '#078B94', weak: '#A4EAEF' }, // أحمر (طماطم)
  { text: 'الله أكبر', color: '#0CE6F6', weak: '#C9E2E4' }, // برتقالي (جزر)
  { text: 'لا إله إلا الله', color: '#08737B', weak: '#AFDCE0' }  // بنفسجي (باذنجان)
];

const app = document.getElementById('app');
const ring = document.getElementById('ring');
const dhikrEl = document.getElementById('dhikr');
const start = document.getElementById('start');
const reset = document.getElementById('reset');
const counterInfo = document.getElementById('counterInfo');

let beads = [];
let beadIndex = 0;
let dhikrIndex = 0;

function applyTheme() {
  const { text, color, weak } = COLORS[dhikrIndex];
  app.style.setProperty('--accent', color);
  app.style.setProperty('--accent-weak', weak);
  dhikrEl.textContent = text;
}

function drawBeads() {
  beads.forEach(b => b.remove());
  beads = [];

  const size = ring.clientWidth;
  const cx = size / 2;
  const cy = size / 2;
  const radius = (size / 2) - BEAD_SIZE;

  for (let i = 0; i < TOTAL_BEADS; i++) {
    const bead = document.createElement('div');
    bead.className = 'bead';

    const angle = (i / TOTAL_BEADS) * (2 * Math.PI) - Math.PI / 2;
    const x = cx + radius * Math.cos(angle) - (BEAD_SIZE / 2);
    const y = cy + radius * Math.sin(angle) - (BEAD_SIZE / 2);

    bead.style.left = ` ${x}px`;
    bead.style.top = `${y}px`;

    ring.appendChild(bead);
    beads.push(bead);
  }
  updateCounter();
}

function updateCounter() {
  counterInfo.textContent = `${beadIndex} / ${TOTAL_BEADS}`;
}

function activateNextBead() {
  if (beadIndex < TOTAL_BEADS) {
    beads[beadIndex].classList.add('active');
    beadIndex++;
    updateCounter();
    return;
  }

  resetBeads(false);
  dhikrIndex = (dhikrIndex + 1) % COLORS.length;
  applyTheme();

  beads[0].classList.add('active');
  beadIndex = 1;
  updateCounter();
}

function resetBeads(resetDhikr = true) {
  beads.forEach(b => b.classList.remove('active'));
  beadIndex = 0;
  updateCounter();
  if (resetDhikr) {
    dhikrIndex = 0;
    applyTheme();
  }
}

start.addEventListener('click', activateNextBead);
reset.addEventListener('click', () => resetBeads(true));

applyTheme();
drawBeads();
window.addEventListener('resize', drawBeads);




