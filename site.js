{
/* CONFIG: contact form. Web3Forms access keys, one per inbox. Paste the key for katrinakoruga@gmail.com here. */
const CONTACT_EMAIL = "kkoruga19@yahoo.com";
const WEB3FORMS_KEYS = [ "eac7554e-5d46-4bf6-93a8-d56badc6202f" ];   // kkoruga19@yahoo.com

/* menu */
const nav=document.getElementById('links');
document.getElementById('menuBtn').onclick=()=>nav.classList.toggle('open');
document.getElementById('yr').textContent=new Date().getFullYear();

/* lightbox for any [data-lb] container */
const lb=document.getElementById('lb'),lbImg=lb.querySelector('img'),cnt=lb.querySelector('.cnt');let L=[],i=0;
const show=n=>{i=(n+L.length)%L.length;lbImg.src=L[i].currentSrc||L[i].src;lbImg.alt=L[i].alt;cnt.textContent=(i+1)+' / '+L.length};
const close=()=>{lb.classList.remove('open');document.body.style.overflow=''};
document.querySelectorAll('[data-lb]').forEach(box=>box.addEventListener('click',e=>{const im=e.target.closest('img');if(!im)return;L=[...box.querySelectorAll('img')];show(L.indexOf(im));lb.classList.add('open');document.body.style.overflow='hidden'}));
lb.querySelector('.x').onclick=close;lb.querySelector('.prev').onclick=()=>show(i-1);lb.querySelector('.next').onclick=()=>show(i+1);
lb.addEventListener('click',e=>{if(e.target===lb)close()});
document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
let tx=0;lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(i+(d<0?1:-1))});

/* on the live site use clean addresses (/graphic-design instead of graphic-design.html) */
if(/^(www\.)?katrinakoruga\.com$|vercel\.app$/.test(location.hostname)){document.querySelectorAll('a[data-href]').forEach(a=>a.href=a.dataset.href)}

/* contact form */
const form=document.getElementById('form');
if(form){const msg=document.getElementById('msg');
  const p=new URLSearchParams(location.search).get('topic');if(p)form.topic.value=p;
  form.addEventListener('submit',async e=>{e.preventDefault();msg.className='msg';if(!form.checkValidity()){form.reportValidity();return}
    const data=Object.fromEntries(new FormData(form));if(data.botcheck)return;delete data.botcheck;
    data.subject=`Website: ${data.topic} from ${data.name}`;data.from_name='katrinakoruga.com';data.replyto=data.email;
    if(!WEB3FORMS_KEYS.length){location.href=`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.message+'\n\n'+data.name+' · '+data.email)}`;return}
    const btn=form.querySelector('button[type=submit]');btn.disabled=true;btn.textContent='Sending…';
    const send=k=>fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...data,access_key:k})}).then(async r=>{const j=await r.json().catch(()=>({}));return r.ok&&j.success!==false&&j.success!=='false'}).catch(()=>false);
    const ok=(await Promise.all(WEB3FORMS_KEYS.map(send))).some(Boolean);
    if(ok){form.reset();msg.textContent="Thank you! Your message is on its way. I'll reply soon.";msg.className='msg ok'}
    else{msg.textContent=`Something went wrong. Please email me at ${CONTACT_EMAIL}.`;msg.className='msg err'}
    btn.disabled=false;btn.textContent='Send message'})}
}
