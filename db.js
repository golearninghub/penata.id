/* Lapisan data: autentikasi, konten, progres, dan data pribadi di Supabase. */
window.DB=(function(){
 const C=window.AH_CONFIG;let sb=null;
 try{sb=window.supabase.createClient(C.url,C.key,{auth:{persistSession:true,autoRefreshToken:true}})}catch(e){sb=null}
 let user=null,profile=null;const pcache={};const timers={};
 const err=e=>{const m=(e&&e.message)||String(e||'');
  if(/Invalid login/i.test(m))return 'Email atau kata sandi salah.';
  if(/already registered|already exists/i.test(m))return 'Email ini sudah terdaftar. Silakan masuk.';
  if(/Password should be/i.test(m))return 'Kata sandi minimal 6 karakter.';
  if(/Email not confirmed/i.test(m))return 'Akun belum aktif. Hubungi admin.';
  if(/email rate limit/i.test(m))return 'Pendaftaran sedang dibatasi server. Admin perlu mematikan Confirm email di Supabase.';
  if(/rate limit/i.test(m))return 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.';
  if(/fetch|network/i.test(m))return 'Tidak dapat terhubung ke server. Periksa koneksi internet.';
  return m||'Terjadi kesalahan.'};
 async function loadProfile(){if(!user)return null;const {data}=await sb.from('profiles').select('*').eq('id',user.id).maybeSingle();profile=data||{id:user.id,nama:'',role:'mahasiswa'};return profile}
 const api={
  ok:!!sb,sb,
  get user(){return user},get profile(){return profile},get isAdmin(){return !!profile&&profile.role==='admin'},
  async init(){if(!sb)return null;const {data}=await sb.auth.getSession();user=data.session?data.session.user:null;if(user)await loadProfile();return user},
  onAuth(fn){if(sb)sb.auth.onAuthStateChange((ev,s)=>{user=s?s.user:null;fn(ev,user)})},
  async daftar(email,pass,meta){const {data,error}=await sb.auth.signUp({email,password:pass,options:{data:meta,emailRedirectTo:location.origin+location.pathname}});if(error)throw new Error(err(error));user=data.session?data.user:null;if(user)await loadProfile();return {perluKonfirmasi:!data.session}},
  async masuk(email,pass){const {data,error}=await sb.auth.signInWithPassword({email,password:pass});if(error)throw new Error(err(error));user=data.user;await loadProfile();return user},
  async lupa(email){const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});if(error)throw new Error(err(error))},
  async gantiSandi(p){const {error}=await sb.auth.updateUser({password:p});if(error)throw new Error(err(error))},
  async keluar(){await sb.auth.signOut();user=null;profile=null},
  async simpanProfil(p){const {data,error}=await sb.from('profiles').update({nama:p.nama,kampus:p.kampus,semester:p.semester||null}).eq('id',user.id).select().single();if(error)throw new Error(err(error));profile=data;return data},
  /* konten */
  async konten(){const {data,error}=await sb.from('konten').select('id,jenis,judul,data,urutan,aktif,updated_at').order('jenis').order('urutan');if(error)throw new Error(err(error));return data||[]},
  async simpanKonten(row){row.updated_by=user.id;row.updated_at=new Date().toISOString();const {error}=await sb.from('konten').upsert(row);if(error)throw new Error(err(error))},
  async simpanKontenBanyak(rows){for(let i=0;i<rows.length;i+=100){const ch=rows.slice(i,i+100).map(r=>Object.assign({updated_by:user.id},r));const {error}=await sb.from('konten').upsert(ch);if(error)throw new Error(err(error))}},
  async hapusKonten(id){const {error}=await sb.from('konten').delete().eq('id',id);if(error)throw new Error(err(error))},
  /* progres kunci-nilai dengan simpan tertunda */
  async muatProgres(){const {data}=await sb.from('progres').select('kunci,nilai');(data||[]).forEach(r=>pcache[r.kunci]=r.nilai);return pcache},
  get(k,d){return k in pcache?pcache[k]:d},
  set(k,v){pcache[k]=v;clearTimeout(timers[k]);timers[k]=setTimeout(()=>{if(user)sb.from('progres').upsert({user_id:user.id,kunci:k,nilai:v,updated_at:new Date().toISOString()}).then(()=>{})},800)},
  /* data pribadi */
  async list(t,opt){opt=opt||{};let q=sb.from(t).select('*');if(opt.eq)for(const k in opt.eq)q=q.eq(k,opt.eq[k]);q=q.order(opt.order||'created_at',{ascending:!!opt.asc});if(opt.limit)q=q.limit(opt.limit);const {data,error}=await q;if(error)throw new Error(err(error));return data||[]},
  async insert(t,row){const {data,error}=await sb.from(t).insert(row).select().single();if(error)throw new Error(err(error));return data},
  async update(t,id,row){const {data,error}=await sb.from(t).update(row).eq('id',id).select().single();if(error)throw new Error(err(error));return data},
  async remove(t,id){const {error}=await sb.from(t).delete().eq('id',id);if(error)throw new Error(err(error))},
  async skor(game,mode,skor,detail){try{await sb.from('skor_game').insert({game,mode,skor,detail:detail||{}})}catch(e){}},
  async peringkat(game){const {data}=await sb.from('skor_game').select('user_id,skor,created_at').eq('game',game).order('skor',{ascending:false}).limit(50);const best={};(data||[]).forEach(r=>{if(!best[r.user_id]||best[r.user_id].skor<r.skor)best[r.user_id]=r});const rows=Object.values(best).sort((a,b)=>b.skor-a.skor).slice(0,10);const ids=rows.map(r=>r.user_id);const names=await api.nama(ids);return rows.map(r=>({nama:names[r.user_id]||'Pengguna',skor:r.skor,saya:user&&r.user_id===user.id}))},
  async nama(ids){if(!ids.length)return {};const {data}=await sb.from('profiles').select('id,nama').in('id',ids);const m={};(data||[]).forEach(p=>m[p.id]=p.nama);return m},
  /* admin */
  async semuaProfil(){const {data,error}=await sb.from('profiles').select('*').order('created_at',{ascending:false});if(error)throw new Error(err(error));return data||[]},
  async setPeran(id,role){const {error}=await sb.from('profiles').update({role}).eq('id',id);if(error)throw new Error(err(error))},
  async hitung(t){const {count}=await sb.from(t).select('*',{count:'exact',head:true});return count||0},
  async unggah(file){const ext=(file.name.split('.').pop()||'jpg').toLowerCase().replace(/[^a-z0-9]/g,'');const path='alat/'+Date.now()+'-'+Math.random().toString(36).slice(2,8)+'.'+ext;const {error}=await sb.storage.from('media').upload(path,file,{cacheControl:'3600',upsert:false});if(error)throw new Error(err(error));return sb.storage.from('media').getPublicUrl(path).data.publicUrl},
  /* realtime */
  channel(name,opt){return sb.channel(name,opt)}
 };
 return api;
})();
