const WA='254745448377',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wa=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
// loader video on button taps
const ld=$('#ld'),lv=ld.querySelector('video');
function load(go){ld.style.setProperty('--d',(lv.duration||2)+'s');ld.classList.add('on');lv.currentTime=0;let d=0;
 const fin=()=>{if(d)return;d=1;lv.onended=null;go();setTimeout(()=>{ld.classList.remove('on');lv.pause()},900)};
 lv.onended=fin;lv.play().catch(()=>{});setTimeout(fin,((lv.duration||4)+.6)*1000)}
window.load=load;
// in-page buttons (add to order, checkout, filters, back/edit...): play loader, then run the button's own action
document.addEventListener('click',e=>{const b=e.target.closest('.add,.chip,.cbtn,.back,#go,#ed,button.btn');
 if(!b)return;if(b._ok){b._ok=0;return}
 if(b.id==='send'||b.closest('form[data-wa]'))return;
 e.preventDefault();e.stopImmediatePropagation();load(()=>{b._ok=1;b.click()},0)},true);
document.addEventListener('click',e=>{const a=e.target.closest('a.btn,nav a,.card,button.btn[data-load],#wa,a.fbk');if(!a)return;
 const h=a.getAttribute('href');if(h&&(h[0]==='#'||a.target==='_blank'&&0))return;
 if(h){e.preventDefault();load(()=>{a.target==='_blank'?window.open(h,'_blank'):location.href=h},1300)}});
addEventListener('pageshow',()=>ld.classList.remove('on'));
// header, progress, parallax
const hd=$('header'),bar=$('#bar'),hb=$('.hero');
addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('sm',y>30);
 bar.style.width=(y/(document.body.scrollHeight-innerHeight)*100)+'%';
 if(hb&&y<900)hb.style.backgroundPosition='center '+(y*.3)+'px'},{passive:true});
$('#mb').onclick=()=>$('nav').classList.toggle('open');
// reveal
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));
// whatsapp popup after 2s
const pop=$('#pop');setTimeout(()=>{if(!sessionStorage.getItem('pp'))pop.classList.add('show')},2000);
pop.querySelector('button').onclick=()=>{pop.classList.remove('show');try{sessionStorage.setItem('pp',1)}catch(e){}};
// forms -> WhatsApp
$$('form[data-wa]').forEach(f=>f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
 let t='Hello Mwananchi Supplies Limited, '+f.dataset.wa+'\n';d.forEach((v,k)=>{if(v)t+=k+': '+v+'\n'});
 load(()=>window.open(wa(t),'_blank'),1300)});

// random "made an order" toasts
(function(){const P="Kelvin Otieno, Kisumu|Brenda Wanjiru, Nakuru|Dennis Kiplangat, Eldoret|Sharon Muthoni, Nyeri|Victor Ouma, Kakamega|Cynthia Akinyi, Kisumu|Mark Mwangi, Thika|Doreen Chebet, Kericho|Brian Karanja, Nairobi|Lucy Wambui, Kiambu|Evans Onyango, Homa Bay|Stella Jepkoech, Eldoret|Michael Njoroge, Nakuru|Caroline Auma, Busia|Ian Kiptoo, Kitale|Nancy Muli, Machakos|Paul Kamau, Murang'a|Agnes Nyambura, Nyeri|Robert Odhiambo, Siaya|Faith Naliaka, Bungoma|Martin Mutua, Machakos|Daisy Wairimu, Nairobi|Collins Kipchirchir, Bomet|Janet Achieng, Kisumu|Eric Maina, Nyeri|Mercy Wambua, Kitui|Samuel Kiplimo, Eldoret|Irene Wangari, Kiambu|George Ochieng, Siaya|Rita Chepkoech, Kericho|Allan Muriuki, Embu|Naomi Atieno, Kisii|Joseph Njuguna, Nakuru|Hilda Jepchirchir, Kapsabet|Daniel Musyoka, Kitui|Susan Njeri, Murang'a|Edwin Omondi, Homa Bay|Beatrice Wekesa, Bungoma|Tony Kariuki, Thika|Purity Chepkirui, Nakuru|Fredrick Ouma, Kisumu|Joyce Mutheu, Machakos|Isaac Kibet, Bomet|Miriam Wanjala, Kakamega|Anthony Ndegwa, Nairobi|Lilian Adhiambo, Kisii|Peter Kiprono, Kericho|Esther Muthoni, Embu|Caleb Mwende, Kitui|Ruth Anyango, Busia".split('|'),t=document.createElement('div');t.id='ot';document.body.appendChild(t);
const go=()=>{const p=P[Math.floor(Math.random()*P.length)].split(', ');
 t.innerHTML='<span class="av">'+p[0].split(' ').map(w=>w[0]).slice(0,2).join('')+'</span><div><b>'+p[0]+'</b><small>'+p[1]+'</small><em>&#10003; MADE AN ORDER</em></div>';
 t.classList.add('show');setTimeout(()=>t.classList.remove('show'),5000);setTimeout(go,12000+Math.random()*28000)};
setTimeout(go,7000+Math.random()*8000)})();
