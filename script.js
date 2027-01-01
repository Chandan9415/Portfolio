const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const secs=$$('body > section');
const names=['Home','About','Skills','Projects','Education','Experience'];
const nav=document.createElement('nav');
secs.forEach((s,i)=>{s.id=s.id||names[i].toLowerCase();nav.innerHTML+=`<a href="#${s.id}">${names[i]}</a>`});
document.body.prepend(nav);
document.body.insertAdjacentHTML('afterbegin','<div id="bar"></div><div id="glow"></div>');

// scroll progress and active menu link
addEventListener('scroll',()=>{
  const max=document.documentElement.scrollHeight-innerHeight;
  $('#bar').style.width=(scrollY/max*100)+'%';
  const cur=secs.filter(s=>s.getBoundingClientRect().top<160).pop()||secs[0];
  $$('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+cur.id));
});
addEventListener('mousemove',e=>{$('#glow').style.left=e.clientX+'px';$('#glow').style.top=e.clientY+'px'});

// typing effect
$('h1').insertAdjacentHTML('afterend','<p id="typed"></p>');
const words=['Full Stack Developer','Python Data Visualizer','C++ Problem Solver'];
let w=0,c=0,d=1;
(function type(){
  c+=d;$('#typed').textContent=words[w].slice(0,c);
  let t=d>0?90:40;
  if(c===words[w].length){d=-1;t=1500}
  if(c===0){d=1;w=(w+1)%words.length}
  setTimeout(type,t);
})();

// project filter
const grid=$('#projects .grid'), cards=[...grid.children];
const bar=document.createElement('div');bar.className='f';
['All','React','Python','JavaScript','C++'].forEach((k,i)=>{
  const b=document.createElement('button');b.textContent=k;if(!i)b.className='on';
  b.onclick=()=>{
    $$('.f button').forEach(x=>x.classList.toggle('on',x===b));
    cards.forEach(card=>card.classList.toggle('hide',k!=='All'&&!card.querySelector('p').textContent.includes(k)));
  };
  bar.append(b);
});
grid.before(bar);

// 3D tilt on project cards
if(!matchMedia('(prefers-reduced-motion: reduce)').matches) cards.forEach(card=>{
  card.onmousemove=e=>{const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    card.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg)`};
  card.onmouseleave=()=>card.style.transform='';
});
