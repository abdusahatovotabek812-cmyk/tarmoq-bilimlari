const STORAGE_USERS = 'tb_users';
const STORAGE_CURRENT = 'tb_current_user';

const modules = [
  {id:0,title:'KOMPYUTER TARMOQLARIGA KIRISH',topics:[
    {title:'Kompyuter tarmog‘i haqida tushuncha',theory:'Kompyuter tarmog‘i — ma’lumot almashish, resurslardan birgalikda foydalanish va aloqa o‘rnatish uchun o‘zaro bog‘langan qurilmalar tizimi.',terms:[['Tarmoq','Bir nechta qurilmalar birlashmasi'],['Nod','Tarmoqdagi faol qurilma'],['To‘plam','Nodlar almashinadigan ma’lumot']],example:'Bir uyda kompyuter, printer va telefon tarmoq orqali internetdan birgalikda foydalanishi mumkin.',video:'Kompyuter tarmoqlariga kirish'},
    {title:'LAN, MAN va WAN tarmoqlari',theory:'LAN kichik hududdagi, MAN shahar yoki bir nechta bino, WAN esa mamlakatlar va qit’alarda keng geografik hududni qamrab oluvchi tarmoq turi.',terms:[['LAN','Lokal hudud tarmog‘i'],['MAN','Metropolitan tarmoq'],['WAN','Keng hudud tarmog‘i']],example:'Maktab laboratoriyasi — LAN, shahar hokimiyati filiallari — MAN, internet — WAN misoli bo‘ladi.',video:'LAN MAN WAN tarmoqlari'},
    {title:'Tarmoq topologiyalari',theory:'Topologiya — qurilmalar va ulanish liniyalari qanday joylashganini ko‘rsatadi. Asosiy topologiyalar: magistral, yulduz, halqa, mesh.',terms:[['Yulduz','Markaziy qurilmaga ulanish'],['Magistral','Bitta asosiy kabel'],['Mesh','Bir necha to‘g‘ridan-to‘g‘ri yo‘l']],example:'Ofisda barcha kompyuterlar switch orqali yulduz topologiyasi bo‘yicha ulanadi.',video:'Tarmoq topologiyalari'}
  ]},
  {id:1,title:'TARMOQ QURILMALARI',topics:[
    {title:'Hub, Switch va Router',theory:'Hub signallarni barcha portlarga yuboradi, switch ma’lumotni MAC manzil bo‘yicha kerakli portga, router esa tarmoqlar o‘rtasida IP asosida yo‘naltiradi.',terms:[['Hub','Dublikat yuboruvchi qurilma'],['Switch','Kadrlarni yo‘naltiradi'],['Router','Tarmoqlararo yo‘naltiruvchi']],example:'Uy routeri bir tomondan LAN switchi, boshqa tomondan internetga chiqish yo‘li vazifasini bajaradi.',video:'Hub Switch Router farqi'},
    {title:'Modem, Access Point va Server',theory:'Modem raqamli ma’lumotni aloqa liniyasiga mos formatga aylantiradi, Access Point simsiz ulanish beradi, server esa xizmatlarni taqdim etadi.',terms:[['Modem','Sinyal modulyatsiyasi'],['Access Point','Wi-Fi ulanish nuqtasi'],['Server','Xizmat taqdim etuvchi']],example:'Uyda modem internetni qabul qiladi, router/Wi-Fi yordamida qurilmalar ulanishadi.',video:'Modem Access Point Server'},
    {title:'Tarmoq kabellari',theory:'Ethernet, optik va koaksial kabellar ma’lumot uzatishda ishlatiladi. Mos kabel tanlash masofa, tezlik va muhitga bog‘liq.',terms:[['UTP','Buklangan juft sim'],['Optik tolali','Nur orqali uzatadi'],['RJ-45','Ethernet rozetkasi/tugmasi']],example:'Data-markazda katta tezlik va uzoq masofa uchun optik tola kabeli qo‘llaniladi.',video:'Tarmoq kabellari RJ45'}
  ]},
  {id:2,title:'IP MANZILLASH VA PROTOKOLLAR',topics:[
    {title:'IP manzil haqida tushuncha',theory:'IP manzil — qurilmani tarmoqda noyob aniqlovchi raqamli nom. U quyidagi to‘r tuzilmasi bo‘yicha qism tarmoqni va xostni belgilaydi.',terms:[['IP','Internet protokoli manzili'],['Subnet','Quyi tarmoq'],['Gateway','Boshqa tarmoqqa chiqish']],example:'192.168.1.10 manzili uy tarmog‘ining birinchi okteti orqali tarmoqni belgilaydi.',video:'IP manzil tushunchasi'},
    {title:'IPv4 va IPv6',theory:'IPv4 32-bitli va nuqtali formatda, IPv6 esa 128-bitli va kolondan ajratilgan formatda yoziladi. IPv6 manzil yetishmovchiligi muammosini yechadi.',terms:[['IPv4','32-bitli manzil'],['IPv6','128-bitli manzil'],['NAT','Manzil tarjimoni']],example:'IPv4: 192.168.1.1; IPv6: 2001:db8::1.',video:'IPv4 IPv6 farqi'},
    {title:'TCP/IP, DNS va DHCP',theory:'TCP/IP ma’lumot almashish qoidalar to‘plami, DNS domen nomini IP manzilga aylantiradi, DHCP esa qurilmaga IP manzilni avtomatik beradi.',terms:[['TCP','Ishonchli uzatish'],['DNS','Domen nomlari tizimi'],['DHCP','Avtomatik IP berish']],example:'google.uz yozilganda DNS uning IP manzilini topadi, DHCP esa yangi telefoningizga IP beradi.',video:'TCP IP DNS DHCP'}
  ]},
  {id:3,title:'TARMOQ TEXNOLOGIYALARI',topics:[
    {title:'Ethernet va Wi-Fi',theory:'Ethernet simli, barqaror va odatda yuqori tezlikli lokal ulanishni ta’minlaydi. Wi-Fi simsiz aloqa beradi, biroq shovqin va masofaga sezgir.',terms:[['Ethernet','Simli LAN texnologiyasi'],['Wi-Fi','Simsiz LAN'],['802.11','Wi-Fi standartlari']],example:'Serverga Ethernet bilan, foydalanuvchi noutbugiga Wi-Fi orqali ulaniladi.',video:'Ethernet va Wi-Fi'},
    {title:'Internet va lokal tarmoqlar',theory:'Lokal tarmoq bitta hudud ichida qurilmalarni birlashtiradi. Internet — dunyo bo‘ylab ko‘plab tarmoqlarni yo‘naltirish protokollari orqali bog‘lovchi global tizim.',terms:[['Internet','Global tarmoqlararo aloqa'],['LAN','Lokal tarmoq'],['ISP','Internet provayder']],example:'Uy Wi-Fi tarmog‘i LAN bo‘lsa, internetga xizmat ko‘rsatish provayder orqali amalga oshadi.',video:'Internet va lokal tarmoq'},
    {title:'Tarmoqni sozlash va diagnostika',theory:'Tarmoq sozlash IP, gateway, DNS, kabel va qurilmalarni tekshirishni o‘z ichiga oladi. Diagnostika ping, tracert, ipconfig kabi buyruqlar bilan boshlanadi.',terms:[['ping','Bog‘lanishni tekshirish'],['tracert','Yo‘lni ko‘rsatish'],['ipconfig','IP sozlamalari']],example:'Ping 8.8.8.8 DNS server bilan aloqa borligini tekshiradi.',video:'Tarmoq diagnostika buyruqlari'}
  ]},
  {id:4,title:'TARMOQ XAVFSIZLIGI',topics:[
    {title:'Tarmoq xavfsizligi asoslari',theory:'Tarmoq xavfsizligi — qurilmalar, ma’lumot va xizmatlarni ruxsatsiz kirish, o‘zgarish va uzilishlardan himoya qilish usullari majmui.',terms:[['Sirli shakl','Konfidensiallik'],['Buxerlik','Butunlik'],['Mavjudlik','Xizmatni uzluksizligi']],example:'Xodim fayllari shifrlanishi, kirish loglari saqlanishi va zaxira nusxa olinishi xavfsizlikni kuchaytiradi.',video:'Tarmoq xavfsizligi asoslari'},
    {title:'Firewall va antivirus',theory:'Firewall trafikni belgilangan qoidalar asosida ruxsat yoki bloklaydi. Antivirus zararli dasturlarni aniqlaydi, bloklaydi va tozalaydi.',terms:[['Firewall','Tarmoq himoya devori'],['Antivirus','Zararli kod himoyasi'],['Qoida','Trafik siyosati']],example:'Firewall 443-port orqali HTTPS trafikni ruxsat, noma’lum kirish portlarini bloklash mumkin.',video:'Firewall antivirus nima'},
    {title:'Tarmoq tahdidlari va himoyalanish',theory:'Phishing, malware, DDoS, parol buzish va zararli ichki harakatlar asosiy tahdidlar hisoblanadi. Kuchli parol, MFA, yangilash va o‘qitish himoya qiladi.',terms:[['Phishing','Firibgar xabar'],['Malware','Zararli dastur'],['MFA','Ko‘p faktorli autentifikatsiya']],example:'Shubhali havolani ochmaslik, 2 faktorli himoyani yoqish va yangilanishlarni o‘rnatish xavfsizlikni oshiradi.',video:'Tarmoq tahdidlari va himoya'}
  ]}
];

