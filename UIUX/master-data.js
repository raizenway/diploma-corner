// FR-035. Each record starts with its visible columns, followed by form-only fields.
const masters = [
 ['Event','Judul|Kategori|Mode|Tanggal|Kuota|Status','Atur jadwal, kuota peserta, dan publikasi event komunitas.',[
 ['Pojok Ngopi #1','Diskusi','Online','2027-01-17',60,'Terbit'],
 ['Bedah CV Bersama Alumni','Workshop','Hybrid','2027-01-22',40,'Draf'],
 ['Pojok Sehat: Lari Pagi','Olahraga','Offline','2027-01-24',35,'Terbit'],
 ['Safari Kajian','Kajian','Offline','2027-02-07',100,'Draf'],
 ['Dari Kampus ke Dunia Kerja','Diskusi','Online','2027-02-12',80,'Terbit'],
 ['Simulasi Wawancara','Workshop','Online','2027-02-21',24,'Draf']]],
 ['Lowongan','Perusahaan|Posisi|Lokasi|Tipe|Sistem Kerja|Tenggat|Status','Kelola informasi kerja dan magang untuk anggota Diploma Corner.',[
 ['Ruang Karya','UI/UX Designer','Bandung','Full-time','Hybrid','2027-01-30','Terbit'],
 ['Nusa Digital','Frontend Developer','Jakarta','Kontrak','Remote','2027-02-12','Draf'],
 ['Temu Media','Marketing Intern','Bandung','Magang','On-site','2027-01-24','Terbit'],
 ['Arta Finansial','Junior Accountant','Cimahi','Full-time','On-site','2027-01-18','Terbit'],
 ['Satu Data','Data Analyst','Jakarta','Full-time','Hybrid','2026-11-03','Kedaluwarsa'],
 ['Studio Bentuk','Graphic Designer','Bandung','Part-time','Remote','2026-12-05','Ditutup']]],
 ['Artikel','Judul|Kutipan|Cover|Published|Status','Sunting tulisan dan atur artikel yang tampil di halaman publik.',[
 ['Cara menyusun CV pertama','Mulai dari pengalaman proyek yang relevan dengan posisi tujuan.','photo-3.jpg','2026-12-12','Terbit'],
 ['Cerita alumni Polban','Dari ruang praktik sampai hari pertama bekerja.','photo-4.jpg','','Draf'],
 ['Belajar lewat komunitas','Temukan teman belajar di pertemuan mingguan Dipcor.','photo-7.jpg','2026-12-01','Terbit']]],
 ['Modul','Judul|Deskripsi|Premium|PDF|Urutan|Status','Atur materi PDF, akses premium, dan urutan modul di katalog.',[
 ['Persiapan wawancara','Latihan menjawab pertanyaan rekruter.','Tidak','wawancara.pdf',1,'Aktif'],
 ['Komunikasi profesional','Contoh komunikasi dalam tim.','Ya','komunikasi.pdf',2,'Aktif'],
 ['Portofolio digital','Susun hasil proyek dalam portofolio.','Ya','portofolio.pdf',3,'Nonaktif']]],
 ['Bank Soal','Paket|Soal|Durasi|Passing Score|Tier|Status','Kelola paket Tes Persiapan Kerja dan batas kelulusan.',[
 ['Penalaran logis',20,30,70,'Free','Aktif'],['Numerik dasar',25,45,75,'Premium','Aktif'],['Kemampuan verbal',15,20,80,'Free','Nonaktif']]],
 ['Template CV','Nama|Deskripsi|Layout Key|Aktif','Tentukan template bawaan yang dapat dipilih Member.',[
 ['Klasik','Satu kolom dengan urutan kronologis.','classic','Ya'],['Minimalis','Tata letak ringkas untuk lulusan baru.','minimal','Ya'],['Profesional','Dua kolom dengan ringkasan profil.','professional','Tidak']]],
 ['Kategori Event','Nama Kategori|Slug|created_by|Status','Kelola kategori untuk mengelompokkan event komunitas.',[
 ['Diskusi','diskusi','Hafsah Tisnasari','Aktif'],['Workshop','workshop','Bambang Pamungkas','Aktif'],['Olahraga','olahraga','Hafsah Tisnasari','Aktif'],['Kajian','kajian','Siti Rahayu','Aktif']]],
 ['FAQ','Pertanyaan|Jawaban|Urutan|Status','Atur jawaban dan urutan pertanyaan di halaman FAQ.',[
 ['Bagaimana cara mengikuti event?','Buka detail event dan pilih Daftar.',1,'Aktif'],
 ['Bagaimana cara mengunduh CV?','Buka CV, pilih template, lalu unduh PDF.',2,'Aktif'],
 ['Apa yang terjadi jika kuota penuh?','Kamu dapat bergabung dalam daftar tunggu.',3,'Nonaktif']]],
 ['Log Audit','Aktivitas|Pelaku|Waktu|Jenis','Tinjau aktivitas Management dan riwayat akses.',[
 ['Menerbitkan artikel','Management','12 Des 2026, 09.30','Perubahan'],['Login gagal','Tamu','11 Des 2026, 10.20','Autentikasi']]]
]
const extra = [
 ['Mulai','Tanggal selesai','Selesai','Lokasi','Tautan','Narasumber','Deskripsi','Hashtag','Poster','Foto narasumber'],
 ['Deskripsi','Kualifikasi','Tautan','Gaji','Durasi kontrak','Logo','Kontak'],
 ['Isi artikel']
]
masters[0][3].forEach(r=>r.push('09:00',r[3],'11:00',r[2]==='Online'?'':'Bandung',r[2]==='Offline'?'':'https://example.org/meet','Aulia Rahma','Ikuti sesi '+r[0]+' bersama komunitas Diploma Corner.','','poster.jpg'))
masters[1][3].forEach(r=>r.push('Bergabung dengan tim '+r[0]+'.','Terbuka untuk lulusan diploma.','https://example.org/karier'))
masters[2][3].forEach(r=>r.push(r[1]))
const publish=['Draf','Terbit'], active=['Aktif','Nonaktif']
const states=[[...publish,'Selesai','Dibatalkan'],[...publish,'Ditutup','Kedaluwarsa'],publish,active,active,['Ya','Tidak'],active,active,['Perubahan','Autentikasi']]
const $=s=>document.querySelector(s)
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const form=$('form'), dialog=$('dialog'), search=$('#query'), filter=$('#filter'), category=$('#categories')
let page, name, cols, rows, last, current
const slugs=masters.map(([n])=>n.toLowerCase().replaceAll(' ','-'))
const options=(items,selected)=>items.map(v=>'<option '+(selected===v?'selected':'')+'>'+esc(v)+'</option>').join('')
masters.forEach(([n],i)=>{
 $('#pages').add(new Option(n,slugs[i]))
 if(i<5)$('nav').insertAdjacentHTML('beforeend','<a href="#'+slugs[i]+'">'+n+'</a>')
})
$('#pages').onchange=e=>location.hash=e.target.value
function openPage(){
 dialog.close()
 page=Math.max(0,slugs.indexOf(location.hash.slice(1)))
 const m=masters[page]
 name=m[0];cols=m[1].split('|');rows=m[3];last=cols.length-1
 $('#pages').value=slugs[page]
 document.querySelectorAll('nav a').forEach((a,i)=>a.toggleAttribute('aria-current',i===page))
 $('h1').textContent=(page===8?'':'Master ')+name
 document.title=$('h1').textContent+' · Diploma Corner'
 $('p').textContent=m[2]
 $('#add').hidden=[5,8].includes(page)
 $('#add').innerHTML=icons.Plus+'Tambah '+(page===4?'Paket':name)
 search.placeholder='Cari '+cols[0].toLowerCase()+'…'
 $('#category').hidden=page!==0
 category.replaceChildren(new Option('Semua kategori',''),...masters[6][3].map(r=>new Option(r[0],r[0])))
 filter.replaceChildren(new Option(page===8?'Semua jenis':'Semua status',''),...states[page].map(v=>new Option(v,v)))
 $('thead').innerHTML='<tr>'+cols.concat(page===8?[]:['Aksi']).map(c=>'<th>'+c+'</th>').join('')+'</tr>'
 reset()
}
function reset(){search.value=filter.value=category.value='';render()}
const files=new Map()
function cell(v,j){
 if(!v)return '—'
 if(cols[j]==='Cover'){
  const src=files.get(v)||'../frontend/public/brand/'+encodeURIComponent(v)
  return '<img alt="Sampul" src="'+esc(src)+'">'
 }
 if(j===last){
  const color=['Terbit','Aktif','Ya'].includes(v)?'good':v==='Draf'?'draft':['Selesai','Perubahan'].includes(v)?'info':'danger'
  return '<em class="'+color+'">'+esc(v)+'</em>'
 }
 if(/^\d{4}-\d\d-\d\d$/.test(v))return new Date(v+'T00:00').toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})
 return esc(v)+(cols[j]==='Durasi'?' menit':'')
}
function render(n=1){
 const list=rows.filter(r=>(!filter.value||filter.value===r[last])&&(page||!category.value||category.value===r[1])&&r.slice(0,cols.length).join(' ').toLowerCase().includes(search.value.toLowerCase().trim()))
 const total=Math.ceil(list.length/5)
 current=Math.max(1,Math.min(n,total))
 const start=(current-1)*5
 $('tbody').innerHTML=list.slice(start,start+5).map(r=>{
  const i=rows.indexOf(r)
  let actions='<button data-edit="'+i+'">'+(page===5?(r[last]==='Ya'?'Nonaktifkan':'Aktifkan'):'Ubah')+'</button>'
  if(page===1&&r[last]==='Terbit')actions+='<button data-close="'+i+'">Tutup</button>'
  if([6,7].includes(page))actions+='<button class="danger" data-delete="'+i+'">Hapus</button>'
  return '<tr>'+cols.map((c,j)=>'<td>'+cell(r[j],j)+'</td>').join('')+(page===8?'':'<td>'+actions+'</td>')+'</tr>'
 }).join('')||'<tr><td colspan="'+(cols.length+1)+'">Tidak ada hasil. Coba kata kunci atau filter lain.</td></tr>'
 $('output').textContent=list.length?'Menampilkan '+(start+1)+'–'+Math.min(start+5,list.length)+' dari '+list.length+' data':'0 data'
 $('#pagination').innerHTML=total<2?'':Array.from({length:total},(_,i)=>'<button '+(current===i+1?'aria-current="page"':'')+'>'+(i+1)+'</button>').join('')
}
$('#pagination').onclick=e=>{if(e.target.matches('button'))render(+e.target.textContent)}
search.oninput=category.onchange=filter.onchange=()=>render()
function edit(i){
 const row=rows[i]||[]
 const fields=cols.concat(extra[page]||[])
 const choices={
  Status:states[page],Mode:['Online','Offline','Hybrid'],
  Kategori:masters[6][3].filter(r=>r[3]==='Aktif'||r[0]===row[1]).map(r=>r[0]),
  Premium:['Tidak','Ya'],Tier:['Free','Premium'],
  Tipe:['Full-time','Part-time','Kontrak','Magang'],'Sistem Kerja':['On-site','Hybrid','Remote']
 }
 const uploads=['Poster','Foto narasumber','Logo','PDF','Cover']
 const optional=['Gaji','Durasi kontrak','Logo','Kontak','Foto narasumber','Hashtag','Published','Cover']
 function field(c,j){
  const v=row[j]??(c==='created_by'?'Management':'')
  const type=['Tanggal','Tanggal selesai','Tenggat','Published'].includes(c)?'date':
   ['Mulai','Selesai'].includes(c)?'time':c==='Tautan'?'url':
   ['Kuota','Urutan','Durasi','Soal','Passing Score'].includes(c)?'number':'text'
  const long=['Isi artikel','Deskripsi','Jawaban','Kualifikasi'].includes(c)
  const file=uploads.includes(c)
  const required=!optional.includes(c)&&!(file&&v)
  const attr=' name="f'+j+'" '+(required?'required':'')
  let input='<input type="'+type+'" value="'+esc(v)+'" '+attr+(c==='created_by'?' readonly':'')+(type==='number'?(c==='Passing Score'?' min="0" max="100"':' min="1"'):'')+'>'
  if(file)input='<input type="file" accept="'+(c==='PDF'?'application/pdf':'image/*')+'" '+attr+'>'+(v?'<small>'+esc(v)+'</small>':'')
  if(long)input='<textarea rows="3" '+attr+'>'+esc(v)+'</textarea>'
  if(choices[c])input='<select '+attr+'>'+options(choices[c],v)+'</select>'
  return '<label class="'+(long?'wide':'')+'">'+(c==='Durasi'?'Durasi (menit)':c)+(optional.includes(c)?' (opsional)':'')+input+'</label>'
 }
 const order=page===0?[0,1,2,4,3,6,7,8,9,10,11,13,12,14,15,5]:fields.map((_,j)=>j)
 form.innerHTML='<h2 id="title">'+(row.length?'Ubah ':'Tambah ')+(page===4?'Paket':name)+'</h2><div class="fields">'+order.map(j=>field(fields[j],j)).join('')+'</div><div class="flex actions"><button type="button">Batal</button><button class="primary">Simpan</button></div>'
 const control=j=>form.elements.namedItem('f'+j)
 form.querySelector('button').onclick=()=>dialog.close()
 if(page===0){
  const mode=control(2)
  mode.onchange=()=>{
   for(const j of [9,10]){
    const hide=mode.value===(j===9?'Online':'Offline')
    control(j).disabled=control(j).parentElement.hidden=hide
    control(j).required=!hide
   }
  }
  mode.onchange()
  control(3).onchange=()=>{if(!control(7).value)control(7).value=control(3).value}
 }
 form.oninput=()=>fields.forEach((_,j)=>control(j).setCustomValidity(''))
 form.onsubmit=e=>{
  e.preventDefault()
  const data=fields.map((c,j)=>{
   const f=control(j)
   if(f.disabled)return ''
   if(f.type==='file')return f.files[0]?.name||row[j]||''
   return f.value.trim()
  })
  const invalid=(j,msg)=>{control(j).setCustomValidity(msg);control(j).reportValidity()}
  const missing=data.findIndex((v,j)=>!v&&control(j).required)
  if(missing>=0)return invalid(missing,'Lengkapi kolom ini.')
  if(!page&&data[7]+data[8]<=data[3]+data[6])return invalid(8,'Waktu selesai harus setelah waktu mulai.')
  if(page===1&&data[last]==='Terbit'&&new Date(data[5]+'T23:59:59')<new Date())data[last]='Kedaluwarsa'
  if(page===2){
   if(data[4]==='Terbit'&&!data[3])data[3]=new Date().toLocaleDateString('sv-SE')
   if(data[4]==='Draf')data[3]=''
   if(control(2).files[0]){
    data[2]=URL.createObjectURL(control(2).files[0])
    files.set(data[2],data[2])
   }
  }
  if(page===6){
   if(rows.some(r=>r!==row&&r[0]===data[0]))return invalid(0,'Kategori sudah ada.')
   masters[0][3].forEach(r=>{if(r[1]===row[0])r[1]=data[0]})
  }
  if(row.length)rows[i]=data
  else rows.unshift(data)
  dialog.close()
  reset()
  if(i>=5)render(Math.floor(i/5)+1)
 }
 dialog.showModal()
 dialog.scrollTop=0
}
$('tbody').onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 const {edit:index,close,delete:remove}=b.dataset
 if(remove!==undefined){
  if(page===6&&masters[0][3].some(r=>r[1]===rows[remove][0]))return alert('Kategori masih digunakan oleh event.')
  if(confirm('Hapus '+rows[remove][0]+'?'))rows.splice(remove,1)
 }else if(close!==undefined){
  if(confirm('Tutup lowongan ini?'))rows[close][last]='Ditutup'
 }else if(page===5){
  rows[index][last]=rows[index][last]==='Ya'?'Tidak':'Ya'
 }else return edit(+index)
 render(current)
}
$('#add').onclick=()=>edit(-1)
window.onhashchange=openPage
openPage()
