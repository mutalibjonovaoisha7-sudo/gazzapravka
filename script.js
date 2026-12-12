const stations = [
 {id:1,name:"GAZLINE Premium",district:"Toshkent",address:"Toshkent shahri, Amir Temur shoh ko‘chasi",fuel:"metan",price:"4 200",slots:12,capacity:24,queue:5,hours:"00:00 – 24:00",status:"open",freeAt:"Hozir bo‘sh joy bor",desc:"Keng hudud, qulay kirish-chiqish va tun-u kun xizmat."},
 {id:2,name:"Eco Gas Center",district:"Chilonzor",address:"Chilonzor tumani, Bunyodkor ko‘chasi",fuel:"propan",price:"6 500",slots:4,capacity:16,queue:15,hours:"06:00 – 23:00",status:"busy",freeAt:"Taxminan 15 daqiqada",desc:"Propan yoqilg‘isi va tezkor xizmat ko‘rsatish."},
 {id:3,name:"City Metan",district:"Yunusobod",address:"Yunusobod tumani, Amir Temur ko‘chasi",fuel:"metan",price:"4 250",slots:9,capacity:20,queue:7,hours:"05:00 – 00:00",status:"open",freeAt:"Hozir bo‘sh joy bor",desc:"Shahar ichida qulay joylashuvga ega metan shoxobchasi."},
 {id:4,name:"Sergeli Gas Point",district:"Sergeli",address:"Sergeli tumani, Yangi Sergeli ko‘chasi",fuel:"metan",price:"4 200",slots:0,capacity:18,queue:0,hours:"07:00 – 22:00",status:"closed",freeAt:"Ish vaqti tugagan",desc:"Keng xizmat maydoni. Ish vaqti tugagani sababli yopiq."},
 {id:5,name:"Olmazor Auto Gas",district:"Olmazor",address:"Olmazor tumani, Qorasaroy ko‘chasi",fuel:"propan",price:"6 450",slots:7,capacity:14,queue:8,hours:"06:00 – 23:30",status:"open",freeAt:"Hozir bo‘sh joy bor",desc:"Propan quyish xizmati va qulay kutish hududi."},
 {id:6,name:"Tashkent Gas Hub",district:"Toshkent",address:"Toshkent shahri, Kichik halqa yo‘li",fuel:"metan",price:"4 300",slots:2,capacity:22,queue:20,hours:"00:00 – 24:00",status:"busy",freeAt:"Taxminan 20 daqiqada",desc:"Yirik shoxobcha, gavjum vaqtlarda navbat bo‘lishi mumkin."}
];
const grid=document.getElementById('stationGrid');
const search=document.getElementById('searchInput');
const district=document.getElementById('districtFilter');
const fuel=document.getElementById('fuelFilter');
const status=document.getElementById('statusFilter');
const statusText={open:'Ishlayapti',busy:'Navbat bor',closed:'Yopiq'};
function render(){
 const q=search.value.toLowerCase().trim();
 const list=stations.filter(s=>(s.name.toLowerCase().includes(q)||s.address.toLowerCase().includes(q)||s.district.toLowerCase().includes(q))&&(district.value==='all'||s.district===district.value)&&(fuel.value==='all'||s.fuel===fuel.value)&&(status.value==='all'||s.status===status.value));
 document.getElementById('resultCount').textContent=list.length;
 grid.innerHTML=list.length?list.map(s=>`<article class="station-card">
  <div class="card-top"><span class="fuel-tag">${s.fuel==='metan'?'METAN · CNG':'PROPAN · LPG'}</span><span class="status ${s.status}">${statusText[s.status]}</span></div>
  <h3>${s.name}</h3><p class="address">⌖ ${s.address}</p>
  <div class="card-metrics"><div class="metric"><small>Namunaviy narx</small><strong>${s.price} <em>so‘m</em></strong></div><div class="metric"><small>Bo‘sh postlar</small><strong>${s.slots}<em> / ${s.capacity} ta</em></strong></div><div class="metric"><small>Navbat</small><strong>${s.queue}<em> daqiqa</em></strong></div><div class="metric"><small>Ish vaqti</small><strong style="font-size:13px">${s.hours}</strong></div></div>
  <div class="card-foot"><span>◷ ${s.freeAt}</span><button class="detail-btn" onclick="showDetails(${s.id})">Batafsil ↗</button></div></article>`).join(''):'<div class="empty">⌕<br><br>Hech qanday shoxobcha topilmadi. Filtrlarni o‘zgartirib ko‘ring.</div>';
}
[search,district,fuel,status].forEach(el=>el.addEventListener('input',render));
function showDetails(id){
 const s=stations.find(x=>x.id===id);
 document.getElementById('modalContent').innerHTML=`<span class="fuel-tag">${s.fuel==='metan'?'METAN · CNG':'PROPAN · LPG'}</span><h3>${s.name}</h3><p>⌖ ${s.address}</p><p>${s.desc}</p><div class="modal-info"><div><small>Bo‘sh postlar</small><strong>${s.slots} / ${s.capacity} ta</strong></div><div><small>Navbat holati</small><strong>${s.queue} daqiqa</strong></div><div><small>Ish vaqti</small><strong>${s.hours}</strong></div><div><small>Bo‘shash vaqti</small><strong>${s.freeAt}</strong></div><div><small>Gaz narxi (demo)</small><strong>${s.price} so‘m</strong></div><div><small>Holati</small><strong>${statusText[s.status]}</strong></div></div><p style="font-size:10px">Eslatma: barcha ko‘rsatkichlar demo. Yo‘lga chiqishdan oldin shoxobcha bilan bog‘lanib, ma’lumotlarni aniqlashtiring.</p><a class="modal-call" href="tel:+998939020444">☎ +998 93 902 04 44</a>`;
 const modal=document.getElementById('stationModal');modal.classList.add('show');modal.setAttribute('aria-hidden','false');
}
document.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',()=>{const m=document.getElementById('stationModal');m.classList.remove('show');m.setAttribute('aria-hidden','true')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.getElementById('stationModal').classList.remove('show')}});
document.getElementById('menuBtn').addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));
render();