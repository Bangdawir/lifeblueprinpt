const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const STORE = "lifeBlueprint.v1";
const pillars = [
 {id:"finance",name:"Keuangan",icon:"◈",desc:"Mengelola uang, membangun dana darurat, tabungan, aset, dan penghasilan."},
 {id:"career",name:"Karier & bisnis",icon:"▣",desc:"Mengembangkan kepemimpinan, pengalaman kerja, usaha, dan nilai profesional."},
 {id:"learning",name:"Pendidikan & keterampilan",icon:"▤",desc:"Belajar keterampilan yang relevan, komunikasi, teknologi, dan literasi."},
 {id:"health",name:"Kesehatan",icon:"♡",desc:"Menjaga tubuh, tidur, energi, kesehatan mental, dan kebiasaan sehat."},
 {id:"family",name:"Keluarga",icon:"⌂",desc:"Menjaga hubungan, membantu secara terencana, dan hadir untuk keluarga."},
 {id:"relationship",name:"Hubungan & pernikahan",icon:"♥",desc:"Membangun komunikasi, kedewasaan, komitmen, dan kesiapan berkeluarga."},
 {id:"mindset",name:"Mental & karakter",icon:"✧",desc:"Mengelola emosi, konsistensi, keberanian, dan pengambilan keputusan."},
 {id:"freedom",name:"Kebebasan waktu",icon:"◷",desc:"Menciptakan keseimbangan kerja, istirahat, hobi, dan kehidupan pribadi."}
];
const roadmap = [
 {year:2027,title:"Membangun fondasi",focus:"Kenali diri, rapikan keuangan, dan bangun kebiasaan.",tasks:["Catat pemasukan dan pengeluaran selama beberapa bulan.","Mulai membangun dana darurat secara bertahap.","Tingkatkan kemampuan sebagai kepala toko dan pemimpin.","Pilih satu keterampilan untuk dipelajari secara konsisten.","Jaga kesehatan, tidur, dan waktu bersama orang terdekat.","Lakukan evaluasi diri setiap bulan."]},
 {year:2028,title:"Meningkatkan nilai diri",focus:"Kembangkan kemampuan agar pilihan karier dan penghasilan bertambah.",tasks:["Pelajari manajemen, penjualan, dan digital marketing.","Bangun portofolio dari pekerjaan atau proyek nyata.","Coba sumber penghasilan tambahan dengan risiko terukur.","Tingkatkan tabungan dan pemahaman investasi.","Perluas pengalaman dan relasi yang sehat."]},
 {year:2029,title:"Memperkuat posisi",focus:"Bangun stabilitas dan perluas pilihan hidup.",tasks:["Arahkan dana darurat menuju 3–6 bulan pengeluaran pokok.","Evaluasi peluang karier atau usaha secara objektif.","Bangun aset secara bertahap sesuai kemampuan.","Perkuat komunikasi dan hubungan keluarga/pasangan.","Tentukan arah karier jangka panjang."]},
 {year:2030,title:"Mempersiapkan kehidupan",focus:"Rancang kehidupan jangka panjang dan tanggung jawab yang menyertainya.",tasks:["Jaga dana darurat dan konsistensi menabung.","Evaluasi kestabilan serta keberlanjutan penghasilan.","Diskusikan tujuan hidup dengan pasangan jika hubungan serius.","Pelajari biaya dan tanggung jawab rumah tangga.","Rancang kebutuhan tempat tinggal dan kehidupan keluarga."]},
 {year:2031,title:"Evaluasi kesiapan",focus:"Lihat hasil perjalanan dan tentukan langkah besar berikutnya.",tasks:["Evaluasi sistem keuangan, tabungan, dan aset.","Pastikan kemampuan kerja terus berkembang.","Tentukan arah usaha atau karier berikutnya.","Evaluasi kesiapan menikah jika itu tujuanmu.","Bangun keseimbangan kerja, keluarga, kesehatan, dan waktu pribadi."]}
];
const defaultData = () => ({
 profile:{name:"Perjalananku",birthYear:"2007",startYear:2027},
 goals:[],
 transactions:[],
 journals:[],
 reviews:[],
 emergencyTarget:15000000,
 chat:[]
});
let data = load();
function load(){try{return {...defaultData(),...JSON.parse(localStorage.getItem(STORE)||"{}")}}catch{return defaultData()}}
function save(){localStorage.setItem(STORE,JSON.stringify(data));renderAll()}
function money(n){return new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(Number(n)||0)}
function dateText(d){return new Date(d+"T00:00:00").toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"})}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
function showPage(name){
 if(name==="more")name="journal";
 $$(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+name));
 $$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===name || (name==="settings"&&b.dataset.page==="more") || (["journal","review","mentor","pillars","settings"].includes(name)&&b.dataset.page==="more")));
 if(name==="journal"||name==="review"||name==="mentor"||name==="settings"||name==="pillars"){$$(".nav-item").forEach(b=>b.classList.remove("active"));document.querySelector('[data-page="more"]').classList.add("active")}
 window.scrollTo({top:0,behavior:"smooth"});
}
$$("[data-page]").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.page==="more")openMore();else showPage(b.dataset.page)}));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));
function openMore(){openModal("Menu lainnya",`<div class="more-menu">${[["pillars","8 Pilar kehidupan"],["journal","Jurnal refleksi"],["review","Evaluasi bulanan"],["mentor","AI Mentor"],["settings","Profil & pengaturan"]].map(([p,t])=>`<button class="menu-option" data-open="${p}">${t} →</button>`).join("")}</div>`);$$("[data-open]").forEach(b=>b.onclick=()=>{closeModal();showPage(b.dataset.open)})}
function openModal(title,html){$("#modalTitle").textContent=title;$("#modalBody").innerHTML=html;$("#modalBackdrop").classList.add("show")}
function closeModal(){$("#modalBackdrop").classList.remove("show")}
$("#closeModal").onclick=closeModal;$("#modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal()});
function renderAll(){renderDashboard();renderTimeline();renderPillars();renderGoals();renderFinance();renderJournals();renderReviews();renderProfile()}
function renderDashboard(){
 const total=data.goals.length,done=data.goals.filter(g=>g.done).length,pct=total?Math.round(done/total*100):0;
 $("#overallPercent").textContent=pct+"%";$("#overallBar").style.width=pct+"%";$("#completedSummary").textContent=`${done} dari ${total} target selesai`;
 $("#statGoals").textContent=total-done;$("#statDone").textContent=done;$("#statJournals").textContent=data.journals.length;
 const savings=data.transactions.filter(t=>t.type==="income"&&/tabungan|dana darurat/i.test(t.category+" "+t.note)).reduce((a,t)=>a+Number(t.amount),0);
 $("#statSavings").textContent=money(savings);
 $("#greetingName").textContent=`Selamat datang, ${data.profile.name||"teman bertumbuh"}.`;
 $("#todayLabel").textContent=new Date().toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).toUpperCase();
 $("#dashboardPillars").innerHTML=pillars.map(p=>{let gs=data.goals.filter(g=>g.pillar===p.id),d=gs.filter(g=>g.done).length,pr=gs.length?Math.round(d/gs.length*100):0;return `<button class="pillar-tile" data-pillar="${p.id}"><span class="p-icon">${p.icon}</span><b>${p.name}</b><small>${gs.length?pr+"% target selesai":"Mulai rencanakan"}</small></button>`}).join("");
 $$("[data-pillar]").forEach(b=>b.onclick=()=>showPage("pillars"));
 const upcoming=data.goals.filter(g=>!g.done).sort((a,b)=>(a.date||"9999").localeCompare(b.date||"9999")).slice(0,4);
 $("#upcomingGoals").innerHTML=upcoming.length?upcoming.map(goalRow).join(""):`<div class="empty">Belum ada target aktif. Tambahkan satu langkah kecil pertamamu.</div>`;
 bindGoalChecks();
}
function renderTimeline(){
 $("#timeline").innerHTML=roadmap.map(r=>`<article class="year-card"><div class="year-number">${r.year}<small>TAHUN ${r.year-2026}</small></div><div class="year-content"><h3>${r.title}</h3><p>${r.focus}</p><ul>${r.tasks.map(t=>`<li>${t}</li>`).join("")}</ul></div></article>`).join("");
}
function renderPillars(){
 $("#pillarList").innerHTML=pillars.map(p=>{let gs=data.goals.filter(g=>g.pillar===p.id),d=gs.filter(g=>g.done).length,pr=gs.length?Math.round(d/gs.length*100):0;return `<article class="pillar-card"><div class="pillar-head"><span class="pillar-icon">${p.icon}</span><div><h3>${p.name}</h3><small>${gs.length} target · ${d} selesai</small></div></div><p>${p.desc}</p><div class="progress-track"><div class="progress-fill" style="width:${pr}%"></div></div><div class="pillar-footer"><span>Perkembangan</span><b>${pr}%</b></div><button class="link-btn" data-addpillar="${p.id}">＋ Tambah target</button></article>`}).join("");
 $$("[data-addpillar]").forEach(b=>b.onclick=()=>goalModal(null,b.dataset.addpillar));
}
function goalRow(g){return `<div class="goal-row"><button class="goal-check ${g.done?"done":""}" data-check="${g.id}">${g.done?"✓":""}</button><div class="row-main"><b>${esc(g.title)}</b><small>${pillarName(g.pillar)} · ${g.year||"Tanpa tahun"}${g.date?" · "+dateText(g.date):""}</small></div><span class="row-end">${g.done?"Selesai":"Berjalan"}</span></div>`}
function bindGoalChecks(){$$("[data-check]").forEach(b=>b.onclick=()=>{let g=data.goals.find(x=>x.id===b.dataset.check);if(g){g.done=!g.done;save();toast(g.done?"Target ditandai selesai":"Status target diperbarui")}})}
function pillarName(id){return pillars.find(p=>p.id===id)?.name||"Lainnya"}
function renderGoals(){
 const year=$("#goalYearFilter").value,pillar=$("#goalPillarFilter").value,status=$("#goalStatusFilter").value;
 let list=data.goals.filter(g=>(year==="all"||String(g.year)===year)&&(pillar==="all"||g.pillar===pillar)&&(status==="all"||(status==="done"?g.done:!g.done)));
 $("#goalList").innerHTML=list.length?list.map(g=>`<article class="goal-card"><button class="goal-check ${g.done?"done":""}" data-check="${g.id}">${g.done?"✓":""}</button><div class="row-main"><b>${esc(g.title)}</b><small>${pillarName(g.pillar)} · ${g.year||"Tanpa tahun"}${g.date?" · "+dateText(g.date):""}</small><span class="tag">${g.done?"Selesai":"Berjalan"}</span></div><div class="goal-actions"><button class="mini-btn" data-editgoal="${g.id}">Edit</button><button class="mini-btn" data-delgoal="${g.id}">×</button></div></article>`).join(""):`<div class="empty list-card">Belum ada target pada filter ini.</div>`;
 bindGoalChecks();$$("[data-editgoal]").forEach(b=>b.onclick=()=>goalModal(b.dataset.editgoal));$$("[data-delgoal]").forEach(b=>b.onclick=()=>{if(confirm("Hapus target ini?")){data.goals=data.goals.filter(g=>g.id!==b.dataset.delgoal);save()}});
}
function goalModal(id=null,forcedPillar=null){
 const g=data.goals.find(x=>x.id===id)||{title:"",pillar:forcedPillar||"finance",year:2027,date:"",note:""};
 openModal(id?"Edit target":"Tambah target",`<form id="goalForm"><label>Nama target</label><input name="title" required maxlength="100" value="${attr(g.title)}" placeholder="Contoh: Menabung dana darurat Rp3 juta"><label>Pilar kehidupan</label><select name="pillar">${pillars.map(p=>`<option value="${p.id}" ${g.pillar===p.id?"selected":""}>${p.name}</option>`).join("")}</select><label>Tahun target</label><select name="year">${[2027,2028,2029,2030,2031].map(y=>`<option ${g.year==y?"selected":""}>${y}</option>`).join("")}</select><label>Tanggal (opsional)</label><input type="date" name="date" value="${g.date||""}"><label>Langkah / catatan</label><textarea name="note" rows="3" placeholder="Bagaimana cara memulainya?">${esc(g.note||"")}</textarea><div class="modal-actions"><button type="button" class="secondary-btn" id="cancelGoal">Batal</button><button class="primary-btn">Simpan target</button></div></form>`);
 $("#cancelGoal").onclick=closeModal;$("#goalForm").onsubmit=e=>{e.preventDefault();let f=new FormData(e.target),obj={id:id||uid(),title:f.get("title").trim(),pillar:f.get("pillar"),year:Number(f.get("year")),date:f.get("date"),note:f.get("note"),done:g.done||false};if(id)data.goals=data.goals.map(x=>x.id===id?obj:x);else data.goals.push(obj);closeModal();save();toast("Target berhasil disimpan")};
}
$("#addGoalBtn").onclick=()=>goalModal();["goalYearFilter","goalPillarFilter","goalStatusFilter"].forEach(id=>$("#"+id).onchange=renderGoals);
$("#goalPillarFilter").innerHTML+="";
pillars.forEach(p=>$("#goalPillarFilter").add(new Option(p.name,p.id)));
function renderFinance(){
 let inc=data.transactions.filter(t=>t.type==="income").reduce((a,t)=>a+Number(t.amount),0),out=data.transactions.filter(t=>t.type==="expense").reduce((a,t)=>a+Number(t.amount),0);
 $("#incomeTotal").textContent=money(inc);$("#expenseTotal").textContent=money(out);$("#netBalance").textContent=money(inc-out);
 $("#emergencyTarget").textContent=money(data.emergencyTarget);
 let saved=data.transactions.filter(t=>t.type==="income"&&/tabungan|dana darurat/i.test(t.category+" "+t.note)).reduce((a,t)=>a+Number(t.amount),0),pct=data.emergencyTarget?Math.min(100,Math.round(saved/data.emergencyTarget*100)):0;
 $("#emergencySaved").textContent=money(saved);$("#emergencyBar").style.width=pct+"%";$("#emergencyPercent").textContent=pct+"% tercapai · Catat pemasukan dengan kategori Tabungan atau Dana darurat.";
 $("#transactionList").innerHTML=data.transactions.length?[...data.transactions].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,12).map(t=>`<div class="transaction-row"><span class="stat-icon ${t.type==="income"?"green":"orange"}">${t.type==="income"?"↑":"↓"}</span><div class="row-main"><b>${esc(t.category)}</b><small>${dateText(t.date)}${t.note?" · "+esc(t.note):""}</small></div><strong style="font-size:12px;color:${t.type==="income"?"#15966b":"#c36a2a"}">${t.type==="income"?"+":"−"}${money(t.amount)}</strong><button class="mini-btn" data-deltx="${t.id}">×</button></div>`).join(""):`<div class="empty">Belum ada transaksi yang dicatat.</div>`;
 $$("[data-deltx]").forEach(b=>b.onclick=()=>{if(confirm("Hapus transaksi ini?")){data.transactions=data.transactions.filter(t=>t.id!==b.dataset.deltx);save()}});
}
function transactionModal(){
 openModal("Catat transaksi",`<form id="txForm"><label>Jenis transaksi</label><select name="type"><option value="income">Pemasukan</option><option value="expense">Pengeluaran</option></select><label>Nominal (Rp)</label><input name="amount" type="number" min="1" required placeholder="Contoh: 100000"><label>Kategori</label><select name="category"><option>Gaji</option><option>Kebutuhan</option><option>Keluarga</option><option>Tabungan</option><option>Dana darurat</option><option>Investasi</option><option>Transportasi</option><option>Hiburan</option><option>Lainnya</option></select><label>Tanggal</label><input name="date" type="date" value="${today()}" required><label>Catatan</label><input name="note" placeholder="Opsional"><div class="modal-actions"><button type="button" class="secondary-btn" id="cancelTx">Batal</button><button class="primary-btn">Simpan</button></div></form>`);
 $("#cancelTx").onclick=closeModal;$("#txForm").onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);data.transactions.push({id:uid(),type:f.get("type"),amount:Number(f.get("amount")),category:f.get("category"),date:f.get("date"),note:f.get("note")});closeModal();save();toast("Transaksi disimpan")};
}
$("#addTransactionBtn").onclick=transactionModal;$("#editEmergencyBtn").onclick=()=>{openModal("Target dana darurat",`<form id="emForm"><label>Target nominal (Rp)</label><input name="target" type="number" min="0" value="${data.emergencyTarget}" required><div class="modal-actions"><button type="button" class="secondary-btn" id="cancelEm">Batal</button><button class="primary-btn">Simpan</button></div></form>`);$("#cancelEm").onclick=closeModal;$("#emForm").onsubmit=e=>{e.preventDefault();data.emergencyTarget=Number(new FormData(e.target).get("target"));closeModal();save()}};
function renderJournals(){$("#journalList").innerHTML=data.journals.length?[...data.journals].sort((a,b)=>b.date.localeCompare(a.date)).map(j=>`<article class="journal-card"><small>${dateText(j.date)} · ${esc(j.mood||"Refleksi")}</small><p>${esc(j.content)}</p><button class="mini-btn" data-deljournal="${j.id}">Hapus</button></article>`).join(""):`<div class="empty list-card">Belum ada jurnal. Tidak perlu menunggu hari yang sempurna untuk mulai menulis.</div>`;$$("[data-deljournal]").forEach(b=>b.onclick=()=>{if(confirm("Hapus jurnal ini?")){data.journals=data.journals.filter(j=>j.id!==b.dataset.deljournal);save()}})}
function journalModal(){openModal("Jurnal refleksi",`<form id="journalForm"><label>Tanggal</label><input type="date" name="date" value="${today()}"><label>Suasana hati</label><select name="mood"><option>Baik</option><option>Biasa saja</option><option>Bersemangat</option><option>Lelah</option><option>Cemas</option><option>Butuh istirahat</option></select><label>Apa yang ingin kamu catat?</label><textarea name="content" rows="6" required placeholder="Apa yang terjadi hari ini? Apa yang kamu rasakan? Apa yang kamu pelajari?"></textarea><div class="modal-actions"><button type="button" class="secondary-btn" id="cancelJournal">Batal</button><button class="primary-btn">Simpan jurnal</button></div></form>`);$("#cancelJournal").onclick=closeModal;$("#journalForm").onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);data.journals.push({id:uid(),date:f.get("date"),mood:f.get("mood"),content:f.get("content")});closeModal();save();toast("Jurnal tersimpan")}}
$("#addJournalBtn").onclick=journalModal;
function renderReviews(){let box=$("#reviewHistory");box.innerHTML=data.reviews.length?[...data.reviews].sort((a,b)=>b.month.localeCompare(a.month)).map(r=>`<div class="review-row"><div class="row-main"><b>${monthText(r.month)}</b><small>Rata-rata nilai ${r.avg}/10 · ${esc(r.wins||"Tanpa catatan")}</small></div><button class="mini-btn" data-delreview="${r.id}">Hapus</button></div>`).join(""):`<div class="empty">Belum ada evaluasi bulanan.</div>`;$$("[data-delreview]").forEach(b=>b.onclick=()=>{if(confirm("Hapus evaluasi ini?")){data.reviews=data.reviews.filter(r=>r.id!==b.dataset.delreview);save()}})}
function monthText(m){return new Date(m+"-01T00:00:00").toLocaleDateString("id-ID",{month:"long",year:"numeric"})}
function initReview(){let now=new Date();$("#reviewMonth").value=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0");$("#ratingGrid").innerHTML=pillars.map(p=>`<div class="rating-item"><label>${p.name}</label><select data-rating="${p.id}">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<option value="${n}" ${n===5?"selected":""}>${n}/10</option>`).join("")}</select></div>`).join("")}
$("#saveReviewBtn").onclick=()=>{let month=$("#reviewMonth").value;if(!month)return toast("Pilih bulan evaluasi");let ratings={};$$("[data-rating]").forEach(s=>ratings[s.dataset.rating]=Number(s.value));let avg=(Object.values(ratings).reduce((a,b)=>a+b,0)/8).toFixed(1);let obj={id:uid(),month,ratings,avg,wins:$("#reviewWins").value,improve:$("#reviewImprove").value};let idx=data.reviews.findIndex(r=>r.month===month);if(idx>=0)data.reviews[idx]=obj;else data.reviews.push(obj);save();toast("Evaluasi bulanan disimpan")};
function renderProfile(){$("#profileName").value=data.profile.name||"";$("#birthYear").value=data.profile.birthYear||"";$("#startYear").value=data.profile.startYear||2027;$("#profileNameLabel").textContent=data.profile.name||"Perjalananku";$("#avatarText")?.replaceChildren()}
$("#saveProfileBtn").onclick=()=>{data.profile={name:$("#profileName").value.trim()||"Perjalananku",birthYear:$("#birthYear").value,startYear:Number($("#startYear").value)||2027};save();toast("Profil diperbarui")};
function mentorReply(msg){
 let s=msg.toLowerCase(),out="";
 if(/uang|keuangan|tabung|gaji|pengeluaran|dana darurat/.test(s))out="Mari mulai dari data, bukan rasa khawatir.\n\n1. Catat pemasukan bersih bulan ini.\n2. Pisahkan kebutuhan wajib, bantuan keluarga, dan pengeluaran pribadi.\n3. Catat pengeluaran selama 30 hari.\n4. Tentukan nominal tabungan realistis, meski kecil.\n\nPertanyaan untukmu: pengeluaran apa yang paling sulit kamu kendalikan saat ini?";
 else if(/lelah|capek|kerja|waktu|istirahat|burnout/.test(s))out="Kelelahan bukan tanda kamu kurang kuat. Itu informasi bahwa beban dan pemulihan perlu diseimbangkan.\n\n1. Pilih satu tugas yang bisa disederhanakan atau didelegasikan.\n2. Tentukan batas waktu untuk berhenti memikirkan pekerjaan hari ini.\n3. Lindungi waktu tidur dan pemulihan.\n4. Jika keluhan fisik berlanjut atau memburuk, cari bantuan tenaga kesehatan.\n\nApa satu hal dalam pekerjaan yang paling menguras energimu?";
 else if(/takut|gagal|cemas|overthinking/.test(s))out="Rasa takut sering muncul saat hasil belum pasti. Kita tidak perlu menghilangkan takut sepenuhnya untuk mulai bergerak.\n\nCoba cara ini:\n1. Tulis hal yang kamu takutkan secara spesifik.\n2. Pisahkan fakta dari dugaan.\n3. Pilih eksperimen kecil yang risikonya rendah.\n4. Tentukan kapan kamu akan mengevaluasinya.\n\nApa langkah terkecil yang masih terasa aman untuk dicoba?";
 else if(/arah|bingung|tujuan|masa depan/.test(s))out="Saat arah terasa kabur, jangan paksa diri menjawab seluruh masa depan. Mulai dari 30 hari ke depan.\n\n1. Pilih satu pilar yang paling membutuhkan perhatian.\n2. Tentukan satu hasil kecil yang bisa diukur.\n3. Pecah menjadi tindakan mingguan.\n4. Evaluasi tanpa menghakimi diri.\n\nDari 8 pilar kehidupan, mana yang paling ingin kamu rapikan lebih dulu?";
 else out="Terima kasih sudah cerita. Kita uraikan pelan-pelan, tanpa menghakimi.\n\nCoba jawab tiga hal:\n1. Apa masalah utamanya dalam satu kalimat?\n2. Bagian mana yang bisa kamu kendalikan?\n3. Apa satu langkah kecil yang bisa dilakukan dalam 24 jam ke depan?\n\nAku bisa membantumu menyusun pilihan, tetapi keputusan tetap milikmu.";
 return out;
}
function addChat(text,who){data.chat.push({text,who});renderChat();localStorage.setItem(STORE,JSON.stringify(data))}
function renderChat(){let msgs=data.chat.slice(-30);$("#chatBox").innerHTML=`<div class="chat-message bot"><b>Life Mentor</b><p>Hai! Apa yang sedang kamu pikirkan? Ceritakan satu hal yang terasa berat, atau pilih topik di bawah untuk memulai.</p></div>`+msgs.map(m=>`<div class="chat-message ${m.who}"><b>${m.who==="user"?"Kamu":"Life Mentor"}</b><p>${esc(m.text)}</p></div>`).join("");$("#chatBox").scrollTop=$("#chatBox").scrollHeight}
$("#chatForm").onsubmit=e=>{e.preventDefault();let v=$("#chatInput").value.trim();if(!v)return;addChat(v,"user");$("#chatInput").value="";setTimeout(()=>addChat(mentorReply(v),"bot"),120)};
$$("[data-prompt]").forEach(b=>b.onclick=()=>{$("#chatInput").value=b.dataset.prompt;$("#chatForm").requestSubmit()});
$("#clearChatBtn").onclick=()=>{data.chat=[];localStorage.setItem(STORE,JSON.stringify(data));renderChat();toast("Percakapan dibersihkan")};
function exportData(){let blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="life-blueprint-backup-"+today()+".json";a.click();URL.revokeObjectURL(url);toast("Cadangan data diunduh")}
$("#exportBtn").onclick=exportData;$("#settingsExport").onclick=exportData;
$("#importFile").onchange=async e=>{let f=e.target.files[0];if(!f)return;try{let x=JSON.parse(await f.text());if(!x.profile||!Array.isArray(x.goals))throw Error();data={...defaultData(),...x};save();toast("Data berhasil diimpor")}catch{alert("File tidak valid atau bukan cadangan Life Blueprint.")}e.target.value=""};
$("#resetDataBtn").onclick=()=>{if(confirm("Semua target, transaksi, jurnal, dan evaluasi akan dihapus dari perangkat ini. Lanjutkan?")){data=defaultData();save();renderChat();toast("Data lokal direset")}};
function today(){return new Date().toISOString().slice(0,10)}
function uid(){return Math.random().toString(36).slice(2,10)+Date.now().toString(36)}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function attr(s){return esc(s).replace(/`/g,"&#96;")}
$("#installBtn").hidden=true;
let installPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("#installBtn").hidden=false});
$("#installBtn").onclick=async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("#installBtn").hidden=true};
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
initReview();renderAll();renderChat();