const moduleQuestions = [
 [
  ['LAN nimani anglatadi?',['Lokal hudud tarmog‘i','Butun dunyo tarmog‘i','Telefon tarmog‘i','Fayl serveri'],0],['WAN tarmog‘i qayerni qamrab oladi?',['Faqat bitta xona','Keng geografik hudud','Faqat printer','Faqat telefon'],1],['Yulduz topologiyasi markazida odatda nima turadi?',['Printer','Switch','Telefon','Batareya'],1],['Tarmoqning asosiy vazifasi nima?',['Ma’lumot almashish','Rasm chizish','Sovutish','Elektr energiya'],0],['MAN ko‘pincha nimani qamrab oladi?',['Shahar','Avtomobil','Uy','Internet domeni'],0],['Nod deb nimaga aytiladi?',['Tarmoqdagi qurilmaga','Faqat serverga','Faqat kabelga','Faqat monitorga'],0],['Mesh topologiyasi nimani ta’minlaydi?',['Bir nechta yo‘l','Faqat bir yo‘l','Simsiz quvvat','Xotira'],0],['Tarmoq resursi misoli?',['Printer','Dala','Mebel','Devor'],0],['Magistral topologiyasida asosiy nima?',['Bitta asosiy kabel','Simli olmos','Bitta laptop','Kompyuter xonasi'],0],['Lokal tarmoq qanday xarakter?',['Kichik hudud','Dunyo miqyosida','Oy ichida','Faqat mobil'],0]
 ],[
  ['Switch ma’lumotni nima bo‘yicha yuboradi?',['MAC manzil','Faqat ism','Rang','Ekran o‘lchami'],0],['Router vazifasi nima?',['Tarmoqlararo yo‘naltirish','Printer bo‘yicha chop etish','Sovutish','Elektrik ishlab chiqarish'],0],['Hub qanday ishlaydi?',['Hamma portlarga yuboradi','Faqat serverga','Faqat Wi-Fi','Faqat DNS'],0],['Access Point nima beradi?',['Simsiz ulanish','Asbobga quvvat','Mato','LCD ekran'],0],['Server vazifasi nima?',['Xizmat taqdim etish','Faqat qabul qilish','Faqat chizish','Quvvat berish'],0],['UTP kabel nima?',['Buklangan juft simlar','Optik tolali','Mikroto‘lqin','Fiber'],0],['Ethernet tugmasi odatda nima?',['RJ-45','USB-C','HDMI','VGA'],0],['Modem nimani aylantiradi?',['Sinyal formatini','Rangni','Shriftni','Diski'],0],['Optik kabel nimadan foydalanadi?',['Yorug‘lik','Issiqlik','Magnit','Tovush'],0],['Router va switch farqi?',['Router tarmoqlararo','Ikkisi bir xil','Switch havodagi','Router printer'],0]
 ],[
  ['IPv4 necha bitli?',['32','16','64','128'],0],['DNS vazifasi nima?',['Nomni IP ga aylantirish','Maosh hisoblash','Diski formatlash','Rasm o‘lchash'],1],['DHCP nima beradi?',['Avtomatik IP','Faqat parol','Faqat kabel','Printer siyohi'],0],['TCP nimani ta’minlaydi?',['Ishonchli uzatish','Faqat rang','Faqat ovoz','Faqat quvvat'],0],['IPv6 necha bitli?',['128','32','16','8'],0],['Gateway nima?',['Chiqish yo‘li','Kamera','Klaviatura','Rang'],0],['192.168.1.10 qaysi turga tegishli?',['IPv4','IPv6','MAC','DNS'],0],['Subnet nima?',['Quyi tarmoq','Internet provayder','Server ismi','Domen'],0],['IPv6 ajratgichi?',['Kolon','Nuqta','Bo‘shliq','Defis'],0],['TCP/IP qatlamlari asosiy?',['Protokollar majmui','Grafik fayl','Kabel turi','Kompyuter ismi'],0]
 ],[
  ['Ethernet odatda qanday ulanish?',['Simli','Simsiz','Sattelit','Faqat radio'],0],['Wi-Fi texnologiyasi?',['Simsiz','Optik','Elektr','Tovush'],0],['ISP nima?',['Internet provayder','Tarmoq kabeli','Antivirus','Server ismi'],0],['ping nima uchun?',['Bog‘lanishni tekshirish','Rasm chizish','Diski formatlash','Parol yaratish'],0],['tracert nimani ko‘rsatadi?',['Yo‘l','Qalinlik','Rang','Parol'],0],['ipconfig nimani ko‘rsatadi?',['IP sozlamalari','Ekran','CPU','Shovqin'],0],['Internet nimani bog‘laydi?',['Global tarmoqlar','Faqat uy','Faqat printer','Faqat telefon'],0],['LAN odatda qayerda?',['Lokal hudud','Oy','Mars','Dunyo'],0],['802.11 nimaga oid?',['Wi-Fi','Printer','Kabel','HDD'],0],['Tarmoq diagnostikasiga misol?',['ping','Paint','Word','Excel'],0]
 ],[
  ['Firewall vazifasi?',['Trafikni nazorat qilish','Ekran chizish','Batareya quvvatlash','Printer siyohi'],0],['Antivirus vazifasi?',['Zararli dastur himoyasi','Kabel ulash','IP berish','Internet kuchaytirish'],0],['Phishing nima?',['Firibgar xabar','Tarmoq kabeli','Server','Router'],0],['Malware nima?',['Zararli dastur','Ishonchli fayl','DNS','Wi-Fi'],0],['MFA nima?',['Ko‘p faktorli autentifikatsiya','Yangi kabel','IP manzil','Server'],0],['Konfidensiallik nima?',['Maxfiylik','Tezlik','Rang','Kichiklik'],0],['DDoS nimaga taalluqli?',['Xizmatni to‘xtatish hujumi','Antivirus','Router','Printer'],0],['Firewall qaysi trafikni?',['Ruxsat yoki bloklaydi','Ranglaydi','Chop etadi','Sovutadi'],0],['Xavfsizlik uchun yaxshi parol?',['Kuchli va noyob','Faqat ism','0000','Tug‘ilgan kun'],0],['Yangilanishlar nimani kuchaytiradi?',['Xavfsizlikni','Ekran rangini','Kabelni','Printer'],0]
 ]
];

const finalQuestions = [
 ['LAN nima?', ['Lokal tarmoq','Keng tarmoq','Internet','Server'],0],['Router qaysi manzil bilan ishlaydi?', ['IP','MAC faqat','Rang','Nom'],0],['Switch qaysi manzil bilan ishchi ishlaydi?', ['MAC','IP faqat','Email','DNS'],0],['IPv4 necha bit?', ['32','128','16','64'],0],['IPv6 necha bit?', ['128','32','8','16'],0],['DNS vazifasi?', ['Nomni IP ga aylantirish','Printer','Firewall','Kabellash'],0],['DHCP vazifasi?', ['Avtomatik IP','Rasm','Sovutish','Tovush'],0],['TCP nima beradi?', ['Ishonchli uzatish','Faqat rang','Quvvat','Ekran'],0],['Ethernet qaysi tarmoq?', ['Simli','Simsiz','Sun’iy yo‘ldosh','Tovush'],0],['Wi-Fi qaysi tarmoq?', ['Simsiz','Simli','Optik faqat','Elektr'],0],['WAN qamrovi?', ['Keng','Bitta xona','CPU','Bitta kabel'],0],['Hub qanday yuboradi?', ['Hamma portga','Faqat ulanuvchiga','Faksga','Disqqa'],0],['Modem nima qiladi?', ['Sinyal formatlaydi','Rasm chizadi','Ovoz yozadi','Tezlikni o‘lchaydi'],0],['Server vazifasi?', ['Xizmat berish','Sovutish','Chizish','O‘chirish'],0],['RJ-45 nima?', ['Ethernet tugmasi','Monitor','Printer','Fan'],0],['Firewall vazifasi?', ['Trafik himoyasi','Tezlik o‘lchash','Fayl saqlash','Rasm'],0],['Antivirus vazifasi?', ['Zararli kod himoyasi','Kabel','IP','Wi-Fi'],0],['Phishing nima?', ['Firibgarlik','Xavfsiz kod','Server','DNS'],0],['MFA nima?', ['Ko‘p faktorli kirish','Bitta parol','Kabel','IP'],0],['ping uchun nima?', ['Bog‘lanishni tekshirish','Ekran','Printer','Ram'],0],['tracert nima?', ['Yo‘lni ko‘rsatish','Parol','Rang','CPU'],0],['Optik kabel nimadan foydalanadi?', ['Yorug‘lik','Magnit','Tovush','Suv'],0],['Mesh topologiyasida?', ['Ko‘p yo‘l','Faqat bir yo‘l','Ikki kabel','Printer'],0],['Access Point vazifasi?', ['Wi-Fi ulanish','Print','Kabel yasash','IP nazorat'],0]
];

