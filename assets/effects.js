(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;

// 1. hero headline: words fly in one by one
const h1=$('.hero h1');
if(h1&&!still){const ws=h1.textContent.trim().split(/\s+/);h1.setAttribute('aria-label',h1.textContent.trim());
 h1.innerHTML=ws.map((w,i)=>'<span class="w" aria-hidden="true" style="--i:'+i+'">'+w+'</span>').join(' ')}

// 2. hero: rising ember particles + mouse spotlight
const hero=$('.hero'),cv=$('#fx');
if(hero&&cv&&!still){
 const c=cv.getContext('2d');let W,H,ps=[],run=true,dpr=Math.min(devicePixelRatio||1,2);
 const size=()=>{W=hero.clientWidth;H=hero.clientHeight;cv.width=W*dpr;cv.height=H*dpr;c.setTransform(dpr,0,0,dpr,0,0)};
 const mk=(init)=>({x:Math.random()*W,y:init?Math.random()*H:H+10,r:Math.random()*2.4+.8,v:Math.random()*.6+.25,dx:(Math.random()-.5)*.35,a:Math.random()*.5+.25,ph:Math.random()*6.28});
 size();addEventListener('resize',size);
 const N=innerWidth<700?22:46;for(let i=0;i<N;i++)ps.push(mk(1));
 new IntersectionObserver(e=>{run=e[0].isIntersecting;if(run)loop()}).observe(hero);
 let busy=0;
 function loop(){if(busy)return;busy=1;(function f(t){if(!run){busy=0;return}
  c.clearRect(0,0,W,H);
  for(const p of ps){p.y-=p.v;p.x+=p.dx+Math.sin(t/900+p.ph)*.25;if(p.y<-10){Object.assign(p,mk(0))}
   const g=c.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);g.addColorStop(0,'rgba(255,170,90,'+p.a+')');g.addColorStop(1,'rgba(245,112,22,0)');
   c.fillStyle=g;c.beginPath();c.arc(p.x,p.y,p.r*4,0,6.283);c.fill()}
  requestAnimationFrame(f)})(0)}
 loop();
 if(fine)hero.addEventListener('mousemove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--hx',(e.clientX-r.left)+'px');hero.style.setProperty('--hy',(e.clientY-r.top)+'px')});
}

// 3. category cards: 3D tilt + light glare that follows the cursor
$$('.card').forEach(cd=>{
 const on=()=>cd.classList.add('tl');
 if(cd.classList.contains('rv')){const o=new MutationObserver(()=>{if(cd.classList.contains('in')){setTimeout(on,1100);o.disconnect()}});o.observe(cd,{attributes:true,attributeFilter:['class']})}else on();
 if(!fine||still)return;
 cd.addEventListener('mousemove',e=>{const r=cd.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  cd.style.setProperty('--ry',((x-.5)*10)+'deg');cd.style.setProperty('--rx',((.5-y)*8)+'deg');
  cd.style.setProperty('--mx',(x*100)+'%');cd.style.setProperty('--my',(y*100)+'%')});
 cd.addEventListener('mouseleave',()=>{cd.style.setProperty('--rx','0deg');cd.style.setProperty('--ry','0deg')});
});

// 4. button ripple (+ magnetic pull on big hero / banner buttons)
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.cbtn,.pc .add');if(!b)return;
 const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,d=document.createElement('span');d.className='rp';
 d.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(e.clientX-r.left-s/2)+'px;top:'+(e.clientY-r.top-s/2)+'px';
 b.appendChild(d);setTimeout(()=>d.remove(),700)});
if(fine&&!still)$$('.hero .btn,.band .btn').forEach(b=>{
 b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.22)+'px '+((e.clientY-r.top-r.height/2)*.35)+'px'});
 b.addEventListener('mouseleave',()=>{b.style.translate='';});b.style.transition='transform .2s,box-shadow .2s,translate .25s'});

// 5. gentle parallax on the delivery truck photo
const tr=$('.split img');
if(tr&&!still){let tk=0;const upd=()=>{tk=0;const r=tr.getBoundingClientRect(),m=(r.top+r.height/2-innerHeight/2)/innerHeight;tr.style.translate='0 '+Math.max(-1,Math.min(1,m))*-26+'px'};
 addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(upd)},{passive:true});upd()}
})();
