/* Lab alat 3D: model prosedural dengan pencahayaan lingkungan (PMREM), tone mapping ACES, dan label bagian. Three.js r128. */
window.ALAT=[
{id:'laringoskop',k:'Jalan napas',n:'Laringoskop Macintosh',f:'Membuka pandangan ke glotis saat intubasi. Bilah melengkung ditempatkan di valekula lalu gagang diangkat ke arah atas-depan.',u:'Bilah dewasa umumnya nomor 3 atau 4. Uji lampu sebelum induksi; siapkan gagang dan bilah cadangan.',t:'Serahkan ke tangan kiri operator dengan bilah sudah terkunci dan lampu menyala.',s:['das2025','morgan']},
{id:'miller',k:'Jalan napas',n:'Laringoskop Miller (bilah lurus)',f:'Bilah lurus mengangkat epiglotis secara langsung; sering dipakai pada bayi dan anak kecil yang epiglotisnya panjang.',u:'Nomor 0–1 untuk neonatus dan bayi, 2 untuk anak, 3 untuk dewasa.',t:'Ujung bilah melewati epiglotis, berbeda dengan Macintosh yang berhenti di valekula.',s:['morgan']},
{id:'videolaringoskop',k:'Jalan napas',n:'Videolaringoskop',f:'Kamera di ujung bilah menampilkan glotis di layar sehingga intubasi tidak memerlukan garis pandang lurus.',u:'DAS 2025 menganjurkan videolaringoskop sebagai lini pertama bila tersedia. Bilah hiperangulasi memerlukan stilet yang dibentuk.',t:'Pastikan baterai penuh, layar menyala, dan lensa tidak berembun.',s:['das2025']},
{id:'ett',k:'Jalan napas',n:'Endotracheal tube (ETT) bercuff',f:'Jalan napas definitif untuk ventilasi tekanan positif dan perlindungan dari aspirasi.',u:'Wanita dewasa ID 7,0–7,5; pria 7,5–8,0. Anak bercuff: usia/4 + 3,5. Tekanan cuff 20–30 cmH₂O.',t:'Uji cuff sebelum dipakai; konfirmasi dengan gelombang kapnografi; catat kedalaman di bibir atau gigi.',s:['das2025','ahaPeds','morgan']},
{id:'lma',k:'Jalan napas',n:'Laryngeal mask airway (LMA)',f:'Alat supraglotis untuk ventilasi tanpa intubasi; alat penyelamat pada Plan B DAS.',u:'Ukuran menurut BB: 3 (30–50 kg), 4 (50–70 kg), 5 (70–100 kg).',t:'Kempiskan cuff penuh, beri pelumas di bagian belakang, insersi menyusuri palatum hingga terasa tahanan.',s:['das2025','morgan']},
{id:'igel',k:'Jalan napas',n:'Alat supraglotis tanpa cuff (tipe gel)',f:'Alat supraglotis generasi kedua dengan cup dari bahan lunak tanpa perlu dikembangkan, dilengkapi saluran lambung.',u:'Ukuran berdasarkan BB sesuai petunjuk pabrik.',t:'Pegang di bagian penahan gigitan, masukkan menyusuri palatum hingga terasa tahanan pasti.',s:['das2025']},
{id:'opa',k:'Jalan napas',n:'Oropharyngeal airway (Guedel)',f:'Mencegah lidah jatuh menutup jalan napas pada pasien tidak sadar dan memudahkan ventilasi sungkup.',u:'Ukur dari sudut mulut ke angulus mandibula.',t:'Tidak dipasang pada pasien sadar karena memicu muntah dan laringospasme.',s:['morgan']},
{id:'npa',k:'Jalan napas',n:'Nasopharyngeal airway',f:'Jalan napas lewat hidung; lebih dapat ditoleransi pasien yang setengah sadar.',u:'Ukur dari ujung hidung ke tragus telinga; beri pelumas, masukkan sejajar dasar hidung.',t:'Hindari pada kecurigaan fraktur basis kranii.',s:['morgan']},
{id:'sungkup',k:'Ventilasi',n:'Sungkup muka',f:'Preoksigenasi dan ventilasi tekanan positif sebelum intubasi, atau Plan C saat intubasi gagal.',u:'Pilih ukuran yang menutup batang hidung hingga lekuk dagu tanpa menekan mata.',t:'Pegangan C-E; gunakan teknik dua tangan bila bocor.',s:['das2025','morgan']},
{id:'bvm',k:'Ventilasi',n:'Bag-valve-mask dengan reservoir',f:'Ventilasi manual tanpa mesin anestesi, misalnya saat transportasi atau resusitasi.',u:'Sambungkan O₂ aliran tinggi agar reservoir mengembang; berikan napas yang cukup untuk mengangkat dada.',t:'Selalu tersedia di setiap kamar operasi sebagai cadangan bila mesin gagal.',s:['aha2025','morgan']},
{id:'stilet',k:'Intubasi',n:'Stilet',f:'Kawat lentur untuk membentuk dan mengakukan ETT agar lebih mudah diarahkan.',u:'Ujung stilet tidak boleh keluar dari ujung ETT.',t:'Bentuk menyerupai tongkat hoki; beri pelumas agar mudah dicabut.',s:['morgan']},
{id:'bougie',k:'Intubasi',n:'Bougie (introducer)',f:'Pemandu intubasi saat glotis sulit terlihat; ETT diluncurkan di atasnya.',u:'Ujung bengkok (coudé) diarahkan ke anterior; terasa klik saat menyusuri cincin trakea.',t:'Bagian dari persiapan STATICS (Introducer).',s:['das2025','morgan']},
{id:'magill',k:'Intubasi',n:'Forsep Magill',f:'Mengarahkan ETT nasal ke glotis, memasang atau mengambil tampon tenggorok, dan mengeluarkan benda asing.',u:'Dipakai bersama laringoskop dengan pandangan langsung.',t:'Jangan menjepit cuff ETT karena dapat robek.',s:['morgan']},
{id:'spuit',k:'Obat & akses',n:'Spuit & jarum',f:'Menyiapkan dan memberikan obat; setiap spuit wajib berlabel nama obat, konsentrasi, dan waktu.',u:'Ukuran 1, 3, 5, 10, 20 ml sesuai volume dan ketelitian dosis.',t:'Satu spuit dan satu jarum untuk satu pasien.',s:['whoSSC','cdcSteril']},
{id:'kanula',k:'Obat & akses',n:'Kanula intravena',f:'Akses vena perifer untuk obat dan cairan.',u:'Ukuran kecil angka gauge berarti kanula lebih besar dan aliran lebih cepat.',t:'Pilih ukuran sesuai kebutuhan cairan; fiksasi kuat dan beri label tanggal.',s:['morgan','cdcSteril']},
{id:'spinal',k:'Regional',n:'Jarum spinal',f:'Menyuntikkan anestetik lokal ke ruang subaraknoid.',u:'Ujung pensil (misalnya Whitacre, Sprotte) atau Quincke; ukuran kecil 25–27G menurunkan risiko PDPH.',t:'Cairan serebrospinal jernih menetes menandakan ujung jarum di ruang subaraknoid.',s:['morgan']},
{id:'tuohy',k:'Regional',n:'Jarum epidural Tuohy',f:'Mencapai ruang epidural dengan teknik loss of resistance, lalu memasukkan kateter epidural.',u:'Ujung tumpul melengkung (Huber) mengarahkan kateter; tanda tiap 1 cm membantu membaca kedalaman.',t:'Arah bevel dicatat; kateter tidak boleh ditarik kembali melalui jarum.',s:['morgan']},
{id:'tabung',k:'Gas & mesin',n:'Tabung oksigen & regulator',f:'Sumber O₂ cadangan bila suplai sentral gagal dan untuk transportasi pasien.',u:'Baca tekanan di manometer, buka katup perlahan, atur aliran di flowmeter.',t:'Simpan tegak, terikat, jauh dari api dan minyak.',s:['morgan','asaFire']},
{id:'vaporizer',k:'Gas & mesin',n:'Vaporizer',f:'Menguapkan agen inhalasi cair menjadi konsentrasi gas yang terukur dalam persen volume.',u:'Khusus satu agen; diisi dengan agen sesuai label dan warna kodenya.',t:'Pastikan terisi dan terkunci di mesin; hanya satu vaporizer yang dibuka.',s:['morgan','inhal']},
{id:'mesin',k:'Gas & mesin',n:'Mesin anestesi',f:'Menghantarkan campuran gas dan agen inhalasi ke pasien melalui sirkuit napas, dengan ventilator dan monitor.',u:'Diperiksa setiap hari dan sebelum tiap kasus: sumber gas, kebocoran, vaporizer, absorben, ventilator, alarm.',t:'Ketahui letak tabung O₂ cadangan dan bag-valve-mask sebelum mulai.',s:['morgan','asaMonitor']},
{id:'yankauer',k:'Lainnya',n:'Suction Yankauer',f:'Menghisap sekret, darah, atau muntahan dari mulut dan faring.',u:'Sambungkan ke selang dan sumber hisap; uji sebelum induksi.',t:'Suction harus menyala dan berada di samping kepala pasien sebelum induksi.',s:['morgan']},
{id:'oksimeter',k:'Monitor',n:'Probe pulse oksimeter',f:'Mengukur saturasi O₂ dan denyut nadi dari penyerapan cahaya merah dan inframerah.',u:'Pasang di jari yang hangat, tidak satu lengan dengan manset tekanan darah.',t:'Cat kuku gelap, jari dingin, dan gerakan dapat mengganggu pembacaan.',s:['asaMonitor']},
{id:'manset',k:'Monitor',n:'Manset tekanan darah',f:'Mengukur tekanan darah noninvasif secara berkala.',u:'Lebar manset sekitar 40% lingkar lengan; manset terlalu kecil membuat tekanan terbaca tinggi palsu.',t:'Standar ASA: tekanan darah dievaluasi minimal tiap 5 menit selama anestesi.',s:['asaMonitor','morgan']}
];

