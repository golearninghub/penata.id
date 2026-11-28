/* Halaman pribadi: diary & progres, logbook, masukan. */
window.AH_PRIBADI=function(){
const {$,esc,TODAY,addDays,markStudy}=AH;
const MOOD=['Sangat lelah','Lelah','Biasa','Semangat','Sangat semangat'];
const tgl=d=>new Date(d+'T00:00:00').toLocaleDateString('id-ID',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
const msg=(el,t,ok)=>{el.innerHTML=t?`<div class="${ok?'okmsg':'err'}">${esc(t)}</div>`:''};
async function hitungMinggu(){try{const rows=await DB.list('diary',{order:'tanggal',limit:60});const awal=addDays(TODAY,-6);AH.menitMinggu=rows.filter(r=>r.tanggal>=awal).reduce((a,r)=>a+(r.menit_belajar||0),0);const el=$('#vRR');if(el)el.textContent=AH.menitMinggu}catch(e){}}

/* ---------- DIARY & PROGRES ---------- */
let dEdit=null,dMood=3,dRows=[];
$('#diaryRoot').innerHTML=`<div class="g2">
<form class="card pad" id="dForm"><h3 id="dTitle">Catatan hari ini</h3>
<div class="row"><div><label for="dTgl">Tanggal</label><input type="date" id="dTgl" required></div><div><label for="dMenit">Lama belajar (menit)</label><input type="number" id="dMenit" min="0" step="5" value="60"></div></div>
<label for="dJudul">Judul</label><input id="dJudul" placeholder="Misalnya: belajar anestesi spinal">
<label>Suasana hati</label><div class="mood" id="dMood">${MOOD.map((m,i)=>`<button type="button" data-m="${i+1}" aria-pressed="${i===2}">${m}</button>`).join('')}</div>
<label for="dTopik">Topik yang dipelajari</label><select id="dTopik" multiple size="5"></select><p class="small">Tahan Ctrl (atau ketuk di HP) untuk memilih lebih dari satu.</p>
<label for="dIsi">Catatan</label><textarea id="dIsi" placeholder="Apa yang dipelajari, yang masih bingung, rencana besok…" style="min-height:140px"></textarea>
<div class="btns"><button type="submit" id="dSave">Simpan catatan</button><button type="button" class="ghost" id="dBatal" hidden>Batal edit</button></div><div id="dMsg"></div></form>
<div><div class="card pad"><h3>Progres belajar</h3><div id="dStat"></div></div><div class="card pad" style="margin-top:14px"><h3>12 minggu terakhir</h3><div class="heat" id="dHeat"></div><p class="small" style="margin-top:8px">Makin terang berarti makin lama belajar (dari diary).</p></div><div class="card pad" style="margin-top:14px"><h3>Menit belajar 14 hari terakhir</h3><div id="dBars"></div></div></div>
</div><h2 style="margin-top:28px">Catatan harian</h2><div id="dList"></div>`;
$('#dTopik').innerHTML=TOPIK.map(t=>`<option value="${esc(t.j)}">${esc(t.j)}</option>`).join('');
$('#dMood').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;dMood=+b.dataset.m;[...$('#dMood').children].forEach(x=>x.setAttribute('aria-pressed',x===b))});
function resetForm(){dEdit=null;$('#dTgl').value=TODAY;$('#dMenit').value=60;$('#dJudul').value='';$('#dIsi').value='';[...$('#dTopik').options].forEach(o=>o.selected=false);dMood=3;[...$('#dMood').children].forEach((x,i)=>x.setAttribute('aria-pressed',i===2));$('#dTitle').textContent='Catatan hari ini';$('#dSave').textContent='Simpan catatan';$('#dBatal').hidden=true}
$('#dBatal').onclick=resetForm;
$('#dForm').addEventListener('submit',async e=>{e.preventDefault();const row={tanggal:$('#dTgl').value||TODAY,judul:$('#dJudul').value.trim(),isi:$('#dIsi').value,mood:dMood,menit_belajar:parseInt($('#dMenit').value)||0,topik:[...$('#dTopik').selectedOptions].map(o=>o.value)};
 msg($('#dMsg'),'Menyimpan…',true);try{if(dEdit)await DB.update('diary',dEdit,row);else await DB.insert('diary',row);markStudy();msg($('#dMsg'),'Tersimpan.',true);resetForm();loadDiary()}catch(er){msg($('#dMsg'),er.message)}});
