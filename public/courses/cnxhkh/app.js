const selected=new URLSearchParams(location.search).get('chuong');
const chapter=/^[0-7]$/.test(selected)?Number(selected):1;
const content=updatedChapters[chapter] || phase2[chapter];
const topics=content.lessons || lessons;
const questions=content.questions?content.questions.split('\n').map((row,id)=>{
 const [topic,q,answer,b,c,d,why]=row.split('|');
 return {id,topic,q,answer,supplement:chapter===3&&[28,29,44].includes(id),options:[answer,b,c,d],why,level:id<15?1:id<35?2:3};
}):bank;
document.querySelectorAll('.chapters a')[chapter].setAttribute('aria-current','page');
{
 document.title='CNXHKH · '+content.title;
 document.querySelector('h1').textContent=content.title;
 document.querySelector('.hero .label').textContent=chapter===0?'Chương 0 · Bổ trợ trước khi học': 'Giai đoạn '+Math.ceil((chapter+1)/2)+' · Chương 0'+chapter+' / 07';
}
function scopeButton(){
 return '<button class="go" onclick="start(\'miss\',[...content.scope])">Luyện phân biệt phạm vi · '+content.scope.length+' câu →</button>'
}
function scopeTable(){
 return '<h3>Lý luận chung và Việt Nam</h3><div class="scope"><table>'+content.comparison.split('\n').map((row,i)=>{
  const cell=i?'td':'th';
  return '<tr>'+row.split('|').map(x=>'<'+cell+'>'+x+'</'+cell+'>').join('')+'</tr>'
 }).join('')+'</table></div><p>Đọc chủ thể, quốc gia, mốc thời gian và văn kiện trước khi chọn đáp án.</p>'+scopeButton()
}
function scopePage(){view.innerHTML='<article>'+scopeTable()+'</article>'}
if(chapter===0)document.querySelector('.hero small').textContent='6 bài nền tảng · Chương bổ trợ ngoài 7 chương giáo trình';
const view=document.querySelector('#view'), nav=document.querySelector('nav');
const key=`cnxhkh.${chapter}.v1`;
let state={read:[],errors:{},last:1,round:null}, card=0, flipped=false;
function warn(){document.querySelector('#status').textContent='Trình duyệt đã chặn lưu tiến độ. Dữ liệu chỉ còn trong lần mở này.'}
try{Object.assign(state,JSON.parse(localStorage.getItem(key)))}catch{warn()}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{warn()}}
const wrong=()=>Object.keys(state.errors).map(Number);
const tags=['Lý thuyết','Từ khóa','Dễ nhầm','Chung và Việt Nam','Trắc nghiệm','Câu sai'];
const routes=['bai','the','bay','pham-vi','quiz','sai'];
if(chapter===0){tags.splice(1,0,'Sơ đồ tổng hợp');routes.splice(1,0,'so-do')}
const cards=topics.flatMap(l=>{
 const [a,b,c,d]=l.at(-2).split('|');return [[a,b],[c,d]]
}).concat(content.extra ? content.extra.split('\n').map(line=>line.split('|')) : [
 ['1831 và 1834','Công nhân dệt Lyon, Pháp'],['1836–1848','Phong trào Hiến chương, Anh'],['1844','Thợ dệt Silesia, Đức'],['Tháng 2/1848','Công bố Tuyên ngôn của Đảng Cộng sản'],['1895','Ăngghen mất, kết thúc giai đoạn Mác và Ăngghen'],['1921','Chính sách kinh tế mới của Lênin'],['1924','Lênin mất'],['1986','Đại hội VI khởi xướng Đổi mới'],['1991 · Việt Nam','Sáu đặc trưng · do nhân dân lao động làm chủ'],['2011 · Việt Nam','Tám đặc trưng · do nhân dân làm chủ'],['Ba phát kiến','Duy vật lịch sử, giá trị thặng dư, sứ mệnh lịch sử toàn thế giới của giai cấp công nhân'],['Ba tiền đề khoa học tự nhiên','Tế bào, bảo toàn và chuyển hóa năng lượng, tiến hóa']
]);
if(chapter===0)setupGlossary();
function source(i){
 if(chapter===0)return '<small class="muted">'+content.pages[i]+'</small>'
 return '<small class="muted">Giáo trình 2021 · Trang PDF '+content.pages[i]+' / 180</small>'
}
function questionSource(x){
 if(x.supplement) return 'Liên hệ lịch sử ngoài mục III';
 if(content.refs){
  const pages=content.refs[x.id].replaceAll(',',', ');
  const extra=chapter===1 && [11,28,42,45].includes(x.id)?' · NEP 1921 là mốc lịch sử bổ trợ':'';
  return '<small class="muted">Giáo trình 2021 · Trang PDF '+pages+' / 180'+extra+'</small>';
 }
 return source(+x.topic-1);
}
function check(i){
 const [question,answer]=content.checks[i];
 return '<details class="note"><summary>Tự kiểm tra · '+question+'</summary>'+answer+'</details><br>'
}
function pair(i){
 const [a,b,c,d]=topics[i].at(-2).split('|');
 return `<div class="pair"><div><strong>${a}</strong>${b}</div><div><strong>${c}</strong>${d}</div></div><div class="tip"><b>Dễ nhầm · </b>${topics[i].at(-1)}</div>`
}
function go(hash){
 if(location.hash==='#'+hash)render();else location.hash=hash
}
function lesson(n){
 const l=topics[n-1];state.last=n;save();
 view.innerHTML=`<div class="grid"><aside>
 <small>Đã học ${state.read.length}/6 bài</small><progress value="${state.read.length}" max="6"></progress>
 <details ${innerWidth>800?'open':''}><summary>Mục lục Chương ${chapter}</summary>
 ${topics.map(([title],i)=>`<button class="${n===i+1?'here':''}" onclick="go('bai-${i+1}')"><b>${state.read.includes(i+1)?'✓':chapter+'.'+(i+1)}</b>${title}</button>`).join('')}</details>
 <button class="go" onclick="go('quiz')">Luyện 50 câu →</button></aside>
 <article><div class="label">Bài ${chapter}.${n} · ${l[0]}</div><h2>${l[1]}</h2>${source(n-1)}
 ${l.slice(2,-2).map(p=>'<p>'+p+'</p>').join('')}${chapter===0&&n===6?surplusDemo():""}${pair(n-1)}${check(n-1)}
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
 <p class="muted" id="total"></p>${scopeButton()}</article>`;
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
 const ids=type==='miss'?v:questions.filter(x=>type==='topic'?+x.topic===v:!v||x.level===v).map(x=>x.id);
 state.round={ids:shuffle([...ids]).slice(0,type==='level'?+document.querySelector('#count').value:50),i:0,miss:[],pick:null,order:shuffle([0,1,2,3])};save();go('lam')
}
function question(){
 const r=state.round;if(!r)return menu();
 const x=questions[r.ids[r.i]],done=r.pick!==null;
 view.innerHTML=`<article><div class="label">Câu ${r.i+1} / ${r.ids.length} · ${['','Nhận biết','Phân biệt','Bẫy đề'][x.level]} · Bài ${chapter}.${x.topic}${x.supplement?" · Liên hệ lịch sử":""}</div>
 <progress value="${r.i+Number(done)}" max="${r.ids.length}"></progress><h3>${x.q}</h3>
 ${r.order.map((k,i)=>`<button class="option ${done?(k===0?'good':k===r.pick?'bad':''):''}" ${done?'disabled':''} onclick="pick(${i})"><b>${'ABCD'[i]}</b>${x.options[k]}${done&&k===r.pick?' (đã chọn)':''}</button>`).join('')}
 <div role="status">${done?`<div class="note"><strong>${r.pick===0?'Chính xác':'Chưa đúng'} · Đáp án ${'ABCD'[r.order.indexOf(0)]}</strong><br>${x.why}<br><a href="#bai-${x.topic}">Xem lại bài ${chapter}.${x.topic}</a><br>${questionSource(x)}</div><button class="go" onclick="next()">${r.i+1===r.ids.length?'Xem kết quả':'Câu tiếp →'}</button>`:''}</div></article>`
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
 return ids.map(id=>{const x=questions[id];return `<hr><strong>${x.q}</strong><p>Bạn chọn · ${x.options[state.errors[id]]}<br>Đáp án · ${x.answer}</p>${x.why} <a href="#bai-${x.topic}">Bài ${chapter}.${x.topic}</a><br>${questionSource(x)}`}).join('')
}
function render(){
 const hash=location.hash.slice(1),t=Math.max(0,routes.indexOf(hash.replace(/^bai-[1-6]$/, 'bai')));
 nav.innerHTML=tags.map((s,i)=>`<button class="${i===(hash==='lam'?routes.indexOf('quiz'):t)?'active':''}" onclick="go('${routes[i]}')">${s}</button>`).join('');
 if(hash==='lam')question();
 else if(!t)lesson(/^bai-[1-6]$/.test(hash)?+hash.at(-1):state.last);
 else if(routes[t]==='so-do')conceptMap();
 else if(routes[t]==='the')showCard();
 else if(routes[t]==='bay')view.innerHTML='<article><h2>Phân biệt nhanh</h2>'+topics.map((l,i)=>`<a href="#bai-${i+1}">${chapter}.${i+1} · ${l[0]}</a>${pair(i)}`).join('') + scopeTable()+'</article>';
 else if(routes[t]==='pham-vi')scopePage();
 else if(routes[t]==='quiz')menu();
 else view.innerHTML=`<article><h2>Câu sai · ${wrong().length}</h2><p>Câu trả lời sai được giữ đến khi bạn làm đúng.</p>${wrong().length?'<button class="go" onclick="start(\'miss\',wrong())">Luyện lại câu sai</button>':'<a href="#quiz">Luyện trắc nghiệm →</a>'}${review(wrong())}</article>`;
 if(hash)nav.scrollIntoView()
}
addEventListener('hashchange',render);
addEventListener('keydown',e=>{
 if(location.hash==='#lam'&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!document.querySelector('dialog').open&&/^[abcd]$/i.test(e.key))pick('ABCD'.indexOf(e.key.toUpperCase()))
});
render();

