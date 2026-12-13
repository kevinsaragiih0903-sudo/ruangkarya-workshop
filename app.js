// RuangKarya — data, render, DOM events, validation, LocalStorage, dan jQuery
const workshops = [
 {id:1,title:"Brand Identity Essentials",category:"Branding",desc:"Bangun identitas visual yang kuat dari konsep hingga sistem logo.",date:"18 Januari 2027",day:"18",month:"JAN",time:"09.00–13.00 WIB",location:"Creative Lab Serang",price:175000,level:"Pemula",symbol:"Aa",visual:"branding"},
 {id:2,title:"Digital Illustration",category:"Digital Art",desc:"Eksplorasi warna, bentuk, dan teknik ilustrasi digital yang ekspresif.",date:"23 Januari 2027",day:"23",month:"JAN",time:"10.00–15.00 WIB",location:"Studio RuangKarya",price:200000,level:"Pemula",symbol:"✳",visual:"digital"},
 {id:3,title:"UI/UX Design Sprint",category:"UI/UX",desc:"Kenali proses desain produk digital melalui riset dan prototyping.",date:"30 Januari 2027",day:"30",month:"JAN",time:"09.00–16.00 WIB",location:"Creative Lab Serang",price:250000,level:"Menengah",symbol:"⌘",visual:"ui"},
 {id:4,title:"Creative Photography",category:"Photography",desc:"Pelajari komposisi, pencahayaan, dan storytelling dalam foto.",date:"6 Februari 2027",day:"06",month:"FEB",time:"13.00–17.00 WIB",location:"Outdoor & Studio",price:150000,level:"Semua level",symbol:"◉",visual:"photo"},
 {id:5,title:"Poster Design Lab",category:"Digital Art",desc:"Buat poster yang komunikatif dengan eksplorasi layout dan tipografi.",date:"13 Februari 2027",day:"13",month:"FEB",time:"09.00–13.00 WIB",location:"Studio RuangKarya",price:180000,level:"Menengah",symbol:"▧",visual:"digital"},
 {id:6,title:"Logo to Brand System",category:"Branding",desc:"Kembangkan logo menjadi sistem visual konsisten untuk sebuah brand.",date:"20 Februari 2027",day:"20",month:"FEB",time:"09.00–15.00 WIB",location:"Creative Lab Serang",price:225000,level:"Menengah",symbol:"R",visual:"branding"}
];
const rupiah = value => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);
function cardHTML(w){
 return `<article class="workshop-card"><div class="workshop-visual visual-${w.visual}"><span class="visual-label">RUANGKARYA / 2027</span><span class="visual-symbol">${w.symbol}</span></div><div class="workshop-content"><span class="tag">${w.category}</span><h3>${w.title}</h3><p>${w.desc}</p><div class="card-meta"><span>◷ ${w.time}</span><span>${w.level}</span></div><div class="card-bottom"><span class="price">${rupiah(w.price)}</span><a class="small-link" href="register.html?workshop=${w.id}">Pilih kelas ↗</a></div></div></article>`;
}
function renderCards(target,items){const el=document.querySelector(target);if(el)el.innerHTML=items.map(cardHTML).join("");}
renderCards("#featured-workshops",workshops.slice(0,3));
renderCards("#all-workshops",workshops);
const search=document.querySelector("#search-workshop"), filter=document.querySelector("#category-filter");
function filterCards(){if(!search||!filter)return;const q=search.value.toLowerCase().trim(),cat=filter.value;const result=workshops.filter(w=>(w.title+" "+w.category+" "+w.desc).toLowerCase().includes(q)&&(cat==="Semua"||w.category===cat));renderCards("#all-workshops",result);document.querySelector("#empty-state").classList.toggle("hidden",result.length!==0);}
if(search)search.addEventListener("input",filterCards);
if(filter)filter.addEventListener("change",filterCards);
const schedule=document.querySelector("#schedule-list");
if(schedule)schedule.innerHTML=workshops.map(w=>`<article class="schedule-item"><div class="date-tile"><strong>${w.day}</strong><span>${w.month} 2027</span></div><div><h3>${w.title}</h3><p>◷ ${w.time} &nbsp; · &nbsp; ♧ ${w.location} &nbsp; · &nbsp; ${w.level}</p></div><div class="schedule-side"><strong>${rupiah(w.price)}</strong><a class="small-link" href="register.html?workshop=${w.id}">Daftar ↗</a></div></article>`).join("");
// Form: HTML validity + custom messages and browser-side persistence
const form=document.querySelector("#registration-form");
if(form){
 const select=document.querySelector("#workshop-select"),qty=document.querySelector("#quantity"),result=document.querySelector("#registration-result");
 workshops.forEach(w=>{const o=document.createElement("option");o.value=w.id;o.textContent=`${w.title} — ${rupiah(w.price)}`;select.appendChild(o);});
 const requested=new URLSearchParams(location.search).get("workshop");if(requested&&workshops.some(w=>w.id===Number(requested)))select.value=requested;
 const chosen=()=>workshops.find(w=>w.id===Number(select.value));
 function updateSummary(){const w=chosen(),n=Number(qty.value||1);document.querySelector("#summary-title").textContent=w?w.title:"Pilih workshop";document.querySelector("#summary-date").textContent=w?`${w.date} · ${w.time}`:"Tanggal dan sesi akan tampil di sini.";document.querySelector("#summary-price").textContent=w?rupiah(w.price):rupiah(0);document.querySelector("#summary-qty").textContent=n+" tiket";document.querySelector("#summary-total").textContent=w?rupiah(w.price*n):rupiah(0);}
 select.addEventListener("change",updateSummary);qty.addEventListener("change",updateSummary);updateSummary();
 form.addEventListener("submit",event=>{event.preventDefault();let valid=true;const fields=["fullname","email","phone","workshop"];fields.forEach(id=>{const el=document.getElementById(id),msg=document.querySelector(`[data-error="${id}"]`);if(!el.checkValidity()||!el.value.trim()){msg.textContent=id==="fullname"?"Nama minimal 3 karakter.":id==="email"?"Masukkan email yang valid.":id==="phone"?"Nomor WhatsApp harus 9–16 karakter angka.":"Silakan pilih workshop.";valid=false;}else msg.textContent="";});const agree=document.querySelector("#agreement");document.querySelector('[data-error="agreement"]').textContent=agree.checked?"":"Centang persetujuan terlebih dahulu.";if(!agree.checked)valid=false;if(!valid)return;
 const w=chosen(),entry={name:document.querySelector("#fullname").value.trim(),email:document.querySelector("#email").value.trim(),phone:document.querySelector("#phone").value.trim(),workshop:w.title,workshopId:w.id,quantity:Number(qty.value),total:w.price*Number(qty.value),createdAt:new Date().toISOString()};
 const saved=JSON.parse(localStorage.getItem("ruangkarya_registrations")||"[]");saved.push(entry);localStorage.setItem("ruangkarya_registrations",JSON.stringify(saved));result.classList.remove("hidden");result.innerHTML=`<strong>✓ Pendaftaran tersimpan!</strong><br>${entry.name}, pesanan ${entry.quantity} tiket ${w.title} dengan total ${rupiah(entry.total)} telah dicatat di browser ini. (Simulasi, belum ada pembayaran.)`;form.reset();updateSummary();
 });
}
// jQuery enhancement: animate-style reveal and delegated feedback for workshop links
if(window.jQuery){$(function(){$(".workshop-card").on("mouseenter",function(){$(this).find(".small-link").css("text-decoration","underline");}).on("mouseleave",function(){$(this).find(".small-link").css("text-decoration","none");});});}
