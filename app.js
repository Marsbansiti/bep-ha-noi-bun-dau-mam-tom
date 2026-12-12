(() => {
  const root = document.documentElement;
  const menu = document.querySelector('#menu');
  const showMenu = document.querySelector('#menu-open');
  const notes = document.querySelector('#notes');
  const hero = document.querySelector('.hero');
  const sounds = [...document.querySelectorAll('.sound')];
  let viet = false;
  let music = false;

  showMenu.addEventListener('click', () => {
    menu.showModal();
    showMenu.setAttribute('aria-expanded','true');
  });
  menu.addEventListener('close', () => showMenu.setAttribute('aria-expanded','false'));
  document.querySelector('#open-notes').addEventListener('click', () => notes.showModal());
  [menu,notes].forEach(dialog => {
    dialog.querySelector('.close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => {
      const b = dialog.getBoundingClientRect();
      if(e.target === dialog && (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)) dialog.close();
      if(dialog===menu && e.target.closest('a[href]')) dialog.close();
    });
  });

  const translated = Array.from(document.querySelectorAll('[data-vi]'),el => [el, el.innerHTML]);
  const labels = Array.from(document.querySelectorAll('[data-vi-aria]'),el => [el,el.getAttribute('aria-label')]);
  const alts = Array.from(document.querySelectorAll('[data-vi-alt]'),el => [el,el.alt]);
  function soundState() {
    sounds.forEach(b => {
      b.setAttribute('aria-pressed', music);
      b.querySelector('.sound-title').textContent=viet ? (music?'Nhạc bật':'Nhạc tắt') : (music?'Sound on':'Sound off');
      b.setAttribute('aria-label',viet ? (music?'Tắt nhạc':'Bật nhạc') : (music?'Turn sound off':'Turn sound on'));
    });
  }
  function language(lang) {
    viet = lang==='vi';
    root.lang = viet ? 'vi' : 'en';
    translated.forEach(([el,text]) => el.innerHTML = viet ? el.dataset.vi : text);
    labels.forEach(([el,text]) => el.setAttribute('aria-label',viet ? el.dataset.viAria : text));
    alts.forEach(([el,text]) => el.alt = viet ? el.dataset.viAlt : text);
    document.querySelectorAll('[data-lang]').forEach(btn => btn.setAttribute('aria-pressed',btn.dataset.lang===root.lang));
    soundState();
    guide.render(viet);
    position();
  }
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click',() => {
    language(b.dataset.lang);
    try { localStorage.setItem('bep-language',root.lang) } catch {}
  }));

  // An original, looping pentatonic melody played by a plucked-string synth.
  let context, master, bus, ticker, sequence=0, next=0, quiet;
  const phrase = [
    62,0,69,0,72,74,0,0,76,74,72,0,69,0,0,0,
    67,0,69,72,0,69,67,0,64,0,62,0,0,0,0,0,
    69,0,74,0,76,79,0,76,74,0,72,69,0,67,0,0,
    64,67,69,0,72,69,0,67,64,0,62,0,0,0,0,0,
    62,0,64,0,67,69,72,0,69,0,67,64,0,62,0,0,
    60,0,62,67,0,69,67,0,64,0,0,0,0,0,0,0,
    67,0,72,74,0,76,79,0,76,0,74,0,72,69,67,0,
    69,72,69,0,67,0,64,0,62,0,0,0,0,0,0,0
  ];
  function pluck(midi,time,level) {
    const base=440*Math.pow(2,(midi-69)/12);
    const partials=[1,.33,.19,.09,.035];
    partials.forEach((gain,i) => {
      const o=context.createOscillator();
      const env=context.createGain();
      const hz=base*(i+1)*(1+.0002*i*i);
      o.frequency.setValueAtTime(hz*1.006,time);
      o.frequency.exponentialRampToValueAtTime(hz,time+.075);
      env.gain.setValueAtTime(.00001,time);
      env.gain.exponentialRampToValueAtTime(gain*level,time+.009);
      env.gain.exponentialRampToValueAtTime(.00001,time+2.7/(1+i*.6));
      o.connect(env).connect(bus);
      o.start(time);
      o.stop(time+2.78);
      o.onended=()=>{o.disconnect();env.disconnect()};
    });
  }
  function schedule() {
    if(!music || context.state!=='running') return;
    if(next<context.currentTime) next=context.currentTime+.03;
    while(next < context.currentTime+.25) {
      const note=phrase[sequence];
      if (sequence%8===0) pluck([38,45,43,38,45,43,40,38,38,43,36,40,43,45,43,38][sequence/8],next,.13);
      if (note) pluck(note,next+.024,sequence%4 === 0 ? 0.22 : 0.155);
      if (sequence%16===4) pluck(57,next+.05,.044);
      next+=sequence%2 === 0 ? 0.278 : 0.249;
      sequence=(sequence+1)%phrase.length;
    }
  }
  async function toggleSound() {
    if(!context) {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) { sounds.forEach(el=> el.hidden = true); return }
      context=new Audio();
      master=context.createGain();
      master.gain.value=0;
      master.connect(context.destination);
      bus=context.createGain();
      bus.connect(master);
      const delay=context.createDelay();
      delay.delayTime.value=.395;
      const decay=context.createGain();
      decay.gain.value=.21;
      bus.connect(delay).connect(decay);
      decay.connect(delay);
      decay.connect(master);
    }
    clearTimeout(quiet);
    clearInterval(ticker);
    music=!music;
    soundState();
    master.gain.cancelScheduledValues(context.currentTime);
    master.gain.setTargetAtTime(music ? 0.34 : 0,context.currentTime,.05);
    if (music) {
      try { await context.resume() } catch { music=false; soundState() }
      if(!music) return;
      next=context.currentTime+.05;
      schedule();
      ticker=setInterval(schedule,110);
    } else {
      quiet=setTimeout(()=>context.suspend(),340);
    }
  }
  sounds.forEach(b=> b.addEventListener('click',toggleSound));
  document.addEventListener('visibilitychange', () => {
    if (music && context) document.hidden ? context.suspend() : context.resume();
  });
  let requested=false;
  function position() {
    requested=false;
    const top=Math.max(0,window.scrollY);
    const height=hero.offsetHeight;
    const progress=Math.min(1,top/Math.max(1,root.scrollHeight-innerHeight));
    document.body.classList.toggle('past-cover',top>height*(innerWidth <= 760 ? 0.70 : 0.19));
    document.querySelector('.progress').style.setProperty('--progress',progress.toFixed(4));
    hero.style.setProperty('--scroll',Math.min(1,top/height).toFixed(4));
  }
  function requestPosition() {
    if(!requested) { requested=true; requestAnimationFrame(position) }
  }
  window.addEventListener('scroll',requestPosition,{passive:true});
  window.addEventListener('resize',requestPosition);
  new ResizeObserver(requestPosition).observe(document.body);
  let lang='en';
  try { lang=localStorage.getItem('bep-language')||'en' } catch {}
  language(lang);
})();
