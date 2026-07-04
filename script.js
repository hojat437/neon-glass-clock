const els = {
  hours: document.getElementById('hours'),
  minutes: document.getElementById('minutes'),
  seconds: document.getElementById('seconds'),
  ampm: document.getElementById('ampm'),
  hh: document.getElementById('hh'),
  mm: document.getElementById('mm'),
  ss: document.getElementById('ss'),
  hr_dot: document.querySelector('.hr_dot'),
  min_dot: document.querySelector('.min_dot'),
  sec_dot: document.querySelector('.sec_dot')
};

const CIRC = 339;

function update(){

  const now = new Date();

  let h = now.getHours();
  let m = now.getMinutes();
  let s = now.getSeconds();

  const am = h >= 12 ? "PM" : "AM";
  if(h > 12) h -= 12;

  els.hours.textContent = String(h).padStart(2,'0');
  els.minutes.textContent = String(m).padStart(2,'0');
  els.seconds.textContent = String(s).padStart(2,'0');
  els.ampm.textContent = am;

  els.hh.style.strokeDashoffset = CIRC - (CIRC * h) / 12;
  els.mm.style.strokeDashoffset = CIRC - (CIRC * m) / 60;
  els.ss.style.strokeDashoffset = CIRC - (CIRC * s) / 60;

  // smooth rotation fix (true circular motion)
  els.hr_dot.style.transform = `rotate(${h * 30}deg) translateY(-65px)`;
  els.min_dot.style.transform = `rotate(${m * 6}deg) translateY(-65px)`;
  els.sec_dot.style.transform = `rotate(${s * 6}deg) translateY(-65px)`;
}

setInterval(update, 1000);
update();