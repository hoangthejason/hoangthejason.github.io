const view=document.querySelector('#view'), nav=document.querySelector('nav');
const key='cnxhkh.1.v1';
let state={read:[],errors:{},last:1,round:null}, card=0, flipped=false;
function warn(){document.querySelector('#status').textContent='Trình duyệt đã chặn lưu tiến độ. Dữ liệu chỉ còn trong lần mở này.'}
try{Object.assign(state,JSON.parse(localStorage.getItem(key)))}catch{warn()}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{warn()}}
const wrong=()=>Object.keys(state.errors).map(Number);
const tags=['Lý thuyết','Từ khóa','Dễ nhầm','Trắc nghiệm','Câu sai'];
const routes=['bai','the','bay','quiz','sai'];
const cards=lessons.flatMap(l=>{
 const [a,b,c,d]=l.at(-2).split('|');return [[a,b],[c,d]]
}).concat([
 ['1831 và 1834','Công nhân dệt Lyon, Pháp'],['1836–1848','Phong trào Hiến chương, Anh'],['1844','Thợ dệt Silesia, Đức'],['Tháng 2/1848','Công bố Tuyên ngôn của Đảng Cộng sản'],['1895','Ăngghen mất, kết thúc giai đoạn Mác và Ăngghen'],['1921','Chính sách kinh tế mới của Lênin'],['1924','Lênin mất'],['1986','Đại hội VI khởi xướng Đổi mới'],['1991 · Việt Nam','Sáu đặc trưng · do nhân dân lao động làm chủ'],['2011 · Việt Nam','Tám đặc trưng · do nhân dân làm chủ'],['Ba phát kiến','Duy vật lịch sử, giá trị thặng dư, sứ mệnh lịch sử toàn thế giới của giai cấp công nhân'],['Ba tiền đề khoa học tự nhiên','Tế bào, bảo toàn và chuyển hóa năng lượng, tiến hóa']
]);
function pair(i){
 const [a,b,c,d]=lessons[i].at(-2).split('|');
 return `<div class="pair"><div><strong>${a}</strong>${b}</div><div><strong>${c}</strong>${d}</div></div><div class="tip"><b>Dễ nhầm · </b>${lessons[i].at(-1)}</div>`
}
function go(hash){
 if(location.hash==='#'+hash)render();else location.hash=hash
}
function lesson(n){
 const l=lessons[n-1];state.last=n;save();
 view.innerHTML=`<div class="grid"><aside>
 <small>Đã học ${state.read.length}/6 bài</small><progress value="${state.read.length}" max="6"></progress>
 <details ${innerWidth>800?'open':''}><summary>Mục lục Chương 1</summary>
 ${lessons.map(([title],i)=>`<button class="${n===i+1?'here':''}" onclick="go('bai-${i+1}')"><b>${state.read.includes(i+1)?'✓':'1.'+(i+1)}</b>${title}</button>`).join('')}</details>
 <button class="go" onclick="go('quiz')">Luyện 50 câu →</button></aside>
 <article><div class="label">Bài 1.${n} · ${l[0]}</div><h2>${l[1]}</h2>
 ${l.slice(2,-2).map(p=>'<p>'+p+'</p>').join('')}${pair(n-1)}
 <div class="row"><button onclick="complete(${n})" class="go">${state.read.includes(n)?'Đã học ✓':'Đánh dấu đã học'}${n<6?' · Bài tiếp →':''}</button>
 <button onclick="start('topic',${n})">Luyện riêng bài này</button></div>
 ${n>1?`<p><a href="#bai-${n-1}">← Bài trước</a></p>`:''}</article></div>`
}
function complete(n){
 if(!state.read.includes(n))state.read.push(n);save();go(n<6?'bai-'+(n+1):'quiz')
}
function showCard(step){
 if(step){card=(card+step+cards.length)%cards.length;flipped=false}else if(step===0)flipped=!flipped;
 view.innerHTML=`<article><div class="label">Thẻ ${card+1} / ${cards.length}</div><h2>Tự nhớ trước khi lật</h2>
 <button class="card" onclick="showCard(0)">${cards[card][+flipped]}<small>Nhấn để lật thẻ ↻</small></button>
 <div class="row"><button onclick="showCard(-1)">← Trước</button><button class="go" onclick="showCard(1)">Thẻ tiếp →</button></div></article>`
}
function menu(){
 view.innerHTML=`<article><h2>Luyện trắc nghiệm</h2>
 ${state.round?`<button class="go" onclick="go('lam')">Tiếp tục lượt đang làm · ${state.round.i+1}/${state.round.ids.length}</button><p class="muted">Bắt đầu lượt mới sẽ thay lượt hiện tại. Câu sai vẫn được giữ.</p>`:''}
 <p>Chọn đáp án hoặc nhấn A–D. Mỗi câu chấm một lần, có giải thích và đường dẫn về bài học.</p>
 <div class="row"><select id="level" aria-label="Mức độ"><option value="0">Trộn 3 mức · 50 câu</option><option value="1">Nhận biết · 15 câu</option><option value="2">Phân biệt · 20 câu</option><option value="3">Bẫy đề · 15 câu</option></select>
 <select id="count" aria-label="Số câu"><option value="10">10 câu</option><option value="20">20 câu</option><option value="50">Tất cả</option></select>
 <button class="go" onclick="start('level',+document.querySelector('#level').value)">Bắt đầu →</button></div>
 <p class="muted" id="total"></p></article>`;
 const level=view.querySelector('#level'), count=view.querySelector('#count');
 level.onchange=count.onchange=()=>{
 const max=[50,15,20,15][level.value]; count.options[1].disabled=max<20;
 if(max<20&&count.value==='20')count.value='50';
 view.querySelector('#total').textContent='Lượt này gồm '+Math.min(max,+count.value)+' câu. Câu hỏi và đáp án được đảo thứ tự.'
 };level.onchange()
}
function shuffle(a){
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a
}
function start(type,v){
 if(state.round&&type!=='level'&&!confirm('Thay lượt đang làm bằng lượt mới? Câu sai vẫn được giữ.'))return;
 const ids=type==='miss'?v:bank.filter(x=>type==='topic'?+x.topic===v:!v||x.level===v).map(x=>x.id);
 state.round={ids:shuffle([...ids]).slice(0,type==='level'?+document.querySelector('#count').value:50),i:0,miss:[],pick:null,order:shuffle([0,1,2,3])};save();go('lam')
}
function question(){
 const r=state.round;if(!r)return menu();
 const x=bank[r.ids[r.i]],done=r.pick!==null;
 view.innerHTML=`<article><div class="label">Câu ${r.i+1} / ${r.ids.length} · ${['','Nhận biết','Phân biệt','Bẫy đề'][x.level]} · Bài 1.${x.topic}</div>
 <progress value="${r.i+Number(done)}" max="${r.ids.length}"></progress><h3>${x.q}</h3>
 ${r.order.map((k,i)=>`<button class="option ${done?(k===0?'good':k===r.pick?'bad':''):''}" ${done?'disabled':''} onclick="pick(${i})"><b>${'ABCD'[i]}</b>${x.options[k]}${done&&k===r.pick?' (đã chọn)':''}</button>`).join('')}
 <div role="status">${done?`<div class="note"><strong>${r.pick===0?'Chính xác':'Chưa đúng'} · Đáp án ${'ABCD'[r.order.indexOf(0)]}</strong><br>${x.why}<br><a href="#bai-${x.topic}">Xem lại bài 1.${x.topic}</a></div><button class="go" onclick="next()">${r.i+1===r.ids.length?'Xem kết quả':'Câu tiếp →'}</button>`:''}</div></article>`
}
function pick(i){
 const r=state.round;if(!r||r.pick!==null)return;
 r.pick=r.order[i];const id=r.ids[r.i];
 if(r.pick===0)delete state.errors[id];else {r.miss.push(id);state.errors[id]=r.pick}
 save();question();view.querySelector('.go').focus({preventScroll:true})
}
function next(){
 const r=state.round;if(!r||r.pick===null)return;
 if(++r.i===r.ids.length){
 state.round=null;save();
 view.innerHTML=`<article><div class="label">Kết quả</div><h2>Đúng ${r.i-r.miss.length}/${r.i} câu</h2>
 <div class="row">${r.miss.length?`<button class="go" onclick="start('miss',[${r.miss}])">Làm lại ${r.miss.length} câu sai</button>`:''}<button onclick="go('quiz')">Lượt mới</button></div>${review(r.miss)}</article>`
 }else{r.pick=null;r.order=shuffle([0,1,2,3]);save();question()}
 view.scrollIntoView()
}
function review(ids){
 return ids.map(id=>{const x=bank[id];return `<hr><strong>${x.q}</strong><p>Bạn chọn · ${x.options[state.errors[id]]}<br>Đáp án · ${x.answer}</p>${x.why} <a href="#bai-${x.topic}">Bài 1.${x.topic}</a>`}).join('')
}
function render(){
 const hash=location.hash.slice(1),t=Math.max(0,routes.indexOf(hash.split('-')[0]));
 nav.innerHTML=tags.map((s,i)=>`<button class="${i===(hash==='lam'?3:t)?'active':''}" onclick="go('${routes[i]}')">${s}</button>`).join('');
 if(hash==='lam')question();
 else if(!t)lesson(/^bai-[1-6]$/.test(hash)?+hash.at(-1):state.last);
 else if(t===1)showCard();
 else if(t===2)view.innerHTML='<article><h2>Phân biệt nhanh</h2>'+lessons.map((l,i)=>`<a href="#bai-${i+1}">1.${i+1} · ${l[0]}</a>${pair(i)}`).join('')+'<h3>Việt Nam và thế giới</h3><p>1991 · Liên Xô tan rã. Ở Việt Nam, Đại hội VII thông qua Cương lĩnh.</p><div class="pair"><div><strong>1991 · 6 đặc trưng</strong>Do nhân dân <b>lao động</b> làm chủ</div><div><strong>2011 · 8 đặc trưng</strong>Do nhân dân làm chủ</div></div></article>';
 else if(t===3)menu();
 else view.innerHTML=`<article><h2>Câu sai · ${wrong().length}</h2><p>Câu trả lời sai được giữ đến khi bạn làm đúng.</p>${wrong().length?'<button class="go" onclick="start(\'miss\',wrong())">Luyện lại câu sai</button>':'<a href="#quiz">Luyện trắc nghiệm →</a>'}${review(wrong())}</article>`;
 if(hash)nav.scrollIntoView()
}
addEventListener('hashchange',render);
addEventListener('keydown',e=>{
 if(location.hash==='#lam'&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!document.querySelector('dialog').open&&/^[abcd]$/i.test(e.key))pick('ABCD'.indexOf(e.key.toUpperCase()))
});
render();
