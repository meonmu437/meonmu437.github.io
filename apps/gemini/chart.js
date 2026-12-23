const dial = document.querySelector('.chart svg');
const countries = [...document.querySelectorAll('.country')];
const signs = [...'羊牛雙蟹獅女秤蝎弓羯甁魚'];
const colors = ['#c8664a','#6f9e86','#8fb4d4','#efe7d8','#d2a94a','#b88a52',
  '#a993c4','#8a4a78','#c98a3a','#3d3a42','#e3edf2','#4f8f8a'];
function draw(parent, tag, attributes) {
  const node = document.createElementNS(dial.namespaceURI, tag);
  for (const [key,value] of Object.entries(attributes)) node.setAttribute(key,value);
  parent.append(node);
  return node;
}
function polar(radius,angle) {
  const rad = angle*Math.PI/180;
  return [120+radius*Math.cos(rad),120+radius*Math.sin(rad)];
}
function ring(r,stroke,opacity=1) {
  draw(dial,'circle',{cx:120,cy:120,r,stroke,opacity,fill:'none'});
}
ring(126,'#759ec2');
const rim = draw(dial,'g',{class:'rim'});
for (let j=0;j<120;j++) {
  const [cx,cy]=polar(123,j*3);
  draw(rim,'circle',{cx,cy,r:j%10 ? .55 : 1.05,fill:'#cde6ff',opacity:j%10 ? .5 : .92});
}
for(let j=0;j<44;j++) {
  const cx=(j*97+13)%240, cy=(j*j*13+29)%240;
  if(Math.hypot(cx-120,cy-120)<114)
    draw(dial,'circle',{cx,cy,r:j%4?.5:.9,opacity:j%3?.22:.45,fill:'#e8e2d0'});
}
ring(112,'#a9b6c7',.16);
ring(100,'#a9b6c7',.3);
const orbit=draw(dial,'g',{class:'orbit'});
draw(orbit,'circle',{cx:120,cy:120,r:77,fill:'none',stroke:'#adc8eb','stroke-opacity':.34,'stroke-dasharray':'1 3','stroke-width':.65});
for(const angle of [0,120,240]) {
  const group=draw(orbit,'g',{transform:'rotate('+angle+' 120 120)'});
  draw(group,'path',{d:'M120 43 A77 77 0 0 1 149 48.67',stroke:'#a4d0f7',opacity:.55,'stroke-width':.65,fill:'none'});
  draw(group,'circle',{cx:120,cy:43,r:3,fill:'#b1d7ff',opacity:.16});
  draw(group,'circle',{cx:120,cy:43,r:1.35,fill:'#e2f2ff'});
}
[...'春夏秋冬'].forEach((season,i)=>{
  const [x,y]=polar(117,90*i);
  draw(dial,'text',{x,y,dy:2.8,'font-size':8}).textContent=season;
});
// 쌍둥이자리: 왼쪽이 유운서, 오른쪽이 유운결
const gemini=draw(dial,'g',{class:'gemini','aria-hidden':'true',transform:'translate(120 120) scale(.52) translate(-140.5 -111)'});
draw(gemini,'path',{d:'M84 75L102 70L133 54',fill:'none',stroke:'#dceaff','stroke-width':1.6,'stroke-opacity':.8});
[
  {sky:'#76bfff',white:'#daefff',limbs:'M68 92L84 75M108 119L108 164L169 198',
    spine:[[186,172],[138,134],[108,119],[84,75],[69,62]],aux:[[68,92],[108,164],[169,198],[102,70]]},
  {sky:'#869aff',white:'#e2eaff',limbs:'M133 54L167 32M178 102L201 141',
    spine:[[230,126],[212,124],[178,102],[133,54],[96,33]],aux:[[167,32],[201,141]]}
].forEach(({sky,white,limbs,spine,aux},i)=>{
  const twin=draw(gemini,'g',{});
  const star=([x,y],j,size)=>{
    const group=draw(twin,'g',{transform:'translate('+x+' '+y+')'});
    const glow=draw(group,'g',{class:'star-glow',fill:sky});
    glow.style.animationDelay=(-.83*j-1.2*i)+'s';
    glow.style.animationDuration=(4.8+(j+i)%3*.4)+'s';
    [16,12,9,7].forEach((r,k)=>draw(glow,'circle',{r:r*size,opacity:.065+.045*k}));
    return group;
  };
  draw(twin,'path',{d:limbs,stroke:white,'stroke-width':1.5,'stroke-opacity':.63,fill:'none'});
  aux.forEach((point,j)=>draw(star(point,j+5,.68),'circle',{r:j===3?2.6:3.05,fill:white}));
  spine.slice(1).forEach(([x2,y2],j)=>
    draw(twin,'line',{x1:spine[j][0],y1:spine[j][1],x2,y2,stroke:sky,'stroke-opacity':.9,'stroke-width':1.75}));
  spine.forEach((point,j)=>
    draw(star(point,j,j===4?1.25:1),'circle',{r:j===4?5.5:4,fill:white,stroke:sky,'stroke-width':1}));
});
function drawGem(group, index) {
  const tint = index === 9 ? '#c4b9e6' : colors[index];
  const glow = draw(group, 'g', {class:'gem-glow', fill:tint});
  glow.style.animationDelay = (-index * .83) + 's';
  glow.style.animationDuration = (4.8 + index % 3 * .4) + 's';
  [10, 8, 6, 5].forEach((radius, i) => {
    draw(glow, 'circle', {r:radius, opacity:.08 + i * .055});
  });
  draw(group, 'path', {
    d:'M0 -6L4 0L0 6L-4 0Z', fill:colors[index], stroke:'#e1efff', 'stroke-width':.6
  });
  const orbit = draw(group, 'g', {class:'gem-orbit', 'aria-hidden':'true'});
  draw(orbit, 'circle', {r:9, fill:'none', stroke:'#badcff', 'stroke-width':.55, opacity:.65});
  draw(orbit, 'path', {d:'M-7.79 -4.5 A9 9 0 0 1 0 -9', fill:'none', stroke:'#e2f2ff', 'stroke-width':.8});
  draw(orbit, 'circle', {cy:-9, r:2.8, fill:'#b1d7ff', opacity:.25});
  draw(orbit, 'circle', {cy:-9, r:1.35, fill:'#f4fbff'});
  draw(group, 'circle', {r:17, fill:'transparent'});
}
const links=countries.map(({id},i)=>{
  const angle=30*i-30; // 나침반처럼 위가 북(겨울), 오른쪽이 동(봄). 계절은 시계 방향으로 돈다.
  const [x,y]=polar(100,angle);
  const [tx,ty]=polar(85,angle);
  const name=id.slice(0,-1)+'궁';
  const link=draw(dial,'a',{href:'#'+id,'aria-label':name+' · '+id});
  draw(link,'title',{}).textContent=name+' · '+id;
  draw(link,'text',{x:tx,y:ty,dy:2.4,'font-size':7}).textContent=signs[i];
  const gem = draw(link, 'g', {transform:'translate('+x+' '+y+')'});
  drawGem(gem, i);
  link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey) return;
    event.preventDefault();
    visitCountry(i);
  });
  return link;
});
function visitCountry(index) {
  history.replaceState(null, '', '#' + countries[index].id);
  select(index);
}

