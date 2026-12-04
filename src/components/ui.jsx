import {Link} from 'react-router-dom'
import {ArrowRight} from 'lucide-react'
import Reveal from './Reveal'
export const Panel=({c='bg-sky',children,className=''})=><section className={`mx-auto my-4 flex w-[calc(100%-2rem)] max-w-[1360px] flex-col gap-7 rounded-xl p-5 text-[#0b2a20] sm:p-10 ${c} ${className}`}>{children}</section>
export const H=({children,size='text-4xl sm:text-7xl lg:text-8xl'})=><Reveal as="h2" dir="left" className={`font-display font-normal uppercase leading-[.95] break-words ${size}`}>{children}</Reveal>
export const card='min-w-0 rounded-lg bg-white/60 p-4 sm:p-5 transition hover:-translate-y-0.5 hover:bg-white/90'
export const Btn=({to,href,children,amber})=>{
const cls=`inline-flex min-h-12 w-fit items-center gap-2 rounded-xl px-5 font-semibold transition hover:-translate-y-0.5 active:scale-[.98] ${amber?'bg-amber-500 text-[#1c1200] hover:bg-amber-600':'bg-pine text-white hover:bg-emerald-950'}`
return to?<Link to={to} className={cls}>{children}<ArrowRight size={18}/></Link>:<a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}<ArrowRight size={18}/></a>}
