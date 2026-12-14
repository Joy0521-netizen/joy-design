const $=s=>document.querySelector(s),box=$('dialog'),stage=$('#stage'),strip=$('#strip'),zoom=$('#zoom')
const all=[]
function series(cat,p,titles,nums){titles.split(' ').forEach((title,i)=>{let n=String(nums?nums[i]:i+1).padStart(2,'0');all.push({cat,title,v:!p,url:p?'images/'+p+n+(p==='f'?'.png':'.jpg'):'videos/'+n+'.MP4'})})}
series('角色','f','月下極光 星環 靜心 朱紅 花影 粉彩夢 紫夜 藍調 星星眼鏡 回眸',[1,2,3,4,5,7,8,9,10,11])
series('繪本','a','向陽 紫陽花小徑 月台等候 星空露營 秋日來信')
series('繪本','b','巷弄 花田漫遊 金色午後 溫泉小鎮 落日森林')
series('畫意','c','閱讀的女孩 葉影裡的貓')
series('畫意','e','花園祕境 樹屋 林中白馬 熊的花園')
series('親子','d','花間初見 薔薇相框 小小微笑 雲朵與花束 甜夢 柔光 飛馬奇遇 相依 額間的吻 父與子 擁抱 安睡 懷抱 晨光')
'霓虹肖像 小刺蝟的旅途 兔子的四季 花園漫遊 幻色星球'.split(' ').forEach((title,i)=>all.push({cat:'動態',title,v:true,url:'videos/reel'+i+'.mp4',poster:'images/'+['f08.png','a01.jpg','b01.jpg','e01.jpg','f03.png'][i]}))
const software={}
function tags(o){return '<span class="tools">'+(o.v?['AI 插畫','FFmpeg']:software[o.url]||['AI 輔助']).map(t=>'<span>'+t+'</span>').join('')+'</span>'}
const picks=['f08','a04','e03','c01','f03','b04','d13','f10'].map(k=>all.find(x=>x.url.includes(k+'.')))
let list,pos,z,start,x,y
function filter(cat){list=cat==='全部'?[...picks,...all.filter(x=>!picks.includes(x))]:all.filter(x=>x.cat===cat)
document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===cat))
$('#grid').innerHTML=list.map(o=>'<button><figure>'+(o.v?'<img src="'+o.poster+'" alt="'+o.title+'">':'<img loading="lazy" draggable="false" src="'+o.url+'" alt="'+o.title+'">')+'</figure><span class="cap">'+(o.v?'▶ ':'')+o.title+'<small>'+o.cat+'</small></span>'+tags(o)+'</button>').join('')
document.querySelectorAll('#grid button').forEach((b,i)=>b.onclick=()=>openWork(i))}
for(const c of ['全部',...new Set(all.map(o=>o.cat))]){let b=document.createElement('button');b.textContent=c;b.onclick=()=>filter(c);$('nav').append(b)}
filter('全部')
$('.feature').onclick=()=>{filter('全部');openWork(list.indexOf(all[9]))}
function openWork(i){box.showModal();strip.innerHTML=list.map(o=>'<button aria-label="'+o.title+'">'+('<img alt="" src="'+(o.poster||o.url)+'">')+'</button>').join('');Array.from(strip.children).forEach((b,j)=>b.onclick=()=>show(j));show(i)}
function show(i){pos=(i+list.length)%list.length;let o=list[pos];$('#caption').innerHTML=o.cat+' · '+o.title+tags(o);$('#count').textContent=(pos+1)+' / '+list.length
stage.innerHTML=o.v?'<video autoplay muted loop playsinline controls src="'+o.url+'"></video>':'<img draggable="false" alt="'+o.title+'" src="'+o.url+'">'
zoom.hidden=o.v;scale(1);Array.from(strip.children).forEach((b,j)=>b.setAttribute('aria-current',j===pos));let el=strip.children[pos];strip.scrollLeft+=el.getBoundingClientRect().left-strip.getBoundingClientRect().left-strip.clientWidth/2+22}
function scale(n){z=n;x=y=0;zoom.textContent=z===1?'放大':'還原';if(!zoom.hidden){stage.firstChild.style.cursor=z===1?'zoom-in':'grab';move()}}
function move(){stage.firstChild.style.transform='translate('+x+'px,'+y+'px) scale('+z+')'}
zoom.onclick=()=>scale(z===1?2.4:1)
stage.onpointerdown=e=>{if(e.target.tagName!=='IMG')return;stage.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,x,y]}
stage.onpointermove=e=>{if(!start||z===1)return;let clamp=(a,w)=>Math.max(-w*.68,Math.min(w*.68,a));x=clamp(start[2]+e.clientX-start[0],stage.clientWidth);y=clamp(start[3]+e.clientY-start[1],stage.clientHeight);move()}
stage.onpointercancel=()=>start=null
stage.onpointerup=e=>{if(!start)return;let dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;if(Math.hypot(dx,dy)<7)zoom.click();else if(z===1&&Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))show(pos-Math.sign(dx))}
$('#prev').onclick=()=>show(pos-1);$('#next').onclick=()=>show(pos+1);$('#exit').onclick=()=>box.close()
box.onclose=()=>{stage.replaceChildren();start=null}
box.onkeydown=e=>{if(e.target.tagName==='VIDEO')return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(pos+(e.key==='ArrowLeft'?-1:1))}}
