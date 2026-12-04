import {useState} from 'react'
import {Link,useParams} from 'react-router-dom'
import {ArrowLeft} from 'lucide-react'
import {Panel,H,card} from '../components/ui'
import Reveal from '../components/Reveal'
import berita from '../data/berita.json'
const tgl=d=>new Date(d).toLocaleDateString('id-ID',{dateStyle:'long'})
const kat=['Semua','Pembangunan','Sosial','Pendidikan','Kesehatan']
export function Berita(){
const [k,setK]=useState('Semua');const list=berita.filter(b=>k==='Semua'||b.kategori===k)
return <Panel c="relative overflow-hidden text-white">
<img src="/foto/pemandangan-senja.webp" alt="Pemandangan senja di Desa Sukakerta" className="absolute inset-0 size-full object-cover"/>
<div className="absolute inset-0 bg-[#04241a]/55"/>
<div className="relative z-10 flex flex-col gap-7 text-white">
<H>Berita<br/>dan agenda</H>
<Reveal dir="fade"><div className="flex flex-wrap gap-2" role="group" aria-label="Kategori">{kat.map(c=><button key={c} aria-pressed={k===c} onClick={()=>setK(c)} className={`min-h-11 rounded-xl px-4 font-semibold transition ${k===c?'bg-pine text-white':'bg-white/85 text-[#0b2a20] hover:bg-white'}`}>{c}</button>)}</div></Reveal>
<div className="grid gap-4 md:grid-cols-2">{list.map((b,i)=><Reveal key={b.slug} dir="up" delay={Math.min(i*80,400)} className="flex min-w-0"><Link to={`/berita/${b.slug}`} className={`${card} w-full bg-white/85 text-[#0b2a20] hover:bg-white`}><small className="font-semibold uppercase tracking-wider">{b.kategori} · {tgl(b.tanggal)}</small><h3 className="mt-2 font-display text-2xl uppercase leading-none break-words sm:text-3xl">{b.judul}</h3><p className="mt-3 break-words">{b.ringkas}</p></Link></Reveal>)}</div>
{!list.length&&<p>Belum ada tulisan di kategori ini.</p>}
</div></Panel>}
export function BeritaDetail(){
const b=berita.find(x=>x.slug===useParams().slug)
if(!b)return <Panel c="bg-peach"><H>Berita tidak ditemukan</H><Link to="/berita" className="font-semibold underline">Kembali ke berita</Link></Panel>
return <Panel c="bg-peach"><Reveal dir="fade"><Link to="/berita" className="flex min-h-11 items-center gap-2 font-semibold"><ArrowLeft size={18}/>Semua berita</Link>
<small className="font-semibold uppercase tracking-wider">{b.kategori} · {tgl(b.tanggal)}</small></Reveal><H size="text-4xl sm:text-6xl">{b.judul}</H>
<Reveal dir="up" delay={100}><div className="max-w-2xl space-y-4 text-lg">{b.isi.map((p,i)=><p key={i}>{p}</p>)}<p className="text-sm opacity-75">Sumber: {b.sumber}</p></div></Reveal></Panel>}