let currentUser = localStorage.getItem(STORAGE_CURRENT);
let activePage = 'home';
let activeLesson = null;
let testState = null;

function getUsers(){ try{return JSON.parse(localStorage.getItem(STORAGE_USERS)||'[]')}catch{return[]} }
function saveUsers(users){ localStorage.setItem(STORAGE_USERS,JSON.stringify(users)); }
function getProgress(){ if(!currentUser)return null; try{return JSON.parse(localStorage.getItem('tb_progress_'+currentUser))||createProgress()}catch{return createProgress()} }
function createProgress(){ return {completedTopics:[],completedModules:[],moduleResults:{},finalResult:null,certificate:null}; }
function saveProgress(p){ if(currentUser)localStorage.setItem('tb_progress_'+currentUser,JSON.stringify(p)); }
function getUser(){ return getUsers().find(u=>u.email===currentUser); }
function logout(){ localStorage.removeItem(STORAGE_CURRENT); currentUser=null; activePage='home'; renderAuth(); render(); }

const app=document.getElementById('app');
function esc(s){return String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))}
function toast(text){const el=document.getElementById('toast');el.textContent=text;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2600)}

function renderAuth(){
 const actions=document.getElementById('authActions');
 const dash=document.getElementById('dashboardNav');
 if(currentUser){const u=getUser();actions.innerHTML=`<button class="btn btn-ghost" id="profileBtn">${esc(u.firstName)}</button><button class="btn btn-primary" id="logoutBtn">Chiqish</button>`;dash.classList.remove('hidden');document.getElementById('profileBtn').onclick=()=>navigate('dashboard');document.getElementById('logoutBtn').onclick=logout}
 else{actions.innerHTML='<button class="btn btn-ghost" id="loginBtn">Kirish</button><button class="btn btn-primary" id="registerBtn">Ro‘yxatdan o‘tish</button>';dash.classList.add('hidden');document.getElementById('loginBtn').onclick=()=>openAuth('login');document.getElementById('registerBtn').onclick=()=>openAuth('register')}
}

