/* Simulasi ujian: OSCE, responsi, askan, dan latihan logbook. */
window.AH_SIM=function(){
const {$,esc,src,shuffle,markStudy}=AH;
const simpan=(jenis,ref,jawaban,skor)=>DB.insert('simulasi',{jenis,ref,jawaban,skor}).catch(()=>{});
let actx=null;
function bel(n){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();for(let i=0;i<(n||1);i++){const o=actx.createOscillator(),g=actx.createGain();o.type='sine';o.frequency.value=880;g.gain.setValueAtTime(.0001,actx.currentTime+i*.45);g.gain.exponentialRampToValueAtTime(.4,actx.currentTime+i*.45+.02);g.gain.exponentialRampToValueAtTime(.0001,actx.currentTime+i*.45+.4);o.connect(g);g.connect(actx.destination);o.start(actx.currentTime+i*.45);o.stop(actx.currentTime+i*.45+.42)}}catch(e){}}
AH.bel=bel;
const mmss=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
let tick=null;const stopTick=()=>{if(tick){clearInterval(tick);tick=null}};
function countdown(sec,onT,onEnd){stopTick();let left=sec;onT(left);tick=setInterval(()=>{left--;onT(left);if(left<=0){stopTick();onEnd()}},1000);return ()=>left}
const nilai=p=>p>=80?['Lulus','var(--ok)']:p>=65?['Borderline','var(--yel)']:['Belum lulus','var(--alarm)'];

