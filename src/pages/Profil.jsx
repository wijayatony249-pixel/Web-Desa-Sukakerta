import {Panel,H,card} from '../components/ui'
import Reveal from '../components/Reveal'
import site from '../data/site.json'
export default function Profil(){return <>
<Panel c="relative overflow-hidden text-white">
<img src="/foto/pemandangan-desa.jpg" alt="Pemandangan wilayah Desa Sukakerta" className="absolute inset-0 size-full object-cover"/>
<div className="absolute inset-0 bg-[#04241a]/60"/>
<div className="relative z-10 flex flex-col gap-7 text-white">
<H>Profil<br/>wilayah</H>
<div className="grid gap-8 lg:grid-cols-2"><Reveal dir="left"><p className="max-w-xl text-white/95">Desa Sukakerta berada di Kecamatan Jatiwaras, Kabupaten Tasikmalaya, Jawa Barat. Kecamatan ini dikenal dengan persawahan, kedelai, dan manggis. Kode wilayah {site.kode}.</p>
<p className="mt-6 font-display text-[clamp(90px,14vw,200px)] leading-[.9] text-white">{site.penduduk}</p><p className="text-white/90">jiwa tinggal di Sukakerta</p></Reveal>
<div className="grid grid-cols-2 gap-3">{site.batas.map(([a,b],i)=><Reveal key={a} dir="up" delay={Math.min(i*80,400)} className="flex min-w-0"><div className={`${card} min-h-32 w-full bg-white/85 text-[#0b2a20] hover:bg-white sm:min-h-36`}><small className="font-semibold uppercase tracking-wider">{a}</small><h3 className="mt-1 font-display text-xl uppercase leading-none break-words sm:text-3xl">{b}</h3></div></Reveal>)}</div></div>
</div></Panel>
<Panel c="bg-sky"><H size="text-4xl sm:text-6xl">Lokasi kantor desa</H>
<Reveal dir="up"><iframe title="Peta Kantor Desa Sukakerta" loading="lazy" className="h-96 w-full rounded-lg border-0" src="https://www.google.com/maps?q=Kantor+Desa+Sukakerta+Jatiwaras+Tasikmalaya&output=embed"/></Reveal></Panel></>}
