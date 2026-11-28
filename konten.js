/* Menyatukan konten bawaan dengan konten dari database (yang dapat diedit admin). */
window.KONTEN=(function(){
 const clone=x=>JSON.parse(JSON.stringify(x));
 const SPEC={materi:'TOPIK',data:'DATA_NORMAL',alat:'ALAT',kuis:'KUIS',kartu:'KARTU',responsi:'RESPONSI',osce:'OSCE',misi:'MISI_DATA',krisis:'KRISIS',obat:'OBAT',askan:'ASKAN',logsim:'LOGSIM'};
 window.PENGUMUMAN=[];
 (window.TOPIK||[]).forEach(t=>{const x=(window.EXTRA||{})[t.id];if(x){t.kasus=t.kasus||x.kasus;t.jb=t.jb||x.jb}});
 (window.OSCE||[]).forEach((o,i)=>{const x=(window.OSCE_EXTRA||{})[i];if(x){o.pp=o.pp||x.pp;o.viva=o.viva||x.viva}if(!o.pp)o.pp=[];if(!o.viva)o.viva=[]});
 function bawaan(){const rows=[];const add=(id,jenis,judul,data,u)=>rows.push({id,jenis,judul:String(judul||'').slice(0,140),data:clone(data),urutan:u,aktif:true});
  TOPIK.forEach((t,i)=>add(t.id,'materi',t.j,t,i));DATA_NORMAL.forEach((d,i)=>add('data-'+(i+1),'data',d.n,d,i));ALAT.forEach((a,i)=>add('alat-'+a.id,'alat',a.n,a,i));
  KUIS.forEach((q,i)=>add('kuis-'+(i+1),'kuis',q.q,q,i));KARTU.forEach((k,i)=>add('kartu-'+(i+1),'kartu',k[0],{q:k[0],a:k[1]},i));RESPONSI.forEach((r,i)=>add('resp-'+(i+1),'responsi',r.q,r,i));
  OSCE.forEach((o,i)=>add('osce-'+(i+1),'osce',o.n,o,i));MISI_DATA.forEach((m,i)=>add(m.id,'misi',m.n,m,i));KRISIS.forEach((k,i)=>add('krisis-'+(i+1),'krisis',k.n,k,i));
  OBAT.forEach((o,i)=>add('obat-'+(i+1),'obat',o.n,o,i));ASKAN.forEach((a,i)=>add(a.id,'askan',a.j,a,i));LOGSIM.forEach((a,i)=>add(a.id,'logsim',a.j,a,i));
  add('info-1','pengumuman','Selamat datang di AnesthHub',{isi:'Selamat datang! Mulai dari menu Materi, lalu uji diri di Simulasi OSCE, Simulasi Responsi, dan Misi Kamar Operasi. Kirim saran lewat menu Masukan.'},0);return rows}
 const BAWAAN=bawaan();
 const DEF={materi:{f:'dasar',j:'',r:'',p:[],ks:[],i:'',jb:[],cat:[],s:[]},alat:{k:'Lainnya',n:'',f:'',u:'',t:'',s:[]},kuis:{t:'Umum',q:'',o:[],a:0,e:'',s:[]},responsi:{t:'Umum',q:'',a:'',s:[]},osce:{n:'',w:10,sk:'',it:[],kr:[],tip:'',pp:[],viva:[],s:[]},misi:{n:'',sub:'',pasien:'',s:[],v0:{hr:80,sys:120,dia:80,spo:98,co2:0,temp:36.6},steps:[]},krisis:{n:'',s:'',l:[],r:[]},obat:{g:'Lainnya',n:'',lo:0,hi:0,u:'mg',c:1,b:'TBW',k:'',s:[]},askan:{j:'',fase:'',kasus:'',ds:[],do:[],masalah:[],tujuan:'',intervensi:[],evaluasi:'',s:[]},logsim:{j:'',narasi:'',wajib:[],kunci:{},s:[]},data:{n:'',r:[],s:[]}};
 function terapkan(rows){const by={};rows.forEach(r=>{(by[r.jenis]=by[r.jenis]||[]).push(r)});
  for(const j in SPEC){const arr=window[SPEC[j]];if(!arr||!by[j]||!by[j].length)continue;const list=by[j].filter(r=>r.aktif!==false).sort((a,b)=>a.urutan-b.urutan);arr.length=0;
   list.forEach(r=>{const d=Object.assign({},JSON.parse(JSON.stringify(DEF[j]||{})),r.data||{},{_id:r.id});if(j==='kartu')arr.push([d.q,d.a]);else{if(j==='materi'&&!d.id)d.id=r.id;if(j==='misi'&&!d.id)d.id=r.id;if(j==='alat'&&!d.id)d.id=r.id;arr.push(d)}})}
  window.PENGUMUMAN=(by.pengumuman||[]).filter(r=>r.aktif!==false).sort((a,b)=>a.urutan-b.urutan).map(r=>Object.assign({_id:r.id,judul:r.judul},r.data))}
 return {BAWAAN,terapkan,SPEC};
})();