function navigate(page){activePage=page;activeLesson=null;testState=null;document.querySelectorAll('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.page===page));window.scrollTo({top:0,behavior:'smooth'});render()}
function render(){ if(activePage==='home')renderHome(); else if(activePage==='course')renderCourse(); else if(activePage==='smart')renderSmartCenter(); else if(activePage==='dashboard')renderDashboard(); }

function renderHome(){
 app.innerHTML=`<section class="hero"><div class="container hero-inner"><div class="hero-copy"><div class="eyebrow">Onlayn ta’lim platformasi</div><h1>Kompyuter tarmoqlarini <span>noldan o‘rganing</span></h1><p>Kompyuter tarmoqlari, IP manzil, xavfsizlik va internet texnologiyalarini o‘zbek tilida, amaliy va tushunarli tarzda o‘zlashtiring.</p><div class="hero-actions"><button class="btn btn-primary" id="startCourse">Kursni boshlash</button><button class="btn btn-outline" id="viewModules">Modullarni ko‘rish</button></div></div><div class="hero-visual"><div class="network-card"><div class="network-head"><strong>Tarmoq umumiy ko‘rinishi</strong><span class="status-dot"></span></div><div class="nodes"><div class="node">PC</div><div class="node center">SW</div><div class="node">PC</div></div><div class="network-foot"><span></span></div></div></div></div></section>
 <section class="stats-strip"><div class="container stats-inner"><div class="stat"><strong>5</strong><span>Asosiy modul</span></div><div class="stat"><strong>15</strong><span>Interaktiv mavzu</span></div><div class="stat"><strong>75</strong><span>Test savoli</span></div><div class="stat"><strong>100%</strong><span>Onlayn va bepul</span></div></div></section>
 <section class="section"><div class="container"><div class="section-head"><div><div class="eyebrow">O‘quv yo‘nalishi</div><h2>Kurs modullari</h2></div><p>Birinchi mavzudan oxirgi sertifikatgacha</p></div>${moduleCards(false)}</div></section>`;
 document.getElementById('startCourse').onclick=()=>requireAuth(()=>navigate('course')); document.getElementById('viewModules').onclick=()=>document.querySelector('.section').scrollIntoView({behavior:'smooth'});
}

function moduleCards(full=false){
 const p=getProgress();
 return `<div class="module-grid">${modules.map((m,i)=>{const done=p?m.topics.filter(t=>p.completedTopics.includes(topicId(m.id,m.topics.indexOf(t)))).length:0;const pct=Math.round(done/m.topics.length*100);const unlocked=isModuleUnlocked(i);return `<div class="module-card ${!unlocked?'locked':''}"><div class="module-number">${i+1}</div><h3>${m.title}</h3><div class="module-meta"><span>${m.topics.length} mavzu</span><span>${unlocked?'Ochilgan':'Yopiq'}</span></div><div class="progress-track"><span style="width:${pct}%"></span></div>${full?`<button class="btn ${unlocked?'btn-outline':'btn-ghost'} btn-full" style="margin-top:16px" ${unlocked?'':'disabled'} data-open-module="${i}">${unlocked?'Modulni ochish':'Avvalgi modulni tugating'}</button>`:''}</div>`}).join('')}</div>`;
}

function topicId(mi,ti){return `${mi}-${ti}`}
function isModuleUnlocked(mi){ if(!currentUser)return mi===0; const p=getProgress(); if(mi===0)return true; return p.completedModules.includes(mi-1); }
function isTopicUnlocked(mi,ti){ const p=getProgress(); if(!isModuleUnlocked(mi))return false; if(mi>0&&!p.completedModules.includes(mi-1))return false; if(ti===0)return true; return p.completedTopics.includes(topicId(mi,ti-1)); }

function requireAuth(fn){if(!currentUser){openAuth('register');return}fn()}
function renderCourse(){
 if(!currentUser){requireAuth(()=>renderCourse());return}
 app.innerHTML=`<div class="container course-layout"><aside class="sidebar"><h3>O‘quv modullari</h3>${modules.map((m,i)=>`<button class="course-item ${activeLesson&&activeLesson.mi===i?'active':''} ${isModuleUnlocked(i)?'':'locked'}" data-module="${i}" ${isModuleUnlocked(i)?'':'disabled'}>${i+1}. ${m.title}<span class="lock">${isModuleUnlocked(i)?'›':'🔒'}</span></button>`).join('')}<button class="course-item" id="finalTestSide">Final test ${getProgress().completedModules.length===5?'›':'🔒'}</button></aside><div class="course-content" id="courseContent"></div></div>`;
 document.querySelectorAll('[data-module]').forEach(b=>b.onclick=()=>openModule(Number(b.dataset.module)));
 document.getElementById('finalTestSide').onclick=()=>{if(getProgress().completedModules.length===5)openFinalTest();else toast('Avval barcha 5 modulni tugating')};
 if(activeLesson)openLesson(activeLesson.mi,activeLesson.ti);else openModule(0);
}

function openModule(mi){
 if(!isModuleUnlocked(mi)){toast('Bu modul hali yopiq');return}
 const m=modules[mi],p=getProgress();
 let html=`<div class="lesson-header"><div><div class="eyebrow">${mi+1}-MODUL</div><h1>${m.title}</h1></div></div><div class="lesson-body"><div class="lesson-section"><h3>Mavzular ketma-ketligi</h3>${m.topics.map((t,i)=>{const done=p.completedTopics.includes(topicId(mi,i));const unlocked=isTopicUnlocked(mi,i);return `<button class="course-item ${done?'':''}" data-topic="${i}" ${unlocked?'':'disabled'} style="border:1px solid var(--border);margin:6px 0">${i+1}. ${t.title}<span class="lock">${done?'✓':unlocked?'›':'🔒'}</span></button>`}).join('')}</div><div class="lesson-actions"><button class="btn btn-primary" id="openModuleTest" ${m.topics.every((t,i)=>p.completedTopics.includes(topicId(mi,i)))?'':'disabled'}>Modul testini boshlash</button></div></div>`;
 document.getElementById('courseContent').innerHTML=html;
 document.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>openLesson(mi,Number(b.dataset.topic)));
 document.getElementById('openModuleTest').onclick=()=>openModuleTest(mi);
}

function openLesson(mi,ti){
 if(!isTopicUnlocked(mi,ti)){toast('Avvalgi mavzuni tugatib chiqing');return}
 activeLesson={mi,ti};const t=modules[mi].topics[ti],p=getProgress(),done=p.completedTopics.includes(topicId(mi,ti));
 const query=encodeURIComponent(t.video+' o‘zbek tilida');
 document.querySelectorAll('[data-module]').forEach(b=>b.classList.toggle('active',Number(b.dataset.module)==mi));
 document.getElementById('courseContent').innerHTML=`<div class="lesson-header"><div><div class="eyebrow">${mi+1}-MODUL · MAVZU ${ti+1}</div><h1>${t.title}</h1></div><span class="badge ${done?'good':''}">${done?'Tugatilgan':'O‘qish kerak'}</span></div><div class="lesson-body"><div class="lesson-section"><h3>Nazariya</h3><p>${t.theory}</p></div><div class="lesson-section"><h3>MUHIM ATamalar</h3><div class="terms">${t.terms.map(v=>`<div class="term"><strong>${v[0]}</strong>${v[1]}</div>`).join('')}</div></div><div class="lesson-section"><h3>Misol</h3><div class="example">${t.example}</div></div><div class="lesson-section"><h3>Video dars</h3><div class="video-box"><iframe src="https://www.youtube.com/embed?listType=search&list=${query}" title="${esc(t.video)}" allowfullscreen></iframe></div><p class="muted"><a href="https://www.youtube.com/results?search_query=${query}" target="_blank">YouTube’da videoni ochish</a></p></div><div class="lesson-actions"><button class="btn ${done?'btn-success':'btn-primary'}" id="completeLesson">${done?'✓ Mavzu tugatilgan':'Mavzuni tugatdim'}</button></div></div>`;
 document.getElementById('completeLesson').onclick=()=>completeLesson(mi,ti);
}

function completeLesson(mi,ti){
 const p=getProgress(),id=topicId(mi,ti);if(!p.completedTopics.includes(id))p.completedTopics.push(id);saveProgress(p);toast('Mavzu tugatildi! Keyingi mavzu ochildi.');openLesson(mi,ti);
 if(ti<modules[mi].topics.length-1)setTimeout(()=>openLesson(mi,ti+1),500);
}

function openModuleTest(mi){
 if(!modules[mi].topics.every((t,i)=>getProgress().completedTopics.includes(topicId(mi,i)))){toast('Avval barcha mavzularni tugating');return}
 testState={type:'module',mi,answers:Array(moduleQuestions[mi].length).fill(null)};renderTest();
}

function renderTest(){
 const isModule=testState.type==='module'; const mi=testState.mi; const qs=isModule?moduleQuestions[mi]:finalQuestions;
 const title=isModule?`${mi+1}-modul testi`:'Yakuniy test';
 document.getElementById('courseContent').innerHTML=`<div class="test-card"><div class="test-head"><div class="eyebrow">Bilimni tekshirish</div><h2>${title}</h2></div><div class="test-progress"><span id="testProgress" style="width:0%"></span></div><div class="question-list">${qs.map((q,i)=>`<div class="question"><h3>${i+1}. ${esc(q[0])}</h3><div class="answers">${q[1].map((a,j)=>`<button class="answer ${testState.answers[i]==j?'selected':''}" data-q="${i}" data-a="${j}">${esc(a)}</button>`).join('')}</div></div>`).join('')}</div><div class="test-footer"><button class="btn btn-primary" id="submitTest">Natijani ko‘rsatish</button></div></div>`;
 document.querySelectorAll('.answer').forEach(b=>b.onclick=()=>{testState.answers[Number(b.dataset.q)]=Number(b.dataset.a);renderTest()});
 document.getElementById('submitTest').onclick=submitTest;
 updateTestProgress(qs.length);
}
function updateTestProgress(total){const count=testState.answers.filter(v=>v!==null).length;const el=document.getElementById('testProgress');if(el)el.style.width=(count/total*100)+'%' }

function submitTest(){
 const isModule=testState.type==='module',mi=testState.mi,qs=isModule?moduleQuestions[mi]:finalQuestions;
 if(testState.answers.includes(null)){toast('Iltimos, barcha savollarga javob bering');return}
 let correct=0;qs.forEach((q,i)=>{if(testState.answers[i]==q[2])correct++});
 const incorrect=qs.length-correct;const points=isModule?correct*10:correct*4;const passed=points>=80;
 const p=getProgress();
 if(isModule){p.moduleResults[mi]={correct,incorrect,points,passed,date:new Date().toLocaleDateString('uz-UZ')};if(passed&&!p.completedModules.includes(mi))p.completedModules.push(mi)}
 else{p.finalResult={correct,incorrect,points,passed,date:new Date().toLocaleDateString('uz-UZ')};if(passed&&!p.certificate)p.certificate=createCertificate(p.finalResult.points)}
 saveProgress(p);renderResult(correct,incorrect,points,passed,isModule,mi);
}

function renderResult(correct,incorrect,points,passed,isModule,mi){
 document.getElementById('courseContent').innerHTML=`<div class="test-card"><div class="result-box"><div class="eyebrow">Test natijasi</div><div class="result-score"><div><strong>${points}</strong><span>ball</span></div></div><h2 class="${passed?'result-pass':'result-fail'}">${passed?'O‘tdingiz!':'O‘ta olmadingiz'}</h2><p>${passed?'Natija o‘tish chegarasidan yuqori':'O‘tish uchun kamida 80 ball kerak'}</p><div class="result-grid"><div class="result-stat"><strong>${correct}</strong><span>To‘g‘ri javob</span></div><div class="result-stat"><strong>${incorrect}</strong><span>Noto‘g‘ri javob</span></div><div class="result-stat"><strong>${points}/${isModule?100:100}</strong><span>Umumiy ball</span></div></div><div style="display:flex;justify-content:center;gap:10px"><button class="btn btn-outline" id="retryTest">Qayta topshirish</button>${passed&&isModule&&mi<4?`<button class="btn btn-primary" id="nextModule">Keyingi modulni ochish</button>`:''}${passed&&!isModule?'<button class="btn btn-primary" id="goCertificate">Sertifikatni ko‘rish</button>':''}</div></div></div>`;
 document.getElementById('retryTest').onclick=()=>isModule?openModuleTest(mi):openFinalTest();
 const next=document.getElementById('nextModule');if(next)next.onclick=()=>{navigate('course');setTimeout(()=>openModule(mi+1),50)};
 const cert=document.getElementById('goCertificate');if(cert)cert.onclick=()=>navigate('dashboard');
}

function openFinalTest(){if(getProgress().completedModules.length<5){toast('Avval barcha modullarni tugating');return}testState={type:'final',mi:null,answers:Array(finalQuestions.length).fill(null)};renderTest()}

function createCertificate(score){const u=getUser();return {number:'TB-'+Date.now().toString().slice(-8),name:u.firstName+' '+u.lastName,date:new Date().toLocaleDateString('uz-UZ'),score}}

function renderDashboard(){
 if(!currentUser){requireAuth(()=>navigate('dashboard'));return}
 const u=getUser(),p=getProgress();const completedTopics=p.completedTopics.length;const percent=Math.round(((p.completedTopics.length/15)*.8+(p.completedModules.length/5)*.2)*100);const next=findNextTopic(p);
 app.innerHTML=`<section class="dashboard-head"><div class="container"><div class="profile-row"><div class="avatar">${esc(u.firstName[0])}${esc(u.lastName[0])}</div><div><div class="eyebrow">Shaxsiy kabinet</div><h2 style="margin:6px 0 0">${esc(u.firstName)} ${esc(u.lastName)}</h2></div></div></div></section><div class="container dashboard-grid"><div><div class="card"><h3>Kursni o‘zlashtirish</h3><div style="display:flex;justify-content:space-between;margin-bottom:8px"><span>Umumiy progress</span><strong>${percent}%</strong></div><div class="dashboard-progress"><span style="width:${percent}%"></span></div></div><div class="card" style="margin-top:18px"><h3>O‘quv holati</h3><div class="info-list"><div class="info-row"><span>Tugatilgan mavzular</span><strong>${completedTopics}/15</strong></div><div class="info-row"><span>Tugatilgan modullar</span><strong>${p.completedModules.length}/5</strong></div><div class="info-row"><span>Keyingi mavzu</span><strong>${next||'Hammasi tugatilgan'}</strong></div></div></div><div class="card" style="margin-top:18px"><h3>Test natijalari</h3>${Object.keys(p.moduleResults).length?Object.entries(p.moduleResults).map(([mi,r])=>`<div class="info-row"><span>${Number(mi)+1}-modul testi</span><strong class="${r.passed?'result-pass':'result-fail'}">${r.points} ball — ${r.passed?'O‘tdi':'O‘tmadi'}</strong></div>`).join(''):'<p class="muted">Hali test topshirilmagan</p>'}${p.finalResult?`<div class="info-row"><span>Yakuniy test</span><strong class="${p.finalResult.passed?'result-pass':'result-fail'}">${p.finalResult.points} ball — ${p.finalResult.passed?'O‘tdi':'O‘tmadi'}</strong></div>`:''}</div></div><div><div class="card"><h3>Sertifikat holati</h3>${p.certificate?`<div style="text-align:center"><div style="font-size:38px">🏆</div><span class="badge good">Sertifikat tayyor</span><p>${esc(p.certificate.number)}</p><button class="btn btn-primary btn-full" id="downloadCert">PDF yuklab olish</button></div>`:`<p class="muted">Yakuniy testdan 80 ball va undan yuqori olgandan keyin sertifikat beriladi.</p><span class="badge bad">Hali tayyor emas</span>`}</div></div></div>`;
 const cert=document.getElementById('downloadCert');if(cert)cert.onclick=downloadCertificate;
}

function findNextTopic(p){for(let mi=0;mi<modules.length;mi++){if(!isModuleUnlocked(mi))return modules[mi].title+' moduli';for(let ti=0;ti<modules[mi].topics.length;ti++){if(!p.completedTopics.includes(topicId(mi,ti))){if(isTopicUnlocked(mi,ti))return modules[mi].topics[ti].title;}}}return p.completedModules.length===5?'Yakuniy test':'Barcha mavzular tugatildi'}

function downloadCertificate(){
 const p=getProgress();if(!p.certificate){toast('Sertifikat hali tayyor emas');return}
 const c=p.certificate,{jsPDF}=window.jspdf;const doc=new jsPDF({orientation:'landscape',unit:'mm',format:'a4'});
 doc.setFillColor(248,251,255);doc.rect(0,0,297,210,'F');doc.setDrawColor(11,99,206);doc.setLineWidth(3);doc.roundedRect(12,12,273,186,5,5,'S');doc.setDrawColor(180,205,238);doc.setLineWidth(.8);doc.roundedRect(18,18,261,174,3,3,'S');
 doc.setTextColor(11,99,206);doc.setFont('helvetica','bold');doc.setFontSize(15);doc.text('TARMOQ BILIMLARI',148.5,37,{align:'center'});doc.setTextColor(23,32,51);doc.setFontSize(30);doc.text('SERTIFIKAT',148.5,58,{align:'center'});doc.setFont('helvetica','normal');doc.setFontSize(12);doc.setTextColor(90,100,115);doc.text('Ushbu sertifikat quyidagi o‘quvchiga berildi:',148.5,76,{align:'center'});
 doc.setTextColor(23,32,51);doc.setFont('helvetica','bold');doc.setFontSize(24);doc.text(c.name,148.5,95,{align:'center'});doc.setFont('helvetica','normal');doc.setFontSize(13);doc.text('“Kompyuter tarmoqlari” kursini muvaffaqiyatli tugatgani uchun',148.5,113,{align:'center'});doc.setTextColor(11,99,206);doc.setFont('helvetica','bold');doc.setFontSize(16);doc.text(`Yakuniy imtihon natijasi: ${c.score}/100`,148.5,130,{align:'center'});
 doc.setTextColor(90,100,115);doc.setFont('helvetica','normal');doc.setFontSize(11);doc.text(`Sana: ${c.date}`,38,169);doc.text(`Sertifikat raqami: ${c.number}`,259,169,{align:'right'});doc.save(`Sertifikat_${c.name.replace(/\s+/g,'_')}.pdf`);
}

const authModal=document.getElementById('authModal');
function openAuth(tab='login'){authModal.classList.remove('hidden');setAuthTab(tab);document.getElementById('formMessage').textContent=''}
function setAuthTab(tab){document.querySelectorAll('.modal-tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));document.getElementById('loginForm').classList.toggle('hidden',tab!=='login');document.getElementById('registerForm').classList.toggle('hidden',tab!=='register')}
document.getElementById('closeModal').onclick=()=>authModal.classList.add('hidden');authModal.onclick=e=>{if(e.target===authModal)authModal.classList.add('hidden')};document.querySelectorAll('.modal-tab').forEach(b=>b.onclick=()=>setAuthTab(b.dataset.tab));
document.getElementById('loginForm').onsubmit=e=>{e.preventDefault();const email=document.getElementById('loginEmail').value.trim().toLowerCase(),password=document.getElementById('loginPassword').value;const u=getUsers().find(x=>x.email===email&&x.password===password);if(!u){document.getElementById('formMessage').textContent='Email yoki parol noto‘g‘ri';return}currentUser=email;localStorage.setItem(STORAGE_CURRENT,email);authModal.classList.add('hidden');renderAuth();navigate('dashboard');toast('Xush kelibsiz!')};
document.getElementById('registerForm').onsubmit=e=>{e.preventDefault();const firstName=document.getElementById('firstName').value.trim(),lastName=document.getElementById('lastName').value.trim(),email=document.getElementById('registerEmail').value.trim().toLowerCase(),password=document.getElementById('registerPassword').value;if(!firstName||!lastName){document.getElementById('formMessage').textContent='Ism va familiyani kiriting';return}const users=getUsers();if(users.some(u=>u.email===email)){document.getElementById('formMessage').textContent='Bu elektron pochta ro‘yxatdan o‘tgan';return}users.push({firstName,lastName,email,password});saveUsers(users);currentUser=email;if(!localStorage.getItem('tb_progress_'+email))saveProgress(createProgress());localStorage.setItem(STORAGE_CURRENT,email);authModal.classList.add('hidden');renderAuth();navigate('course');toast('Ro‘yxatdan o‘tish muvaffaqiyatli')};

document.getElementById('brandBtn').onclick=()=>navigate('home');document.querySelectorAll('.nav-link').forEach(b=>b.onclick=()=>{if(b.dataset.page==='dashboard'||b.dataset.page==='course')requireAuth(()=>navigate(b.dataset.page));else navigate(b.dataset.page)});document.getElementById('menuBtn').onclick=()=>document.getElementById('navLinks').classList.toggle('open');
renderAuth();render();

// SMART ta'lim markazi
const smartVideoQuestions = [
  ['LAN nimani anglatadi?', 'Lokal hudud tarmog‘i', 'Global tarmoq', 'Kabel turi'],
  ['Router vazifasi?', 'IP bo‘yicha yo‘naltirish', 'Yorug‘lik uzatish', 'Rasm formatlash'],
  ['DNS vazifasi?', 'Domen nomini IP ga aylantirish', 'Parol ishlab chiqarish', 'Kabel kesish'],
  ['Wi-Fi qaysi ulanish turi?', 'Simsiz', 'Optik', 'Magistral']
];

const smartQuiz = [
  ['IPv4 necha bitli?', ['32','64','128','16'],0],
  ['DHCP nima beradi?', ['Avtomatik IP','Printer','Router nomi','DNS domeni'],0],
  ['Switch MAC yoki IP bilan ishlaydi?', ['MAC','IP','DNS','ARP faqat'],0],
  ['Firewall vazifasi?', ['Trafikni nazorat','Diska yozish','Ovoz yozish','CPU sovutish'],0],
  ['WAN nimani qamrab oladi?', ['Keng hudud','Bitta xona','Faqat printer','Faqat LAN'],0],
  ['Phishing nima?', ['Firibgar xabar','Xavfsiz kod','Server turi','Optik kabel'],0],
  ['ping nimani tekshiradi?', ['Bog‘lanish','Ekran rangini','Parol uzunligini','Qattiq disk'],0],
  ['IPv6 ajratgichi?', ['Kolon','Nuqta','Probel','Nuqtali vergul'],0],
  ['MFA nimani kuchaytiradi?', ['Autentifikatsiyani','Chiqindi hajmini','Wi-Fi rangini','Kabellar sonini'],0],
  ['Access Point nima beradi?', ['Wi-Fi ulanish','Elektr quvvat','Printer siyohi','IP serveri'],0]
];

const smartTools = [
  ['Interaktiv video','Edpuzzle','Interaktiv savollar, izoh, o‘quvchini kuzatish','Cheklanmagan talaba uchun kampus/reklama imkoniyati','Qo‘shish, ishtirok, javoblarni kuzatish','Muhokama va tushunishni tekshirish','Video darslarga mos'],
  ['Interaktiv video','H5P','Video ichida quiz, drag-drop, xulosa','Bepul ochiq manba (hosting alohida)','Choralar, avtomatik tahlil','Faollik va bilimni tekshirish','Modulga ko‘chirilishi oson'],
  ['O‘yinlashtirish','Zukkoo.uz','Onlayn viktorina va musobaqa','O‘zbek tilida bepul variantlar mavjud','Ishtirok va motivatsiya','Darhol teskari aloqa','O‘zbek auditoriyasiga mos'],
  ['O‘yinlashtirish','Kahoot','Tim/individual viktorina, pin-kod','Bepul asosiy tarif, limitlar bor','Zengillik, o‘yin elementlari','Eng yaxshi moslashuvchanlik','Viktorinaga mos'],
  ['O‘yinlashtirish','Wordwall','Jumboq, moslashtirish, so‘zlar','Cheklangan bepul shablonlar','Tez takrorlash','Mashq va interaktivlik','Modul uchun qulay'],
  ['Virtual laboratoriya','PhET','Ilmiy simulyatsiyalar','Bepul','Tajriba va mustaqil o‘rganish','Discovery bilan mos','Tarmoq mavzusiga qisman mos'],
  ['Virtual laboratoriya','Cisco Packet Tracer','Real tarmoq qurish va diagnostika','Cisco kursda bepul akkaunt bilan','Kontekst, amaliylik','Tarmoq moduli uchun eng mos','Bu mavzuga to‘g‘ridan-to‘g‘ri mos'],
  ['Virtual laboratoriya','Tinkercad','Sxema/sensori simulyatsiya','Bepul asosiy hisob','Loyihaviy yondashuv','Avtonomlik','Hardware bo‘limiga mos'],
  ['3D/virtual muhit','CoSpaces Edu','VR sahna, 3D loyihalar','Bepul asosiy tarif','Kengaytirilgan tajriba','Qiziqish va ijodkorlik','Demo muhitga mos'],
  ['3D/virtual muhit','Sketchfab','3D qurilmalarni ko‘rish','Ochiq model va cheklangan yuklash','Vizual tasvirlash','Haqiqiy qurilmani idrok qilish','Router/model ko‘rishga mos'],
  ['Hamkorlik doskasi','Miro','Hamkorlikda sxema va brainstorm','Bepul cheklangan doska','Hamkorlik va ta’lim faoliyati','Jamoaviy fikrlash','Loyiha taqdimotiga mos'],
  ['Hamkorlik doskasi','Padlet','Devor, fikr, havola va video','Bepul asosiy paket','Hamkorlik va mulohaza','Refleksiya','Darsxona natijasi uchun mos']
];

function renderSmartCenter(){
  app.innerHTML=`<section class="smart-hero"><div class="container smart-hero-inner"><div><div class="eyebrow">SMART ta’lim markazi</div><h1>Raqamli vositalar bilan <span>interaktiv o‘qitish</span></h1><p>Multimedia, AI-asistent, o‘yinlashtirish, virtual laboratoriya, baholash va yakuniy portfolio bir platformada.</p></div><div class="smart-hero-card"><span>SMART natija</span><strong id="smartCompletion">0%</strong><div class="smart-ring"><i></i></div></div></div></section>
  <main class="container smart-page">
    <nav class="smart-tabs" id="smartTabs"><button class="active" data-smart="tools">Vositalar va multimedia</button><button data-smart="experiment">Baholash va tajriba</button><button data-smart="portfolio">Mahsulot va portfolio</button></nav>

    <section class="smart-panel" data-panel="tools">
      <div class="smart-section-head"><div><div class="eyebrow">1-qism</div><h2>Vositalar sharhi</h2></div><button class="btn btn-outline" id="printSmart">PDF hisobotga tayyorlash</button></div>
      <div class="table-wrap"><table class="smart-table"><thead><tr><th>Toifa</th><th>Vosita</th><th>Imkoniyatlar</th><th>Bepul tarif</th><th>SMART hissasi</th><th>Modulga moslik</th></tr></thead><tbody>${smartTools.map(r=>`<tr><td>${r[0]}</td><td><strong>${r[1]}</strong></td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td></tr>`).join('')}</tbody></table></div>

      <div class="smart-grid">
        <article class="smart-card"><div class="card-tag">Interaktiv video</div><h3>4 savolli video-topshiriq</h3><p>Har bir savolni tanlang va natijani tekshiring.</p><div id="smartVideoList">${smartVideoQuestions.map((q,i)=>`<div class="mini-quiz"><strong>${i+1}. ${q[0]}</strong>${[q[1],q[2],q[3]].map((a,j)=>`<button class="mini-answer" data-video-q="${i}" data-video-a="${j}">${a}</button>`).join('')}</div>`).join('')}</div><button class="btn btn-primary btn-full" id="checkVideo">Natijani tekshirish</button><div class="smart-result" id="videoResult"></div></article>
        <article class="smart-card"><div class="card-tag game">O‘yin-viktorina</div><h3>10 savolli SMART Challenge</h3><p>Ballar yig‘ing va darajangizni bilib oling.</p><div id="smartQuizList">${smartQuiz.map((q,i)=>`<div class="mini-quiz"><strong>${i+1}. ${q[0]}</strong>${q[1].map((a,j)=>`<button class="mini-answer quiz-answer" data-quiz-q="${i}" data-quiz-a="${j}">${a}</button>`).join('')}</div>`).join('')}</div><button class="btn btn-primary btn-full" id="checkQuiz">Natijani hisoblash</button><div class="smart-result" id="quizResult"></div></article>
      </div>

      <article class="lab-card"><div><div class="card-tag lab">Virtual laboratoriya</div><h3>Tarmoq qurish: Packet Tracer bo‘yicha topshiriq</h3><ol><li>3 ta kompyuter, 1 ta switch va 1 ta router qo‘ying.</li><li>PC va switch ulangan IP-manzillarni <code>192.168.10.0/24</code> tarmog‘ida bering.</li><li>Router <code>192.168.10.1</code> gateway sifatida sozlang.</li><li>Terminalda <code>ping 192.168.10.1</code> va <code>ping 192.168.10.2</code> bajarib natijani yozing.</li></ol></div><div class="lab-work"><h4>Jonli IP tekshiruvi</h4><label>IP manzil <input id="labIp" value="192.168.10.15" placeholder="192.168.10.15"></label><label>Tarmoq prefiksi <input id="labPrefix" type="number" min="1" max="30" value="24"></label><button class="btn btn-primary" id="checkSubnet">Tarmoqni hisoblash</button><div class="lab-result" id="labResult">Natija shu yerda ko‘rinadi.</div><p class="lab-rubric"><strong>Baholash:</strong> 40% to‘g‘ri ulanish · 30% ping natijasi · 30% yozma xulosa.</p></div></article>
    </section>

    <section class="smart-panel hidden" data-panel="experiment">
      <div class="smart-section-head"><div><div class="eyebrow">2-qism</div><h2>Samaradorlikni baholash</h2></div></div>
      <div class="table-wrap"><table class="smart-table"><thead><tr><th>Kirkpatrick darajasi</th><th>Baholash savoli</th><th>Vosita</th><th>Ko‘rsatkich</th><th>Yig‘ish vaqti</th></tr></thead><tbody><tr><td>1. Reaksiya</td><td>Mazmun, qulaylik va motivatsiyani baholang</td><td>5 balli so‘rovnoma</td><td>O‘rtacha baho; qoniqish %</td><td>Darsdan keyin</td></tr><tr><td>2. O‘rganish</td><td>Bilim darajasi oshdimi?</td><td>10–15 savolli oldin/keyin test</td><td>Ball farqi; $g$ koeffitsienti</td><td>Darsdan oldin/keyin</td></tr><tr><td>3. Xulq-atvor</td><td>O‘quvchi vositani amaliy qo‘llaydimi?</td><td>Laboratoriya kuzatuvi/portfolio</td><td>Topshiriq bajarish %; mustaqillik</td><td>1–2 hafta</td></tr><tr><td>4. Natija</td><td>Ma’lumot tarmoqlarini samarali qo‘llaydimi?</td><td>Keyingi loyihaning bahosi</td><td>Yakuniy loyiha balli; xato kamayishi</td><td>Kurs yakunida</td></tr></tbody></table></div>

      <article class="experiment-card"><div class="experiment-head"><div><h3>Pedagogik tajriba</h3><p>Har bir ishtirokchi uchun 10–15 savolli bir xil test oldin/keyin o‘tkaziladi. Maksimal ball: 15.</p></div><button class="btn btn-outline" id="exportExperiment">CSV yuklab olish</button></div><div class="table-wrap"><table class="experiment-table"><thead><tr><th>Ishtirokchi</th><th>Oldingi ball</th><th>Keyingi ball</th><th>Oraliq $g$</th><th>Daraja</th></tr></thead><tbody id="experimentRows"></tbody><tfoot><tr><td><strong>O‘rtacha</strong></td><td id="preAvg">—</td><td id="postAvg">—</td><td id="gAvg">—</td><td id="gLevel">—</td></tr></tfoot></table></div><div class="chart-box"><h4>Oldin/keyin ballar diagrammasi</h4><div class="bar-chart" id="growthChart"></div></div><div class="interpretation" id="experimentInterpretation">Tajribani boshlash uchun oldingi va keyingi ballarni kiriting.</div></article>

      <article class="audit-card"><h3>SMART audit va foydalanish ko‘rsatkichlari</h3><div class="audit-grid"><div><strong id="auditActive">—</strong><span>Faol ishtirokchi</span></div><div><strong id="auditComplete">—</strong><span>Laboratoriya bajarish</span></div><div><strong id="auditGrowth">—</strong><span>O‘rtacha norm. o‘sish</span></div><div><strong>2+1</strong><span>AI/chat vosita</span></div></div></article>
    </section>

    <section class="smart-panel hidden" data-panel="portfolio">
      <div class="smart-section-head"><div><div class="eyebrow">3-qism</div><h2>Mahsulot pasporti va portfolio</h2></div><button class="btn btn-primary" id="downloadReport">Bitta PDF hisobot</button></div>
      <article class="passport"><div class="passport-top"><div class="passport-logo">TB</div><div><span>RAQAMLI TA’LIM MAHSULOTI PASPORTI</span><h3>TARMOQ BILIMLARI</h3></div></div><div class="passport-grid"><div><b>Maqsad</b><p>Kompyuter tarmoqlarini zamonaviy multimedia va interaktiv vositalar bilan o‘rgatish.</p></div><div><b>Maqsadli auditoriya</b><p>Akt sohasida kasb ta’limi talabalari va texnik kollej o‘quvchilari.</p></div><div><b>Tarkibiy qismlar</b><p>5 modul, 15 mavzu, testlar, sertifikat, AI-asistent, SMART markaz, virtual laboratoriya.</p></div><div><b>Texnologiyalar</b><p>HTML, CSS, JavaScript, LocalStorage, jsPDF; ochiq havolalar va API/scrpt-agent interfeysi.</p></div><div><b>Amalga oshirilgan SMART tamoyillar</b><p>Individualizatsiya, raqamli ko‘rsatkichlar, o‘yinga asoslangan motivatsiya, real amaliy ish, teskari aloqa.</p></div><div><b>Muallif</b><p>611-23 KT guruhi talabasi</p></div></div></article>

      <div class="portfolio-grid"><a class="portfolio-link" href="#" id="portfolioCourse"><span>01</span><div><strong>LMS moduli</strong><small>O‘quv kursi va testlar</small></div></a><a class="portfolio-link" href="#" id="portfolioExperiment"><span>02</span><div><strong>Tajriba natijalari</strong><small>Oldin/keyin test va diagramma</small></div></a><a class="portfolio-link" href="https://forms.google.com" target="_blank"><span>03</span><div><strong>So‘rovnoma</strong><small>Google Forms uchun ochiq havola</small></div></a><a class="portfolio-link" href="https://docs.google.com/spreadsheets" target="_blank"><span>04</span><div><strong>Natijalar jadvali</strong><small>Google Sheets</small></div></a><a class="portfolio-link" href="#" id="portfolioDemo"><span>05</span><div><strong>Demo-video</strong><small>Jonli demonstratsiya ssenariysi</small></div></a></div>

      <article class="demo-card"><h3>10–12 slaydli himoya tuzilmasi</h3><div class="slide-list"><span>1. Muammo va auditoriya</span><span>2. Mahsulot g‘oyasi</span><span>3. Tarkibiy komponentlar</span><span>4. SMART tamoyillar</span><span>5. AI-asistent va xavfsizlik</span><span>6. Interaktiv video</span><span>7. O‘yin-viktorina</span><span>8. Virtual laboratoriya</span><span>9. Kirkpatrick baholash</span><span>10. Tajriba natijalari</span><span>11. Demo va havolalar</span><span>12. Kelgusi reja</span></div></article>
    </section>
  </main>`;

  bindSmartCenter();
  initExperiment();
  updateSmartCompletion();
}

let smartVideoAnswers = [null,null,null,null];
let smartQuizAnswers = Array(10).fill(null);

function bindSmartCenter(){
  document.querySelectorAll('[data-smart]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-smart]').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('[data-panel]').forEach(p=>p.classList.toggle('hidden',p.dataset.panel!==b.dataset.smart))});
  document.querySelectorAll('[data-video-q]').forEach(b=>b.onclick=()=>{const q=Number(b.dataset.videoQ),a=Number(b.dataset.videoA);smartVideoAnswers[q]=a;document.querySelectorAll(`[data-video-q="${q}"]`).forEach(x=>x.classList.toggle('selected',x===b))});
  document.getElementById('checkVideo').onclick=()=>{const correct=smartVideoAnswers.filter((a,i)=>a===0).length;document.getElementById('videoResult').innerHTML=`<strong>${correct}/4</strong> to‘g‘ri javob`;localStorage.setItem('smart_video_result',correct);updateSmartCompletion()};
  document.querySelectorAll('[data-quiz-q]').forEach(b=>b.onclick=()=>{const q=Number(b.dataset.quizQ),a=Number(b.dataset.quizA);smartQuizAnswers[q]=a;document.querySelectorAll(`[data-quiz-q="${q}"]`).forEach(x=>x.classList.toggle('selected',x===b))});
  document.getElementById('checkQuiz').onclick=()=>{if(smartQuizAnswers.includes(null)){toast('Barcha savollarga javob bering');return}const correct=smartQuizAnswers.reduce((n,a,i)=>n+(a===smartQuiz[ i][2]?1:0),0);const level=correct>=8?'Yuqori':correct>=5?'O‘rta':'Pastga mos';document.getElementById('quizResult').innerHTML=`<strong>${correct*10}/100 ball</strong> · ${level} natija`;localStorage.setItem('smart_quiz_result',correct*10);updateSmartCompletion()};
  document.getElementById('checkSubnet').onclick=checkSubnet;
  document.getElementById('exportExperiment').onclick=exportExperiment;
  document.getElementById('downloadReport').onclick=downloadSmartReport;
  document.getElementById('printSmart').onclick=downloadSmartReport;
  document.getElementById('portfolioCourse').onclick=e=>{e.preventDefault();navigate('course')};
  document.getElementById('portfolioExperiment').onclick=e=>{e.preventDefault();navigate('smart');setTimeout(()=>document.querySelector('[data-smart="experiment"]').click(),50)};
  document.getElementById('portfolioDemo').onclick=e=>{e.preventDefault();toast('Demo-skenariy: 5 daqiqa — kirish, modul, test, AI, laboratoriya, natija')};
}

function checkSubnet(){const ip=document.getElementById('labIp').value.trim();const prefix=Number(document.getElementById('labPrefix').value);const parts=ip.split('.').map(Number);if(parts.length!==4||parts.some(n=>!Number.isInteger(n)||n<0||n>255)||prefix<1||prefix>30){document.getElementById('labResult').textContent='Xato: IP yoki prefiksni tekshiring.';return}const mask=[];let rem=prefix;for(let i=0;i<4;i++){const bits=Math.max(0,Math.min(8,rem));mask.push(256-Math.pow(2,8-bits));rem-=bits}const network=parts.map((p,i)=>p&mask[i]);const wildcard=mask.map(m=>255-m);const hosts=Math.pow(2,32-prefix)-2;const out=`Tarmoq: ${network.join('.')}/${prefix}<br>Wildcard: ${wildcard.join('.')}<br>Gateway namuna: ${network[0]+'.'+network[1]+'.'+network[2]+'.1'}<br>Xostlar soni: ${hosts}`;document.getElementById('labResult').innerHTML=out;localStorage.setItem('smart_lab_result','bajarildi');updateSmartCompletion()}

function initExperiment(){
  const saved=JSON.parse(localStorage.getItem('smart_experiment')||'null');
  const rows=saved&&saved.length?saved:[['Ishtirokchi 1','',''],['Ishtirokchi 2','',''],['Ishtirokchi 3','',''],['Ishtirokchi 4','',''],['Ishtirokchi 5','',''],['Ishtirokchi 6','','']];
  document.getElementById('experimentRows').innerHTML=rows.map((r,i)=>`<tr><td><input value="${esc(r[0])}" data-exp-name="${i}"></td><td><input type="number" min="0" max="15" value="${esc(r[1])}" data-exp-pre="${i}"></td><td><input type="number" min="0" max="15" value="${esc(r[2])}" data-exp-post="${i}"></td><td class="g-cell">—</td><td class="level-cell">—</td></tr>`).join('');
  document.querySelectorAll('[data-exp-name],[data-exp-pre],[data-exp-post]').forEach(el=>el.oninput=calculateExperiment);
  calculateExperiment();
}

function calculateExperiment(){const rows=[...document.querySelectorAll('#experimentRows tr')];let preVals=[],postVals=[],gVals=[];rows.forEach((tr,i)=>{const name=tr.querySelector('[data-exp-name]').value||`Ishtirokchi ${i+1}`;const pre=Number(tr.querySelector('[data-exp-pre]').value);const post=Number(tr.querySelector('[data-exp-post]').value);const valid=tr.querySelector('[data-exp-pre]').value!==''&&tr.querySelector('[data-exp-post]').value!==''&&pre>=0&&post>=0&&pre<=15&&post<=15;let g=null;if(valid){preVals.push(pre);postVals.push(post);g=pre<15?(post-pre)/(15-pre):0;if(post===pre&&pre===15)g=0;gVals.push(g)}tr.querySelector('.g-cell').textContent=g===null?'—':g.toFixed(2);const level=g===null?'—':g<.3?'Past':g<=.7?'O‘rta':'Yuqori';tr.querySelector('.level-cell').innerHTML=g===null?'—':`<span class="level-${level==='Yuqori'?'high':level==='O‘rta'?'mid':'low'}">${level}</span>`});const avg=a=>a.length?a.reduce((n,v)=>n+v,0)/a.length:null;const pre=avg(preVals),post=avg(postVals),g=avg(gVals);document.getElementById('preAvg').textContent=pre===null?'—':pre.toFixed(2);document.getElementById('postAvg').textContent=post===null?'—':post.toFixed(2);document.getElementById('gAvg').textContent=g===null?'—':g.toFixed(2);const level=g===null?'—':g<.3?'Past':g<=.7?'O‘rta':'Yuqori';document.getElementById('gLevel').textContent=level;if(g!==null){document.getElementById('experimentInterpretation').innerHTML=`Tajriba natijasi: o‘rtacha ball ${pre.toFixed(1)} dan ${post.toFixed(1)} gacha o‘zgardi. Normallashtirilgan o‘sish <strong>${g.toFixed(2)}</strong> — <strong>${level}</strong> daraja. ${level==='Yuqori'?'Modul samaradorligi yuqori.':level==='O‘rta'?'Modul o‘zlashtirishni yaxshi kuchaytiradi.':'Tushuncha va amaliy topshiriqlarni kuchaytirish kerak.'}`;document.getElementById('auditActive').textContent=preVals.length;document.getElementById('auditComplete').textContent=postVals.length?`${Math.round(postVals.filter(v=>v>=12).length/postVals.length*100)}%`:'—';document.getElementById('auditGrowth').textContent=g.toFixed(2)}else{document.getElementById('experimentInterpretation').textContent='Tajribani boshlash uchun oldingi va keyingi ballarni kiriting.'}renderGrowthChart(preVals,postVals);saveExperimentRows()}

function renderGrowthChart(pre,post){const chart=document.getElementById('growthChart');if(!chart)return;chart.innerHTML=pre.map((p,i)=>`<div class="chart-row"><span>${i+1}</span><div class="bars"><i class="bar-pre" style="height:${p/15*100}%" title="Oldin: ${p}"></i><i class="bar-post" style="height:${post[i]/15*100}%" title="Keyin: ${post[i]}"></i></div></div>`).join('')}

function saveExperimentRows(){const rows=[...document.querySelectorAll('#experimentRows tr')].map(tr=>[tr.querySelector('[data-exp-name]').value,tr.querySelector('[data-exp-pre]').value,tr.querySelector('[data-exp-post]').value]);localStorage.setItem('smart_experiment',JSON.stringify(rows));}

function exportExperiment(){saveExperimentRows();const rows=JSON.parse(localStorage.getItem('smart_experiment')||'[]');let csv='Ishtirokchi,Oldingi,Keyingi,Normallashtirilgan osish\n';rows.forEach((r,i)=>{const pre=Number(r[1]),post=Number(r[2]);const g=r[1]!==''&&r[2]!==''&&pre<15?(post-pre)/(15-pre):'';csv+=`"${r[0]||'Ishtirokchi '+(i+1)}",${r[1]},${r[2]},${g=== ''?'':g.toFixed(2)}\n`});const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='SMART-pedagogik-tajriba.csv';a.click();URL.revokeObjectURL(a.href)}

function updateSmartCompletion(){let done=0;if(localStorage.getItem('smart_video_result')!==null)done++;if(localStorage.getItem('smart_quiz_result')!==null)done++;if(localStorage.getItem('smart_lab_result')!==null)done++;if(localStorage.getItem('smart_experiment'))done++;const pct=Math.round(done/4*100);const el=document.getElementById('smartCompletion');if(el)el.textContent=pct+'%'}

function downloadSmartReport(){const {jsPDF}=window.jspdf;if(!jsPDF){toast('PDF kutubxonasi yuklanmagan');return}const doc=new jsPDF({unit:'mm',format:'a4'});doc.setFillColor(11,99,206);doc.rect(0,0,210,38,'F');doc.setTextColor(255,255,255);doc.setFont('helvetica','bold');doc.setFontSize(20);doc.text('SMART TA\u2019LIM — YAKUNIY HISOBOT',105,18,{align:'center'});doc.setFontSize(10);doc.text('Kompyuter tarmoqlari kursi · 611-23 KT',105,27,{align:'center'});doc.setTextColor(23,32,51);doc.setFont('helvetica','normal');doc.setFontSize(11);doc.text('1. Multimedia va interaktiv vositalar',14,37);doc.text('Multimedia tahlilida Edpuzzle, H5P, Zukkoo.uz, Kahoot, Wordwall, PhET, Cisco Packet Tracer, Tinkercad, CoSpaces Edu, Sketchfab, Miro va Padlet vositalari ko‘rib chiqildi.');doc.text('Interaktiv video: 4 savol. O‘yin-viktorina: 10 savol. Virtual laboratoriya: IP manzil va prefiks, gateway, ping va diagnostika amaliyoti.',14,54);
 doc.text('2. Kirkpatrick va pedagogik tajriba',14,79);doc.text('Kirkpatrick modelining 4 darajasi — reaksiya, o‘rganish, xulq-atvor va natija — reaksiya, oldin/keyin test, kuzatuv va loyiha ko‘rsatkichlari orqali baholanadi.');doc.text('Normallashtirilgan o‘sish formulasi: g = (keyingi - oldingi) / (maksimal - oldingi). g < 0.3 — past; 0.3–0.7 — o‘rta; g > 0.7 — yuqori.',14,96);
 doc.text('3. Mahsulot pasporti va himoya',14,111);doc.text('Mahsulot: “Tarmoq bilimlari” raqamli o‘quv platformasi. Tarkibi: 5 modul, 15 mavzu, testlar, sertifikat, AI-asistent, SMART multimedia markazi, virtual laboratoriya, hisobot va portfolio.');doc.text('Xavfsizlik: foydalanuvchi ma’lumotlari LocalStorage’da saqlanadi; demo AI maslahatchi sifatida ishlaydi, tibbiy/yashirin ma’lumotlar yuborilmasligi kerak.');doc.text('Xulosa: SMART vositalar o‘quvchilarning faolligi va o‘zlashtirishini mustaqil test va tajriba natijalari bilan baholash imkonini beradi.',14,128);
 doc.save('SMART-talim-yakuniy-hisobot.pdf');toast('PDF hisobot yaratildi')}

// Floating AI asistent
function aiAnswer(text){const s=text.toLowerCase();if(s.includes('ip'))return 'IP manzil — qurilmani tarmoqda aniqlovchi manzil. Masalan, 192.168.10.15 /24 birinchi 24 bit tarmoq, qolgan qismi xost uchun ajratiladi.';if(s.includes('switch')&&s.includes('router'))return 'Switch odatda bir LAN ichida MAC manzil bo‘yicha yo‘naltiradi; router turli tarmoqlar orasida IP-manzil bo‘yicha yo‘naltiradi.';if(s.includes('xavfsizlik')||s.includes('himoya'))return 'Asosiy himoya: kuchli noyob parol, MFA, firewall, antivirus, yangilanishlar, phishing havolalaridan ehtiyot va zaxira nusxa.';if(s.includes('dns'))return 'DNS domen nomini IP manzilga aylantiradi. Masalan, saytingiz nomi so‘rov orqali server manziliga bog‘lanadi.';if(s.includes('lan')||s.includes('wan'))return 'LAN kichik hudud, WAN esa shaharlar, mamlakatlar yoki global hududni bog‘lovchi tarmoqdir.';return 'Bu mavzu bo‘yicha so‘rovni aniqroq yozing: IP manzil, router/switch, DNS/DHCP, LAN/WAN yoki tarmoq xavfsizligi.'}

const aiFab=document.getElementById('aiFab'),chatPanel=document.getElementById('chatPanel'),chatClose=document.getElementById('chatClose'),chatForm=document.getElementById('chatForm'),chatInput=document.getElementById('chatInput'),chatMessages=document.getElementById('chatMessages');aiFab.onclick=()=>chatPanel.classList.toggle('hidden');chatClose.onclick=()=>chatPanel.classList.add('hidden');function sendChat(text){if(!text.trim())return;chatMessages.insertAdjacentHTML('beforeend',`<div class="chat-bubble user">${esc(text)}</div>`);chatInput.value='';setTimeout(()=>{chatMessages.insertAdjacentHTML('beforeend',`<div class="chat-bubble bot">${esc(aiAnswer(text))}</div>`);chatMessages.scrollTop=chatMessages.scrollHeight},250)}chatForm.onsubmit=e=>{e.preventDefault();sendChat(chatInput.value)};document.querySelectorAll('.chat-suggestions button').forEach(b=>b.onclick=()=>sendChat(b.textContent));
