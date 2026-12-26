import {useState} from 'react'
import {Search} from 'lucide-react'
import {Panel,H,Btn,card} from '../components/ui'
import Reveal from '../components/Reveal'
import site from '../data/site.json'
import layanan from '../data/layanan.json'
export default function Layanan(){
const [q,setQ]=useState('');const list=layanan.filter(l=>(l.k+l.d).toLowerCase().includes(q.toLowerCase()))
return <Panel c="relative overflow-hidden text-white">
<img src="/foto/latar-layanan.avif" alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover"/>
<div className="absolute inset-0 bg-[#04241a]/55"/>
<div className="relative z-10 flex flex-col gap-7 text-white">
<div className="flex flex-wrap items-end justify-between gap-5"><H>Layanan<br/>surat desa</H>
<Reveal dir="fade" className="w-full sm:w-80"><label className="flex min-h-12 w-full items-center gap-2 rounded-xl bg-white/85 px-4 text-[#0b2a20]"><Search size={18}/><span className="sr-only">Cari layanan</span><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Cari layanan" className="w-full bg-transparent py-3 outline-none placeholder:text-[#0b2a20]/60"/></label></Reveal></div>
<div className="grid gap-3">{list.map((l,i)=><Reveal key={l.k} dir="up" delay={Math.min(i*80,400)} className="min-w-0"><div className={`${card} flex flex-wrap items-center justify-between gap-4 bg-white/85 text-[#0b2a20] hover:bg-white`}><div className="min-w-0"><h3 className="font-display text-2xl uppercase break-words sm:text-3xl">{l.k}</h3><p className="max-w-xl break-words">{l.d}</p></div><Btn href={`${site.wa}?text=${encodeURIComponent(`Halo Ibu Kasi Pelayanan Desa Sukakerta, saya ingin bertanya mengenai layanan ${l.k}.`)}`} amber>Tanya via WhatsApp</Btn></div></Reveal>)}
{!list.length&&<p>Layanan tidak ditemukan.</p>}</div>
</div></Panel>}
