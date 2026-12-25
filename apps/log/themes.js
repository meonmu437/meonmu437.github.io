// 카드 장식은 Canvas에 직접 그려 미리보기와 저장 이미지에 함께 반영한다.
const cardThemes = {
 yuuki:{label:'8비트 RPG 챕터의 한 페이지',heading:'Galmuri,monospace'},
 gemini:{label:'쌍둥이자리의 밤하늘과 붓꽃 날리는 구름',heading:'"Shilla Culture",serif'},
 minyul:{label:'도성야화의 한 장',heading:'"Shilla Culture",serif'},
 plain:{label:'무늬 없는 기본 카드',heading:'"Noto Sans KR",sans-serif'},
 ethan:{label:'레인보우 빌리지 홀리데이 카드',heading:'"Mountains of Christmas",serif'},
 julian:{label:'무지개 테이프의 영화 자막 카드',heading:'Georgia,serif'},
 jude:{label:'벨윅 호텔 투숙객 리뷰',heading:'Georgia,serif'},
 florian:{label:'퀸스 뒷골목 벽의 스프레이 태그',heading:'"Black Han Sans",sans-serif'},
 cinder:{label:'낮의 방화복과 밤의 흰 X',heading:'Anton,"Black Han Sans",sans-serif'},
 seungmin:{label:'개발자의 터미널',heading:'monospace'},
 willow:{label:'레인폴 대학교 학생 기록',heading:'"Noto Sans KR",sans-serif'},
 '1997':{label:'미대생의 연필 스케치북',heading:'"Noto Serif KR",serif'},
 '2004':{label:'윈도우 2000 메모장',heading:'"Noto Sans KR",sans-serif'},
 hanminwoo:{label:'푸른 포인트의 영화 슬레이트',heading:'"Noto Serif KR",serif'},
 colorground:{label:'무지개 애니메이션 스티커',heading:'"Noto Sans KR",sans-serif'},
 nighthighway:{label:'밤의 로드트립 여행 기록',heading:'monospace'},
 anemoi:{label:'빅토리아풍 편지지',heading:'"Noto Serif KR",serif'},
 yunhaesi:{label:'낮의 바다와 별이 박힌 밤하늘',heading:'"Noto Serif KR",serif'}
};
const lightAccents={julian:'#315e95',jude:'#80602f',seungmin:'#238b57',willow:'#2c6147','1997':'#87516c','2004':'#587a99',hanminwoo:'#426f83',colorground:'#b33659',nighthighway:'#996321',anemoi:'#677755',yunhaesi:'#3e7b91'};
const darkAccents={julian:'#8bbcff',jude:'#d5b67b',seungmin:'#2dd280',willow:'#d5ba75','1997':'#e3abc6','2004':'#a2c9e6',hanminwoo:'#8bacbd',colorground:'#ed9db7',nighthighway:'#dfae62',anemoi:'#c2c99e',yunhaesi:'#9fcbd9'};
function themePalette(p,mode){
 const dark=mode==='dark';
 if(p.theme.startsWith('yuuki'))return {...p,mode,paper:dark?'#182a28':'#f7f1df',ink:dark?'#dae1d3':'#3c514a',accent:dark?'#e4b1b7':'#9b5c6d',decoration:dark?'#a9bbb0':'#6c887b'};
 if(p.theme==='ethan')return {...p,mode,paper:dark?'#121a27':'#f6fafc',ink:dark?'#dbe5f1':'#29364c',accent:dark?'#9baecb':'#1f3a6b',decoration:'#1f3a6b'};
 if(p.theme==='florian')return {...p,mode,paper:dark?'#16161e':'#f2f2ee',ink:dark?'#e6e5de':'#2c2d34',accent:dark?'#a3e635':'#c4166f',decoration:dark?'#ff3d9a':'#6ea315'};
 if(p.theme==='cinder')return {...p,mode,paper:dark?'#1e1f25':'#f1efe1',ink:dark?'#e3dcd1':'#30363a',accent:dark?'#ff8552':'#ad2219',decoration:dark?'#f4371f':'#e8861c'};
 if(p.theme==='gemini')return {...p,mode,paper:dark?'#0d1626':'#fafbfd',ink:dark?'#d3dfec':'#434d60',accent:dark?'#b6d9f7':'#2b6480',decoration:dark?'#8fb4d6':'#7ea39a'};
 if(p.theme==='minyul')return {...p,mode,paper:dark?'#20251f':'#f7f2e6',ink:dark?'#ded9c8':'#34362f',accent:dark?'#ddbc79':'#8b622a',decoration:dark?'#8f9d80':'#a19f86'};
 if(p.theme==='plain'){
  const luminance=hex=>hex.slice(1).match(/../g).map(value=>{const c=parseInt(value,16)/255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4;}).reduce((sum,c,i)=>sum+c*[.2126,.7152,.0722][i],0);
  const bg=luminance(p.paper),contrast=color=>{const l=luminance(color);return (Math.max(bg,l)+.05)/(Math.min(bg,l)+.05);};
  const point=['#194575','#abd4ff'].sort((a,b)=>contrast(b)-contrast(a))[0],ink=['#343943','#e1e6ef'].sort((a,b)=>contrast(b)-contrast(a))[0];
  return {...p,mode,ink,accent:point,decoration:point};
 }
 if(p.theme==='yunhaesi')return {...p,mode,paper:dark?'#151e35':'#f2fbfc',ink:dark?'#d0d9e9':'#42616d',accent:dark?'#e3d4a4':'#28778b',decoration:dark?'#c6d6ef':'#6eafbd'};
 if(p.theme==='anemoi')return {...p,mode,paper:dark?'#29252b':'#fbf5e8',ink:dark?'#d9cfc5':'#655447',accent:dark?'#dfc29b':'#8a614d',decoration:dark?'#c4a275':'#a68858'};
 if(p.theme==='nighthighway')return {...p,mode,paper:dark?'#19232b':'#f8f3e7',ink:dark?'#d5d9db':'#4e5758',accent:dark?'#efc781':'#8d5930',decoration:dark?'#efc781':'#ac753f'};
 if(p.theme==='colorground')return {...p,mode,paper:dark?'#202b43':'#fffdf5',ink:dark?'#e0e5ed':'#49506b',accent:dark?'#ffb8ce':'#cb4b79',decoration:dark?'#ffcf66':'#e4a52b'};
 if(p.theme==='hanminwoo'&&!dark)return {...p,mode,paper:'#ffffff',ink:'#534d43',accent:lightAccents.hanminwoo,decoration:lightAccents.hanminwoo};
 if(p.theme==='2004')return {...p,mode,paper:dark?'#202328':'#ffffff',ink:dark?'#d8dde4':'#35383d',accent:dark?'#a4bde6':'#0a246a',decoration:dark?'#a4bde6':'#0a246a'};
 if(p.theme==='1997')return {...p,mode,paper:dark?'#292824':'#faf6eb',ink:dark?'#d7d0c2':'#514b43',accent:dark?'#d9bc80':'#79613e',decoration:dark?'#d9bc80':'#79613e'};
 return {...p,mode,paper:dark?({julian:'#14151a',seungmin:'#0d1117',jude:'#182321',hanminwoo:'#18232b',nighthighway:'#181e23'}[p.theme]||'#1c2527'):({julian:'#ffffff',seungmin:'#ffffff',jude:'#f3ead6',hanminwoo:'#edf4f5',nighthighway:'#f0e7d4'}[p.theme]||p.paper),ink:p.theme==='seungmin'?(dark?'#c9d1d9':'#24292f'):(dark?'#c7ccd0':'#534d43'),accent:(dark?darkAccents:lightAccents)[p.theme],decoration:p.theme==='julian'?(dark?'#8bbcff':'#315e95'):(dark?darkAccents:lightAccents)[p.theme]};
}
// 성빈전 천의도의 쌍둥이자리. 하늘빛이 유운서, 남보랏빛이 유운결.
function paintGemini(ctx,cx,cy,scale){
 const twins=[
  {sky:'#76bfff',limbs:[[[68,92],[84,75]],[[108,119],[108,164],[169,198]]],spine:[[186,172],[138,134],[108,119],[84,75],[69,62]],aux:[[68,92],[108,164],[169,198],[102,70]]},
  {sky:'#869aff',limbs:[[[133,54],[167,32]],[[178,102],[201,141]]],spine:[[230,126],[212,124],[178,102],[133,54],[96,33]],aux:[[167,32],[201,141]]}
 ];
 const path=(points,color,width,alpha)=>{ctx.globalAlpha=alpha;ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();};
 const disc=(x,y,r,color,alpha)=>{ctx.globalAlpha=alpha;ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();};
 const star=([x,y],r,glow,sky)=>{[16,12,9,7].forEach((size,i)=>disc(x,y,size*glow,sky,(.065+.045*i)*.8));disc(x,y,r+.9,sky,1);disc(x,y,r,'#e2eeff',1);};
 ctx.save();ctx.translate(cx,cy);ctx.scale(scale,scale);ctx.translate(-140.5,-111);ctx.lineCap='round';ctx.lineJoin='round';
 path([[84,75],[102,70],[133,54]],'#dceaff',1.6,.8);
 for(const {sky,limbs,spine,aux} of twins){
  limbs.forEach(points=>path(points,'#dceaff',1.5,.7));path(spine,sky,1.9,.9);
  aux.forEach(point=>star(point,2.6,.68,sky));spine.forEach((point,i)=>star(point,i===4?5:3.6,i===4?1.25:1,sky));
 }
 ctx.restore();
}
// 성빈전 서문 제목 곁의 구름 문양. 카드 머리와 구분선에 함께 쓴다.
const geminiCloud='M0 34H64C79 34 77 22 69 22C65 22 63 25 66 28H86Q97 28 99 21M0 28H45C59 28 57 9 43 9C33 9 29 17 32 21H11C1 21 4 11 13 12M38 21C36 14 49 13 47 21H31M0 40H35M76 39H90';
// 붓꽃 꽃잎: 끝이 넓고 물결지며, 안쪽에 노란 무늬와 잎맥이 있다. (x,y)는 꽃잎이 붙는 쪽.
function paintIris(ctx,x,y,size,angle,alpha=1,tone='#8d7fce',deep='#6a5cb4',mark='#f0cf6a'){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(size/40,size/40);ctx.globalAlpha=alpha;
 const petal=ctx.createLinearGradient(0,0,40,0);petal.addColorStop(0,'#f3effb');petal.addColorStop(.38,tone);petal.addColorStop(1,deep);
 ctx.fillStyle=petal;ctx.beginPath();ctx.moveTo(0,0);
 ctx.bezierCurveTo(7,-3,11,-12,21,-14);ctx.bezierCurveTo(26,-15,27,-12,31,-12);ctx.bezierCurveTo(36,-11,35,-6,39,-4);ctx.bezierCurveTo(42,-1,38,2,39,5);ctx.bezierCurveTo(38,10,33,8,30,11);ctx.bezierCurveTo(26,14,23,11,19,11);ctx.bezierCurveTo(11,10,7,3,0,0);ctx.fill();
 ctx.fillStyle=mark;ctx.beginPath();ctx.moveTo(4,-.4);ctx.quadraticCurveTo(12,-4,19,-1);ctx.quadraticCurveTo(12,2.6,4,-.4);ctx.fill();
 ctx.strokeStyle='#f4efff';ctx.lineWidth=.8;ctx.lineCap='round';ctx.globalAlpha=alpha*.6;ctx.beginPath();
 for(const [x1,y1,x2,y2] of [[17,-4,29,-9],[20,-2,34,-3],[20,0,34,3],[17,2,28,7]]){ctx.moveTo(x1,y1);ctx.quadraticCurveTo((x1+x2)/2,(y1+y2)/2-(y2<0?1.4:-1.4),x2,y2);}
 ctx.stroke();ctx.restore();
}
// 스프레이 페인트 줄기: 위쪽은 출발점에 퍼져 붙고, 가늘게 내려오다 끝에 물방울이 맺힌다.
function paintDrip(ctx,x,y,len,w,color,sway=0,bulb=true){
 const b=y+len,s=sway;
 ctx.save();ctx.fillStyle=color;ctx.beginPath();
 ctx.moveTo(x-w*2.8,y-1);
 ctx.bezierCurveTo(x-w*1.2,y,x-w*.95,y+w*.8,x-w*.85,y+w*2.6);
 ctx.bezierCurveTo(x-w*.8+s*.3,y+len*.45,x-w*.65+s*.8,b-w*2.6,x-w*.7+s,b-w*1.5);
 if(bulb){
  ctx.bezierCurveTo(x-w*1.45+s,b-w*.6,x-w*1.25+s,b+w*1.25,x+s,b+w*1.3);
  ctx.bezierCurveTo(x+w*1.25+s,b+w*1.25,x+w*1.45+s,b-w*.6,x+w*.7+s,b-w*1.5);
 }else ctx.bezierCurveTo(x-w*.5+s,b+w*.6,x+w*.5+s,b+w*.6,x+w*.7+s,b-w*1.5);
 ctx.bezierCurveTo(x+w*.65+s*.8,b-w*2.6,x+w*.8+s*.3,y+len*.45,x+w*.85,y+w*2.6);
 ctx.bezierCurveTo(x+w*.95,y+w*.8,x+w*1.2,y,x+w*2.8,y-1);
 ctx.closePath();ctx.fill();ctx.restore();
}
// 신더: 두 포스터에서 가져온 소품. 불꽃은 (x,y)가 바닥 가운데, size가 높이.
function paintFlame(ctx,x,y,size,color,core,lean=0){
 const outer=new Path2D('M0 0C-22 0-34-15-31-34C-29-48-19-55-20-70C-11-65-7-57-7-49C1-60 4-78-4-100C17-86 25-68 22-51C27-54 29-60 29-66C38-50 38-31 30-16C24-5 13 0 0 0Z');
 const inner=new Path2D('M1-2C-12-2-18-12-15-23C-13-31-7-35-6-44C2-38 4-32 4-27C8-31 9-35 9-40C18-29 20-19 15-10C12-4 7-2 1-2Z');
 ctx.save();ctx.translate(x,y);ctx.transform(1,0,lean,1,0,0);ctx.scale(size/100,size/100);ctx.fillStyle=color;ctx.fill(outer);if(core){ctx.fillStyle=core;ctx.fill(inner);}ctx.restore();
}
function paintHelmet(ctx,cx,cy,scale){
 const fill=(d,color)=>{ctx.fillStyle=color;ctx.fill(new Path2D(d));};
 ctx.save();ctx.translate(cx,cy);ctx.scale(scale,scale);
 const dome='M-66 24C-68-28-42-62 0-62C42-62 68-28 66 24Z';
 fill(dome,'#262d31');
 fill('M-52-2C-50-30-38-46-24-53C-33-36-37-18-37 2Z M50 0C49-22 43-36 34-45C38-30 39-14 38 2Z','#4b626b');
 ctx.save();ctx.clip(new Path2D(dome));fill('M-72 6Q0-8 72 6V21Q0 7-72 21Z','#f08a1d');fill('M-72 11Q0-3 72 11V15Q0 1-72 15Z','#ffd9a0');ctx.restore();
 fill('M-70 20Q0 4 70 20C78 29 91 36 99 44C70 41 42 39 0 39C-42 39-70 41-99 44C-91 36-78 29-70 20Z','#262d31');
 fill('M-70 24Q0 9 70 24L78 30Q0 16-78 30Z','#4b626b');
 fill('M-29-66Q0-79 29-66C28-54 30-46 34-39C32-12 25 9 0 24C-25 9-32-12-34-39C-30-46-28-54-29-66Z','#f1efe1');
 fill('M-24-62Q0-73 24-62C23-52 25-44 29-37C27-13 21 5 0 18C-21 5-27-13-29-37C-25-44-23-52-24-62Z','#262d31');
 paintFlame(ctx,0,2,52,'#e0261b','#f6b24a');ctx.restore();
}
// 방독면의 X를 스텐실로 찍은 자국. 칠이 덜 묻은 자리로 카드 바탕이 그대로 비친다.
function paintStencilX(ctx,cx,cy){
 const size=230,mid=size/2,layer=document.createElement('canvas');layer.width=layer.height=size;const c=layer.getContext('2d');
 const hash=(x,y)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return ((n^n>>>16)>>>0)/4294967296;};
 const noise=(x,y)=>{const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);return (hash(ix,iy)*(1-u)+hash(ix+1,iy)*u)*(1-v)+(hash(ix,iy+1)*(1-u)+hash(ix+1,iy+1)*u)*v;};
 const bar=(angle,half)=>{c.save();c.translate(mid,mid);c.rotate(angle);c.fillRect(-half,-14,half*2,28);c.restore();};
 // 판을 이어 주는 살 때문에 한 획은 가운데가 끊긴다.
 c.fillStyle='#fff';bar(.72,86);c.save();c.globalCompositeOperation='destination-out';c.translate(mid,mid);c.rotate(-.6);c.fillRect(-100,-20,200,40);c.restore();bar(-.6,92);
 const soft=document.createElement('canvas');soft.width=soft.height=size;const f=soft.getContext('2d');f.shadowColor='#fff';f.shadowBlur=20;f.drawImage(layer,0,0);
 const image=c.getImageData(0,0,size,size),mist=f.getImageData(0,0,size,size).data;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const k=(y*size+x)*4,solid=image.data[k+3]/255,halo=mist[k+3]/255,grain=hash(x+9,y+5);
  // 큰 얼룩, 벽의 결, 고운 입자를 겹쳐 칠의 두께를 정한다.
  const cover=noise(x/38+3,y/38+7)*.3+noise(x/4.5+20,y/4.5)*.26+noise(x/1.7,y/1.7+40)*.28+grain*.16;
  const paint=Math.min(1,Math.max(0,(cover-.3)/.13))*(.86+grain*.14);
  const spray=grain>1-halo*halo*.3?.5*halo:0;
  image.data[k]=232;image.data[k+1]=225;image.data[k+2]=214;image.data[k+3]=255*(solid*paint*.92+(1-solid)*spray);
 }
 c.putImageData(image,0,0);ctx.drawImage(layer,Math.round(cx-mid),Math.round(cy-mid));
}
// 타들어 간 가장자리: 잔열이 구간마다 다르게 남는다.
function paintEmber(ctx,points,width){
 ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
 ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.shadowColor='#f4371f';ctx.shadowBlur=22;ctx.strokeStyle='#7d1f10';ctx.lineWidth=width*1.5;ctx.stroke();ctx.shadowBlur=0;
 for(let i=1;i<points.length;i++){
  const heat=.5+.32*Math.sin(i*.23+1)+.18*Math.sin(i*.71);
  ctx.globalAlpha=Math.max(.12,heat);ctx.strokeStyle=heat>.72?'#ffb067':'#f0562b';ctx.lineWidth=width*(.45+heat*.55);
  ctx.beginPath();ctx.moveTo(...points[i-1]);ctx.lineTo(...points[i]);ctx.stroke();
 }
 ctx.restore();
}
// 방화복 반사띠. burnt이면 오른쪽부터 타들어 간다.
function paintTurnoutTape(ctx,y,burnt){
 let seed=2319;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 const h=20,end=burnt?742:990,edge=[];
 (burnt?[-5,-3,-4,0,1,-1,2,5,4,7]:[0,0]).forEach((dx,i,all)=>edge.push([end+dx,y+h*i/(all.length-1)]));
 const shape=shift=>{ctx.beginPath();ctx.moveTo(90,y);edge.forEach(([x,ey])=>ctx.lineTo(x+shift,ey));ctx.lineTo(90,y+h);ctx.closePath();};
 ctx.save();shape(0);ctx.clip();
 ctx.fillStyle=burnt?'#c26a1b':'#f08a1d';ctx.fillRect(90,y,900,h);
 const silver=ctx.createLinearGradient(90,0,990,0);[0,.18,.34,.52,.7,.86,1].forEach((at,i)=>silver.addColorStop(at,burnt?(i%2?'#b9bcc6':'#80848f'):(i%2?'#eef1f4':'#b4bdc8')));
 ctx.fillStyle=silver;ctx.fillRect(90,y+5,900,h-10);
 ctx.strokeStyle=burnt?'#1e1f2540':'#6d788540';ctx.lineWidth=1;ctx.beginPath();for(let x=80;x<1000;x+=8){ctx.moveTo(x,y+h-5);ctx.lineTo(x+10,y+5);}ctx.stroke();
 ctx.setLineDash([6,5]);ctx.strokeStyle=burnt?'#ffd0a066':'#a4520a88';ctx.beginPath();ctx.moveTo(94,y+2.5);ctx.lineTo(990,y+2.5);ctx.moveTo(94,y+h-2.5);ctx.lineTo(990,y+h-2.5);ctx.stroke();ctx.setLineDash([]);
 if(burnt){const char=ctx.createLinearGradient(end-120,0,end,0);char.addColorStop(0,'#0b0a0b00');char.addColorStop(.7,'#0b0a0bd0');char.addColorStop(.88,'#0b0a0b');char.addColorStop(1,'#7a1d0c');ctx.fillStyle=char;ctx.fillRect(end-120,y,220,h);}
 ctx.restore();
 if(burnt){
  paintEmber(ctx,edge,2.6);
  ctx.save();[[19,4,1.5],[38,13,1.1],[64,7,1.3],[103,12,.9],[151,5,.8]].forEach(([x,dy,r],i)=>{ctx.globalAlpha=.85-i*.14;ctx.fillStyle='#f0673a';ctx.beginPath();ctx.arc(end+x,y+dy,r,0,Math.PI*2);ctx.fill();});ctx.restore();
 }
}
function drawCardTheme(ctx,p,height,bodyTop,accent,showHeader=true){
 const w=1080,h=height;
 ctx.save();if(!['julian','ethan'].includes(p.theme)&&!(p.theme==='plain'&&p.shadow)){ctx.fillStyle=p.paper;ctx.fillRect(0,0,w,h);}
 const line=(x,y,x2,y2,color,width=1)=>{ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke();};
 const rect=(x,y,rw,rh,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,rw,rh);};
 const frame=(inset,color,width=1)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.strokeRect(inset,inset,w-inset*2,h-inset*2);};
 const dot=(x,y,r,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();};
 const rainbow=['#c86d76','#d99762','#e6c75c','#83a685','#719cb4','#ad8dac'];
 switch(p.theme){
 case 'yuuki':
  {
   // A chapter-opening screen, kept as spacious as a page from a novel.
   if(showHeader){
    ctx.textAlign='center';ctx.textBaseline='top';ctx.fillStyle=p.decoration;ctx.font='400 22px Galmuri';ctx.fillText('CHAPTER 01',540,49);
    for(const side of [-1,1]){
     const x=540+side*144;rect(x-3,56,6,6,p.accent);rect(x-1,54,2,10,p.accent);
     const start=side<0?x-95:x+13;rect(start,59,82,1,p.decoration);rect(start+(side<0?78:0),57,4,5,p.decoration);
    }
   }
  }
  break;
 case 'florian':
  {
   // Concrete speckle over the whole card; a spray cloud and a dripping X tag in the corner.
   const dark=p.mode==='dark',lime=dark?'#a3e635':'#7bc01a',pink=dark?'#ff3d9a':'#e11d82';
   let seed=1702;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
   for(let i=0;i<Math.round(w*h/1300);i++){ctx.globalAlpha=(dark?.05:.07)*(.4+random());dot(random()*w,random()*h,random()*1.3+.3,dark?'#ffffff':'#2c2d34');}
   ctx.globalAlpha=1;
   if(showHeader){
    // Each tag is sprayed thick enough that paint runs down from its lower edge.
    ctx.lineCap='round';ctx.lineJoin='round';
    const drips=(color,list,w=2.6)=>{for(const [x,y,len,sway=0,bulb=true] of list)paintDrip(ctx,x,y-2,len,w,color,sway,bulb);};
    ctx.save();ctx.translate(790,92);ctx.rotate(-.14);ctx.fillStyle=pink;ctx.beginPath();
    ctx.moveTo(0,22);ctx.bezierCurveTo(-30,0,-34,-22,-17,-29);ctx.bezierCurveTo(-7,-33,0,-25,0,-17);ctx.bezierCurveTo(0,-25,7,-33,17,-29);ctx.bezierCurveTo(34,-22,30,0,0,22);ctx.fill();
    drips(pink,[[-12,8,20,-1],[0,20,32,1.5],[12,9,12,0,false]],3.4);ctx.restore();
    ctx.save();ctx.translate(890,98);ctx.rotate(-.12);ctx.strokeStyle=lime;ctx.lineWidth=15;
    ctx.beginPath();ctx.moveTo(-34,-36);ctx.lineTo(34,34);ctx.moveTo(32,-38);ctx.lineTo(-32,36);ctx.stroke();
    drips(lime,[[-30,36,30,1.5],[32,34,16,0,false],[3,3,44,-2]],4.2);ctx.restore();
    ctx.save();ctx.translate(985,86);ctx.rotate(.1);ctx.strokeStyle=pink;ctx.lineWidth=6;
    ctx.beginPath();ctx.arc(0,0,27,0,Math.PI*2);ctx.stroke();dot(-9,-7,4.5,pink);dot(9,-7,4.5,pink);
    ctx.beginPath();ctx.arc(0,2,14,.2*Math.PI,.8*Math.PI);ctx.stroke();
    drips(pink,[[-13,25,14,0,false],[10,25,28,1.2]],2.9);ctx.restore();
   }
  }
  break;
 case 'cinder':
  {
   let seed=6021;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
   if(p.mode==='dark'){
    // 불꽃은 그리지 않는다. 오른쪽 아래 모서리가 타서 없어지고 잔열만 남았다.
    const edge=[],n=130;
    for(let i=0;i<=n;i++){
     const t=i/n,q=1-t,rough=Math.sin(t*17+.6)*5+Math.sin(t*41+2)*2.6+(random()-.5)*4;
     edge.push([q*q*(w+8)+2*q*t*1050+t*t*770+rough*.7,q*q*(h-222)+2*q*t*(h-20)+t*t*(h+8)+rough]);
    }
    const hole=()=>{ctx.beginPath();edge.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.lineTo(w+30,h+30);ctx.closePath();};
    ctx.save();ctx.lineJoin='round';for(const [width,alpha] of [[64,.1],[40,.16],[22,.28],[10,.5]]){ctx.globalAlpha=alpha;ctx.strokeStyle='#0c0a0a';ctx.lineWidth=width;hole();ctx.stroke();}ctx.restore();
    hole();ctx.fillStyle='#0a090a';ctx.fill();paintEmber(ctx,edge,2.8);
    if(showHeader)paintStencilX(ctx,908,122);
   }else{
    // 인쇄 포스터의 고운 망점, 그리고 아래에 꺼진 성냥 한 개비.
    for(let i=0;i<Math.round(w*h/2600);i++){ctx.globalAlpha=.05+random()*.06;dot(random()*w,random()*h,random()*1.1+.4,'#30363a');}
    ctx.globalAlpha=1;
    ctx.save();ctx.lineCap='round';ctx.translate(1006,h-36);ctx.rotate(-.12);line(-92,0,-14,0,'#d9b98a',6);line(-24,0,-10,0,'#4a3a2f',6);ctx.fillStyle='#262322';ctx.beginPath();ctx.ellipse(-3,0,9,6,0,0,Math.PI*2);ctx.fill();ctx.restore();
    const smoke=ctx.createLinearGradient(0,h-44,0,h-190);smoke.addColorStop(0,'#8d979c');smoke.addColorStop(1,'#8d979c00');ctx.save();ctx.lineCap='round';ctx.strokeStyle=smoke;ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(1008,h-46);ctx.bezierCurveTo(1040,h-72,1002,h-92,1026,h-116);ctx.bezierCurveTo(1046,h-138,1018,h-156,1034,h-186);ctx.stroke();ctx.restore();
    if(showHeader){dot(889,122,82,'#e0261b');paintHelmet(ctx,889,126,1.02);}
   }
  }
  break;
 case 'gemini':
  {
   const dark=p.mode==='dark',sky=ctx.createLinearGradient(0,0,0,h);
   sky.addColorStop(0,p.paper);sky.addColorStop(1,dark?'#1a2f49':'#e4ebf6');rect(0,0,w,h,sky);
   if(dark){
    // 별은 글이 놓이는 자리를 피해 좌우 여백에만 흩뿌린다.
    for(let i=0;i*31<h-24;i++){
     ctx.globalAlpha=.25+(i*7%5)*.13;dot(i%2?1012+(i*29%56):12+(i*37%56),18+i*31,i%6===0?2:1.1,'#dcebff');
    }
    ctx.globalAlpha=1;
   }else{
    // 바닥을 스치는 바람결과 여백에 떨어지는 붓꽃 꽃잎.
    for(const [from,to,base,phase,color] of [[40,640,30,0,'#5b9fc0'],[430,1050,38,2.1,'#6f7fc4'],[250,820,19,4,'#8d7fce']]){
     const drift=ctx.createLinearGradient(from,0,to,0);drift.addColorStop(0,color+'00');drift.addColorStop(.5,color+'70');drift.addColorStop(1,color+'00');
     ctx.strokeStyle=drift;ctx.lineWidth=2;ctx.beginPath();for(let x=from;x<=to;x+=6)ctx.lineTo(x,h-base+Math.sin(x/95+phase)*7);ctx.stroke();
    }
    [[26,.37,25,.8],[1030,.5,23,2.2],[36,.7,20,2.6],[1036,.8,22,.4]].forEach(([x,at,size,angle])=>paintIris(ctx,x,h*at,size,angle,.55));
   }
   if(showHeader){
    ctx.textAlign='left';ctx.textBaseline='top';ctx.fillStyle=p.ink;ctx.font='400 50px "Yuji Boku"';ctx.fillText('星賓傳',88,58);
    if(dark)paintGemini(ctx,908,138,.8);
    else{
     // 바람에 실린 꽃잎 셋. 금빛이 성빈, 하늘빛이 운서, 남보랏빛이 운결.
     paintIris(ctx,912,72,32,.35,.95,'#f0cd7e','#dda544','#fff6dc');paintIris(ctx,868,150,28,2.75,.95,'#8ecbea','#4f9fcb');paintIris(ctx,896,168,28,-.45,.95,'#97a4e8','#6272c8');
     // 하늘빛은 운서, 남보랏빛은 운결의 구름.
     const cloud=new Path2D(geminiCloud);
     for(const [x,y,sx,sy,from,to,width] of [[770,62,2,2,'#5b9fc000','#5b9fc0',1.5],[1000,152,-1.15,1.15,'#6f7fc400','#6f7fc4',1.7]]){
      const tint=ctx.createLinearGradient(0,0,60,0);tint.addColorStop(0,from);tint.addColorStop(1,to);
      ctx.save();ctx.translate(x,y);ctx.scale(sx,sy);ctx.strokeStyle=tint;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke(cloud);ctx.restore();
     }
    }
   }
  }
  break;
 case 'minyul':
  {
   // Quiet paper grain and vector clouds; no seal or enclosing frame.
   ctx.fillStyle=p.ink;ctx.globalAlpha=.035;
   for(let y=17;y<h;y+=31)for(let x=19;x<w;x+=47){const offset=Math.sin(x*13+y*7)*9;ctx.fillRect(x+offset,y+offset,1.3,1.3);}
   ctx.globalAlpha=1;
   if(showHeader){
    const cloud=new Path2D('M9 132c-13-16 0-40 22-39-8-29 13-54 43-48C84 12 130 7 148 36c24-29 68-17 72 16 31-10 61 12 56 39 20-14 51-6 55 16 26-8 52 6 55 25H9Z');
    const curls=new Path2D('M9 132h377M75 67c-5-24 30-35 39-15 8 18-17 28-24 14M142 47c-8 24 29 34 33 13M217 67c-14 0-22 17-10 26 9 7 22-2 18-10M55 150h150m22 0h126');
    for(const side of [-1,1]){
     ctx.save();ctx.translate(side<0?125:955,57);ctx.scale(side<0?.55:-.55,.55);ctx.fillStyle=p.decoration;ctx.globalAlpha=.11;ctx.fill(cloud);ctx.globalAlpha=.65;ctx.strokeStyle=p.decoration;ctx.lineWidth=1.5;ctx.stroke(cloud);ctx.stroke(curls);ctx.restore();
    }
    ctx.textAlign='center';ctx.textBaseline='top';ctx.fillStyle=p.ink;ctx.font='400 47px "Intro Calligraphy"';ctx.fillText('都城夜話',540,63);
    ctx.fillStyle=p.decoration;ctx.font='400 26px "Shilla Culture"';ctx.fillText('도성야화',540,126);
   }
  }
  break;
 case 'plain':
  if(p.shadow){
   ctx.fillStyle=p.shadow;ctx.beginPath();ctx.roundRect(35,39,1010,h-63,17);ctx.fill();
   ctx.fillStyle=p.paper;ctx.beginPath();ctx.roundRect(20,20,1010,h-63,17);ctx.fill();
  }
  break;
 case 'ethan':
 case 'julian':
  ctx.fillStyle=p.decoration;ctx.beginPath();ctx.roundRect(35,39,1010,h-63,17);ctx.fill();
  ctx.fillStyle=p.paper;ctx.beginPath();ctx.roundRect(20,20,1010,h-63,17);ctx.fill();
  if(p.mode==='light'){ctx.strokeStyle='#d3dce6';ctx.lineWidth=2;ctx.stroke();}
  if(p.theme==='ethan'){
   // Oversized vintage bulbs hang loosely over the title area.
   const wireY=x=>27+34*Math.sin(Math.PI*(x-36)/976);
   ctx.beginPath();ctx.moveTo(36,27);ctx.bezierCurveTo(300,73,760,73,1012,27);ctx.strokeStyle='#436653';ctx.lineWidth=3;ctx.stroke();
   for(let i=0,x=63;x<1010;i++,x+=106){
    const y=wireY(x),tilt=[-.28,.17,-.12,.25,-.18][i%5],length=[7,12,5,10][i%4];
    const color=['#f07890','#efca62','#76b9da','#8fbd8f'][i%4];
    ctx.save();ctx.translate(x,y);ctx.rotate(tilt);
    line(0,0,0,length,'#436653',2.5);
    ctx.fillStyle='#47614f';ctx.fillRect(-6,length,12,9);line(-5,length+3,5,length+3,'#72917a',1.5);
    ctx.shadowColor=color;ctx.shadowBlur=13;ctx.fillStyle=color;
    ctx.beginPath();ctx.moveTo(-8,length+9);ctx.bezierCurveTo(-14,length+19,-10,length+32,0,length+35);ctx.bezierCurveTo(10,length+32,14,length+19,8,length+9);ctx.closePath();ctx.fill();
    ctx.shadowBlur=0;ctx.strokeStyle='#ffffffa6';ctx.lineWidth=2.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-5,length+15);ctx.quadraticCurveTo(-8,length+20,-5,length+25);ctx.stroke();
    ctx.restore();
   }
  }
  break;
 case 'jude':
  {
   const dark=p.mode==='dark',surface=dark?'#202b2d':'#ffffff',muted=dark?'#b4c4c8':'#627978',gold=dark?'#d5b67b':'#967134';
   rect(0,0,w,h,surface);ctx.textBaseline='middle';
   if(showHeader){
    ctx.fillStyle=gold;ctx.beginPath();ctx.roundRect(90,96,56,44,7);ctx.fill();ctx.textAlign='center';ctx.fillStyle=dark?'#192125':'#ffffff';ctx.font='600 20px "Noto Sans KR"';ctx.fillText('5.0',118,118);
    for(let i=0;i<5;i++){const x=171+i*24,y=110;ctx.fillStyle=gold;ctx.beginPath();for(let j=0;j<10;j++){const a=-Math.PI/2+j*Math.PI/5,r=j%2?4.5:10;const px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;j?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.closePath();ctx.fill();}
    ctx.fillStyle=muted;ctx.textAlign='right';ctx.font='400 17px "Noto Sans KR"';ctx.fillText('THE BELLWICK HOTEL / REVIEWS',990,118);
   }
  }
  break;
 case 'seungmin':
  {
   const dark=p.mode==='dark',bar=dark?'#161b22':'#f6f8fa',border=dark?'#30363d':'#d0d7de',muted=dark?'#8b949e':'#57606a';
   rect(0,0,w,77,bar);line(0,77,w,77,border);
   ['#f85149','#d29922','#3fb950'].forEach((c,i)=>dot(48+i*22,49,6,c));
   if(showHeader){ctx.fillStyle=muted;ctx.textBaseline='middle';ctx.font='400 19px monospace';ctx.textAlign='center';ctx.fillText('~/seungmin / excerpt.txt',540,49);}
  }
  break;
 case 'willow':
  {
   const dark=p.mode==='dark',green=dark?'#adcbb7':'#24553d',gold='#c3a154',border=dark?'#405147':'#d4d9cd',band=dark?'#24382e':'#edf1e8',muted=dark?'#b2c1b7':'#657369';
   rect(0,0,w,7,'#24553d');
   if(showHeader){
    dot(115,61,26,band);ctx.strokeStyle=gold;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(115,61,26,0,Math.PI*2);ctx.stroke();
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=green;ctx.font='700 22px Georgia,serif';ctx.fillText('RU',115,61);
    ctx.textAlign='left';ctx.font='600 24px "Noto Sans KR",sans-serif';ctx.fillText('RAINFALL UNIVERSITY',158,48);
    ctx.fillStyle=muted;ctx.font='400 17px "Noto Sans KR",sans-serif';ctx.fillText('myRainfall  /  학생 기록',158,78);
    ctx.textAlign='right';ctx.fillStyle=green;ctx.font='600 20px "Noto Sans KR",sans-serif';ctx.fillText('학적 조회',990,48);
    ctx.fillStyle=muted;ctx.font='400 16px "Noto Sans KR",sans-serif';ctx.fillText('Computer Science · Year 02',990,78);
   }
   if(showHeader)line(90,111,990,111,border);
   rect(90,bodyTop-38,900,26,band);
   rect(90,bodyTop-38,4,26,gold);
  }
  break;
 case '1997':
  {
   const dark=p.mode==='dark';
   for(let y=48;y<h-24;y+=72){
    dot(31,y,9,dark?'#49453b':'#d6cdbb');
    dot(31,y+1,6.5,dark?'#141310':'#9d9483');
    ctx.beginPath();ctx.strokeStyle=dark?'#b2a68a55':'#fff9ec';ctx.lineWidth=1.5;ctx.arc(31,y,9,0,Math.PI);ctx.stroke();
   }
   for(let i=0;i<1800;i++){
    const x=12+(i*193%1056),y=12+(i*127%Math.max(1,h-24));
    rect(x,y,1+(i%3),1,dark?'#ffffff07':'#655a4210');
   }
   line(72,h-12,1060,h-12,dark?'#514c40':'#d9d0bc');
   line(77,h-8,1055,h-8,dark?'#39372f':'#e8e0ce');
  }
  break;
 case '2004':
  {
   const face='#d4d0c8';
   const contentTop=103;
   rect(16,16,1048,h-32,face);rect(27,contentTop,1026,h-contentTop-27,p.paper);
   line(16,16,1064,16,'#ffffff',3);line(16,16,16,h-16,'#ffffff',3);
   line(1064,16,1064,h-16,'#404040',3);line(16,h-16,1064,h-16,'#404040',3);
   line(26,contentTop-1,1053,contentTop-1,'#808080',2);line(26,contentTop-1,26,h-27,'#808080',2);
   const bar=ctx.createLinearGradient(25,0,1055,0);bar.addColorStop(0,'#0a246a');bar.addColorStop(.5,'#26468f');bar.addColorStop(1,'#5a86c4');rect(25,25,1030,40,bar);
   ctx.fillStyle='#ffffff';ctx.textBaseline='middle';ctx.textAlign='left';ctx.font='600 20px "Noto Sans KR",sans-serif';ctx.fillText('메모장',43,45);
   for(let i=0;i<3;i++){
    const x=947+i*34;rect(x,32,28,26,face);line(x,32,x+28,32,'#fff',2);line(x,32,x,58,'#fff',2);line(x+28,32,x+28,58,'#404040',2);line(x,58,x+28,58,'#404040',2);
    if(i===0)line(x+7,51,x+20,51,'#202020',2);
    else if(i===1){ctx.strokeStyle='#202020';ctx.lineWidth=2;ctx.strokeRect(x+7,39,14,12);line(x+7,41,x+21,41,'#202020',2);}
    else{line(x+8,39,x+20,51,'#202020',2);line(x+20,39,x+8,51,'#202020',2);}
   }
   ctx.fillStyle='#202020';ctx.textBaseline='middle';ctx.textAlign='left';ctx.font='400 18px "Noto Sans KR",sans-serif';ctx.fillText('파일(F)     편집(E)     서식(O)     보기(V)     도움말(H)',43,84);
  }
  break;
 case 'hanminwoo':
  {
   const dark=p.mode==='dark';
   ctx.save();ctx.beginPath();ctx.rect(0,0,w,54);ctx.clip();
   rect(0,0,w,54,'#263039');
   for(let x=-24;x<1140;x+=94){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+47,0);ctx.lineTo(x+2,54);ctx.lineTo(x-45,54);ctx.closePath();ctx.fillStyle='#e2e6e5';ctx.fill();}
   ctx.restore();line(0,54,w,54,dark?'#070d11':'#82969f',2);
   for(const x of [43,1037]){dot(x,38,4,'#77858a');line(x-2,38,x+2,38,'#27333b');}
  }
  break;
 case 'colorground':
  {
   const colors=['#ff8da5','#ffb879','#f6d66d','#9bcfa1','#8dc9eb','#bca5e5'];
   const star=(x,y,r,color,angle=0)=>{
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.beginPath();
    for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.48:r;i?ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):ctx.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);}
    ctx.closePath();ctx.lineJoin='round';ctx.strokeStyle='#ffffff';ctx.lineWidth=7;ctx.stroke();ctx.fillStyle=color;ctx.fill();ctx.restore();
   };
   colors.forEach((c,i)=>{const x=i*180;rect(x,0,180,16,c);ctx.beginPath();ctx.ellipse(x+90,16,90,17,0,0,Math.PI);ctx.fillStyle=c;ctx.fill();});
   if(showHeader){
    star(1034,92,20,'#ffd34e',.2);
   }
   star(39,h-100,18,'#f45b60',-.25);star(1037,h-46,21,'#509bed',.2);
   for(let i=0;i<10;i++){const x=i%2?1049:30,y=155+i*47;if(y<h-135)dot(x,y,3,colors[i%6]);}
  }
  break;
 case 'nighthighway':
  {
   const dark=p.mode==='dark';
   if(showHeader){
    ctx.save();ctx.translate(90,34);ctx.rotate(-.018);
    ctx.fillStyle=dark?'#0d1719':'#c8c5b7';ctx.beginPath();ctx.roundRect(3,5,548,88,7);ctx.fill();
    ctx.fillStyle='#315c4f';ctx.beginPath();ctx.roundRect(0,0,548,88,7);ctx.fill();
    ctx.strokeStyle='#e5e5cb';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(6,6,536,76,4);ctx.stroke();
    ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle='#d9dfbd';ctx.font='500 13px "Noto Sans KR",sans-serif';ctx.fillText('AFTER DARK  /  ON THE ROAD',22,24);
    ctx.fillStyle='#faf7e8';ctx.font='700 35px "Noto Sans KR",sans-serif';ctx.fillText('NIGHT HIGHWAY',20,57);
    line(478,49,513,49,'#faf7e8',3);line(500,36,513,49,'#faf7e8',3);line(500,62,513,49,'#faf7e8',3);
    dot(13,12,2,'#a9b7a1');dot(535,76,2,'#a9b7a1');ctx.restore();
    ctx.save();ctx.translate(778,76);ctx.rotate(.065);
    ctx.beginPath();
    for(let i=0;i<8;i++){const angle=Math.PI/8+i*Math.PI/4,x=Math.cos(angle)*43,y=Math.sin(angle)*43;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}
    ctx.closePath();ctx.fillStyle='#bf443c';ctx.strokeStyle='#fff3df';ctx.lineWidth=6;ctx.stroke();ctx.fill();
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff8ed';ctx.font='700 24px "Noto Sans KR",sans-serif';ctx.fillText('STOP',0,0);ctx.restore();
    ctx.save();ctx.translate(932,77);ctx.rotate(.13);
    ctx.beginPath();ctx.moveTo(0,-40);ctx.lineTo(40,0);ctx.lineTo(0,40);ctx.lineTo(-40,0);ctx.closePath();ctx.strokeStyle='#f7edd7';ctx.lineWidth=7;ctx.stroke();ctx.fillStyle='#dfb354';ctx.fill();ctx.strokeStyle='#54452e';ctx.lineWidth=1.5;ctx.stroke();
    ctx.lineWidth=4;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(-7,19);ctx.lineTo(-7,9);ctx.bezierCurveTo(-7,-3,9,1,9,-12);ctx.lineTo(9,-20);ctx.stroke();ctx.beginPath();ctx.moveTo(2,-13);ctx.lineTo(9,-20);ctx.lineTo(16,-13);ctx.stroke();ctx.restore();
   }
   rect(0,h-49,w,49,dark?'#11191f':'#485357');
   line(0,h-45,w,h-45,'#f2ebd1',1.5);line(0,h-5,w,h-5,'#f2ebd1',1.5);
   ctx.save();ctx.setLineDash([37,25]);line(0,h-25,w,h-25,'#e7bd69',3);ctx.restore();
  }
  break;
 case 'anemoi':
  {
   const dark=p.mode==='dark',gold=p.decoration;
   for(let i=0;i<1700;i++)rect(12+(i*173%1056),12+(i*131%Math.max(1,h-24)),1+(i%2),1,dark?'#f3deba08':'#826a4010');
   const flourish=(x,y,sx,sy)=>{
    ctx.save();ctx.translate(x,y);ctx.scale(sx,sy);ctx.strokeStyle=gold;ctx.lineWidth=1;ctx.globalAlpha=.7;
    ctx.beginPath();ctx.moveTo(0,80);ctx.bezierCurveTo(3,30,6,6,80,0);ctx.moveTo(0,57);ctx.bezierCurveTo(34,55,38,8,17,10);ctx.bezierCurveTo(0,12,11,37,25,23);ctx.moveTo(24,1);ctx.bezierCurveTo(42,29,67,24,61,11);ctx.bezierCurveTo(56,0,44,9,51,15);ctx.stroke();
    ctx.beginPath();ctx.ellipse(7,47,3,8,-.5,0,Math.PI*2);ctx.ellipse(40,7,3,8,-.9,0,Math.PI*2);ctx.fillStyle=gold;ctx.fill();dot(1,1,2,gold);ctx.restore();
   };
   flourish(36,31,1,1);flourish(1044,31,-1,1);flourish(36,h-30,1,-1);flourish(1044,h-30,-1,-1);
  }
  break;
 case 'yunhaesi':
  {
   const dark=p.mode==='dark';
   if(dark){
    for(let row=0;row*72<h-16;row++)for(let side=0;side<2;side++){
     const i=row*2+side,x=side?1024+(row*19%38):16+(row*23%38),y=16+row*72+(side?27:0);
     if(y>h-12)continue;
     ctx.save();ctx.globalAlpha=.3+(i%5)*.14;dot(x,y,i%7===0?1.8:.9,i%3?'#d4e3ff':'#eddaa3');ctx.restore();
    }
    for(let i=0;i<24;i++){
     const x=15+(i*173%1050),y=i%2? h-12-(i*7%30):12+(i*11%30);
     ctx.save();ctx.globalAlpha=.3+(i%5)*.14;dot(x,y,i%7===0?1.8:.9,i%3?'#d4e3ff':'#eddaa3');ctx.restore();
    }
    for(const [x,y,r] of [[46,94,5],[1034,148,4],[1013,h-44,5],[159,29,3]]){
     line(x-r,y,x+r,y,'#dce6ff',1);line(x,y-r,x,y+r,'#dce6ff',1);dot(x,y,1.4,'#fff0c5');
    }
   }else{
    for(let i=0;i<3;i++){
     const y=h-48+i*15;ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(180,y-24,360,y+18,540,y);ctx.bezierCurveTo(720,y-20,900,y+17,w,y-3);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.fillStyle=['#d7eef0','#b6dde3','#8fc5d1'][i];ctx.fill();
    }
    for(let i=0;i<8;i++){const x=61+i*137,y=h-27+(i%3)*5;line(x,y,x+15,y,'#f4fcfc',1.5);}
    if(showHeader){
     ctx.strokeStyle='#88b5c2';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(905,35);ctx.quadraticCurveTo(918,23,930,35);ctx.quadraticCurveTo(942,23,955,35);ctx.moveTo(969,48);ctx.quadraticCurveTo(979,39,989,48);ctx.quadraticCurveTo(999,39,1009,48);ctx.stroke();
    }
   }
  }
  break;
 }
 // White cards retain a quiet edge when embedded on a white page.
 if(p.mode==='light'){
  const edge={jude:'#ded5c5',seungmin:'#cbd9d0',hanminwoo:'#ccd9e0'}[p.theme];
  if(edge)frame(1,edge,2);
  if(p.theme==='plain'&&p.paper.toLowerCase()==='#ffffff'){
   ctx.strokeStyle='#d3dce6';ctx.lineWidth=2;
   if(p.shadow){ctx.beginPath();ctx.roundRect(20,20,1010,h-63,17);ctx.stroke();}
   else ctx.strokeRect(1,1,w-2,h-2);
  }
 }
 if(p.theme==='plain'&&p.divider&&p.divider!=='none'){
  const [theme,mode=p.mode]=p.divider.split('-');
  const palette=themePalette({...p,theme},mode);
  drawCardDivider(ctx,{...palette,paper:p.paper,dividerPaper:p.paper},bodyTop,palette.accent);
 }else drawCardDivider(ctx,p.theme==='yuuki'?{...p,hasSaveSlot:showHeader}:p,bodyTop,accent);
 ctx.restore();
}
function drawCardDivider(ctx,p,bodyTop,accent){
 ctx.save();
 const line=(x,y,x2,y2,color,width=1)=>{ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke();};
 const rect=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h);};
 const dot=(x,y,r,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();};
 if(p.theme==='yuuki'){
  const y=Math.round(bodyTop-27);ctx.save();ctx.translate(540,y);
  // A small original pixel sword marks the start of the chapter.
  const steel=p.mode==='dark'?'#b8cabe':'#74978b',edge=p.mode==='dark'?'#e0e3c5':'#bbceae';
  rect(-3,-18,6,26,steel);rect(-1,-21,2,3,steel);rect(-2,-17,2,22,edge);
  rect(-13,8,26,4,p.accent);rect(-16,7,3,7,p.accent);rect(13,7,3,7,p.accent);rect(-3,12,6,9,p.accent);rect(-5,21,10,4,p.accent);
  for(const side of [-1,1]){
   const x=side<0?-79:33;rect(x,3,46,1,p.decoration);rect(side*87-2,1,4,4,p.accent);
  }
  ctx.restore();
 }else if(p.theme==='florian'){
  // A skateboard resting on an asphalt strip with a yellow centre line.
  const y=bodyTop-44,dark=p.mode==='dark',deck=dark?'#a3e635':'#7bc01a',metal=dark?'#9a9cab':'#6b6e7a',wheel=dark?'#ff3d9a':'#e11d82';
  const road=dark?'#33353f':'#45474f',top=y+23,roadH=13;
  let seed=913;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  ctx.save();
  const fade=ctx.createLinearGradient(90,0,990,0);
  fade.addColorStop(0,'rgba(0,0,0,0)');fade.addColorStop(.06,'#000');fade.addColorStop(.94,'#000');fade.addColorStop(1,'rgba(0,0,0,0)');
  const strip=document.createElement('canvas');strip.width=1080;strip.height=roadH;const sc=strip.getContext('2d');
  sc.fillStyle=road;sc.fillRect(90,0,900,roadH);
  for(let i=0;i<700;i++){sc.globalAlpha=.25+random()*.5;sc.fillStyle=random()>.5?'#ffffff':'#000000';sc.fillRect(90+random()*900,random()*roadH,random()*1.6+.6,random()*1.6+.6);}
  sc.globalAlpha=1;sc.fillStyle='#f5c518';for(let x=104;x<980;x+=46)sc.fillRect(x,roadH/2-1.5,24,3);
  sc.globalCompositeOperation='destination-in';sc.fillStyle=fade;sc.fillRect(0,0,1080,roadH);
  ctx.drawImage(strip,0,top);
  ctx.translate(540,y);ctx.fillStyle=deck;ctx.beginPath();
  ctx.moveTo(-62,0);ctx.lineTo(62,0);ctx.quadraticCurveTo(76,0,84,-9);ctx.lineTo(87,-6);ctx.quadraticCurveTo(78,6,62,6);
  ctx.lineTo(-62,6);ctx.quadraticCurveTo(-78,6,-87,-6);ctx.lineTo(-84,-9);ctx.quadraticCurveTo(-76,0,-62,0);ctx.closePath();ctx.fill();
  for(const x of [-44,44]){rect(x-9,6,18,4,metal);rect(x-3,10,6,4,metal);dot(x-7,17,5.5,wheel);dot(x+7,17,5.5,wheel);}
  ctx.restore();
 }else if(p.theme==='cinder'){
  paintTurnoutTape(ctx,bodyTop-38,p.mode==='dark');
 }else if(p.theme==='gemini'){
  // 성빈전 제목의 구름 문양 한 쌍이 가운데 별을 감싸고, 구름 꼬리가 양끝으로 풀어진다.
  const y=bodyTop-24,scale=.68,dark=(p.dividerPaper||p.paper).slice(1).match(/../g).reduce((sum,c,i)=>sum+parseInt(c,16)*[.299,.587,.114][i],0)<128;
  const color=dark?'143,180,214':'92,130,170',cloud=new Path2D(geminiCloud);
  for(const side of [-1,1]){
   ctx.save();ctx.translate(540,y);ctx.scale(-side,1);
   ctx.save();ctx.translate(-20-104*scale,-28*scale);ctx.scale(scale,scale);ctx.strokeStyle=`rgb(${color})`;ctx.lineWidth=1.9;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke(cloud);ctx.restore();
   const start=-20-104*scale;
   for(const [dy,reach] of [[0,450],[6*scale,390],[12*scale,240]]){
    const fade=ctx.createLinearGradient(-reach,0,start,0);fade.addColorStop(0,`rgba(${color},0)`);fade.addColorStop(.55,`rgba(${color},.7)`);fade.addColorStop(1,`rgb(${color})`);
    rect(-reach,dy-.65,reach+start,1.3,fade);
   }
   ctx.restore();
  }
  if(!dark&&!p.dividerPaper){for(const angle of [-Math.PI/2,Math.PI*.12,Math.PI*.88])paintIris(ctx,540,y-1,angle<0?17:19,angle);}
  else{ctx.translate(540,y-3);ctx.fillStyle=dark?'#ffe3a7':'#b98a3a';ctx.beginPath();ctx.moveTo(0,-11);ctx.quadraticCurveTo(1.6,-1.6,11,0);ctx.quadraticCurveTo(1.6,1.6,0,11);ctx.quadraticCurveTo(-1.6,1.6,-11,0);ctx.quadraticCurveTo(-1.6,-1.6,0,-11);ctx.fill();}
 }else if(p.theme==='minyul'){
  const brush=document.createElement('canvas');brush.width=920;brush.height=60;
  const ink=brush.getContext('2d');let seed=7241;
  const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  const center=t=>33-9*t+Math.sin(t*Math.PI)*-2;
  const pressure=t=>(16+9*Math.sin(t*Math.PI))*(1-.78*t)*Math.min(1,t*65);
  ink.fillStyle=p.ink;ink.globalAlpha=.91;ink.beginPath();
  for(let i=0;i<=180;i++){
   const t=i/180,x=5+t*884,y=center(t)-pressure(t)/2+(random()-.5)*3;
   i?ink.lineTo(x,y):ink.moveTo(x,y);
  }
  for(let i=180;i>=0;i--){const t=i/180;ink.lineTo(5+t*884,center(t)+pressure(t)/2+(random()-.5)*3.5);}
  ink.closePath();ink.fill();
  // Separate bristles carry the pressure into uneven, dry ends.
  ink.lineCap='butt';ink.strokeStyle=p.ink;
  for(let i=0;i<52;i++){
   const strand=(i/51-.5),start=random()*.045,end=.88+random()*.12;
   ink.globalAlpha=.35+random()*.6;ink.lineWidth=.55+random()*1.3;ink.beginPath();
   for(let step=0;step<=50;step++){
    const t=start+(end-start)*step/50,x=5+t*900,y=center(t)+strand*(pressure(t)+8)+Math.sin(t*28+i)*.65;
    step?ink.lineTo(x,y):ink.moveTo(x,y);
   }ink.stroke();
  }
  // Transparent scratches preserve the paper beneath instead of painting pale lines.
  ink.globalCompositeOperation='destination-out';
  for(let i=0;i<57;i++){
   const start=.06+random()*.86,length=.025+random()*.19,offset=(random()-.5)*14;
   ink.globalAlpha=.18+random()*.64;ink.lineWidth=.35+random()*1.05;ink.beginPath();
   for(let step=0;step<=16;step++){
    const t=Math.min(.995,start+length*step/16),x=5+t*900,y=center(t)+offset*(1-t*.55)+Math.sin(t*41+i)*.35;
    step?ink.lineTo(x,y):ink.moveTo(x,y);
   }ink.stroke();
  }
  ctx.drawImage(brush,83,bodyTop-56);

 }else if(p.theme==='ethan'){
  // The page's Christmas candy-stripe bar: red / cream / green / cream.
  const y=bodyTop-29;ctx.save();ctx.beginPath();ctx.roundRect(90,y,900,13,3);ctx.clip();
  rect(90,y,900,13,'#f4f1ea');
  for(let x=70,i=0;x<1015;x+=22,i++){
   if(i%2)continue;ctx.fillStyle=i%4===0?'#d9434b':'#3f9a5e';
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+11,y);ctx.lineTo(x+24,y+13);ctx.lineTo(x+13,y+13);ctx.closePath();ctx.fill();
  }
  line(90,y+2,990,y+2,'#ffffff44');line(90,y+12,990,y+12,'#1f3a6b22');ctx.restore();
 }else if(p.theme==='julian'){
  const rainbow=['#c86d76','#d99762','#e6c75c','#83a685','#719cb4','#ad8dac'];
  ctx.save();ctx.translate(90,bodyTop-29);ctx.rotate(-.004);
  ctx.beginPath();ctx.moveTo(3,0);ctx.lineTo(896,0);ctx.lineTo(900,4);ctx.lineTo(896,8);ctx.lineTo(899,13);ctx.lineTo(1,13);ctx.lineTo(4,9);ctx.lineTo(0,5);ctx.closePath();ctx.clip();
  rainbow.forEach((color,i)=>rect(i*150,0,151,14,color));
  for(let x=0;x<900;x+=9)line(x,0,x+5,13,'#fff2');
  line(0,4,900,4,'#fff2');line(0,10,900,10,'#14151a22');ctx.restore();
 }else if(p.theme==='jude'){
  const dark=p.mode==='dark',y=bodyTop-34;
  ctx.save();
  ctx.fillStyle=dark?'#9e9275':'#e5d5b3';ctx.fillRect(90,y+2,900,23);
  ctx.fillStyle=dark?'#c4b590':'#f3e7cb';ctx.fillRect(90,y,900,23);
  line(90,y+4,990,y+4,dark?'#88795c88':'#bca77d66');
  line(90,y+19,990,y+19,dark?'#88795c88':'#bca77d66');
  for(let x=101;x<990;x+=24){dot(x,y+11.5,3,p.dividerPaper||(dark?'#202b2d':'#ffffff'));}
  ctx.restore();
 }else if(p.theme==='seungmin'){
  ctx.save();ctx.globalAlpha=.65;ctx.fillStyle=p.decoration;ctx.font='400 22px monospace';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText('//',90,bodyTop-25);
  line(131,bodyTop-25,990,bodyTop-25,p.decoration);ctx.restore();
 }else if(p.theme==='hanminwoo'){
  const y=bodyTop-27,rule=p.mode==='dark'?'#a7b8c188':'#50636d88';
  rect(90,y-3,24,6,p.decoration);line(127,y,990,y,rule,1.5);line(90,y+6,990,y+6,rule);
 }else if(p.theme==='2004'){
  const dark=p.mode==='dark',y=bodyTop-28;
  rect(90,y,900,6,dark?'#30363e':'#d4d0c8');
  line(90,y,990,y,dark?'#101316':'#808080',2);
  line(90,y,90,y+6,dark?'#101316':'#808080',2);
  line(90,y+6,990,y+6,dark?'#525b66':'#ffffff',2);
  line(990,y,990,y+6,dark?'#525b66':'#ffffff',2);
 }else if(p.theme==='yunhaesi'){
  const y=bodyTop-25;
  ctx.save();ctx.strokeStyle=p.decoration;ctx.globalAlpha=.65;ctx.lineWidth=1;
  if(p.mode==='dark'){
   line(90,y,518,y,p.decoration);line(562,y,990,y,p.decoration);
   ctx.beginPath();ctx.moveTo(540,y-6);ctx.lineTo(542,y-2);ctx.lineTo(546,y);ctx.lineTo(542,y+2);ctx.lineTo(540,y+6);ctx.lineTo(538,y+2);ctx.lineTo(534,y);ctx.lineTo(538,y-2);ctx.closePath();ctx.fillStyle=p.accent;ctx.fill();
  }else{
   ctx.beginPath();ctx.moveTo(90,y);for(let x=90;x<=990;x+=5)ctx.lineTo(x,y+Math.sin((x-90)/26)*2.5);ctx.stroke();
  }
  ctx.restore();
 }else if(p.theme==='anemoi'){
  const y=bodyTop-25,gold=p.decoration;
  ctx.save();ctx.globalAlpha=.7;line(90,y,477,y,gold);line(603,y,990,y,gold);
  ctx.strokeStyle=gold;ctx.lineWidth=1;ctx.beginPath();
  ctx.moveTo(477,y);ctx.bezierCurveTo(505,y-14,522,y+15,540,y);ctx.bezierCurveTo(558,y-15,575,y+14,603,y);
  ctx.moveTo(496,y+5);ctx.bezierCurveTo(516,y+19,527,y-14,540,y);ctx.bezierCurveTo(553,y+14,564,y-19,584,y-5);ctx.stroke();
  ctx.translate(540,y);ctx.rotate(Math.PI/4);ctx.strokeRect(-3.5,-3.5,7,7);ctx.restore();
 }else if(p.theme==='nighthighway'){
  const y=bodyTop-25;
  ctx.save();ctx.setLineDash([5,7]);line(102,y,976,y,p.decoration,1.5);ctx.restore();
  for(const x of [95,985]){dot(x,y,5,p.decoration);dot(x,y,2,p.paper);}
 }else if(p.theme==='colorground'){
  const colors=['#ff8da5','#ffb879','#f6d66d','#9bcfa1','#8dc9eb','#bca5e5'],y=bodyTop-25;
  ctx.save();ctx.lineCap='round';
  colors.forEach((c,i)=>{ctx.strokeStyle=c;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(94+i*150,y);ctx.bezierCurveTo(130+i*150,y-7,200+i*150,y+7,236+i*150,y);ctx.stroke();});
  ctx.restore();
 }else if(p.theme==='1997'){
  const y=bodyTop-25,ink=p.mode==='dark'?'#c7beaa':'#686154';
  ctx.save();ctx.lineCap='round';
  for(let i=0;i<4;i++){
   ctx.globalAlpha=.4-i*.065;ctx.strokeStyle=ink;ctx.lineWidth=1.1;
   ctx.beginPath();ctx.moveTo(90+i*3,y+i*.8);
   for(let x=96;x<=990-i*3;x+=6)ctx.lineTo(x,y+Math.sin(x*.047+i)*.6+Math.sin(x*.13+i)*.35+i*.8);
   ctx.stroke();
  }
  ctx.restore();
 }else if(p.theme!=='julian'&&p.theme!=='plain'){ctx.globalAlpha=.4;line(90,bodyTop-25,990,bodyTop-25,accent);}ctx.restore();
}
