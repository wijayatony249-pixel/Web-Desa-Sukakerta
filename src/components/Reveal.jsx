import {useEffect,useRef,useState} from 'react'

const OFFSETS={
  up:'translate3d(0,24px,0)',
  left:'translate3d(-40px,0,0)',
  right:'translate3d(40px,0,0)',
  fade:'none',
}

function getInitialShown(){
  if(typeof window==='undefined')return true
  if(!('IntersectionObserver' in window))return true
  try{
    if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return true
  }catch{
    return true
  }
  return false
}

export default function Reveal({dir='up',delay=0,as:Tag='div',className='',style,children,...rest}){
  const ref=useRef(null)
  const [shown,setShown]=useState(getInitialShown)

  useEffect(()=>{
    if(shown)return
    const el=ref.current
    if(!el)return

    try{
      const rect=el.getBoundingClientRect()
      if(rect.bottom<0){
        setShown(true)
        return
      }
    }catch{
      setShown(true)
      return
    }

    let io
    let raf1
    let raf2
    const trigger=()=>{
      raf1=requestAnimationFrame(()=>{
        raf2=requestAnimationFrame(()=>{
          setShown(true)
        })
      })
    }

    try{
      io=new IntersectionObserver(
        (entries)=>{
          for(const entry of entries){
            if(entry.isIntersecting||entry.intersectionRatio>=0.15){
              trigger()
              io.disconnect()
              break
            }
          }
        },
        {threshold:0.15}
      )
      io.observe(el)
    }catch{
      setShown(true)
    }

    return ()=>{
      io?.disconnect()
      if(raf1)cancelAnimationFrame(raf1)
      if(raf2)cancelAnimationFrame(raf2)
    }
  },[shown])

  const initialTransform=OFFSETS[dir]??OFFSETS.up

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity:shown?1:0,
        transform:shown?'none':initialTransform,
        transitionProperty:'opacity, transform',
        transitionDuration:'700ms',
        transitionTimingFunction:'cubic-bezier(.2,.7,.2,1)',
        transitionDelay:delay?`${delay}ms`:'0ms',
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
