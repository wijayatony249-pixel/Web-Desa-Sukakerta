import {Link} from 'react-router-dom'
import {Panel,H,Btn,card} from '../components/ui'
import Reveal from '../components/Reveal'
import site from '../data/site.json'
import layanan from '../data/layanan.json'
import berita from '../data/berita.json'
const tiles=[['/profil','Profil wilayah','Batas, penduduk, dan peta desa','bg-peach'],['/pemerintahan','Pemerintahan','Perangkat dan lembaga desa','bg-sun'],['/potensi','Sekolah dan fasilitas','Lima sekolah dan layanan kesehatan','bg-rose']]
export default function Home(){return <>
<Panel>
<div className="enter relative flex min-h-[70svh] flex-col justify-between overflow-hidden rounded-lg p-5 sm:p-8">
<img src="/foto/kantor-desa.webp" alt="Gerbang dan gedung Kantor Desa Sukakerta di Kecamatan Jatiwaras" className="absolute inset-0 size-full object-cover"/>
<div className="absolute inset-0 bg-[#04241a]/40"/>
<div className="relative max-w-xs self-end text-white"><p>Informasi resmi, syarat surat, dan layanan warga Jatiwaras, Kabupaten Tasikmalaya.</p><div className="mt-4"><Btn to="/layanan" amber>Lihat layanan surat</Btn></div></div>
<h1 className="relative mt-10 font-display text-[clamp(56px,12.5vw,190px)] font-normal uppercase leading-[.95] text-white">Desa<br/>Sukakerta</h1></div>
<div className="grid grid-cols-2 gap-4 sm:grid-cols-3">{[[site.penduduk,'jiwa penduduk'],['5 surat','panduan layanan utama'],[site.kode,'kode wilayah Kemendagri']].map(([a,b],i)=><Reveal key={b} dir="up" delay={Math.min(i*80,400)} className={`min-w-0 ${i===2?'col-span-2 sm:col-span-1':''}`}><b className="block font-display text-2xl font-normal uppercase break-words sm:text-4xl lg:text-5xl">{a}</b><span className="text-sm">{b}</span></Reveal>)}</div>
</Panel>
<Panel c="bg-sun"><div className="flex flex-wrap items-end justify-between gap-5"><H>Layanan<br/>surat desa</H><Reveal dir="fade"><Btn to="/layanan">Semua layanan</Btn></Reveal></div>
<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{layanan.map((l,i)=><Reveal key={l.k} dir="up" delay={Math.min(i*80,400)} className="flex"><Link to="/layanan" className={`${card} flex min-h-48 w-full flex-col gap-2`}><i className="font-display text-4xl not-italic text-pine">0{i+1}</i><h3 className="font-display text-2xl uppercase">{l.k}</h3><p className="text-sm">{l.d}</p></Link></Reveal>)}</div></Panel>
<section className="mx-auto my-4 grid w-[calc(100%-2rem)] max-w-[1360px] gap-4 md:grid-cols-3">{tiles.map(([t,a,b,c],i)=><Reveal key={t} dir="up" delay={Math.min(i*80,400)} className="flex"><Link to={t} className={`${c} min-h-56 w-full rounded-xl p-6 transition hover:-translate-y-0.5`}><h3 className="font-display text-4xl uppercase leading-none">{a}</h3><p className="mt-3">{b}</p></Link></Reveal>)}</section>
<Panel c="bg-peach"><div className="flex flex-wrap items-end justify-between gap-5"><H>Kabar desa</H><Reveal dir="fade"><Btn to="/berita">Semua berita</Btn></Reveal></div>
<div className="grid gap-4 md:grid-cols-2">{berita.slice(0,2).map((b,i)=><Reveal key={b.slug} dir="up" delay={Math.min(i*80,400)} className="flex"><Link to={`/berita/${b.slug}`} className={`${card} w-full`}><small className="font-semibold uppercase tracking-wider">{b.kategori}</small><h3 className="mt-2 font-display text-3xl uppercase leading-none">{b.judul}</h3><p className="mt-3">{b.ringkas}</p></Link></Reveal>)}</div></Panel></>}