async function loadDiary(){try{dRows=await DB.list('diary',{order:'tanggal'})}catch(e){$('#dList').innerHTML=`<p class="err">${esc(e.message)}</p>`;return}renderDiary();hitungMinggu()}
function renderDiary(){
 $('#dList').innerHTML=dRows.length?dRows.map(r=>`<div class="card entry"><div class="meta">${tgl(r.tanggal)} · ${r.menit_belajar||0} menit · ${esc(MOOD[(r.mood||3)-1])}</div><h3>${esc(r.judul||'Tanpa judul')}</h3>${(r.topik||[]).length?`<div class="kw">${r.topik.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:''}<p>${esc(r.isi||'')}</p><div class="btns"><button class="ghost" data-ed="${r.id}">Ubah</button><button class="ghost" data-del="${r.id}">Hapus</button></div></div>`).join(''):'<p class="muted">Belum ada catatan. Tulis catatan pertama hari ini.</p>';
 const by={};dRows.forEach(r=>by[r.tanggal]=(by[r.tanggal]||0)+(r.menit_belajar||0));
 const cells=[];for(let i=83;i>=0;i--){const d=addDays(TODAY,-i),m=by[d]||0;cells.push(`<i title="${d}: ${m} menit" class="${m>=120?'l3':m>=60?'l2':m>0?'l1':''}"></i>`)}$('#dHeat').innerHTML=cells.join('');
 const last=[];for(let i=13;i>=0;i--){const d=addDays(TODAY,-i);last.push([d,by[d]||0])}const mx=Math.max(60,...last.map(x=>x[1]));$('#dBars').innerHTML=last.map(([d,m])=>`<div class="bar"><span>${new Date(d+'T00:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'short'})}</span><span class="tr"><i style="width:${m/mx*100}%"></i></span><b>${m} mnt</b></div>`).join('');
 const total=dRows.reduce((a,r)=>a+(r.menit_belajar||0),0),qs=AH.quizStat(),qb=Object.values(qs).reduce((a,s)=>a+s.b,0),qn=Object.values(qs).reduce((a,s)=>a+s.n,0),mb=AH.misiBest(),mv=Object.values(mb);
 $('#dStat').innerHTML=`<div class="kv"><span>Total waktu belajar</span><b>${Math.floor(total/60)} jam ${total%60} menit</b><span>Streak hari belajar</span><b>${AH.streak()} hari</b><span>Topik materi selesai</span><b>${AH.donePct()}%</b><span>Ketepatan kuis</span><b>${qn?Math.round(qb/qn*100)+'% dari '+qn+' soal':'belum ada'}</b><span>Misi kamar operasi selesai</span><b>${mv.length} dari ${MISI_DATA.length}</b><span>Rata-rata skor misi</span><b>${mv.length?Math.round(mv.reduce((a,x)=>a+x,0)/mv.length)+'%':'–'}</b><span>Catatan diary</span><b>${dRows.length}</b></div><div id="dSim" class="small" style="margin-top:10px"></div>`;
 DB.list('simulasi',{limit:200}).then(rs=>{const c={};rs.forEach(r=>{c[r.jenis]=c[r.jenis]||[];c[r.jenis].push(r.skor||0)});const nm={osce:'OSCE',responsi:'Responsi',askan:'Askan',logsim:'Latihan logbook'};$('#dSim').innerHTML=Object.keys(nm).map(k=>`${nm[k]}: ${(c[k]||[]).length} sesi${(c[k]||[]).length?' · rata-rata '+Math.round(c[k].reduce((a,x)=>a+x,0)/c[k].length)+'%':''}`).join(' · ')}).catch(()=>{});
}
$('#dList').addEventListener('click',async e=>{const ed=e.target.closest('[data-ed]'),del=e.target.closest('[data-del]');
 if(ed){const r=dRows.find(x=>x.id===ed.dataset.ed);dEdit=r.id;$('#dTgl').value=r.tanggal;$('#dMenit').value=r.menit_belajar||0;$('#dJudul').value=r.judul||'';$('#dIsi').value=r.isi||'';dMood=r.mood||3;[...$('#dMood').children].forEach((x,i)=>x.setAttribute('aria-pressed',i===dMood-1));[...$('#dTopik').options].forEach(o=>o.selected=(r.topik||[]).includes(o.value));$('#dTitle').textContent='Ubah catatan';$('#dSave').textContent='Simpan perubahan';$('#dBatal').hidden=false;$('#dForm').scrollIntoView({behavior:'smooth'})}
 if(del){if(del.dataset.c){try{await DB.remove('diary',del.dataset.del);loadDiary()}catch(er){alert(er.message)}}else{del.dataset.c='1';del.textContent='Yakin hapus?';setTimeout(()=>{if(del.isConnected){del.dataset.c='';del.textContent='Hapus'}},3000)}}});
AH.pages.diary=()=>{resetForm();loadDiary()};

/* ---------- LOGBOOK ---------- */
const JENIS=['GA – intubasi ETT','GA – LMA','GA – sungkup','TIVA','Spinal','Epidural','Kombinasi spinal-epidural','Blok saraf perifer','Sedasi','Ruang pulih','Lainnya'];
let lRows=[];
$('#logbookRoot').innerHTML=`<div class="g2 noprint">
<form class="card pad" id="lgForm"><h3>Catat kasus</h3>
<div class="row"><div><label for="lgTgl">Tanggal</label><input type="date" id="lgTgl" required></div><div><label for="lgJ">Jenis tindakan</label><select id="lgJ">${JENIS.map(j=>`<option>${j}</option>`).join('')}</select></div></div>
<div class="row"><div><label for="lgAsa">ASA</label><select id="lgAsa">${['I','II','III','IV','V','I E','II E','III E','IV E'].map(a=>`<option>${a}</option>`).join('')}</select></div><div><label for="lgU">Usia pasien</label><input id="lgU" placeholder="misalnya 45 tahun"></div></div>
<label for="lgOp">Diagnosis & operasi</label><input id="lgOp" required placeholder="misalnya kolelitiasis, kolesistektomi laparoskopi">
<label for="lgTek">Teknik & alat jalan napas</label><input id="lgTek" placeholder="misalnya GA, ETT 7,0 kedalaman 21 cm">
<label for="lgObat">Obat, dosis, dan jam</label><textarea id="lgObat" placeholder="08.10 propofol 120 mg IV; 08.10 fentanil 100 mcg IV…"></textarea>
<label for="lgKej">Kejadian penting & penanganan</label><textarea id="lgKej"></textarea>
<label for="lgRef">Refleksi: yang saya pelajari</label><textarea id="lgRef"></textarea>
<div class="btns"><button type="submit">Simpan kasus</button></div><div id="lgMsg"></div></form>
<div class="card pad"><h3>Rekap kompetensi</h3><p class="muted" id="lgTot"></p><div id="lgBars"></div><div class="btns"><button class="ghost" id="lgCsv">Salin sebagai CSV</button><button class="ghost" id="lgPrint">Cetak / simpan PDF</button></div><p class="small" id="lgCsvMsg"></p></div></div>
<h2 style="margin-top:28px">Daftar kasus</h2><div class="card scroll"><table class="stack" id="lgTab"><thead><tr><th>Tanggal</th><th>Tindakan</th><th>ASA</th><th>Usia</th><th>Kasus</th><th>Obat</th><th>Kejadian</th><th>Refleksi</th><th class="noprint"></th></tr></thead><tbody></tbody></table></div>`;
async function loadLog(){try{lRows=await DB.list('logbook',{order:'tanggal'})}catch(e){$('#lgTot').textContent=e.message;return}
 $('#lgTab tbody').innerHTML=lRows.length?lRows.map(l=>`<tr><td data-l="Tanggal" style="white-space:nowrap">${esc(l.tanggal)}</td><td data-l="Tindakan">${esc(l.tindakan)}<div class="small">${esc(l.teknik)}</div></td><td data-l="ASA">${esc(l.asa)}</td><td data-l="Usia">${esc(l.usia)}</td><td data-l="Kasus">${esc(l.kasus)}</td><td data-l="Obat" class="muted">${esc(l.obat)}</td><td data-l="Kejadian" class="muted">${esc(l.kejadian)}</td><td data-l="Refleksi" class="muted">${esc(l.refleksi)}</td><td class="noprint"><button class="ghost" data-del="${l.id}">Hapus</button></td></tr>`).join(''):'<tr><td colspan="9" class="muted">Belum ada kasus.</td></tr>';
 const cnt={};lRows.forEach(l=>cnt[l.tindakan]=(cnt[l.tindakan]||0)+1);const mx=Math.max(1,...Object.values(cnt));$('#lgTot').textContent=lRows.length+' kasus tercatat.';
 $('#lgBars').innerHTML=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<div class="bar"><span>${esc(k)}</span><span class="tr"><i style="width:${n/mx*100}%"></i></span><b>${n}</b></div>`).join('')}
$('#lgForm').addEventListener('submit',async e=>{e.preventDefault();msg($('#lgMsg'),'Menyimpan…',true);try{await DB.insert('logbook',{tanggal:$('#lgTgl').value||TODAY,tindakan:$('#lgJ').value,asa:$('#lgAsa').value,usia:$('#lgU').value,kasus:$('#lgOp').value.trim(),teknik:$('#lgTek').value,obat:$('#lgObat').value,kejadian:$('#lgKej').value,refleksi:$('#lgRef').value});markStudy();['lgU','lgOp','lgTek','lgObat','lgKej','lgRef'].forEach(i=>$('#'+i).value='');msg($('#lgMsg'),'Kasus tersimpan.',true);loadLog()}catch(er){msg($('#lgMsg'),er.message)}});
$('#lgTab').addEventListener('click',async e=>{const b=e.target.closest('[data-del]');if(!b)return;if(b.dataset.c){try{await DB.remove('logbook',b.dataset.del);loadLog()}catch(er){alert(er.message)}}else{b.dataset.c='1';b.textContent='Yakin?';setTimeout(()=>{if(b.isConnected){b.dataset.c='';b.textContent='Hapus'}},3000)}});
$('#lgCsv').onclick=async()=>{const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';const t=['Tanggal,Tindakan,Teknik,ASA,Usia,Kasus,Obat,Kejadian,Refleksi',...lRows.map(l=>[l.tanggal,l.tindakan,l.teknik,l.asa,l.usia,l.kasus,l.obat,l.kejadian,l.refleksi].map(q).join(','))].join('\n');try{await navigator.clipboard.writeText(t);$('#lgCsvMsg').textContent='CSV disalin. Tempel ke Excel atau Google Sheets.'}catch(e){$('#lgCsvMsg').textContent='Browser menolak menyalin.'}};
$('#lgPrint').onclick=()=>window.print();
AH.pages.logbook=()=>{$('#lgTgl').value=TODAY;loadLog()};
AH.logbookPrefill=(d)=>{location.hash='#logbook';setTimeout(()=>{for(const k in d){const el=$('#'+k);if(el)el.value=d[k]}},120)};

/* ---------- MASUKAN ---------- */
let mRate=5;
$('#masukanRoot').innerHTML=`<div class="g2"><form class="card pad" id="mkForm"><h3>Kirim masukan</h3><p class="muted">Saran, laporan kesalahan materi, atau ide fitur baru. Admin akan membaca dan membalas di sini.</p>
<label for="mkKat">Kategori</label><select id="mkKat"><option>Saran</option><option>Laporan kesalahan materi</option><option>Fitur baru</option><option>Kendala teknis</option><option>Lainnya</option></select>
<label>Penilaian untuk AnesthHub</label><div class="stars" id="mkStar">${[1,2,3,4,5].map(i=>`<button type="button" data-s="${i}" aria-pressed="${i<=5}" aria-label="${i} bintang">★</button>`).join('')}</div>
<label for="mkIsi">Isi masukan</label><textarea id="mkIsi" required minlength="5" style="min-height:140px"></textarea><div class="btns"><button type="submit">Kirim</button></div><div id="mkMsg"></div></form>
<div class="card pad"><h3>Masukan saya</h3><div id="mkList"></div></div></div>`;
$('#mkStar').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;mRate=+b.dataset.s;[...$('#mkStar').children].forEach((x,i)=>x.setAttribute('aria-pressed',i<mRate))});
$('#mkForm').addEventListener('submit',async e=>{e.preventDefault();msg($('#mkMsg'),'Mengirim…',true);try{await DB.insert('masukan',{kategori:$('#mkKat').value,rating:mRate,isi:$('#mkIsi').value.trim()});$('#mkIsi').value='';msg($('#mkMsg'),'Terima kasih! Masukan sudah terkirim.',true);loadMk()}catch(er){msg($('#mkMsg'),er.message)}});
async function loadMk(){try{const rs=await DB.list('masukan',{eq:{user_id:DB.user.id}});$('#mkList').innerHTML=rs.length?rs.map(r=>`<div class="entry card"><div class="meta">${new Date(r.created_at).toLocaleDateString('id-ID')} · ${esc(r.kategori)} · ${'★'.repeat(r.rating||0)} <span class="status ${esc(r.status)}">${esc(r.status)}</span></div><p>${esc(r.isi)}</p>${r.balasan?`<div class="ingat"><b>Balasan admin:</b> ${esc(r.balasan)}</div>`:''}</div>`).join(''):'<p class="muted">Belum ada masukan.</p>'}catch(e){$('#mkList').textContent=e.message}}
AH.pages.masukan=loadMk;
hitungMinggu();
};
