'use strict';
const $=s=>document.querySelector(s);
const music=new Audio();
music.loop=true;
music.volume=.32;
const toggle=$('#music');
toggle.onclick=async()=>{
 if(!music.paused){music.pause();return}
 if(!music.src)music.src='assets/nocturne.mp3';
 try{await music.play()}catch{toggle.querySelector('span').textContent='再試行'}
};
for(const event of ['play','pause'])music.addEventListener(event,()=>{
 toggle.setAttribute('aria-pressed',String(!music.paused));
 toggle.querySelector('span').textContent=music.paused?'OFF':'ON';
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)music.pause()});
const steps=[...document.querySelectorAll('.lessons button')];
steps.forEach((el,i)=>el.onclick=()=>{
 steps.forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
 const screen=$('.phone img');
 screen.src='assets/'+['01-play','02-preview','04-key'][i]+'.webp';
 screen.alt=['第1面のガラス盤','長押しで連鎖を確認する画面','金の鍵と鎖がある盤面'][i];
});
const works=[[1,'月下の錦'],[2,'瑠璃の羽'],[3,'丹頂の朝'],[4,'睡蓮'],[17,'風鈴'],[20,'星の帆']];
let selected=0;
function show(i){
 selected=(i+works.length)%works.length;
 const [id,title]=works[selected];
 $('figure img').src='assets/'+id+'.webp';
 $('figure img').alt=title;
 $('figcaption').textContent='第'+id+'面　'+title;
 [...$('.thumbs').children].forEach((b,k)=>b.setAttribute('aria-pressed',String(k===selected)));
}
works.forEach(([id,title],i)=>{
 const b=document.createElement('button');
 b.innerHTML='<img loading="lazy" src="assets/'+id+'.webp" alt="'+title+'">';
 b.onclick=()=>show(i);
 $('.thumbs').append(b);
});
show(0);
$('.collection button:first-child').onclick=()=>show(selected-1);
$('.collection button:last-child').onclick=()=>show(selected+1);
let x;
$('figure').ontouchstart=e=>x=e.touches[0].clientX;
$('figure').ontouchend=e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>42)show(selected-Math.sign(dx))};
const listen=$('#listen'),chain=new Audio();
function reset(){listen.textContent='▷　連鎖の音を聴く';listen.disabled=false}
chain.onended=reset;
listen.onclick=async()=>{
 listen.disabled=true;
 if(!chain.src)chain.src='assets/chain.mp3';
 try{await chain.play();listen.textContent='♫　連鎖の音を再生中'}
 catch{reset();listen.textContent='▷　もう一度試す'}
};

const popup=$('dialog'),clip=$('video');
let wasPlaying=false;
$('#watch').onclick=()=>{
 wasPlaying=!music.paused;
 music.pause();
 chain.pause();
 chain.currentTime=0;
 reset();
 popup.showModal();
 clip.currentTime=0;
 clip.play().catch(()=>{if(clip.error)$('dialog a').hidden=false});
};
$('.bar button').onclick=()=>popup.close();
popup.onclick=e=>{if(e.target===popup)popup.close()};
popup.onclose=()=>{
 clip.pause();
 if(wasPlaying&&!document.hidden)music.play().catch(()=>{});
};
document.addEventListener('visibilitychange',()=>{if(document.hidden)clip.pause()});
