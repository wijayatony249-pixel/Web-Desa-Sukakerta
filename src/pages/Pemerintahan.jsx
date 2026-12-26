import {useState,useEffect,useRef} from 'react'
import {User,X} from 'lucide-react'
import {Panel,H,card} from '../components/ui'
import Reveal from '../components/Reveal'
import d from '../data/perangkat.json'

function DetailLembaga({lembaga,onClose}){
  const r=useRef()
  useEffect(()=>{r.current?.showModal()},[])
  return (
    <dialog
      ref={r}
      onClose={onClose}
      onClick={e=>e.target===r.current&&r.current.close()}
      aria-labelledby="dl-title"
      className="m-auto flex max-h-[calc(100svh-1.5rem)] w-[min(600px,calc(100%-1.5rem))] flex-col overflow-hidden rounded-xl bg-[#fffdf5] p-5 text-[#0b2a20] backdrop:bg-black/60 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4 border-b border-black/15 pb-4">
        <div>
          <small className="font-semibold uppercase tracking-wider text-pine">{lembaga.anggota.length} Anggota</small>
          <h3 id="dl-title" className="mt-1 font-display text-3xl uppercase leading-none sm:text-4xl">{lembaga.nama}</h3>
          <p className="mt-1 text-sm opacity-80">{lembaga.kepanjangan}</p>
        </div>
        <button
          type="button"
          onClick={()=>r.current.close()}
          aria-label="Tutup daftar anggota"
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl bg-black/5 transition hover:bg-black/10"
        >
          <X/>
        </button>
      </div>
      <ol className="mt-3 divide-y divide-black/10 overflow-y-auto pr-1">
        {lembaga.anggota.map((m,i)=>(
          <li key={`${m.n}-${m.j}-${i}`} className="flex items-center justify-between gap-3 py-2.5 text-[15px]">
            <span className="flex items-center gap-3 font-medium">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-pine/10 text-xs font-semibold text-pine">{i+1}</span>
              <span>{m.n}</span>
            </span>
            <span className="shrink-0 rounded-md bg-pine/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-pine">{m.j}</span>
          </li>
        ))}
      </ol>
    </dialog>
  )
}

export default function Pemerintahan(){
  const [selected,setSelected]=useState(null)
  return <>
<Panel c="relative overflow-hidden text-white">
<img src="/foto/latar-perangkat.webp" alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover"/>
<div className="absolute inset-0 bg-[#04241a]/50"/>
<div className="relative z-10 flex flex-col gap-7 text-white">
<H>Perangkat<br/>desa</H>
<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{d.perangkat.map((p,i)=><Reveal key={p.j} dir="up" delay={Math.min(i*80,400)} className="flex min-w-0"><div className={`${card} flex w-full items-center gap-4 bg-white/85 text-[#0b2a20] hover:bg-white`}><span className="grid size-14 shrink-0 place-items-center rounded-full bg-pine text-white"><User/></span><div className="min-w-0"><h3 className="font-display text-xl uppercase leading-none break-words sm:text-2xl">{p.j}</h3>{p.n&&<p className="mt-1 break-words">{p.n}</p>}</div></div></Reveal>)}</div>
</div></Panel>
<Panel c="relative overflow-hidden text-white">
<img src="/foto/latar-lembaga.jpg" alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover"/>
<div className="absolute inset-0 bg-[#04241a]/55"/>
<div className="relative z-10 flex flex-col gap-7 text-white">
<H size="text-4xl sm:text-6xl">Lembaga desa</H>
<div className="grid gap-3 md:grid-cols-3">{d.lembaga.map((l,i)=><Reveal key={l.nama} dir="up" delay={Math.min(i*80,400)} className="flex"><button type="button" onClick={()=>setSelected(l)} className={`${card} flex w-full cursor-pointer flex-col gap-2 bg-white/85 text-left text-[#0b2a20] hover:bg-white`}><h3 className="font-display text-3xl uppercase">{l.nama}</h3><p>{l.kepanjangan}</p><span className="mt-auto pt-2 text-sm font-semibold text-pine">Lihat {l.anggota.length} anggota →</span></button></Reveal>)}</div>
</div>
{selected&&<DetailLembaga lembaga={selected} onClose={()=>setSelected(null)}/>}
</Panel></>}
