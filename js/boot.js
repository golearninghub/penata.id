/* Alur awal: cek sesi → layar masuk atau muat data → jalankan aplikasi. */
(function(){
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const msg=(id,t,ok)=>{$(id).innerHTML=t?`<div class="${ok?'okmsg':'err'}">${esc(t)}</div>`:''};
let started=false,recovery=/type=recovery/.test(location.hash);
function show(which){$('#boot').hidden=which!=='boot';$('#auth').hidden=which!=='auth';$('#app').hidden=which!=='app'}
function tabAuth(t){document.querySelectorAll('#auth [data-t]').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));['masuk','daftar','lupa'].forEach(k=>$('#f'+k[0].toUpperCase()+k.slice(1)).hidden=k!==t);$('#fBaru').hidden=true}
document.querySelectorAll('#auth [data-t]').forEach(b=>b.onclick=()=>tabAuth(b.dataset.t));
function busy(form,on){const b=form.querySelector('button[type=submit],button:not([type])');if(b){b.disabled=on;if(on){b.dataset.t=b.textContent;b.textContent='Mohon tunggu…'}else if(b.dataset.t)b.textContent=b.dataset.t}}

$('#fMasuk').addEventListener('submit',async e=>{e.preventDefault();busy(e.target,true);msg('#mMsg','');try{await DB.masuk($('#mEmail').value.trim(),$('#mPass').value);await mulai()}catch(er){msg('#mMsg',er.message)}busy(e.target,false)});
$('#fDaftar').addEventListener('submit',async e=>{e.preventDefault();const pass=$('#dPass').value;if(pass.length<6){msg('#dMsg','Kata sandi minimal 6 karakter.');return}busy(e.target,true);msg('#dMsg','');
 try{const r=await DB.daftar($('#dEmail').value.trim(),pass,{nama:$('#dNama').value.trim(),kampus:$('#dKampus').value.trim(),semester:parseInt($('#dSem').value)||null});
  const email=$('#dEmail').value.trim();if(!r.perluKonfirmasi){try{await DB.keluar()}catch(x){}}
  e.target.reset();tabAuth('masuk');$('#mEmail').value=email;$('#mPass').value='';$('#mPass').focus();msg('#mMsg','Akun berhasil dibuat. Silakan masuk dengan email dan kata sandi tadi.',true)}catch(er){msg('#dMsg',er.message)}busy(e.target,false)});
$('#fLupa').addEventListener('submit',async e=>{e.preventDefault();busy(e.target,true);try{await DB.lupa($('#lEmail').value.trim());msg('#lMsg','Tautan sudah dikirim. Periksa kotak masuk atau folder spam.',true)}catch(er){msg('#lMsg',er.message)}busy(e.target,false)});
$('#fBaru').addEventListener('submit',async e=>{e.preventDefault();busy(e.target,true);try{await DB.gantiSandi($('#nPass').value);recovery=false;history.replaceState(null,'',location.pathname);msg('#nMsg','Kata sandi tersimpan.',true);setTimeout(mulai,700)}catch(er){msg('#nMsg',er.message)}busy(e.target,false)});
function formBaru(){show('auth');['fMasuk','fDaftar','fLupa'].forEach(f=>$('#'+f).hidden=true);$('#fBaru').hidden=false}

async function mulai(){if(started)return;if(recovery){formBaru();return}started=true;show('boot');$('#boot').textContent='Menyiapkan data belajar Anda…';
 try{const [, rows0]=await Promise.all([DB.muatProgres(),DB.konten().catch(()=>[])]);let rows=rows0;
  if(!rows.length&&DB.isAdmin){$('#boot').textContent='Menyiapkan konten bawaan untuk pertama kali…';try{await DB.simpanKontenBanyak(KONTEN.BAWAAN);rows=await DB.konten()}catch(e){console.warn(e)}}
  KONTEN.terapkan(rows)}catch(e){console.warn(e)}
 show('app');
 try{AH_START()}catch(e){console.error(e);$('#app').insertAdjacentHTML('afterbegin',`<div class="err" style="margin:12px">Terjadi kesalahan saat memuat: ${esc(e.message)}</div>`)}
 [window.AH_PRIBADI,window.AH_SIM,window.AH_ONLINE,window.AH_ADMIN].forEach(f=>{try{f&&f()}catch(e){console.error(e)}});
 AH.go()}

async function init(){
 if(/GANTI/.test((window.AH_CONFIG||{}).url+(window.AH_CONFIG||{}).key)){show('auth');$('#auth').insertAdjacentHTML('afterbegin','<div class="err" style="margin:12px auto;max-width:720px">Situs belum dihubungkan ke Supabase. Isi url dan key di berkas js/config.js (lihat PANDUAN.md).</div>');return}
 if(!window.DB||!DB.ok){show('auth');$('#auth').insertAdjacentHTML('afterbegin','<div class="err" style="margin:12px auto;max-width:720px">Tidak dapat memuat layanan akun. Periksa koneksi internet lalu muat ulang halaman.</div>');return}
 DB.onAuth((ev,u)=>{if(ev==='PASSWORD_RECOVERY'){recovery=true;formBaru()}else if(ev==='SIGNED_OUT'&&started){location.reload()}});
 let u=null;try{u=await DB.init()}catch(e){}
 if(u)mulai();else{show('auth');tabAuth('masuk')}}
init();
})();