/* ================= OSCE ================= */
let OS=null;
const oRoot=$('#osceRoot');
function osceMenu(){stopTick();OS=null;
 oRoot.innerHTML=`<p class="lead">Pilih cara berlatih. Mode ujian virtual meniru suasana OSCE: waktu membaca instruksi, bel, timer stasiun, pasien simulasi, dan pertanyaan penguji di akhir.</p>
 <div class="g3"><div class="card pad"><h3>Ujian virtual</h3><p class="muted">Anda memilih tindakan berikutnya secara berurutan seperti saat diuji. Nilai dihitung dari daftar tilik.</p><label for="oSt">Stasiun</label><select id="oSt"><option value="acak4">Ujian lengkap: 4 stasiun acak</option>${OSCE.map((o,i)=>`<option value="${i}">${esc(o.n)}</option>`).join('')}</select><label class="chk"><input type="checkbox" id="oBel" checked> Bunyikan bel</label><div class="btns"><button id="oGo">Mulai ujian</button></div></div>
 <div class="card pad"><h3>Penilaian daftar tilik</h3><p class="muted">Untuk berlatih di laboratorium bersama teman: satu orang menjadi penguji dan menilai langsung dengan daftar tilik.</p><label for="oSt2">Stasiun</label><select id="oSt2">${OSCE.map((o,i)=>`<option value="${i}">${esc(o.n)}</option>`).join('')}</select><div class="btns"><button id="oCk">Buka daftar tilik</button></div></div>
 <div class="card pad"><h3>Berpasangan online</h3><p class="muted">Teman Anda menjadi penguji dari perangkatnya sendiri. Timer dan nilai tersinkron.</p><div class="btns"><a class="btn" href="#online">Buka main bareng</a></div></div></div>
 <h2 style="margin-top:26px">Riwayat ujian</h2><div id="oHist" class="card pad"><p class="muted">Memuat…</p></div>`;
 $('#oGo').onclick=()=>{const v=$('#oSt').value;const list=v==='acak4'?shuffle(OSCE.map((o,i)=>i)).slice(0,4):[+v];OS={list,k:0,bel:$('#oBel').checked,hasil:[]};stationStart()};
 $('#oCk').onclick=()=>checklist(+$('#oSt2').value);
 DB.list('simulasi',{eq:{jenis:'osce'},limit:20}).then(rs=>{$('#oHist').innerHTML=rs.length?`<div class="scroll"><table><thead><tr><th>Tanggal</th><th>Stasiun</th><th>Nilai</th></tr></thead><tbody>${rs.map(r=>`<tr><td>${new Date(r.created_at).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'})}</td><td>${esc(r.ref)}</td><td class="n">${r.skor}%</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">Belum ada riwayat.</p>'}).catch(e=>$('#oHist').textContent=e.message)}
function phaseBar(p){const ph=['Membaca instruksi','Stasiun','Pertanyaan penguji','Hasil'];return `<div class="phase">${ph.map((x,i)=>`<span class="${i===p?'on':i<p?'done':''}">${x}</span>`).join('')}</div>`}
function stationStart(){const o=OSCE[OS.list[OS.k]];if(OS.bel)bel(1);
 oRoot.innerHTML=`<div class="hud"><span>Stasiun ${OS.k+1} dari ${OS.list.length}</span><span class="bigtimer" id="oT"></span></div>${phaseBar(0)}<div class="card pad"><h2>${esc(o.n)}</h2><div class="sub">Instruksi untuk peserta</div><div class="casebox">${esc(o.sk)}</div><p class="muted" style="margin-top:12px">Waktu stasiun: ${o.w} menit. Baca instruksi dengan saksama. Anda akan menjawab langkah demi langkah seperti melakukan tindakan di depan penguji.</p><div class="btns"><button id="oMasuk">Masuk ruangan sekarang</button></div></div>`;
 countdown(60,l=>{const t=$('#oT');if(t)t.textContent=mmss(l)},()=>stationRun());$('#oMasuk').onclick=stationRun}
function stationRun(){stopTick();const o=OSCE[OS.list[OS.k]];if(OS.bel)bel(2);
 const pool=[];OSCE.forEach((x,i)=>{if(i!==OS.list[OS.k])x.it.forEach(t=>pool.push(t))});
 const st={o,i:0,sc:o.it.map(()=>0),wrong:0,pool,lines:(o.pp||[]).slice(),said:[]};OS.cur=st;
 countdown(o.w*60,l=>{const t=$('#oT');if(t){t.textContent=mmss(l);t.classList.toggle('low',l<=60)}},()=>{if(OS.bel)bel(3);vivaStart()});renderStep()}
function renderStep(){const st=OS.cur,o=st.o;if(st.i>=o.it.length){vivaStart();return}
 const later=o.it.slice(st.i+1);const dis=shuffle(shuffle(st.pool).slice(0,2).concat(shuffle(later).slice(0,1))).slice(0,3);const opts=shuffle([o.it[st.i],...dis]);
 if(st.lines.length&&(st.i===0||st.i===Math.floor(o.it.length/2)||st.i===o.it.length-2)){st.said.push(st.lines.shift())}
 const timer=$('#oT')?$('#oT').outerHTML:'<span class="bigtimer" id="oT"></span>';
 oRoot.innerHTML=`<div class="hud"><span>Stasiun ${OS.k+1}/${OS.list.length} · ${esc(o.n)}</span>${timer}</div>${phaseBar(1)}<div class="g2"><div class="card pad">
 ${st.said.map(s=>`<div class="examiner" style="margin-bottom:10px"><div class="avatar" style="background:linear-gradient(140deg,#92400e,#b45309)">P</div><div class="bubble pas"><b>Pasien:</b> ${esc(s)}</div></div>`).join('')}
 <div class="examiner"><div class="avatar">PJ</div><div class="bubble">Silakan lanjutkan. Apa yang Anda lakukan berikutnya?</div></div>
 <div style="margin-top:12px">${opts.map(t=>`<button class="opt" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div><p class="fieldfb no" id="oFb"></p></div>
 <div class="card pad"><h3>Langkah yang sudah dilakukan</h3><ol>${o.it.slice(0,st.i).map((t,j)=>`<li>${esc(t)} <span class="small">(${st.sc[j]} poin)</span></li>`).join('')||'<li class="muted">Belum ada.</li>'}</ol><p class="small">Kesalahan memilih: ${st.wrong}. Langkah yang dipilih tepat pada percobaan pertama bernilai 2, setelah salah bernilai 1.</p><div class="btns"><button class="ghost" id="oSelesai">Akhiri stasiun lebih awal</button></div></div></div>`;
 oRoot.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const t=b.dataset.t;if(t===o.it[st.i]){if(st.sc[st.i]===0&&!b.dataset.retry)st.sc[st.i]=st.tried?1:2;st.tried=false;st.i++;renderStep()}else{st.wrong++;st.tried=true;b.classList.add('no');b.disabled=true;$('#oFb').textContent=later.includes(t)?'Langkah itu benar, tetapi belum saatnya. Perhatikan urutan.':'Langkah itu tidak sesuai untuk stasiun ini.'}});
 $('#oSelesai').onclick=()=>{stopTick();vivaStart()}}
function vivaStart(){stopTick();const st=OS.cur,o=st.o;st.vi=0;st.vs=[];if(!(o.viva||[]).length){stationEnd();return}renderViva()}
function renderViva(){const st=OS.cur,o=st.o;if(st.vi>=o.viva.length){stationEnd();return}const [q,a]=o.viva[st.vi];
 oRoot.innerHTML=`<div class="hud"><span>Stasiun ${OS.k+1}/${OS.list.length} · ${esc(o.n)}</span></div>${phaseBar(2)}<div class="card pad"><div class="examiner"><div class="avatar">PJ</div><div class="bubble">${esc(q)}</div></div><label for="vAns" style="margin-top:14px">Jawaban Anda</label><textarea id="vAns"></textarea><div class="btns"><button id="vCek">Selesai menjawab</button></div><div id="vModel"></div></div>`;
 $('#vCek').onclick=()=>{$('#vCek').disabled=true;$('#vModel').innerHTML=`<div class="ingat"><b>Jawaban yang diharapkan:</b> ${esc(a)}</div><div class="btns"><button id="vYa">Jawaban saya sesuai</button><button class="ghost" id="vTdk">Kurang sesuai</button></div>`;$('#vYa').onclick=()=>{st.vs.push(1);st.vi++;renderViva()};$('#vTdk').onclick=()=>{st.vs.push(0);st.vi++;renderViva()}}}
function stationEnd(){const st=OS.cur,o=st.o;const it=Math.round(st.sc.reduce((a,x)=>a+x,0)/(o.it.length*2)*100);const vv=st.vs&&st.vs.length?Math.round(st.vs.reduce((a,x)=>a+x,0)/st.vs.length*100):it;const tot=Math.round(it*.8+vv*.2);
 OS.hasil.push({n:o.n,it,vv,tot,sc:st.sc,items:o.it});simpan('osce',o.n,{items:st.sc,viva:st.vs||[]},tot);markStudy();
 OS.k++;if(OS.k<OS.list.length){if(OS.bel)bel(3);oRoot.innerHTML=`${phaseBar(3)}<div class="card pad"><h2>Stasiun selesai</h2><p class="muted">Bergeser ke stasiun berikutnya…</p><div class="btns"><button id="oNext">Lanjut ke stasiun ${OS.k+1}</button></div></div>`;$('#oNext').onclick=stationStart;return}
 const avg=Math.round(OS.hasil.reduce((a,h)=>a+h.tot,0)/OS.hasil.length);const [lbl,col]=nilai(avg);
 oRoot.innerHTML=`${phaseBar(3)}<div class="card pad"><h2>Rapor OSCE</h2><p class="res" style="color:${col}">${avg}% · ${lbl}</p><p class="small">Nilai = 80% daftar tilik + 20% pertanyaan penguji. Batas pada latihan ini: ≥ 80 lulus, 65–79 borderline. Batas resmi mengikuti institusi.</p>
 <div class="scroll"><table><thead><tr><th>Stasiun</th><th>Daftar tilik</th><th>Penguji</th><th>Total</th></tr></thead><tbody>${OS.hasil.map(h=>`<tr><td>${esc(h.n)}</td><td class="n">${h.it}%</td><td class="n">${h.vv}%</td><td class="n">${h.tot}%</td></tr>`).join('')}</tbody></table></div>
 ${OS.hasil.map(h=>`<details class="card t" style="margin-top:10px"><summary><h3>${esc(h.n)}</h3><span class="tag">${h.tot}%</span></summary><div class="bd"><ol>${h.items.map((t,j)=>`<li>${esc(t)} — <b style="color:${h.sc[j]===2?'var(--ok)':h.sc[j]===1?'var(--yel)':'var(--alarm)'}">${h.sc[j]} poin</b></li>`).join('')}</ol></div></details>`).join('')}
 <div class="btns"><button id="oUlang">Ujian lagi</button></div></div>`;$('#oUlang').onclick=osceMenu}
function checklist(i){stopTick();const o=OSCE[i];const sc={},kr={};let left=o.w*60,run=false;
 const draw=()=>{const tot=o.it.reduce((a,x,j)=>a+(sc[j]??0),0),max=o.it.length*2,pct=Math.round(tot/max*100),k=o.kr.some((x,j)=>kr[j]);const [lbl,col]=k?['Belum lulus (kesalahan kritis)','var(--alarm)']:nilai(pct);
  oRoot.innerHTML=`<div class="hud"><span>${esc(o.n)}</span><span class="bigtimer${left<=60?' low':''}" id="ckT">${mmss(left)}</span></div><div class="g2"><div class="card pad"><div class="sub" style="margin-top:0">Instruksi peserta</div><div class="casebox">${esc(o.sk)}</div><div class="btns"><button id="ckGo">${run?'Jeda':'Mulai timer'}</button><button class="ghost" id="ckRs">Ulang timer</button><button class="ghost" id="ckBack">Kembali</button></div>
  <div class="sub">Daftar tilik</div>${o.it.map((x,j)=>`<div class="oi"><span>${j+1}. ${esc(x)}</span><span class="seg">${[0,1,2].map(v=>`<button class="s${v}" data-r="${j}" data-v="${v}" aria-pressed="${sc[j]===v}">${v}</button>`).join('')}</span></div>`).join('')}</div>
  <div class="card pad"><h3>Hasil</h3><p class="res" style="color:${col}">${pct}%</p><p class="muted">${lbl} · ${tot} dari ${max} poin</p><div class="sub">Kesalahan kritis</div>${o.kr.map((x,j)=>`<label class="chk"><input type="checkbox" data-k="${j}"${kr[j]?' checked':''}> ${esc(x)}</label>`).join('')}
  ${(o.pp||[]).length?`<div class="sub">Naskah pasien simulasi</div>${o.pp.map(x=>`<div class="bubble pas" style="margin:6px 0">${esc(x)}</div>`).join('')}`:''}
  ${(o.viva||[]).length?`<div class="sub">Pertanyaan penguji</div>${o.viva.map(([q,a])=>`<details><summary>${esc(q)}</summary><p class="muted">${esc(a)}</p></details>`).join('')}`:''}
  <div class="ingat"><b>Tips:</b> ${esc(o.tip)}</div>${src(o.s)}<div class="btns"><button id="ckSave">Simpan hasil</button></div><p class="small" id="ckMsg"></p></div></div>`;
  $('#ckGo').onclick=()=>{if(run){run=false;stopTick();draw();return}run=true;tick=setInterval(()=>{left=Math.max(0,left-1);const t=$('#ckT');if(t){t.textContent=mmss(left);t.classList.toggle('low',left<=60)}if(!left){stopTick();run=false;bel(3)}},1000);draw()};
  $('#ckRs').onclick=()=>{stopTick();run=false;left=o.w*60;draw()};$('#ckBack').onclick=osceMenu;
  oRoot.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{sc[+b.dataset.r]=+b.dataset.v;draw()});oRoot.querySelectorAll('[data-k]').forEach(c=>c.onchange=()=>{kr[+c.dataset.k]=c.checked;draw()});
  $('#ckSave').onclick=async()=>{await simpan('osce',o.n+' (daftar tilik)',{items:o.it.map((x,j)=>sc[j]??0),kritis:kr},k?0:pct);markStudy();$('#ckMsg').textContent='Hasil tersimpan di riwayat.'}};draw()}
AH.pages.osce=()=>{if(!OS)osceMenu()};AH.osceMenu=osceMenu;

/* ================= RESPONSI ================= */
const STOP=new Set('yang dan atau untuk dengan pada dari dalam adalah ini itu bila jika agar karena sehingga oleh akan dapat lebih juga serta tidak setelah sebelum saat secara harus bisa atas bawah antara sampai hingga sesuai lalu maka ada misalnya seperti yaitu tiap setiap masing dua tiga satu'.split(' '));
function kunci(r){if(r.kw&&r.kw.length)return r.kw;const w=(r.a||'').toLowerCase().replace(/[^a-z0-9₂,%.\- ]/gi,' ').split(/\s+/).map(x=>x.replace(/^[.,\-]+|[.,\-]+$/g,'')).filter(x=>x&&!STOP.has(x)&&(x.length>=6||/\d/.test(x)));return [...new Set(w)].slice(0,8)}
const cocok=(ans,k)=>{const a=ans.toLowerCase();const s=k.toLowerCase();return a.includes(s.length>7?s.slice(0,Math.max(6,s.length-2)):s)};
let RS=null;const rRoot=$('#respRoot');
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function bicara(t){try{if(!RS||!RS.suara||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='id-ID';u.rate=.98;speechSynthesis.speak(u)}catch(e){}}
function respMenu(){stopTick();RS=null;const tp=[...new Set(RESPONSI.map(r=>r.t))];
 rRoot.innerHTML=`<p class="lead">Penguji virtual mengajukan pertanyaan satu per satu dengan batas waktu, seperti responsi di depan dosen. Jawab dengan mengetik atau berbicara (di browser yang mendukung), lalu bandingkan dengan jawaban yang diharapkan.</p>
 <div class="g2"><div class="card pad"><h3>Atur sesi</h3><label>Topik</label><div class="chips" id="rTp"><button data-t="Semua" aria-pressed="true">Semua</button>${tp.map(t=>`<button data-t="${esc(t)}" aria-pressed="false">${esc(t)}</button>`).join('')}</div>
 <div class="row"><div><label for="rN">Jumlah pertanyaan</label><select id="rN"><option>5</option><option selected>10</option><option>15</option></select></div><div><label for="rW">Waktu per pertanyaan</label><select id="rW"><option value="60">60 detik</option><option value="90" selected>90 detik</option><option value="120">120 detik</option></select></div></div>
 <label class="chk"><input type="checkbox" id="rSuara" ${window.speechSynthesis?'checked':''}> Penguji membacakan pertanyaan</label>
 <div class="btns"><button id="rGo">Mulai responsi</button><a class="btn ghost" href="#online">Responsi berpasangan online</a></div></div>
 <div class="card pad"><h3>Tips responsi</h3><ul><li>Jawab dengan pola: definisi, klasifikasi, mekanisme, contoh, dan implikasi bagi pasien.</li><li>Sebut angka penting dengan satuan (misalnya 20–30 cmH₂O).</li><li>Bila tidak tahu, jawab jujur lalu sebutkan apa yang akan dilakukan untuk keselamatan pasien.</li></ul><div id="rHist"></div></div></div>`;
 rRoot.querySelectorAll('#rTp button').forEach(b=>b.onclick=()=>{if(b.dataset.t==='Semua'){rRoot.querySelectorAll('#rTp button').forEach(x=>x.setAttribute('aria-pressed',x===b))}else{rRoot.querySelector('#rTp [data-t="Semua"]').setAttribute('aria-pressed','false');b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true')}});
 $('#rGo').onclick=()=>{const sel=[...rRoot.querySelectorAll('#rTp [aria-pressed=true]')].map(b=>b.dataset.t);const pool=RESPONSI.filter(r=>sel.includes('Semua')||!sel.length||sel.includes(r.t));RS={q:shuffle(pool).slice(0,+$('#rN').value),i:0,w:+$('#rW').value,suara:$('#rSuara').checked,hasil:[]};respAsk()};
 DB.list('simulasi',{eq:{jenis:'responsi'},limit:10}).then(rs=>{$('#rHist').innerHTML=rs.length?`<div class="sub">Riwayat</div>`+rs.map(r=>`<div class="kv"><span>${new Date(r.created_at).toLocaleDateString('id-ID')} · ${esc(r.ref)}</span><b>${r.skor}%</b></div>`).join(''):''}).catch(()=>{})}
function respAsk(){const r=RS.q[RS.i];if(!r){respEnd();return}
 rRoot.innerHTML=`<div class="hud"><span>Pertanyaan ${RS.i+1} dari ${RS.q.length} · ${esc(r.t)}</span><span class="bigtimer" id="rT"></span></div><div class="card pad"><div class="examiner"><div class="avatar">PJ</div><div class="bubble" style="font-size:19px">${esc(r.q)}</div></div>
 <label for="rAns" style="margin-top:16px">Jawaban Anda</label><textarea id="rAns" style="min-height:150px" placeholder="Ketik jawaban, atau tekan tombol mikrofon lalu bicara."></textarea>
 <div class="btns"><button id="rDone">Selesai menjawab</button>${SR?'<button class="ghost" id="rMic">Jawab dengan suara</button>':''}<button class="ghost" id="rUlangSuara">Ulangi pertanyaan</button></div><p class="small" id="rMicMsg"></p></div>`;
 bicara(r.q);$('#rUlangSuara').onclick=()=>bicara(r.q);
 if(SR){let rec=null;$('#rMic').onclick=()=>{try{if(rec){rec.stop();return}rec=new SR();rec.lang='id-ID';rec.continuous=true;rec.interimResults=false;rec.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)$('#rAns').value+=(($('#rAns').value?' ':'')+e.results[i][0].transcript)};rec.onend=()=>{rec=null;const b=$('#rMic');if(b)b.textContent='Jawab dengan suara';$('#rMicMsg').textContent=''};rec.start();$('#rMic').textContent='Berhenti merekam';$('#rMicMsg').textContent='Mendengarkan… bicara dengan jelas.'}catch(e){$('#rMicMsg').textContent='Mikrofon tidak dapat dipakai di browser ini.'}}}
 countdown(RS.w,l=>{const t=$('#rT');if(t){t.textContent=mmss(l);t.classList.toggle('low',l<=15)}},()=>respNilai(true));$('#rDone').onclick=()=>respNilai(false)}
function respNilai(habis){stopTick();try{speechSynthesis&&speechSynthesis.cancel()}catch(e){}const r=RS.q[RS.i],ans=($('#rAns')||{}).value||'';const k=kunci(r);const hit=k.filter(x=>cocok(ans,x));const p=k.length?Math.round(hit.length/k.length*100):0;RS.hasil.push({q:r.q,p,t:r.t});
 rRoot.innerHTML=`<div class="hud"><span>Pertanyaan ${RS.i+1} dari ${RS.q.length}</span><span class="res" style="font-size:32px">${p}%</span></div><div class="card pad">${habis?'<p class="fieldfb no">Waktu habis.</p>':''}<div class="examiner"><div class="avatar">PJ</div><div class="bubble">${esc(r.q)}</div></div>
 <div class="sub">Jawaban Anda</div><div class="casebox">${esc(ans||'(kosong)')}</div><div class="sub">Kata kunci yang diharapkan</div><div class="kw">${k.map(x=>`<span class="${hit.includes(x)?'hit':'miss'}">${esc(x)}</span>`).join('')}</div>
 <div class="ingat"><b>Jawaban model:</b> ${esc(r.a)}</div>${src(r.s)}<p class="small">Penilaian kata kunci bersifat bantuan. Nilai akhir tetap ditentukan pemahaman Anda; bandingkan isi, bukan hanya kata.</p><div class="btns"><button id="rNext">${RS.i+1<RS.q.length?'Pertanyaan berikutnya':'Lihat hasil'}</button></div></div>`;
 $('#rNext').onclick=()=>{RS.i++;respAsk()}}
function respEnd(){const avg=RS.hasil.length?Math.round(RS.hasil.reduce((a,h)=>a+h.p,0)/RS.hasil.length):0;const [lbl,col]=nilai(avg);const topik=[...new Set(RS.hasil.map(h=>h.t))].join(', ');simpan('responsi',topik.slice(0,80),{hasil:RS.hasil},avg);markStudy();
 rRoot.innerHTML=`<div class="card pad"><h2>Hasil responsi</h2><p class="res" style="color:${col}">${avg}% · ${lbl}</p><div class="scroll"><table><thead><tr><th>Pertanyaan</th><th>Kata kunci</th></tr></thead><tbody>${RS.hasil.map(h=>`<tr><td>${esc(h.q)}</td><td class="n">${h.p}%</td></tr>`).join('')}</tbody></table></div><div class="btns"><button id="rAgain">Sesi baru</button></div></div>`;$('#rAgain').onclick=respMenu}
AH.pages.responsi=()=>{if(!RS)respMenu()};AH.kunciResponsi=kunci;AH.cocok=cocok;

/* ================= ASKAN ================= */
const aRoot=$('#askanRoot');let AK=null;
function askanMenu(){AK=null;aRoot.innerHTML=`<p class="lead">Latih alur asuhan kepenataan anestesi: pengkajian, masalah, tujuan, intervensi, dan evaluasi. Setiap langkah dibandingkan dengan jawaban model.</p><div class="g3">${ASKAN.map((a,i)=>`<div class="card pad"><span class="tag">${esc(a.fase)}</span><h3 style="margin-top:8px">${esc(a.j)}</h3><p class="muted">${esc(a.kasus.slice(0,140))}…</p><div class="btns"><button data-a="${i}">Kerjakan</button></div></div>`).join('')}</div>`;aRoot.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{AK={a:ASKAN[+b.dataset.a],s:0,j:{}};askanStep()})}
function askanStep(){const a=AK.a,s=AK.s;const steps=['Pengkajian','Masalah','Tujuan','Intervensi','Evaluasi','Hasil'];
 const head=`<div class="phase">${steps.map((x,i)=>`<span class="${i===s?'on':i<s?'done':''}">${x}</span>`).join('')}</div><div class="card pad"><h2>${esc(a.j)}</h2><div class="casebox">${esc(a.kasus)}</div></div>`;
 const box=(inner)=>{aRoot.innerHTML=head+`<div class="card pad" style="margin-top:14px">${inner}</div>`};
 if(s===0){box(`<h3>1. Pengkajian</h3><p class="muted">Pisahkan data subjektif (yang dikatakan pasien atau keluarga) dan data objektif (hasil pengamatan dan pemeriksaan).</p><div class="row"><div><label for="akDs">Data subjektif</label><textarea id="akDs">${esc(AK.j.ds||'')}</textarea></div><div><label for="akDo">Data objektif</label><textarea id="akDo">${esc(AK.j.do||'')}</textarea></div></div><div class="btns"><button id="akN">Periksa</button></div><div id="akFb"></div>`);
  $('#akN').onclick=()=>{AK.j.ds=$('#akDs').value;AK.j.do=$('#akDo').value;$('#akFb').innerHTML=`<div class="g2" style="margin-top:12px"><div class="ingat"><b>Data subjektif model:</b><ul>${a.ds.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div class="ingat"><b>Data objektif model:</b><ul>${a.do.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div><div class="btns"><button id="akL">Lanjut ke masalah</button></div>`;$('#akL').onclick=()=>{AK.s=1;askanStep()}}}
 if(s===1||s===3){const key=s===1?'masalah':'intervensi';const list=AK['ord'+s]=AK['ord'+s]||shuffle(a[key].map((x,i)=>i));
  box(`<h3>${s===1?'2. Masalah kepenataan anestesi':'4. Intervensi'}</h3><p class="muted">Pilih semua yang tepat.</p>${list.map(i=>`<label class="chk"><input type="checkbox" data-i="${i}"> ${esc(a[key][i][0])}</label>`).join('')}<div class="btns"><button id="akC">Periksa</button></div><div id="akFb"></div>`);
  $('#akC').onclick=()=>{const pick=[...aRoot.querySelectorAll('[data-i]')].filter(c=>c.checked).map(c=>+c.dataset.i);const benar=a[key].map((x,i)=>i).filter(i=>a[key][i][1]);const tp=pick.filter(i=>a[key][i][1]).length,fp=pick.length-tp;const p=Math.max(0,Math.round((tp-fp)/benar.length*100));AK.j[key]={pick,p};
   aRoot.querySelectorAll('[data-i]').forEach(c=>{const i=+c.dataset.i;c.disabled=true;c.parentElement.style.color=a[key][i][1]?'#bbf7d0':(c.checked?'#fecdd3':'')});
   $('#akFb').innerHTML=`<p class="res" style="font-size:30px">${p}%</p>${a[key].filter(x=>x[2]).map(x=>`<p class="small">${x[1]?'Tepat':'Kurang tepat'}: ${esc(x[0])}${x[2]?' — '+esc(x[2]):''}</p>`).join('')}<div class="btns"><button id="akL">Lanjut</button></div>`;$('#akL').onclick=()=>{AK.s++;askanStep()};$('#akC').disabled=true}}
 if(s===2||s===4){const key=s===2?'tujuan':'evaluasi';box(`<h3>${s===2?'3. Tujuan dan kriteria hasil':'5. Evaluasi'}</h3><textarea id="akT">${esc(AK.j[key]||'')}</textarea><div class="btns"><button id="akC">Bandingkan</button></div><div id="akFb"></div>`);
  $('#akC').onclick=()=>{AK.j[key]=$('#akT').value;$('#akFb').innerHTML=`<div class="ingat"><b>Model:</b> ${esc(a[key])}</div><p class="small">Tujuan yang baik bersifat spesifik, terukur, dan memiliki batas waktu.</p><div class="btns"><button id="akL">Lanjut</button></div>`;$('#akL').onclick=()=>{AK.s++;askanStep()}}}
 if(s===5){const p=Math.round(((AK.j.masalah||{}).p||0)*.5+((AK.j.intervensi||{}).p||0)*.5);const [lbl,col]=nilai(p);simpan('askan',a.j,AK.j,p);markStudy();
  box(`<h3>Hasil</h3><p class="res" style="color:${col}">${p}% · ${lbl}</p><p class="muted">Nilai dihitung dari ketepatan masalah dan intervensi. Bagian pengkajian, tujuan, dan evaluasi dinilai mandiri dengan membandingkan jawaban model.</p>${src(a.s)}<div class="btns"><button id="akM">Kasus lain</button></div>`);$('#akM').onclick=askanMenu}}
AH.pages.askan=()=>{if(!AK)askanMenu()};

/* ================= LATIHAN LOGBOOK ================= */
const lRoot=$('#logsimRoot');let LS=null;
function logMenu(){LS=null;lRoot.innerHTML=`<p class="lead">Baca narasi kasus, lalu tulis logbook seolah Anda yang menangani pasien. Sistem memeriksa kelengkapan dan isi penting, seperti dosis dan jam obat.</p><div class="g3">${LOGSIM.map((a,i)=>`<div class="card pad"><h3>${esc(a.j)}</h3><p class="muted">${esc(a.narasi.slice(0,130))}…</p><div class="btns"><button data-l="${i}">Kerjakan</button></div></div>`).join('')}</div>`;lRoot.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{LS=LOGSIM[+b.dataset.l];logForm()})}
function logForm(){const a=LS;lRoot.innerHTML=`<div class="g2"><div class="card pad"><h3>Narasi kasus</h3><div class="casebox">${esc(a.narasi)}</div><p class="small" style="margin-top:10px">Tips: tulis obat dengan format "jam – nama obat – dosis – rute". Gunakan inisial pasien untuk menjaga kerahasiaan.</p></div>
 <form class="card pad" id="lsF"><h3>Logbook Anda</h3>${a.wajib.map(([k,l])=>`<label for="ls_${k}">${esc(l)}</label>${['obat','kejadian','refleksi','tindakan'].includes(k)?`<textarea id="ls_${k}"></textarea>`:`<input id="ls_${k}">`}<div class="fieldfb" id="fb_${k}"></div>`).join('')}<div class="btns"><button type="submit">Periksa logbook</button><button type="button" class="ghost" id="lsBack">Kembali</button></div><div id="lsRes"></div></form></div>`;
 $('#lsBack').onclick=logMenu;
 $('#lsF').addEventListener('submit',e=>{e.preventDefault();let ok=0;const ans={};a.wajib.forEach(([k,l])=>{const v=$('#ls_'+k).value.trim();ans[k]=v;let good=!!v,why=v?'':'Belum diisi.';
   if(v&&a.kunci&&a.kunci[k]){const miss=a.kunci[k].filter(w=>!v.toLowerCase().includes(w));if(miss.length){good=false;why='Masih kurang: '+miss.join(', ')+'.'}}
   if(v&&k==='obat'&&!/\d{1,2}[.:]\d{2}/.test(v)){good=false;why=(why?why+' ':'')+'Cantumkan jam pemberian (misalnya 08.10).'}
   if(v&&k==='identitas'&&/[a-z]{3,}\s[a-z]{3,}/i.test(v)&&!/\b[A-Z]\.|^[A-Z]{1,3}\b|ny\.|tn\.|an\./i.test(v)){why='Pertimbangkan memakai inisial untuk kerahasiaan pasien.'}
   if(good)ok++;const f=$('#fb_'+k);f.className='fieldfb '+(good?'ok':'no');f.textContent=good?'Sudah sesuai.':why});
  const p=Math.round(ok/a.wajib.length*100);simpan('logsim',a.j,ans,p);markStudy();const [lbl,col]=nilai(p);
  $('#lsRes').innerHTML=`<p class="res" style="color:${col};margin-top:12px">${p}% · ${lbl}</p>${src(a.s)}<div class="btns"><button type="button" id="lsCopy">Salin ke logbook saya</button></div>`;
  $('#lsCopy').onclick=()=>AH.logbookPrefill({lgOp:ans.tindakan||'',lgObat:ans.obat||'',lgKej:ans.kejadian||'',lgRef:ans.refleksi||'',lgU:ans.identitas||'',lgTek:ans.jalan||''})})}
AH.pages.logsim=()=>{if(!LS)logMenu()};
};
