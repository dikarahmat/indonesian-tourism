const rp=n=>"Rp "+Math.round(n).toLocaleString("id-ID");
const $=(s,r=document)=>r.querySelector(s);
const PAGES=[["index.html","Beranda"],["budaya.html","Budaya"],["wisata.html","Destinasi"],["hotel.html","Hotel"]];
const cur=location.pathname.split("/").pop()||"index.html";
const FOTO={pasola:"https://commons.wikimedia.org/wiki/Special:FilePath/Pasola.jpg?width=1600"};
const Q={toraja:"Rambu Solo funeral Toraja",batik:"batik cloth Indonesia craftsman",pasola:"Pasola Sumba"};
/* Judul artikel Wikipedia yang foto utamanya dipakai (urutan = prioritas). Ganti di sini jika ingin foto lain, atau isi field "foto" di data.js */
const WP={kecak:["Kecak"],saman:["Saman (dance)"],toraja:["Rambu Solo'","Tongkonan","Toraja","Tana Toraja Regency"],batik:["Batik","Batik of Indonesia","Parang (batik)","Kawung (batik)"],pasola:["Pasola","Sumba"],wayang:["Wayang"],
borobudur:["Borobudur"],rajaampat:["Raja Ampat Islands"],bromo:["Mount Bromo"],komodo:["Komodo National Park"],ubud:["Tegallalang","Ubud"],toba:["Lake Toba"],
kempinski:["Hotel Indonesia Kempinski Jakarta","Hotel Indonesia","Jakarta"],amanjiwo:["Amanjiwo","Borobudur"],fourseasons:["Four Seasons Resort Bali at Sayan","Ubud"],mulia:["The Mulia","Nusa Dua"],ayana:["Labuan Bajo","Komodo National Park"],hero:["Borobudur"]};
$("#hdr").innerHTML=`<a class="logo" href="index.html" aria-label="Indonesian Tourism, beranda"><svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="#E0A82E" stroke-width="2.2" aria-hidden="true"><ellipse cx="20" cy="10" rx="6" ry="9"/><ellipse cx="20" cy="30" rx="6" ry="9"/><ellipse cx="10" cy="20" rx="9" ry="6"/><ellipse cx="30" cy="20" rx="9" ry="6"/><circle cx="20" cy="20" r="2.4" fill="#E0A82E" stroke="none"/></svg>Indonesian Tourism</a>
<button class="burger" aria-expanded="false" aria-controls="nav" aria-label="Buka menu"><span></span><span></span><span></span></button><div class="scrim" id="scrim"></div><nav id="nav" aria-label="Menu utama"><button class="nav-close" aria-label="Tutup menu">&times;</button>${PAGES.map(p=>`<a href="${p[0]}" ${p[0]===cur?'class="on" aria-current="page"':""}>${p[1]}</a>`).join("")}<a class="cta" href="pesan.html">Pesan sekarang</a></nav>`;
const tog=o=>{$("#nav").classList.toggle("open",o);$("#scrim").classList.toggle("on",o);document.body.classList.toggle("lock",o);$(".burger").setAttribute("aria-expanded",o)};
$(".burger").onclick=()=>tog(true);$(".nav-close").onclick=$("#scrim").onclick=()=>tog(false);
document.addEventListener("keydown",e=>e.key==="Escape"&&tog(false));$("#nav").addEventListener("click",e=>e.target.closest("a")&&tog(false));
const onS=()=>$("#hdr").classList.toggle("solid",scrollY>40||!$(".hero,.page-head"));onS();addEventListener("scroll",onS,{passive:true});
$("#ftr").innerHTML=`<div class="in"><div><b>Indonesian Tourism</b><br>Tugas Studi Kasus Pertemuan XXI, Pemrograman Web<br>Dika Rahmat Fadillah · NIM 241011400525<br>Universitas Pamulang</div><div>Foto: Wikimedia Commons dan Wikipedia (lisensi Creative Commons, hak cipta tetap pada fotografernya).<br>Harga dan fasilitas adalah data contoh. Pembayaran bersifat simulasi.</div></div>`;
const img=n=>`img/${n}.svg`;
const ph=(o,alt)=>{const f=o.foto||FOTO[o.id];return `<img class="ph${f?" real":""}" src="${f||img(o.img)}" ${f?"":`data-t="${(WP[o.id]||[]).join("|")}" data-q="${Q[o.id]||""}"`} alt="${alt}" loading="lazy" onerror="this.onerror=null;this.classList.remove('real');this.src='${img(o.img)}'">`};
const cB=(b,i)=>`<article class="row ${i%2?"rev":""}"><div class="pic">${ph(b,"Foto "+b.nama)}<span class="chip">${b.jenis}</span></div><div class="tx"><span class="tag">${b.daerah}</span><h3>${b.nama}</h3><p>${b.ringkas}</p><ul class="facts">${b.fakta.map(f=>`<li>${f}</li>`).join("")}</ul></div></article>`;
const cW=w=>`<article class="dc">${ph(w,"Foto "+w.nama)}<div class="dt"><span class="loc">${w.lokasi}</span><h3>${w.nama}</h3><p>${w.ringkas}</p><div class="chips">${w.sorot.slice(0,2).map(f=>`<span>${f}</span>`).join("")}</div><div class="buy"><div><b>${rp(w.harga)}</b><small> / orang · ${w.hari} hari</small></div><a class="btn sm" href="pesan.html?t=paket&id=${w.id}">Pesan</a></div></div></article>`;
const cC=b=>`<article class="dc">${ph(b,"Foto "+b.nama)}<div class="dt"><span class="loc">${b.jenis} · ${b.daerah}</span><h3>${b.nama}</h3><p>${b.ringkas}</p><div class="chips"><span>${b.fakta[0]}</span></div></div></article>`;
const cH=h=>`<article class="dc tall">${ph(h,"Foto "+h.nama)}<div class="dt"><span class="loc">${h.kota} · Bintang ${h.bintang}</span><h3>${h.nama}</h3><p class="adr">${h.alamat}</p><p>${h.info}</p><div class="chips">${h.fas.slice(0,4).map(f=>`<span>${f}</span>`).join("")}</div><div class="buy"><div><b>${rp(h.harga)}</b><small> / malam</small></div><a class="btn sm" href="pesan.html?t=hotel&id=${h.id}">Pesan kamar</a></div></div></article>`;
const fill=(id,arr,fn)=>{const e=$(id);if(e)e.innerHTML=arr.map(fn).join("")};
fill("#feat-budaya",BUDAYA,cC);fill("#list-budaya",BUDAYA,cB);
fill("#feat-wisata",WISATA,cW);fill("#list-wisata",WISATA,cW);
fill("#feat-hotel",HOTEL,cH);
if($("#list-hotel")){const k=$("#f-kota"),o=$("#f-urut");
[...new Set(HOTEL.map(h=>h.kota))].forEach(c=>k.add(new Option(c,c)));
const draw=()=>{let a=HOTEL.filter(h=>!k.value||h.kota===k.value);a.sort((x,y)=>o.value==="asc"?x.harga-y.harga:o.value==="desc"?y.harga-x.harga:0);fill("#list-hotel",a,cH);foto()};
k.onchange=o.onchange=draw;draw()}
/* ===== Foto asli dari Wikipedia (satu permintaan, di-cache) ===== */
async function foto(){const els=[...document.querySelectorAll("[data-t]")];if(!els.length)return;
const titles=[...new Set(els.flatMap(e=>e.dataset.t.split("|")).filter(Boolean))];
let M={};try{M=JSON.parse(localStorage.getItem("itr_foto")||"{}")}catch(_){}
const need=titles.filter(t=>!(t in M));
if(need.length){try{const u="https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=1600&titles="+encodeURIComponent(need.join("|"));
const j=(await (await fetch(u)).json()).query||{},map={};(j.normalized||[]).forEach(n=>map[n.from]=n.to);(j.redirects||[]).forEach(r=>{for(const k in map)if(map[k]===r.from)map[k]=r.to;map[r.from]=r.to});
const by={};Object.values(j.pages||{}).forEach(p=>{if(p.thumbnail&&!/(^|[\/_.-])(map|locator|flag|logo|coat_of_arms)([_.-]|$)/i.test(p.thumbnail.source))by[p.title]=p.thumbnail.source});
need.forEach(t=>{const f=map[t]||t;M[t]=by[f]||by[map[f]||f]||""});try{localStorage.setItem("itr_foto",JSON.stringify(M))}catch(_){}}catch(_){}}
const miss=[];
els.forEach(e=>{const s=e.dataset.t.split("|").map(t=>M[t]).find(Boolean);if(!s){if(e.dataset.q)miss.push(e);return}
if(e.tagName==="IMG"){const i=new Image();i.onload=()=>{e.src=s;e.classList.add("real")};i.src=s}else{const i=new Image();i.onload=()=>{e.style.backgroundImage=`url("${s}")`;e.classList.add("real")};i.src=s}});
for(const e of miss){const q=e.dataset.q;let C={};try{C=JSON.parse(localStorage.getItem("itr_cq")||"{}")}catch(_){}
if(!(q in C)){try{const j=await (await fetch("https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=12&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=1600&gsrsearch="+encodeURIComponent("filetype:bitmap "+q))).json();const c=Object.values((j.query||{}).pages||{}).filter(p=>p.imageinfo&&/jpeg/.test(p.imageinfo[0].mime)&&p.imageinfo[0].width>=1200&&!/map|logo|flag|poster|stamp|drawing/i.test(p.title)).sort((a,b)=>a.index-b.index)[0];C[q]=c?c.imageinfo[0].thumburl:"";try{localStorage.setItem("itr_cq",JSON.stringify(C))}catch(_){}}catch(_){}}
if(C[q]){const i=new Image();i.onload=()=>{e.src=C[q];e.classList.add("real")};i.src=C[q]}}}
foto();
/* ===== Transaksi ===== */
if($("#fm")){
const F=$("#fm"),KEY="itr_pesanan",PPN=.11;
const q=new URLSearchParams(location.search);
const tipe=$("#tipe"),item=$("#item"),jml=$("#jml"),mulai=$("#mulai"),selesai=$("#selesai");
const today=new Date().toISOString().slice(0,10);mulai.min=selesai.min=today;
const src=()=>tipe.value==="hotel"?HOTEL:WISATA;
const loadItems=sel=>{item.innerHTML=src().map(x=>`<option value="${x.id}">${x.nama}</option>`).join("");if(sel)item.value=sel;
$("#lblJml").textContent=tipe.value==="hotel"?"Jumlah kamar":"Jumlah peserta";$("#bSelesai").classList.toggle("hide",tipe.value!=="hotel");$("#lblMulai").textContent=tipe.value==="hotel"?"Tanggal check-in":"Tanggal keberangkatan";calc()};
const hitung=()=>{const x=src().find(i=>i.id===item.value),n=Math.max(1,+jml.value||1);let unit,mul,ket;
if(tipe.value==="hotel"){const m=mulai.value&&selesai.value?Math.round((new Date(selesai.value)-new Date(mulai.value))/864e5):0;unit=x.harga;mul=n*Math.max(m,0);ket=`${n} kamar × ${Math.max(m,0)} malam`;return{x,unit,mul,ket,sub:unit*mul,malam:m}}
unit=x.harga;mul=n;ket=`${n} peserta × ${x.hari} hari`;return{x,unit,mul,ket,sub:unit*mul}};
function calc(){const h=hitung(),pj=h.sub*PPN;$("#sum").innerHTML=`<div><dt>Layanan</dt><dd>${h.x.nama}</dd></div><div><dt>Rincian</dt><dd>${h.ket}</dd></div><div><dt>Harga satuan</dt><dd>${rp(h.unit)}</dd></div><div><dt>Subtotal</dt><dd>${rp(h.sub)}</dd></div><div><dt>Pajak dan layanan 11%</dt><dd>${rp(pj)}</dd></div><div class="tot"><dt>Total</dt><dd>${rp(h.sub+pj)}</dd></div>`;return h}
const err=(id,m)=>{$("#e-"+id).textContent=m;return !m};
function valid(){let ok=true;const v=id=>$("#"+id).value.trim();
ok&=err("nama",v("nama").length<3?"Isi nama lengkap sesuai paspor atau KTP.":"");
ok&=err("email",/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("email"))?"":"Format email belum benar, contoh: nama@email.com.");
ok&=err("telp",/^\+?[0-9\s-]{8,16}$/.test(v("telp"))?"":"Isi nomor telepon 8–16 digit, boleh diawali +.");
ok&=err("mulai",mulai.value?"":"Pilih tanggal.");
if(tipe.value==="hotel")ok&=err("selesai",selesai.value&&selesai.value>mulai.value?"":"Tanggal check-out harus setelah check-in.");
ok&=err("jml",+jml.value>=1&&+jml.value<=20?"":"Isi jumlah 1–20.");return !!ok}
[tipe,item,jml,mulai,selesai].forEach(e=>e.addEventListener("input",calc));
tipe.onchange=()=>loadItems();
mulai.addEventListener("change",()=>{selesai.min=mulai.value||today});
F.onsubmit=e=>{e.preventDefault();if(!valid())return;const h=calc(),pj=Math.round(h.sub*PPN),d=new Date();
const kode="ITR-"+d.toISOString().slice(2,10).replace(/-/g,"")+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
const o={kode,tipe:tipe.value,layanan:h.x.nama,ket:h.ket,mulai:mulai.value,selesai:tipe.value==="hotel"?selesai.value:"",nama:$("#nama").value.trim(),email:$("#email").value.trim(),telp:$("#telp").value.trim(),bayar:$("#bayar").value,catatan:$("#catatan").value.trim(),total:h.sub+pj,waktu:d.toISOString()};
try{const l=JSON.parse(localStorage.getItem(KEY)||"[]");l.unshift(o);localStorage.setItem(KEY,JSON.stringify(l))}catch(_){}
tampil(o);riwayat()};
function tampil(o){const t=s=>s?new Date(s).toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"}):"";
$("#voucher").innerHTML=`<p class="note">Pemesanan diterima. Simpan kode ini untuk konfirmasi.</p><div class="code">${o.kode}</div><h3>${o.layanan}</h3><p>${o.ket}<br>${t(o.mulai)}${o.selesai?" sampai "+t(o.selesai):""}</p><p><b>${o.nama}</b><br>${o.email} · ${o.telp}<br>Metode bayar: ${o.bayar}</p><p class="price">Total ${rp(o.total)}</p><p class="note">Pembayaran pada situs ini bersifat simulasi dan belum terhubung ke gerbang pembayaran.</p><button class="btn gold noprint" onclick="window.print()">Cetak voucher</button>`;
$("#voucher").classList.remove("hide");$("#voucher").scrollIntoView({behavior:"smooth"})}
function riwayat(){let l=[];try{l=JSON.parse(localStorage.getItem(KEY)||"[]")}catch(_){}
$("#hist").innerHTML=l.length?l.map(o=>`<li><span><b>${o.kode}</b><br>${o.layanan}</span><span class="price">${rp(o.total)}</span></li>`).join(""):'<li class="note">Belum ada pesanan. Isi formulir untuk membuat pesanan pertama.</li>'}
if(q.get("t")==="hotel"||q.get("t")==="paket")tipe.value=q.get("t")==="hotel"?"hotel":"paket";
loadItems(q.get("id"));riwayat()}