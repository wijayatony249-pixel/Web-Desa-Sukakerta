import {useState,useEffect} from 'react'
import {NavLink,Link,Outlet,useLocation} from 'react-router-dom'
import {Menu,X} from 'lucide-react'
import site from '../data/site.json'
import {Btn} from './ui'
const links=[['/profil','Profil'],['/pemerintahan','Pemerintahan'],['/layanan','Layanan'],['/potensi','Sekolah dan fasilitas'],['/berita','Berita']]
const cls=({isActive})=>`flex min-h-11 items-center rounded-lg px-3 font-medium transition hover:bg-pine/10 ${isActive?'bg-pine text-white hover:bg-pine':''}`
export default function Layout(){
const [o,setO]=useState(false);const {pathname}=useLocation()
useEffect(()=>{setO(false);window.scrollTo(0,0)},[pathname])
return <>
<a href="#isi" className="sr-only rounded bg-pine p-3 text-white focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50">Lompat ke konten</a>
{o&&<div className="fixed inset-0 z-40 bg-black/20 md:hidden" onClick={()=>setO(false)} aria-hidden="true"/>}
<header className="relative z-50 mx-auto mt-4 w-[calc(100%-2rem)] max-w-[1360px] rounded-xl bg-white/70 px-3">
<div className="flex items-center justify-between">
<Link to="/" className="flex min-h-11 items-center font-display text-xl uppercase">Desa Sukakerta</Link>
<nav aria-label="Menu utama" className="hidden gap-1 md:flex">{links.map(([t,l])=><NavLink key={t} to={t} className={cls}>{l}</NavLink>)}</nav>
<button className="grid size-11 place-items-center md:hidden" aria-label={o?'Tutup menu':'Buka menu'} aria-expanded={o} onClick={()=>setO(!o)}>{o?<X/>:<Menu/>}</button></div>
{o&&<nav aria-label="Menu seluler" className="absolute inset-x-0 top-full z-50 mt-2 flex flex-col gap-1 rounded-xl bg-white/95 p-3 shadow-lg backdrop-blur-md md:hidden">{links.map(([t,l])=><NavLink key={t} to={t} className={cls}>{l}</NavLink>)}</nav>}
</header>
<main id="isi" className="overflow-x-clip"><div key={pathname} className="page-enter"><Outlet/></div></main>
<footer className="mx-auto my-4 flex w-[calc(100%-2rem)] max-w-[1360px] flex-col gap-5 rounded-xl bg-pine p-6 text-white sm:p-10">
<p className="font-display text-4xl uppercase leading-none sm:text-6xl">Butuh bantuan?<br/>Hubungi desa.</p>
<p>Pemerintah Desa Sukakerta, Kecamatan Jatiwaras, Kabupaten Tasikmalaya, Jawa Barat.</p>
<Btn href={site.maps} amber>Lihat kantor desa di peta</Btn>
<small className="opacity-75">Foto: kiriman pihak desa dan Google Street View.</small></footer></>}
