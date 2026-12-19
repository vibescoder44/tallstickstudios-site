const one=(s,root=document)=>root.querySelector(s);
const all=(s,root=document)=>Array.from(root.querySelectorAll(s));
const menu=one('.menu');
function setMenu(open){
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
}
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus()}});
for(const table of all('table')){
  const heads=all('thead th',table);
  for(const row of all('tbody tr',table)) Array.from(row.cells).forEach((c,i)=>c.dataset.l=heads[i]?.textContent||'');
}

// Preserve incoming bookmarks and the redirects for all three app domains.
function followApp(){
  if(!document.body.classList.contains('studio'))return;
  const id=location.hash.slice(1);
  if(['block-bandit','getaway-blocks','muni-to-major'].includes(id))
    location.replace((id==='muni-to-major'?'muni-to-major':'block-bandit')+'/index.html');
}
followApp();window.addEventListener('hashchange',followApp);
if(one('#projection')){
 const courses={
  pebble:['Pebble Beach','U.S. Open',75.9,148],
  augusta:['Augusta National','Tournament',78.1,137],
  torrey:['Torrey Pines South','Black',78.8,148],
  sawgrass:['TPC Sawgrass','The Players',76.8,155]
 };
 function project(){
  const score=+one('#score').value,key=one('#destination').value;
  const [name,tee,rating,slope]=courses[key];
  const start=one('#starting')?.selectedOptions[0];
  const fromRating=Number(start?.dataset.rating ?? 72.4),fromSlope=Number(start?.dataset.slope ?? 127);
  const projected=Math.round(rating+(score-fromRating)*slope/fromSlope);
  if(start){
   one('#start-ratings').textContent='Rating '+fromRating.toFixed(1)+' · Slope '+fromSlope;
   one('#end-ratings').textContent=(key==='augusta'?'Estimated rating ':'Rating ')+rating.toFixed(1)+' · Slope '+slope;
  }
  one('#made').value=score;
  one('#projected').textContent=projected;
  one('#over').textContent=projected===72?'E':(projected>72?'+':'')+(projected-72);
  one('#cname').textContent=name;
  one('#teeinfo').textContent=tee+' tees · Par 72'+(key==='augusta'?' · Estimated rating':'');
  one('#cimage').src='../'+key+'.webp';
 }
 one('#score').oninput=one('#destination').onchange=project;
 if(one('#starting'))one('#starting').onchange=project;
 project();
}
if(one('#board')){
 const shapes=[[2,3,1],[4,2,3],[1,2,4]],gaps=[3,2,4],start=[2,1,1];
 let round=0,won=false;
 const board=one('#board'),pieces=one('#pieces'),msg=one('#game-msg'),next=one('#next');
 function load(){
  won=false;next.hidden=true;pieces.hidden=false;board.classList.remove('won');
  msg.textContent='Which piece fits?';board.replaceChildren();pieces.replaceChildren();
  one('#pnum').textContent='0'+(round+1)+' / 03';
  one('#wallet').textContent=round+(round===1?' coin':' coins');
  board.setAttribute('aria-label','Gold row with a gap of '+gaps[round]+' squares.');
  const pattern=['1000011','0001010','1101000','1111111','0010001','1011100','1000011'];
  for(let r=0;r<7;r++)for(let j=0;j<7;j++){
   let cell=document.createElement('i');
   if(r===3){
    cell.className='target '+(j===0?'coin':j>=start[round]&&j<start[round]+gaps[round]?'slot':'tile');
   }else if(pattern[(r+round)%7][j]==='1' && !(round&&r===3-round))cell.className='tile col'+((r+Math.floor(j/3)+round)%3);
   board.append(cell);
  }
  shapes[round].forEach(n=>{
   let b=document.createElement('button');
   b.setAttribute('aria-label',n+' block'+(n===1?'':'s'));
   b.innerHTML='<i></i>'.repeat(n);
   b.onclick=()=>{
    if(won)return;
    if(n!==gaps[round]){msg.textContent=n>gaps[round]?'Too wide. Try a shorter piece.':'That leaves a gap. Pick a longer piece.';return}
    won=true;
    board.classList.add('won');board.setAttribute('aria-label','Row cleared.');
    msg.textContent=round===2?'All three rows cleared!':'Row cleared! You earned a coin.';
    one('#wallet').textContent=(round+1)+(round?' coins':' coin');
    pieces.hidden=true;next.hidden=false;
    next.textContent=round===2?'Play again':'Next puzzle';next.focus({preventScroll:true});
   };pieces.append(b);
  });
 }
 next.onclick=()=>{round=(round+1)%3;load();one('button',pieces).focus({preventScroll:true})};
 load();
}

if(one("#signupForm")){
(()=>{const f=document.getElementById("signupForm"),e=document.getElementById("signupEmail"),m=document.getElementById("signupMsg");
const URL="https://docs.google.com/forms/d/e/1FAIpQLSfbhgT_oycMbqGNNiAtozQa3dLw8ZXaKGiOEGGnJGN54a6gig/formResponse";
f.addEventListener("submit",async ev=>{ev.preventDefault();const v=e.value.trim();
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){m.textContent="Please enter a valid email address.";m.className="signup-msg err";e.focus();return;}
 const b=f.querySelector("button");b.disabled=true;m.className="signup-msg";m.textContent="Signing you up\u2026";
 try{await fetch(URL,{method:"POST",mode:"no-cors",body:new URLSearchParams({"entry.1784689450":v})});
  f.reset();m.textContent="Signup sent. Watch for our Block Bandit! launch email.";m.className="signup-msg ok";}
 catch(_){m.textContent="Something went wrong. Please try again, or email support@tallstickstudios.com.";m.className="signup-msg err";}
 b.disabled=false;});})();

}