window.Lab3D=(function(){
 const T=window.THREE;const mounts=[];let running=false;
 const ok=(()=>{try{if(!T)return false;const c=document.createElement('canvas');return !!(c.getContext('webgl')||c.getContext('experimental-webgl'))}catch(e){return false}})();
 if(!ok)return {ok:false,mount:()=>null};
 const V=(x,y,z)=>new T.Vector3(x,y,z);
 /* bahan */
 const M={
  steel:()=>new T.MeshStandardMaterial({color:0xc9d2dc,metalness:1,roughness:.22}),
  chrome:()=>new T.MeshStandardMaterial({color:0xeef3f8,metalness:1,roughness:.08}),
  brushed:()=>new T.MeshStandardMaterial({color:0xaeb8c4,metalness:1,roughness:.38}),
  plastic:(c,r)=>new T.MeshPhysicalMaterial({color:c,metalness:0,roughness:r===undefined?.35:r,clearcoat:.6,clearcoatRoughness:.25}),
  gloss:(c)=>new T.MeshPhysicalMaterial({color:c,metalness:0,roughness:.18,clearcoat:1,clearcoatRoughness:.05}),
  clear:(c,o)=>new T.MeshPhysicalMaterial({color:c===undefined?0xf2f8ff:c,metalness:0,roughness:.04,clearcoat:1,clearcoatRoughness:.02,transparent:true,opacity:o===undefined?.32:o,side:T.DoubleSide,depthWrite:false}),
  silicone:(c,o)=>new T.MeshPhysicalMaterial({color:c,metalness:0,roughness:.45,clearcoat:.3,transparent:o!==undefined,opacity:o===undefined?1:o,side:o!==undefined?T.DoubleSide:T.FrontSide,depthWrite:o===undefined}),
  rubber:(c)=>new T.MeshStandardMaterial({color:c||0x15181d,metalness:0,roughness:.75}),
  fabric:(c)=>new T.MeshStandardMaterial({color:c,metalness:0,roughness:.95}),
  glow:(c)=>new T.MeshBasicMaterial({color:c}),
  tex:(t,r)=>new T.MeshStandardMaterial({map:t,metalness:0,roughness:r===undefined?.4:r})
 };
 /* bentuk */
 const mesh=(g,m)=>new T.Mesh(g,m);
 const lathe=(pr,m,seg)=>mesh(new T.LatheGeometry(pr.map(p=>new T.Vector2(p[0],p[1])),seg||64),m);
 const cyl=(rt,rb,h,m,seg,open)=>mesh(new T.CylinderGeometry(rt,rb,h,seg||48,1,!!open),m);
 const sph=(r,m,ws,hs)=>mesh(new T.SphereGeometry(r,ws||48,hs||32),m);
 const tor=(r,t,m,a)=>mesh(new T.TorusGeometry(r,t,20,72,a||Math.PI*2),m);
 const tube=(pts,r,m,seg,rad)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),seg||96,r,rad||20,false),m);
 function rrShape(w,h,r){const s=new T.Shape(),x=-w/2,y=-h/2;r=Math.min(r,w/2,h/2);s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
 function rbox(w,h,d,r,m){const b=Math.min(r,d/2.2,w/2.2,h/2.2);const g=new T.ExtrudeGeometry(rrShape(w-2*b,h-2*b,Math.max(r-b,.001)),{depth:Math.max(d-2*b,.001),bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:4,curveSegments:10});g.center();return mesh(g,m)}
 function strip(path,th,depth,m,bev){const top=[],bot=[];for(let i=0;i<path.length;i++){const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)];let nx=-(b[1]-a[1]),ny=b[0]-a[0];const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;top.push([path[i][0]+nx*th/2,path[i][1]+ny*th/2]);bot.push([path[i][0]-nx*th/2,path[i][1]-ny*th/2])}
  const s=new T.Shape();s.moveTo(top[0][0],top[0][1]);top.slice(1).forEach(p=>s.lineTo(p[0],p[1]));bot.reverse().forEach(p=>s.lineTo(p[0],p[1]));s.closePath();
  const bb=bev===undefined?Math.min(th,depth)*.3:bev;const g=new T.ExtrudeGeometry(s,{depth:Math.max(depth-2*bb,.001),bevelEnabled:bb>0,bevelThickness:bb,bevelSize:bb*.9,bevelSegments:3,curveSegments:8});g.translate(0,0,-depth/2+bb);return mesh(g,m)}
 const arc=(R,a0,a1,n,ox,oy)=>{const p=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;p.push([(ox||0)+R*Math.sin(a),(oy||0)+R*Math.cos(a)-R])}return p};
 const along=(o,curve,t)=>{o.position.copy(curve.getPoint(t));o.quaternion.setFromUnitVectors(V(0,1,0),curve.getTangent(t).normalize());return o};
 function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t}
 function dialTex(max,label,bg){return canvasTex(512,512,(x,w)=>{x.fillStyle=bg||'#f4f6f8';x.beginPath();x.arc(256,256,256,0,7);x.fill();x.fillStyle='#1b2430';x.textAlign='center';x.textBaseline='middle';x.font='bold 46px sans-serif';for(let i=0;i<=max;i++){const a=-Math.PI*.75+i/max*Math.PI*1.5;x.save();x.translate(256+Math.sin(a)*190,256-Math.cos(a)*190);x.fillText(String(i),0,0);x.restore();x.fillRect(256+Math.sin(a)*228-3,256-Math.cos(a)*228-3,6,6)}x.font='bold 40px sans-serif';x.fillText(label,256,330)})}
 /* label bagian */
 function P(g,parts,name,desc,x,y,z){const o=new T.Object3D();o.position.set(x,y,z);g.add(o);parts.push({o,name,desc})}
 /* model */
 const B={
 laringoskop(g,pp){const h=lathe([[0,-1.95],[.2,-1.95],[.23,-1.9],[.23,-.15],[.2,-.08],[0,-.08]],M.brushed());g.add(h);
  for(let i=0;i<22;i++){const r=tor(.232,.012,M.steel());r.rotation.x=Math.PI/2;r.position.y=-1.75+i*.07;g.add(r)}
  const cap=lathe([[0,-2.08],[.18,-2.08],[.22,-2.02],[.22,-1.94],[0,-1.94]],M.chrome());g.add(cap);
  const hb=rbox(.42,.32,.42,.06,M.chrome());hb.position.y=.05;g.add(hb);const pin=cyl(.04,.04,.5,M.steel());pin.rotation.x=Math.PI/2;pin.position.set(.12,.1,0);g.add(pin);
  const path=arc(2.3,0,.72,40,.12,.12);const bl=strip(path,.05,.34,M.chrome(),.012);g.add(bl);
  const fl=strip(path.map(p=>[p[0],p[1]+.09]),.17,.05,M.chrome(),.01);fl.position.z=.145;g.add(fl);
  const led=sph(.045,M.glow(0xfff6d8));led.position.set(.95,path[16][1]-.05,.08);g.add(led);const pl=new T.PointLight(0xfff1c9,.9,2.5);pl.position.copy(led.position);g.add(pl);
  P(g,pp,'Gagang','Berisi baterai; permukaan bergerigi agar tidak licin.',-.0,-1.1,.24);P(g,pp,'Engsel','Bilah dikaitkan lalu diputar hingga terkunci dan lampu menyala.',0,.22,.22);P(g,pp,'Bilah Macintosh','Melengkung; ujungnya ditempatkan di valekula.',1.1,path[24][1]+.04,0);P(g,pp,'Flange','Dinding samping untuk menyingkirkan lidah ke kiri.',.6,path[12][1]+.2,.17);P(g,pp,'Lampu','Menerangi glotis; uji sebelum induksi.',.95,path[16][1]-.1,.1);P(g,pp,'Ujung bilah','Tumpul agar tidak melukai mukosa.',1.62,path[40][1],0)},
 miller(g,pp){const h=lathe([[0,-1.95],[.2,-1.95],[.23,-1.9],[.23,-.15],[.2,-.08],[0,-.08]],M.brushed());g.add(h);for(let i=0;i<22;i++){const r=tor(.232,.012,M.steel());r.rotation.x=Math.PI/2;r.position.y=-1.75+i*.07;g.add(r)}
  const hb=rbox(.4,.3,.4,.06,M.chrome());hb.position.y=.05;g.add(hb);
  const path=[];for(let i=0;i<=30;i++){const x=.12+i*.06;path.push([x,.12-.02*i/30+(i>26?(i-26)*.018:0)])}const bl=strip(path,.05,.24,M.chrome(),.01);g.add(bl);
  [-.1,.1].forEach(z=>{const w=strip(path.slice(0,26).map(p=>[p[0],p[1]+.08]),.15,.035,M.chrome(),.008);w.position.z=z;g.add(w)});
  const led=sph(.04,M.glow(0xfff6d8));led.position.set(1.3,.06,0);g.add(led);
  P(g,pp,'Bilah lurus','Mengangkat epiglotis secara langsung.',1,.16,0);P(g,pp,'Ujung bilah','Ditempatkan di bawah epiglotis.',1.92,.2,0);P(g,pp,'Saluran samping','Bentuk setengah tabung menjaga lidah tetap tersingkir.',.7,.24,.12);P(g,pp,'Gagang','Berisi baterai.',0,-1.1,.24)},
 videolaringoskop(g,pp){const h=rbox(.38,1.5,.46,.14,M.plastic(0x2b3440,.5));h.position.y=-.9;g.add(h);
  const scr=new T.Group();const fr=rbox(1.15,.8,.1,.06,M.plastic(0x1b222b,.4));scr.add(fr);
  const tx=canvasTex(512,360,(x,w,hh)=>{const gr=x.createRadialGradient(256,190,20,256,190,260);gr.addColorStop(0,'#f3b8a6');gr.addColorStop(.6,'#b9574f');gr.addColorStop(1,'#3a1515');x.fillStyle=gr;x.fillRect(0,0,w,hh);x.fillStyle='#2a0b0b';x.beginPath();x.moveTo(256,120);x.quadraticCurveTo(215,200,232,270);x.lineTo(280,270);x.quadraticCurveTo(297,200,256,120);x.fill();x.strokeStyle='#f6e4dc';x.lineWidth=12;x.beginPath();x.moveTo(250,122);x.quadraticCurveTo(206,205,226,276);x.moveTo(262,122);x.quadraticCurveTo(306,205,286,276);x.stroke();x.fillStyle='#e9a99b';x.beginPath();x.ellipse(256,92,70,34,0,0,7);x.fill();x.fillStyle='#fff';x.font='bold 22px sans-serif';x.fillText('REC  ▮▮▮',18,32)});
  const s=mesh(new T.PlaneGeometry(1.02,.68),new T.MeshBasicMaterial({map:tx}));s.position.z=.056;scr.add(s);scr.position.set(0,.05,0);scr.rotation.x=-.25;g.add(scr);
  const path=arc(1.25,0,1.35,40,.05,-.15);const bl=strip(path,.09,.32,M.clear(0x9fd0ff,.55),.02);g.add(bl);
  const cam=sph(.04,M.glow(0x80d8ff));cam.position.set(path[38][0]-.05,path[38][1]+.03,0);g.add(cam);
  P(g,pp,'Layar','Menampilkan gambar glotis dari kamera.',0,.4,.1);P(g,pp,'Bilah hiperangulasi','Melengkung tajam; memerlukan stilet yang dibentuk.',.9,path[20][1],.16);P(g,pp,'Kamera & lampu','Di dekat ujung bilah.',path[38][0],path[38][1]+.06,.05);P(g,pp,'Gagang','Berisi baterai isi ulang.',0,-1.1,.24)},
 ett(g,pp){const c=new T.CatmullRomCurve3([V(0,1.75,0),V(.03,.9,0),V(.28,.05,0),V(.78,-.62,0),V(1.4,-1.02,0)]);
  g.add(mesh(new T.TubeGeometry(c,160,.105,28,false),M.clear(0xe9f6ff,.42)));g.add(mesh(new T.TubeGeometry(c,160,.085,20,false),M.clear(0xffffff,.12)));
  const ln=new T.CatmullRomCurve3(c.getPoints(60).map(p=>V(p.x,p.y,p.z+.104)));g.add(mesh(new T.TubeGeometry(ln,160,.01,6,false),M.glow(0x2563eb)));
  for(let i=0;i<9;i++){const r=tor(.107,.004,M.glow(0x14223a));along(r,c,.32+i*.045);r.rotateX(Math.PI/2);g.add(r)}
  const cuff=sph(1,M.clear(0xbfe6ff,.4));cuff.scale.set(.19,.34,.19);along(cuff,c,.86);g.add(cuff);
  const eye=sph(.035,M.glow(0x0b1220));eye.scale.set(1,1.6,.4);eye.position.copy(c.getPoint(.965));eye.position.x-=.07;eye.position.y+=.05;g.add(eye);
  const con=lathe([[.0,1.7],[.112,1.7],[.112,1.92],[.15,1.92],[.15,2.0],[.24,2.0],[.24,2.05],[.15,2.05],[.15,2.32],[.0,2.32]],M.plastic(0xf4f6f8,.3));g.add(con);
  const p0=c.getPoint(.33);const pl=new T.CatmullRomCurve3([p0,V(p0.x-.2,p0.y+.4,.18),V(-.48,1.2,.3),V(-.56,1.55,.3)]);g.add(mesh(new T.TubeGeometry(pl,60,.014,8,false),M.clear(0xe9f6ff,.6)));
  const pb=lathe([[0,1.55],[.07,1.6],[.1,1.7],[.09,1.8],[.05,1.86],[0,1.86]],M.clear(0x93c5fd,.55));pb.position.set(-.56,0,.3);g.add(pb);const vl=cyl(.05,.05,.24,M.plastic(0xffffff));vl.position.set(-.56,1.98,.3);g.add(vl);
  P(g,pp,'Konektor 15 mm','Penghubung standar ke sirkuit napas.',0,2.2,.18);P(g,pp,'Penanda kedalaman','Angka cm dibaca di bibir atau gigi seri.',c.getPoint(.48).x+.12,c.getPoint(.48).y,0);P(g,pp,'Garis radioopak','Terlihat pada foto toraks.',c.getPoint(.2).x,c.getPoint(.2).y,.14);P(g,pp,'Balon pilot & katup','Menunjukkan isi cuff; tempat spuit untuk mengembangkan.',-.56,1.75,.42);P(g,pp,'Cuff','Volume tinggi tekanan rendah; tekanan 20–30 cmH₂O.',c.getPoint(.86).x+.2,c.getPoint(.86).y,0);P(g,pp,'Mata Murphy','Lubang samping cadangan bila ujung tersumbat.',c.getPoint(.965).x,c.getPoint(.965).y,.1)},
 lma(g,pp){const c=new T.CatmullRomCurve3([V(0,1.7,0),V(0,.6,0),V(.12,-.1,0),V(.42,-.55,0)]);g.add(mesh(new T.TubeGeometry(c,100,.14,24,false),M.clear(0xeaf6ff,.45)));
  const con=lathe([[0,1.65],[.15,1.65],[.15,2.0],[0,2.0]],M.plastic(0x1f2937,.3));g.add(con);
  const m=new T.Group();const bowl=sph(1,M.silicone(0xf1f8ff,.55));bowl.scale.set(.48,.14,.8);m.add(bowl);const cu=tor(.6,.12,M.silicone(0x9bd3f5,.65));cu.rotation.x=Math.PI/2;cu.scale.set(.82,1.34,1);m.add(cu);
  [-.08,.08].forEach(z=>{const bar=rbox(.5,.03,.03,.012,M.silicone(0xffffff,.8));bar.position.set(0,.1,z*2);m.add(bar)});m.position.set(.6,-.92,0);m.rotation.z=-.9;g.add(m);
  const pl=new T.CatmullRomCurve3([V(.02,.9,.12),V(-.3,1.2,.3),V(-.42,1.55,.3)]);g.add(mesh(new T.TubeGeometry(pl,40,.014,8,false),M.clear(0xe9f6ff,.6)));const pb=sph(1,M.clear(0x93c5fd,.55));pb.scale.set(.08,.14,.08);pb.position.set(-.42,1.62,.3);g.add(pb);
  P(g,pp,'Konektor 15 mm','Ke sirkuit napas.',0,1.9,.18);P(g,pp,'Batang','Tabung penghubung ke mask.',0,.9,.18);P(g,pp,'Cuff','Dikembangkan untuk menyekat di sekitar pintu laring.',.95,-1.25,.1);P(g,pp,'Mask','Menutupi pintu laring.',.55,-.85,.15);P(g,pp,'Balon pilot','Menunjukkan isi cuff.',-.42,1.75,.42)},
 igel(g,pp){const st=rbox(.5,1.7,.36,.14,M.silicone(0x5fd08a,.7));st.position.y=.45;g.add(st);const bb=rbox(.56,.42,.42,.12,M.silicone(0x2f9e5c));bb.position.y=1.15;g.add(bb);
  const con=lathe([[0,1.3],[.15,1.3],[.15,1.7],[0,1.7]],M.plastic(0xf4f6f8,.3));g.add(con);const cup=sph(1,M.silicone(0x9ef0bd,.6));cup.scale.set(.55,.2,.95);cup.position.set(0,-.65,.12);cup.rotation.x=1.25;g.add(cup);
  const gc=cyl(.05,.05,2.2,M.clear(0xffffff,.5));gc.position.set(.18,.1,.2);g.add(gc);
  P(g,pp,'Konektor 15 mm','Ke sirkuit napas.',0,1.62,.18);P(g,pp,'Penahan gigitan','Tempat memegang alat saat insersi.',0,1.15,.24);P(g,pp,'Saluran lambung','Untuk selang lambung atau drainase.',.2,.4,.26);P(g,pp,'Cup gel','Bahan lunak menyesuaikan bentuk laring tanpa dikembangkan.',0,-.75,.3)},
 opa(g,pp){const path=[[-.55,0]].concat(arc(.62,0,1.95,30,0,0));const b=strip(path,.3,.5,M.plastic(0x22c55e,.28),.07);g.add(b);
  const bite=rbox(.42,.34,.54,.08,M.plastic(0xf8fafc,.3));bite.position.set(-.3,0,0);g.add(bite);const fl=rbox(.12,.72,.82,.05,M.plastic(0x16a34a,.3));fl.position.set(-.58,0,0);g.add(fl);
  P(g,pp,'Flange','Tertahan di bibir.',-.6,.38,0);P(g,pp,'Penahan gigitan','Bagian keras agar tidak tergigit.',-.3,.2,.28);P(g,pp,'Lengkung','Mengikuti lengkung lidah dan menahannya ke depan.',.55,-.3,.27);P(g,pp,'Ujung distal','Berada di orofaring di belakang pangkal lidah.',.5,-.95,0)},
 npa(g,pp){const c=new T.CatmullRomCurve3([V(0,1.4,0),V(.04,.2,0),V(.14,-.8,0),V(.38,-1.25,0)]);g.add(mesh(new T.TubeGeometry(c,100,.1,24,false),M.silicone(0xf6a86b,.7)));
  const fl=lathe([[.09,1.32],[.12,1.4],[.26,1.46],[.27,1.5],[.09,1.5]],M.silicone(0xf08a3e,.85));g.add(fl);
  P(g,pp,'Flange','Mencegah alat masuk terlalu dalam.',0,1.55,.25);P(g,pp,'Batang lunak','Lentur mengikuti rongga hidung.',.06,.2,.12);P(g,pp,'Bevel','Ujung miring memudahkan insersi.',.38,-1.25,.12)},
 sungkup(g,pp){const dome=lathe([[.2,.85],[.26,.68],[.5,.38],[.78,.1],[.88,0]],M.clear(0xd6ecff,.36));g.add(dome);const cu=tor(.88,.14,M.silicone(0x7cc0ff,.72));cu.rotation.x=Math.PI/2;g.add(cu);
  const con=lathe([[.17,.82],[.2,.82],[.2,1.25],[.17,1.25]],M.plastic(0x1e3a8a,.3));g.add(con);const rg=tor(.3,.04,M.plastic(0x1e3a8a));rg.rotation.x=Math.PI/2;rg.position.y=.88;g.add(rg);
  for(let i=0;i<4;i++){const pr=cyl(.035,.035,.18,M.plastic(0x1e3a8a));const a=i*Math.PI/2;pr.position.set(Math.cos(a)*.38,.88,Math.sin(a)*.38);pr.rotation.z=Math.PI/2;pr.rotation.y=-a;g.add(pr)}
  g.scale.z=.78;g.rotation.x=-.45;
  P(g,pp,'Bantalan','Berisi udara agar rapat di wajah.',.88,0,0);P(g,pp,'Badan transparan','Memperlihatkan bibir, embun napas, dan muntahan.',.5,.45,.2);P(g,pp,'Konektor 22 mm','Ke sirkuit napas atau bag.',0,1.2,.2);P(g,pp,'Cincin pengait','Untuk tali pengikat kepala.',.38,.88,0)},
 bvm(g,pp){const bag=sph(1,M.silicone(0xf2c58a,.85));bag.scale.set(.55,.55,1.15);g.add(bag);for(let i=0;i<5;i++){const r=tor(.5-Math.abs(i-2)*.08,.02,M.silicone(0xe8b26f));r.position.z=-.5+i*.25;g.add(r)}
  const vb=lathe([[0,0],[.2,0],[.22,.25],[.14,.4],[.14,.7],[0,.7]],M.clear(0xffffff,.55));vb.rotation.x=Math.PI/2;vb.position.z=1.12;g.add(vb);
  const msk=new T.Group();const dm=lathe([[.12,.45],[.16,.35],[.38,.18],[.5,0]],M.clear(0xd6ecff,.4));msk.add(dm);const cu=tor(.5,.09,M.silicone(0x7cc0ff,.75));cu.rotation.x=Math.PI/2;msk.add(cu);msk.rotation.x=Math.PI/2;msk.position.z=2.25;g.add(msk);
  const rs=sph(1,M.clear(0x64d48c,.45));rs.scale.set(.42,.42,.62);rs.position.z=-1.75;g.add(rs);const ic=cyl(.12,.12,.35,M.plastic(0x2f3a45));ic.rotation.x=Math.PI/2;ic.position.z=-1.15;g.add(ic);
  const o2=tube([V(0,-.2,-1.2),V(-.4,-.6,-1.0),V(-.8,-.9,-.4),V(-1,-1,.3)],.035,M.clear(0x9be7c0,.7));g.add(o2);
  P(g,pp,'Kantung','Ditekan untuk memberi napas.',.55,.3,0);P(g,pp,'Katup satu arah','Mencegah napas keluar kembali ke kantung.',0,.25,1.3);P(g,pp,'Sungkup','Dirapatkan dengan pegangan C-E.',0,.55,2.25);P(g,pp,'Reservoir','Mengembang bila O₂ aliran tinggi tersambung.',0,.45,-1.75);P(g,pp,'Selang O₂','Sambungkan ke flowmeter.',-.8,-.9,-.4)},
 stilet(g,pp){const c=[V(0,1.8,0),V(0,-.4,0),V(.08,-.95,0),V(.42,-1.3,0)];g.add(tube(c,.03,M.chrome(),120,12));const ring=tor(.13,.03,M.chrome());ring.position.y=1.95;g.add(ring);const sh=cyl(.045,.045,2,M.clear(0xffffff,.35));sh.position.y=.6;g.add(sh);
  P(g,pp,'Cincin','Mengunci stilet di konektor ETT.',0,1.95,.15);P(g,pp,'Kawat lentur','Dibentuk sesuai kebutuhan.',0,.4,.08);P(g,pp,'Ujung','Tidak boleh menonjol keluar dari ETT.',.42,-1.3,.06)},
 bougie(g,pp){const c=[V(0,2,0),V(0,-.9,0),V(.06,-1.1,0),V(.3,-1.3,0)];g.add(tube(c,.055,M.plastic(0xf3d27a,.45),140,14));const tp=sph(.058,M.plastic(0xf3d27a,.45));tp.position.copy(c[3]);g.add(tp);
  for(let i=0;i<8;i++){const r=tor(.057,.006,M.glow(0x334155));r.rotation.x=Math.PI/2;r.position.y=1.5-i*.22;g.add(r)}
  P(g,pp,'Ujung coudé','Bengkok sekitar 35–40° agar mudah masuk ke anterior.',.3,-1.3,.08);P(g,pp,'Penanda panjang','Membantu memperkirakan kedalaman.',0,1,.08)},
 magill(g,pp){const a1=[V(-.25,-1.6,0),V(-.08,-.4,0),V(0,0,0),V(.35,.6,0),V(1.1,1.05,0)],a2=[V(.25,-1.6,0),V(.08,-.4,0),V(0,0,0),V(.4,.55,.0),V(1.12,.95,0)];
  g.add(tube(a1,.045,M.steel(),100,12));const b2=tube(a2,.045,M.steel(),100,12);b2.position.z=.06;g.add(b2);
  [[-.3,-1.85],[.3,-1.85]].forEach(p=>{const r=tor(.22,.045,M.steel());r.position.set(p[0],p[1],0);g.add(r)});
  const hg=cyl(.08,.08,.16,M.chrome());hg.rotation.x=Math.PI/2;g.add(hg);const jw=rbox(.32,.1,.16,.03,M.brushed());jw.position.set(1.18,1,.03);jw.rotation.z=.5;g.add(jw);
  P(g,pp,'Pegangan cincin','Untuk ibu jari dan jari manis.',0,-1.85,.2);P(g,pp,'Engsel','Titik putar.',0,0,.15);P(g,pp,'Lengkung','Membuat tangan tidak menghalangi pandangan.',.4,.6,.1);P(g,pp,'Rahang','Menjepit ETT atau benda asing.',1.18,1.05,.1)},
 spuit(g,pp){const gr=new T.Group();const bar=lathe([[.28,-1],[.3,-1],[.3,1],[.28,1]],M.clear(0xeaf5ff,.3));gr.add(bar);
  const fl=rbox(.95,.06,.42,.03,M.clear(0xeaf5ff,.55));fl.position.y=1;gr.add(fl);for(let i=0;i<=20;i++){const tk=mesh(new T.BoxGeometry(.004,.006,i%5?0.07:.15),M.glow(0x15202f));tk.position.set(.302,-.85+i*.085,0);tk.rotation.y=Math.PI/2;gr.add(tk)}
  const tip=lathe([[0,-1.35],[.05,-1.35],[.07,-1.05],[.28,-1],[0,-1]],M.clear(0xeaf5ff,.5));gr.add(tip);
  const st=lathe([[0,-.25],[.27,-.25],[.28,-.2],[.27,-.16],[.28,-.11],[.27,-.06],[0,-.06]],M.rubber(0x1a1d22));gr.add(st);
  const r1=mesh(new T.BoxGeometry(.04,1.6,.38),M.plastic(0xf8fafc,.3));r1.position.y=.66;gr.add(r1);const r2=mesh(new T.BoxGeometry(.38,1.6,.04),M.plastic(0xf8fafc,.3));r2.position.y=.66;gr.add(r2);
  const th=cyl(.3,.3,.05,M.plastic(0xf8fafc,.3));th.position.y=1.48;gr.add(th);
  const hub=lathe([[0,-1.65],[.06,-1.65],[.11,-1.5],[.13,-1.3],[0,-1.3]],M.plastic(0x22c55e,.35));gr.add(hub);const nd=cyl(.016,.016,1.1,M.chrome(),16);nd.position.y=-2.18;gr.add(nd);
  gr.rotation.z=Math.PI/2;g.add(gr);
  P(g,pp,'Tabung berskala','Skala ml untuk membaca volume.',0,.33,0);P(g,pp,'Plunger','Mendorong obat.',-1.5,0,0);P(g,pp,'Karet penyekat','Garis bacaan volume berada di tepi depan karet.',.15,.3,0);P(g,pp,'Ujung luer','Penghubung ke jarum atau kanula.',1.2,.08,0);P(g,pp,'Jarum','Satu jarum untuk satu pasien.',2.4,.04,0)},
 kanula(g,pp){const gr=new T.Group();const cath=cyl(.045,.03,1.4,M.clear(0xffc4d6,.55),24);cath.position.y=-.9;gr.add(cath);const nd=cyl(.022,.022,1.6,M.chrome(),16);nd.position.y=-1;gr.add(nd);
  const hub=lathe([[0,-.2],[.1,-.2],[.14,0],[.14,.4],[0,.4]],M.plastic(0xf472b6,.35));gr.add(hub);
  [-1,1].forEach(s=>{const w=rbox(.5,.04,.32,.03,M.plastic(0xf472b6,.35));w.position.set(s*.32,-.05,0);gr.add(w)});
  const port=lathe([[0,0],[.08,0],[.08,.22],[.12,.26],[.12,.34],[0,.34]],M.plastic(0xf472b6,.35));port.rotation.x=Math.PI/2;port.position.set(0,.15,.12);gr.add(port);
  const fb=lathe([[0,.4],[.1,.4],[.11,1],[0,1]],M.clear(0xffffff,.45));gr.add(fb);const plug=cyl(.1,.1,.12,M.plastic(0xffffff,.4));plug.position.y=1.06;gr.add(plug);
  gr.rotation.z=Math.PI/2;g.add(gr);
  P(g,pp,'Kateter','Bagian yang tertinggal di vena.',.9,.06,0);P(g,pp,'Jarum','Dicabut setelah kateter masuk.',1.7,.03,0);P(g,pp,'Sayap','Untuk fiksasi ke kulit.',0,-.35,.1);P(g,pp,'Port injeksi','Untuk suntikan obat dengan tutup.',-.15,.12,.3);P(g,pp,'Ruang flashback','Darah tampak bila jarum masuk vena.',-.7,.12,0)},
 spinal(g,pp){const gr=new T.Group();const nd=cyl(.03,.03,3.2,M.chrome(),16);gr.add(nd);const tp=lathe([[0,-1.78],[.012,-1.74],[.03,-1.6],[0,-1.6]],M.chrome());gr.add(tp);const hole=sph(.012,M.glow(0x0b1220));hole.position.set(.028,-1.68,0);gr.add(hole);
  const hub=lathe([[0,1.5],[.04,1.5],[.13,1.62],[.15,1.95],[0,1.95]],M.clear(0xffd3a6,.6));gr.add(hub);const cap=lathe([[0,1.95],[.11,1.95],[.11,2.15],[.08,2.25],[0,2.25]],M.plastic(0xf97316,.35));gr.add(cap);
  gr.rotation.z=Math.PI/2.3;g.add(gr);
  P(g,pp,'Ujung pensil','Lubang di samping, bukan di ujung; mengurangi PDPH.',1.65,-.35,.06);P(g,pp,'Hub transparan','Cairan serebrospinal tampak di sini.',-1.55,.33,.15);P(g,pp,'Stilet','Menutup lumen agar jaringan tidak masuk; dicabut setelah posisi tercapai.',-2.08,.43,.12)},
 tuohy(g,pp){const gr=new T.Group();const nd=cyl(.055,.055,3,M.chrome(),24);gr.add(nd);const tip=tube([V(0,-1.5,0),V(0,-1.62,0),V(.04,-1.72,0),V(.11,-1.76,0)],.055,M.chrome(),30,16);gr.add(tip);
  for(let i=0;i<10;i++){const r=tor(.056,.005,M.glow(0x1b2430));r.rotation.x=Math.PI/2;r.position.y=-1.3+i*.26;gr.add(r)}
  const wing=rbox(.8,.05,.26,.03,M.plastic(0x60a5fa,.35));wing.position.y=1.45;gr.add(wing);const hub=lathe([[0,1.5],[.12,1.5],[.16,1.9],[0,1.9]],M.clear(0xcfe3ff,.6));gr.add(hub);
  gr.rotation.z=Math.PI/2.4;g.add(gr);
  P(g,pp,'Ujung Huber','Tumpul melengkung, mengarahkan kateter dan mengurangi tusukan dura.',1.66,-.36,.08);P(g,pp,'Tanda 1 cm','Membaca kedalaman ruang epidural.',.3,-.08,.08);P(g,pp,'Sayap','Pegangan saat memajukan jarum.',-1.4,.38,.18);P(g,pp,'Hub','Tempat spuit loss of resistance.',-1.75,.47,.1)},
 tabung(g,pp){const body=lathe([[0,-2],[.42,-2],[.5,-1.9],[.5,.75],[.42,1.05],[.2,1.3],[.12,1.4],[0,1.4]],M.gloss(0xf3f5f7));g.add(body);
  const vb=rbox(.34,.34,.3,.04,M.chrome());vb.position.y=1.6;g.add(vb);const reg=cyl(.2,.2,.42,M.brushed());reg.rotation.z=Math.PI/2;reg.position.set(.34,1.62,0);g.add(reg);
  const gface=cyl(.2,.2,.06,new T.MeshStandardMaterial({map:dialTex(10,'bar ×20'),metalness:0,roughness:.3}));gface.rotation.x=Math.PI/2;gface.position.set(.34,1.62,.24);g.add(gface);const gl=cyl(.21,.21,.02,M.clear(0xffffff,.25));gl.rotation.x=Math.PI/2;gl.position.set(.34,1.62,.28);g.add(gl);
  const fm=cyl(.07,.07,.6,M.clear(0xffffff,.4));fm.position.set(.62,1.95,0);g.add(fm);const ball=sph(.05,M.gloss(0x22c55e));ball.position.set(.62,1.9,0);g.add(ball);const kn=cyl(.1,.1,.12,M.plastic(0x1f2937));kn.position.set(.62,2.32,0);g.add(kn);
  const hw=tor(.16,.03,M.brushed());hw.rotation.x=Math.PI/2;hw.position.y=1.85;g.add(hw);
  P(g,pp,'Badan tabung','Gas bertekanan tinggi; simpan tegak dan terikat.',.5,0,0);P(g,pp,'Katup utama','Dibuka perlahan dengan roda putar.',0,1.85,.15);P(g,pp,'Manometer','Menunjukkan sisa tekanan isi tabung.',.34,1.62,.32);P(g,pp,'Flowmeter','Mengatur aliran dalam L/menit.',.62,2,.1)},
 vaporizer(g,pp){const body=rbox(1.15,1.55,.95,.1,M.gloss(0xf6c623));g.add(body);
  const dial=new T.Mesh(new T.CylinderGeometry(.45,.45,.22,64),[M.plastic(0xf3f4f6,.3),new T.MeshStandardMaterial({map:dialTex(8,'%  vol'),roughness:.35}),M.plastic(0xf3f4f6)]);dial.position.y=.9;g.add(dial);
  const kn=rbox(.14,.12,.55,.04,M.plastic(0x111827,.3));kn.position.set(0,1.06,.05);g.add(kn);
  const win=rbox(.28,.85,.05,.03,M.clear(0xfff3c4,.5));win.position.set(-.33,-.2,.49);g.add(win);const liq=rbox(.22,.5,.04,.02,M.gloss(0xf59e0b));liq.position.set(-.33,-.37,.48);g.add(liq);
  const port=cyl(.13,.13,.22,M.brushed());port.rotation.x=Math.PI/2;port.position.set(.28,-.5,.55);g.add(port);
  const mnt=rbox(1,.25,.3,.04,M.brushed());mnt.position.set(0,-.85,-.35);g.add(mnt);const lk=rbox(.5,.1,.14,.04,M.steel());lk.position.set(0,-.66,.5);g.add(lk);
  P(g,pp,'Pemutar konsentrasi','Mengatur persen volume agen.',.45,1,0);P(g,pp,'Jendela isi','Menunjukkan sisa agen cair.',-.33,-.2,.55);P(g,pp,'Lubang pengisi','Khusus untuk botol agen yang sesuai.',.28,-.5,.68);P(g,pp,'Tuas pengunci','Mengunci vaporizer di mesin.',0,-.66,.6)},
 mesin(g,pp){const body=rbox(1.5,1.6,1,.08,M.plastic(0xe5e9ee,.45));body.position.y=-.4;g.add(body);const top=rbox(1.7,.08,1.1,.03,M.plastic(0xd5dbe2));top.position.y=.44;g.add(top);
  const mon=rbox(1.3,.85,.12,.06,M.plastic(0x1f2937,.4));mon.position.set(0,1.05,-.2);mon.rotation.x=-.15;g.add(mon);
  const sc=canvasTex(512,330,(x,w,h)=>{x.fillStyle='#040b12';x.fillRect(0,0,w,h);const L=(c,y,f)=>{x.strokeStyle=c;x.lineWidth=3;x.beginPath();for(let i=0;i<330;i++){const yy=y+f(i);i?x.lineTo(i,yy):x.moveTo(i,yy)}x.stroke()};L('#34d399',60,i=>i%80>40&&i%80<46?-38:i%80>46&&i%80<50?10:0);L('#38bdf8',150,i=>-Math.max(0,Math.sin(i/80*Math.PI*2))*30);L('#fcd34d',240,i=>i%160>30&&i%160<120?-30:0);x.font='bold 54px sans-serif';x.fillStyle='#34d399';x.fillText('72',360,80);x.fillStyle='#38bdf8';x.fillText('99',360,170);x.fillStyle='#fcd34d';x.fillText('36',360,260);x.font='22px sans-serif';x.fillStyle='#cbd5e1';x.fillText('HR',440,50);x.fillText('SpO2',440,140);x.fillText('EtCO2',440,230)});
  const s=mesh(new T.PlaneGeometry(1.18,.76),new T.MeshBasicMaterial({map:sc}));s.position.set(0,1.05,-.135);s.rotation.x=-.15;g.add(s);
  for(let i=0;i<3;i++){const fm=cyl(.05,.05,.55,M.clear(0xffffff,.35));fm.position.set(-.55+i*.14,-.05,.52);g.add(fm);const b=sph(.035,M.gloss([0xf3f4f6,0x60a5fa,0x94a3b8][i]));b.position.set(-.55+i*.14,-.15+i*.1,.52);g.add(b);const k=cyl(.05,.05,.08,M.plastic(0x111827));k.rotation.x=Math.PI/2;k.position.set(-.55+i*.14,-.42,.54);g.add(k)}
  [[0xf6c623,.1],[0x9b5de5,.42]].forEach(([c,x])=>{const v=rbox(.26,.36,.24,.04,M.gloss(c));v.position.set(x,.2,.3);g.add(v);const d=cyl(.1,.1,.06,M.plastic(0xf3f4f6));d.position.set(x,.41,.3);g.add(d)});
  const hs=cyl(.25,.25,.7,M.clear(0xffffff,.25),48,true);hs.position.set(.95,-.2,.1);g.add(hs);for(let i=0;i<6;i++){const r=tor(.2,.035,M.clear(0xe2e8f0,.55));r.rotation.x=Math.PI/2;r.position.set(.95,-.45+i*.08,.1);g.add(r)}
  const ab=cyl(.2,.2,.5,M.clear(0xffffff,.35));ab.position.set(-.95,-.6,.25);g.add(ab);const gran=cyl(.18,.18,.46,M.plastic(0xc4b5fd,.9));gran.position.set(-.95,-.6,.25);g.add(gran);
  const h1=[V(-.4,-.3,.55),V(-.3,-.6,1.1),V(.2,-.8,1.6),V(.6,-.7,2)],h2=[V(.4,-.3,.55),V(.5,-.5,1.1),V(.65,-.7,1.6),V(.66,-.7,2)];[h1,h2].forEach(h=>{g.add(tube(h,.07,M.clear(0x93c5fd,.55),80,16))});const y=rbox(.2,.15,.2,.05,M.plastic(0x1e3a8a));y.position.set(.62,-.7,2.03);g.add(y);
  const bag=sph(1,M.silicone(0x1f2937));bag.scale.set(.25,.36,.25);bag.position.set(-1,.0,.7);g.add(bag);
  P(g,pp,'Monitor','EKG, SpO₂, tekanan darah, kapnografi, dan analisis gas.',0,1.4,-.1);P(g,pp,'Flowmeter','Mengatur aliran O₂, udara, dan N₂O.',-.41,0,.6);P(g,pp,'Vaporizer','Agen inhalasi; warna menandai jenis agen.',.26,.3,.45);P(g,pp,'Bellows ventilator','Bergerak naik turun saat ventilasi mekanik.',.95,.2,.3);P(g,pp,'Absorben CO₂','Granul berubah warna bila jenuh.',-.95,-.3,.48);P(g,pp,'Sirkuit napas','Selang inspirasi dan ekspirasi ke pasien.',.6,-.7,1.7);P(g,pp,'Kantung napas','Untuk ventilasi manual.',-1,.3,.7)},
 yankauer(g,pp){const c=[V(0,1.7,0),V(0,.2,0),V(.1,-.6,0),V(.45,-1.15,0)];g.add(tube(c,.075,M.clear(0xeef6ff,.45),100,18));const tp=sph(1,M.clear(0xeef6ff,.55));tp.scale.set(.13,.18,.13);tp.position.copy(c[3]);g.add(tp);
  for(let i=0;i<4;i++){const d=sph(.018,M.glow(0x0b1220));d.position.set(c[3].x+.11*Math.cos(i*1.6),c[3].y-.05,.11*Math.sin(i*1.6));g.add(d)}
  const th=cyl(.03,.03,.06,M.glow(0x0b1220));th.rotation.z=Math.PI/2;th.position.set(.08,1.1,0);g.add(th);g.add(tube([V(0,1.7,0),V(0,2.1,0),V(-.4,2.4,0),V(-.9,2.3,0)],.08,M.clear(0xe0f2ff,.5),60,14));
  P(g,pp,'Ujung berlubang','Lubang-lubang mencegah mukosa tersedot.',.45,-1.25,.15);P(g,pp,'Lubang ibu jari','Ditutup untuk mengaktifkan hisapan.',.08,1.1,.1);P(g,pp,'Selang','Ke tabung penampung dan sumber hisap.',-.6,2.35,0)},
 oksimeter(g,pp){const up=rbox(1.2,.32,.6,.12,M.plastic(0x4b5563,.45));up.position.y=.3;up.rotation.z=-.12;g.add(up);const lo=rbox(1.2,.32,.6,.12,M.plastic(0x374151,.45));lo.position.y=-.3;lo.rotation.z=.12;g.add(lo);
  [.15,-.15].forEach(y=>{const pad=rbox(.8,.08,.42,.04,M.silicone(0x9ca3af));pad.position.set(.1,y,0);g.add(pad)});const led=rbox(.12,.04,.12,.02,M.glow(0xff2d2d));led.position.set(.25,.11,0);g.add(led);
  const pl=new T.PointLight(0xff3030,.6,1.2);pl.position.set(.25,.05,0);g.add(pl);const hg=cyl(.1,.1,.62,M.plastic(0x1f2937));hg.rotation.x=Math.PI/2;hg.position.x=-.55;g.add(hg);
  g.add(tube([V(-.6,0,0),V(-1.2,-.1,0),V(-1.8,-.5,.2),V(-2.1,-1.1,.3)],.05,M.rubber(0x6b7280),60,12));
  P(g,pp,'Pemancar cahaya','Cahaya merah dan inframerah menembus jari.',.25,.12,.1);P(g,pp,'Detektor','Di sisi berlawanan menangkap cahaya.',.25,-.15,.25);P(g,pp,'Engsel pegas','Menjepit jari dengan lembut.',-.55,0,.32);P(g,pp,'Kabel','Ke monitor.',-1.8,-.5,.25)},
 manset(g,pp){const cf=mesh(new T.CylinderGeometry(.55,.55,1.1,64,1,true,0,Math.PI*1.75),M.fabric(0x1e3a8a));cf.material.side=T.DoubleSide;g.add(cf);
  const vel=mesh(new T.CylinderGeometry(.56,.56,1.0,32,1,true,Math.PI*1.2,Math.PI*.5),M.fabric(0xcbd5e1));vel.material.side=T.DoubleSide;g.add(vel);
  const mark=mesh(new T.PlaneGeometry(.12,.3),M.glow(0xf8fafc));mark.position.set(.2,.0,.53);g.add(mark);
  g.add(tube([V(.3,.4,.45),V(.6,1,.6),V(1,1.4,.4),V(1.4,1.5,0)],.045,M.rubber(0x334155),60,12));const cn=cyl(.07,.07,.2,M.plastic(0x111827));cn.rotation.z=Math.PI/2;cn.position.set(1.5,1.5,0);g.add(cn);
  P(g,pp,'Kantung udara','Lebar sekitar 40% lingkar lengan.',-.55,0,0);P(g,pp,'Penanda arteri','Diletakkan di atas arteri brakialis.',.2,0,.6);P(g,pp,'Perekat','Mengunci manset di lengan.',.4,.3,-.4);P(g,pp,'Selang & konektor','Ke monitor tekanan darah noninvasif.',1.4,1.5,.1)}
 };
 /* lingkungan pantulan */
 function envMap(r){if(r.__env)return r.__env;const sc=new T.Scene();const room=mesh(new T.BoxGeometry(12,7,12),new T.MeshBasicMaterial({color:0x1b2a44,side:T.BackSide}));sc.add(room);
  const L=(w,h,x,y,z,ry,rx,int,col)=>{const m=new T.MeshBasicMaterial({color:col||0xffffff});m.color.multiplyScalar(int);const p=mesh(new T.PlaneGeometry(w,h),m);p.position.set(x,y,z);p.rotation.set(rx||0,ry||0,0);sc.add(p)};
  L(5,2,0,3.4,0,0,Math.PI/2,6);L(2.5,3,-5.9,1.5,0,Math.PI/2,0,3.2,0xcfe6ff);L(2.5,3,5.9,1.2,1,-Math.PI/2,0,2.2,0x9ec9ff);L(3,1.2,0,1,-5.9,0,0,2.4);L(8,1,0,-3.4,0,0,-Math.PI/2,.6,0x3b82f6);
  const pm=new T.PMREMGenerator(r);r.__env=pm.fromScene(sc,.04).texture;pm.dispose();return r.__env}
 function shadowTex(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');const gr=x.createRadialGradient(128,128,6,128,128,128);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(.5,'rgba(0,0,0,.18)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,256,256);return new T.CanvasTexture(c)}
 function build(id){const g=new T.Group(),pp=[];if(B[id])B[id](g,pp);else{const m=new T.Mesh(new T.BoxGeometry(1.6,1,1),new T.MeshStandardMaterial({color:0x5b7fa8,roughness:.5,metalness:.2}));g.add(m)}const box=new T.Box3().setFromObject(g),s=new T.Vector3(),c=new T.Vector3();box.getSize(s);box.getCenter(c);const k=2.7/Math.max(s.x,s.y,s.z);g.position.sub(c);const w=new T.Group();w.add(g);w.scale.setScalar(k);return {w,pp}}
 const QUAL={standar:1,tinggi:2,ultra:3};
 function mount(el,id,opt){opt=opt||{};
  const r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.15;r.physicallyCorrectLights=false;
  el.appendChild(r.domElement);r.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:grab';
  const lay=document.createElement('div');lay.className='hot';el.appendChild(lay);
  const sc=new T.Scene();sc.environment=envMap(r);const cam=new T.PerspectiveCamera(30,1,.1,100);cam.position.set(0,.35,7.4);
  const key=new T.DirectionalLight(0xffffff,1.6);key.position.set(3,5,6);sc.add(key);const rim=new T.DirectionalLight(0x7dd3fc,1.1);rim.position.set(-5,2,-4);sc.add(rim);sc.add(new T.AmbientLight(0x9fb7ff,.25));
  const sh=mesh(new T.PlaneGeometry(4.5,4.5),new T.MeshBasicMaterial({map:shadowTex(),transparent:true,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=-1.6;sc.add(sh);
  const pivot=new T.Group();sc.add(pivot);
  const m={el,r,sc,cam,pivot,lay,rx:-.12,ry:.6,vx:0,vy:.005,drag:false,last:0,id:null,parts:[],labels:opt.labels!==false,q:opt.q||'tinggi',zoom:7.4,onPart:opt.onPart||null,
   set(nid){while(pivot.children.length)pivot.remove(pivot.children[0]);this.id=nid;lay.innerHTML='';this.parts=[];try{const b=build(nid);pivot.add(b.w);this.parts=b.pp;this.parts.forEach((p,i)=>{const d=document.createElement('button');d.type='button';d.className='hp';d.textContent=String(i+1);d.title=p.name;d.addEventListener('click',ev=>{ev.stopPropagation();if(m.onPart)m.onPart(i,p)});p.el=d;lay.appendChild(d)})}catch(e){lay.innerHTML='<div class="no3d">Model ini gagal dimuat.</div>'}},
   setQuality(q){this.q=q;this.size()},setLabels(v){this.labels=v;lay.style.display=v?'':'none'},
   size(){const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;r.setPixelRatio(Math.min((window.devicePixelRatio||1)*(this.q==='ultra'?1.5:1),QUAL[this.q]||2));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}};
  m.set(id);if(!m.labels)lay.style.display='none';m.size();const ro=new ResizeObserver(()=>m.size());ro.observe(el);
  const cv=r.domElement;let px=0,py=0;
  cv.addEventListener('pointerdown',e=>{m.drag=true;px=e.clientX;py=e.clientY;cv.style.cursor='grabbing';try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{if(!m.drag)return;const dx=e.clientX-px,dy=e.clientY-py;px=e.clientX;py=e.clientY;m.vy=dx*.008;m.vx=dy*.006;m.ry+=m.vy;m.rx=Math.max(-1.2,Math.min(1.2,m.rx+m.vx));m.last=performance.now()});
  const up=()=>{m.drag=false;cv.style.cursor='grab'};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{if(!opt.zoom)return;e.preventDefault();m.zoom=Math.max(4,Math.min(10,m.zoom+e.deltaY*.004))},{passive:false});
  mounts.push(m);if(!running){running=true;requestAnimationFrame(loop)}return m}
 const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;const tmp=new T.Vector3();
 function loop(t){for(const m of mounts){try{if(!m.el.offsetParent||!m.el.clientWidth)continue;
   if(!m.drag){m.vx*=.9;if(performance.now()-m.last>2200){m.vy+=((reduce?0:.004)-m.vy)*.03}else m.vy*=.95;m.ry+=m.vy;m.rx+=m.vx;m.rx+=(-.12-m.rx)*.008}
   m.cam.position.z+=(m.zoom-m.cam.position.z)*.15;m.pivot.rotation.set(m.rx,m.ry,0);m.pivot.position.y=reduce?0:Math.sin(t/1100)*.05;m.r.render(m.sc,m.cam);
   if(m.labels&&m.parts.length){const W=m.el.clientWidth,H=m.el.clientHeight;m.pivot.updateMatrixWorld();for(const p of m.parts){p.o.getWorldPosition(tmp);tmp.project(m.cam);const vis=tmp.z<1&&Math.abs(tmp.x)<1.05&&Math.abs(tmp.y)<1.05;p.el.style.display=vis?'':'none';if(vis)p.el.style.transform=`translate(${(tmp.x*.5+.5)*W-14}px,${(-tmp.y*.5+.5)*H-14}px)`}}
  }catch(e){}}requestAnimationFrame(loop)}
 return {ok:true,mount,kit:{M,mesh,lathe,cyl,sph,tor,tube,rbox,strip,arc,canvasTex,dialTex,envMap,shadowTex,build,B}};
})();