const steps = document.querySelectorAll('.country-step');
for (const button of steps) {
  button.addEventListener('click', () => visitCountry(Number(button.dataset.target)));
}

const indexLinks = [...document.querySelectorAll('.season-index a')];
indexLinks.forEach((link, i) => link.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  visitCountry(i);
}));

function select(index) {
  for (const button of steps) {
    const step = Number(button.dataset.step);
    const target = (index + step + countries.length) % countries.length;
    button.dataset.target = target;
    button.setAttribute('aria-label', (step < 0 ? '이전 나라 ' : '다음 나라 ') + countries[target].id);
  }
  countries.forEach((country,i)=>{
    country.hidden=i!==index;
    links[i].setAttribute('aria-current',String(i===index));
    indexLinks[i].setAttribute('aria-current',String(i===index));
  });
}
const defaultCountry = countries.findIndex(country => country.id === '쌍생국');
function restore() {
  const index=countries.findIndex(country=>location.hash==='#'+encodeURIComponent(country.id));
  select(index < 0 ? defaultCountry : index);
}
const navigation = performance.getEntriesByType('navigation')[0];
if (navigation?.type === 'reload' && countries.some(country => location.hash === '#' + encodeURIComponent(country.id))) {
  history.replaceState(history.state, '', location.pathname + location.search);
}
restore();
window.addEventListener('hashchange',restore);

const menus=document.querySelectorAll('.bar details');
document.addEventListener('click',event=>{
  for(const menu of menus) if(!menu.querySelector('summary').contains(event.target)) menu.open=false;
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape') for(const menu of menus) if(menu.open) {
    menu.open=false;
    menu.querySelector('summary').focus();
  }
});
const sections=[...document.querySelectorAll('#toc a')];
function updateSection() {
  const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const current=atEnd ? sections.at(-1) : sections.filter(link=>document.querySelector(link.hash).getBoundingClientRect().top<=120).pop() || sections[0];
  document.querySelector('#toc .toc-current').textContent=current.textContent;
}
window.addEventListener('scroll',updateSection,{passive:true});
updateSection();
