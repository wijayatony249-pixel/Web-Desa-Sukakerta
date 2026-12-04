import {User} from 'lucide-react'
import {Panel,H,card} from '../components/ui'
import Reveal from '../components/Reveal'
import d from '../data/perangkat.json'
export default function Pemerintahan(){return <>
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
<div className="grid gap-3 md:grid-cols-3">{d.lembaga.map(([a,b],i)=><Reveal key={a} dir="up" delay={Math.min(i*80,400)} className="flex"><div className={`${card} w-full bg-white/85 text-[#0b2a20] hover:bg-white`}><h3 className="font-display text-3xl uppercase">{a}</h3><p>{b}</p></div></Reveal>)}</div>
</div></Panel></>}
