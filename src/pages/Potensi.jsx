import {useState,useEffect,useRef,Fragment} from 'react'
import {X} from 'lucide-react'
import {Panel,H,Btn,card} from '../components/ui'
import Reveal from '../components/Reveal'
import data from '../data/sekolah.json'
const Media=({s})=>s.foto?<img src={`/foto/${s.foto}.webp`} alt={`Foto ${s.nama}`} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"/>:<div className="grid size-full place-items-center bg-pine font-display text-5xl uppercase text-sun">{s.jenjang.split(' ')[0]}</div>
function Detail({s,onClose}){
const r=useRef();useEffect(()=>{r.current.showModal()},[])
return <dialog ref={r} onClose={onClose} onClick={e=>e.target===r.current&&r.current.close()} aria-labelledby="dt" className="m-auto max-h-[calc(100svh-1.5rem)] w-[min(560px,calc(100%-1.5rem))] rounded-xl bg-[#fffdf5] p-4 pb-6 text-[#0b2a20] backdrop:bg-black/60">
<div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-lg"><Media s={s}/><button onClick={()=>r.current.close()} aria-label="Tutup detail" className="absolute right-2 top-2 grid size-11 place-items-center rounded-xl bg-[#fffdf5]"><X/></button></div>
<small className="font-semibold uppercase tracking-wider">{s.jenjang}</small>
<h3 id="dt" className="mb-3 font-display text-4xl uppercase leading-none">{s.nama}</h3>
<dl className="mb-5 grid grid-cols-[100px_1fr] text-[15px] sm:grid-cols-[120px_1fr]">{s.info.map(([a,b])=><Fragment key={a}><dt className="border-t border-black/15 py-2 font-semibold">{a}</dt><dd className="m-0 min-w-0 border-t border-black/15 py-2 break-words">{b}</dd></Fragment>)}</dl>
<div className="flex flex-wrap gap-3">{s.maps&&<Btn href={s.maps} amber>Buka di Google Maps</Btn>}{s.npsn&&<Btn href={`https://referensi.data.kemdikbud.go.id/pendidikan/npsn/${s.npsn}`}>Data Kemendikdasmen</Btn>}</div></dialog>}
export default function Potensi(){
const [s,setS]=useState(null)
return <Panel c="relative overflow-hidden">
<img src="/foto/latar-daun.jpg" alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover"/>
<div className="absolute inset-0 bg-white/25"/>
<div className="relative z-10 flex flex-col gap-7">
<H>Sekolah dan<br/>fasilitas desa</H>
<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{data.map((x,i)=><Reveal key={x.id} dir="up" delay={Math.min(i*80,400)} className="flex min-w-0"><button onClick={()=>setS(x)} className={`${card} group flex w-full flex-col gap-2 bg-white/80 text-left shadow-sm hover:bg-white`}>
<span className="mb-2 block aspect-[4/3] w-full overflow-hidden rounded-lg"><Media s={x}/></span>
<small className="font-semibold uppercase tracking-wider">{x.jenjang}</small><span className="font-display text-2xl uppercase leading-none break-words sm:text-3xl">{x.nama}</span><span className="mt-auto pt-2 font-semibold">Lihat detail →</span></button></Reveal>)}</div>
{s&&<Detail s={s} onClose={()=>setS(null)}/>}
</div></Panel>}