function conceptMap(){
 const node=(title,desc,key=false)=>'<div class="node'+(key?' key':'')+'"><b>'+title+'</b>'+(desc?'<small>'+desc+'</small>':'')+'</div>'
 const rel=(forward,back)=>'<div class="rel"><span>'+forward+'</span>'+(back?'<span>'+back+'</span>':'')+'</div>'
 const flow=(...parts)=>'<div class="flow">'+parts.join('')+'</div>'
 const op=s=>'<span class="op">'+s+'</span>'
 const plus=op('+'),equal=op('=')
 const example=(title,body,...lessons)=>'<details><summary>'+title+'</summary><p>'+body+'</p></details><div class="links">'+lessons.map(n=>'<a href="#bai-'+n+'">0.'+n+' · '+topics[n-1][0]+' ↗</a>').join('')+'</div>'
 view.innerHTML=`<article class="concepts">
 <div class="intro"><div><div class="label">Chương 0 · Sơ đồ tổng hợp</div><h2>Từ một chiếc điện thoại đến cấu trúc xã hội</h2></div><button onclick="toggleExamples(this)" aria-pressed="false">Mở cả 4 ví dụ</button></div>
 <div class="guide"><span><b>+ và =</b> · Các phần hợp thành</span><span><b>→</b> · Đọc theo nhãn trên mũi tên</span><span><b>←</b> · Chiều tác động trở lại</span></div>
 <section><h3><span>01</span>Nền tảng triết học</h3>
 ${flow(node('Vật chất','Thực tại khách quan tồn tại độc lập với ý thức.'),rel('Quyết định','Tác động trở lại qua thực tiễn'),node('Ý thức','Sự phản ánh năng động, sáng tạo thế giới khách quan trong bộ óc người.'))}
 ${flow(node('Thực tiễn','Hoạt động vật chất có mục đích, mang tính lịch sử – xã hội nhằm cải biến tự nhiên và xã hội.'),op('·'),node('Mâu thuẫn biện chứng','Các mặt đối lập vừa thống nhất vừa đấu tranh. Đây là nguồn gốc, động lực của vận động và phát triển.'))}
 <p class="hint">Thực tiễn giúp kiểm nghiệm nhận thức. Mâu thuẫn có thể tồn tại ngay trong sự vật trước khi con người nhận ra nó.</p>
 ${example('Vì sao nghĩ ra cách sửa vẫn chưa làm máy chạy?','Bo mạch bị đứt là tình trạng khách quan. Mai nhận ra vết đứt và dự tính cách sửa. Chỉ khi hàn lại và đo thử, Mai mới thay đổi tình trạng bo mạch và kiểm tra xem mình đã đoán đúng chưa.',4)}
 </section>
 <div class="bridge">Sản xuất vật chất là một hình thức cơ bản của thực tiễn</div>
 <section class="production"><h3><span>02</span>Duy vật lịch sử · Quá trình sản xuất</h3>
 ${flow(node('Người lao động','Chủ thể, ví dụ kỹ thuật viên Mai'),rel('Có'),node('Sức lao động','Năng lực thể chất và trí tuệ'),rel('Được sử dụng trong'),node('Lao động','Hoạt động có mục đích, như hàn chip'))}
 <div class="subhead">Dùng gì để tác động vào đâu?</div>
 ${flow(node('Tư liệu lao động','Công cụ như máy hàn và điều kiện vật chất như nhà xưởng'),plus,node('Đối tượng lao động','Chip, bo mạch đang được gia công'),equal,node('Tư liệu sản xuất · TLSX','Toàn bộ phương tiện và đối tượng vật chất của quá trình sản xuất',true))}
 ${flow(node('Người lao động','Có kiến thức, kỹ năng, kinh nghiệm'),plus,node('Tư liệu sản xuất','Máy móc, nguyên vật liệu, nhà xưởng…'),equal,node('Lực lượng sản xuất · LLSX','Năng lực sản xuất thực tế khi hai bên kết hợp',true))}
 <div class="subhead">Hai mặt của phương thức sản xuất (PTSX)</div>
 ${flow(node('Lực lượng sản xuất','Nội dung vật chất – kỹ thuật. Ai sản xuất và bằng gì?'),rel('Quyết định','Thúc đẩy hoặc kìm hãm'),node('Quan hệ sản xuất · QHSX','Hình thức kinh tế – xã hội. Ai sở hữu, ai quản lý, ai hưởng thành quả?'))}
 ${node('PTSX = sự thống nhất giữa LLSX và QHSX tương ứng','Trong ba mặt của QHSX, quan hệ sở hữu TLSX giữ vai trò quyết định đối với tổ chức quản lý và phân phối.',true)}
 ${example('Cùng một robot, vì sao có thể gặp ba đáp án?','Bản thân robot là công cụ lao động, thuộc TLSX. Robot kết hợp với kỹ thuật viên tạo năng lực sản xuất, xét ở LLSX. Quyền chi phối robot xét như quan hệ kinh tế giữa người với người thuộc mặt sở hữu của QHSX.',1,2)}
 </section>
 <div class="bridge">Từ từng xưởng đến toàn xã hội · Xét tổng thể các quan hệ sản xuất</div>
 <section class="society"><h3><span>03</span>Cấu trúc xã hội và hình thái kinh tế – xã hội</h3>
 ${flow(node('Cơ sở hạ tầng · CSHT','Toàn bộ QHSX hợp thành cơ cấu kinh tế. QHSX thống trị quy định tính chất của CSHT.'),rel('Quyết định','Tác động trở lại'),node('Kiến trúc thượng tầng · KTTT','Các quan điểm chính trị, pháp luật, đạo đức… cùng thiết chế tương ứng như nhà nước, chính đảng.'))}
 <p class="hint">Đường, cầu và mạng điện là hạ tầng kỹ thuật. Trong Triết học, CSHT chỉ các quan hệ kinh tế.</p>
 <div class="subhead">Ba mặt cơ bản của hình thái kinh tế – xã hội</div>
 ${flow(node('LLSX','Ở trình độ phát triển nhất định'),plus,node('QHSX','Hợp thành CSHT của xã hội'),plus,node('KTTT','Tương ứng với CSHT đó'))}
 ${node('Hình thái kinh tế – xã hội','Xã hội ở một giai đoạn lịch sử nhất định. Khi đã xét toàn bộ QHSX, không cộng thêm CSHT lần nữa.',true)}
 <div class="subhead">Nhìn rộng hơn · Đời sống vật chất và tinh thần</div>
 ${flow(node('Tồn tại xã hội','Phương thức sản xuất, điều kiện tự nhiên, dân số…'),rel('Quyết định','Tác động trở lại'),node('Ý thức xã hội','Tâm lý xã hội và hệ tư tưởng. Có tính độc lập tương đối.'))}
 ${flow(node('Giai cấp','Tập đoàn người có địa vị xác định trong hệ thống sản xuất xã hội.'),rel('Một ví dụ'),node('Giai cấp công nhân','Gắn với sản xuất công nghiệp hiện đại. Trong CNTB, công nhân điển hình phải bán sức lao động.'))}
 ${example('Quan hệ sở hữu và luật về sở hữu khác nhau ở đâu?','Khi xét ai thực sự nắm giữ dây chuyền, ta đang xét quan hệ kinh tế thuộc CSHT. Khi xét điều luật bảo vệ quyền sở hữu, ta chuyển sang KTTT. Còn chính dây chuyền là TLSX.',3,4)}
 </section>
 <div class="bridge">Xét riêng nền sản xuất hàng hóa tư bản chủ nghĩa</div>
 <section class="value"><h3><span>04</span>Kinh tế chính trị · Hàng hóa và giá trị thặng dư</h3>
 ${node('Hàng hóa có hai thuộc tính','Sản phẩm lao động thỏa mãn nhu cầu thông qua trao đổi, mua bán.',true)}
 ${flow(node('Giá trị sử dụng','Công dụng, như gọi điện và chụp ảnh.'),op('+'),node('Giá trị','Lao động xã hội của người sản xuất hàng hóa kết tinh trong hàng hóa.'))}
 ${flow(node('Giá trị trao đổi','Tỷ lệ trao đổi, ví dụ 1 điện thoại đổi 2 máy tính bảng.'),rel('Biểu hiện của'),node('Giá trị','Có thể biểu hiện dưới nhiều tỷ lệ trao đổi.'),rel('Biểu hiện bằng tiền'),node('Giá cả','Ví dụ 6 triệu đồng. Giá cả có thể lệch khỏi giá trị.'))}
 <div class="subhead">Tư bản ứng trước dùng để mua gì?</div>
 ${flow(node('Tư bản bất biến · c','Mua TLSX. Phần giá trị đã tiêu dùng chuyển vào sản phẩm.'),plus,node('Tư bản khả biến · v','Mua sức lao động. Tiền công biểu hiện bằng tiền giá trị hoặc giá cả sức lao động.'))}
 <div class="subhead">Sử dụng sức lao động · Ví dụ một ca 8 giờ, trả đủ giá trị sức lao động</div>
 ${flow(node('200 nghìn · v','4 giờ lao động tất yếu tạo giá trị ngang với giá trị sức lao động.'),plus,node('200 nghìn · m','4 giờ lao động thặng dư tạo giá trị thặng dư do nhà tư bản chiếm hữu.'),equal,node('Giá trị mới · v + m','200 nghìn + 200 nghìn = 400 nghìn đồng',true))}
 ${flow(node('Giá trị thặng dư · m','Tỷ suất m′ = (m/v) × 100% = 100%'),rel('Tư bản hóa một phần m'),node('Tích lũy tư bản','Biến một phần giá trị thặng dư thành tư bản bổ sung.'))}
 <p class="hint">Giá trị sản phẩm = c + v + m. Với c tiêu dùng là 600 nghìn, tổng giá trị sản phẩm là 1 triệu đồng.</p>
 ${example('Tại sao không tính cả 1 triệu đồng là giá trị mới?','600 nghìn là giá trị có sẵn của linh kiện và hao mòn máy được chuyển sang sản phẩm. Lao động sống trong ca chỉ tạo 400 nghìn giá trị mới. Mở bài 0.6 để tự thay đổi số giờ tất yếu.',5,6)}
 </section>
 <div class="row"><a href="#bai-1">Đọc từ bài 0.1</a><button class="go" onclick="go('quiz')">Luyện 50 câu →</button><button onclick="go('so-do')">↑ Đầu sơ đồ</button></div></article>`
}
function toggleExamples(button){
 const expand=button.getAttribute('aria-pressed')!=='true'
 view.querySelectorAll('.concepts details').forEach(el=>el.open=expand)
 button.setAttribute('aria-pressed',String(expand))
 button.textContent=expand?'Gấp cả 4 ví dụ':'Mở cả 4 ví dụ'
}
