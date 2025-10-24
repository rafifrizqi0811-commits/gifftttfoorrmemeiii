import React, { useRef } from 'react'
import { annivMessage } from '../data'

export default function Anniversary(){
  const msgRef = useRef(null)
  const areaRef = useRef(null)
  const timerRef = useRef(null)

  function start(){ timerRef.current = setTimeout(show, 1000) }
  function end(){ clearTimeout(timerRef.current); hide() }

  function show(){
    if(!msgRef.current) return
    msgRef.current.style.display='block'
    startFlowers()
  }
  function hide(){
    if(!msgRef.current) return
    msgRef.current.style.display='none'
    stopFlowers()
  }
  function startFlowers(){
    const area = areaRef.current
    if(!area || area._run) return
    area._run = setInterval(()=>{
      const p = document.createElement('div')
      p.className='petal'; p.textContent='🌸'
      p.style.left=(Math.random()*window.innerWidth)+'px'
      p.style.top='-20px'; p.style.opacity='1'
      area.appendChild(p)
      const duration = 5200 + Math.random()*3800
      const drift = (Math.random()*140-70)
      p.animate([
        { transform:'translate(0,0) rotate(0deg)', opacity:1 },
        { transform:`translate(${drift}px, ${window.innerHeight+100}px) rotate(${240+Math.random()*180}deg)`, opacity:.94 }
      ], { duration, easing:'cubic-bezier(.2,.8,.2,1)' }).onfinish = ()=> p.remove()
    },110)
  }
  function stopFlowers(){
    const area = areaRef.current
    if(!area) return
    clearInterval(area._run); area._run = null
    ;[...area.children].forEach(n=> n.remove())
  }

  const hearts = Array.from({length:16}).map((_,i)=>(
    <button key={i} onMouseDown={start} onMouseUp={end} onMouseLeave={end}
      onTouchStart={start} onTouchEnd={end}>💗</button>
  ))

  return (
    <section className="slide" aria-labelledby="title-anniv">
      <h2 id="title-anniv" className="secTitle">Anniversary</h2>
      <p>Hold the hearts for a second to reveal the message. Release to hide.</p>
      <div className="hearts">{hearts}</div>
      <div ref={msgRef} className="annivMsg">Happy anniversary sayang</div>
      <div ref={areaRef} className="flowerArea" aria-hidden="true"></div>
      <div className="annivMsg" style={{marginTop:'8px'}}>{annivMessage}</div>
    </section>
  )
}
