import React, { useEffect, useRef, useState } from 'react'
import LockScreen from './components/LockScreen.jsx'
import Player from './components/Player.jsx'
import Hero from './components/Hero.jsx'
import OurStory from './components/OurStory.jsx'
import Gallery from './components/Gallery.jsx'
import Music from './components/Music.jsx'
import Anniversary from './components/Anniversary.jsx'
import AloEgg from './components/AloEgg.jsx'

export default function App(){
  const [unlocked, setUnlocked] = useState(false)
  const [slide, setSlide] = useState(0)
  const slidesRef = useRef(null)
  const audioRef = useRef(null)

  useEffect(()=>{
    if(!slidesRef.current) return
    slidesRef.current.style.transform = `translateX(-${slide*100}vw)`
  },[slide])

  useEffect(()=>{
    const el = slidesRef.current
    if(!el) return
    let startX=0, cur=0, dragging=false
    const down = (e)=>{ dragging=true; startX=(e.touches?e.touches[0].clientX:e.clientX); el.style.transition='none' }
    const move = (e)=>{ if(!dragging) return; const x=(e.touches?e.touches[0].clientX:e.clientX); cur=x-startX; el.style.transform=`translateX(calc(${-slide*100}vw + ${cur}px))` }
    const up = ()=>{
      if(!dragging) return
      el.style.transition='transform .55s cubic-bezier(.2,.8,.2,1)'
      if(cur < -80 && slide < 4) setSlide(s=> s+1)
      else if(cur > 80 && slide > 0) setSlide(s=> s-1)
      else el.style.transform = `translateX(-${slide*100}vw)`
      dragging=false; cur=0
    }
    el.addEventListener('mousedown', down); window.addEventListener('mousemove', move); window.addEventListener('mouseup', up)
    el.addEventListener('touchstart', down, {passive:true}); window.addEventListener('touchmove', move, {passive:true}); window.addEventListener('touchend', up)
    return ()=>{
      el.removeEventListener('mousedown', down); window.removeEventListener('mousemove', move); window.removeEventListener('mouseup', up)
      el.removeEventListener('touchstart', down); window.removeEventListener('touchmove', move); window.removeEventListener('touchend', up)
    }
  },[slide])

  const dots = Array.from({length:5}).map((_,i)=>(
    <div key={i} className={'dotNav'+(i===slide?' on':'')} onClick={()=> setSlide(i)} />
  ))
  const prev = ()=> setSlide(s => Math.max(0, s-1))
  const next = ()=> setSlide(s => Math.min(4, s+1))
  const goTo = (i)=> setSlide(i)

  return (
    <>
      {!unlocked && <LockScreen onUnlock={()=> setUnlocked(true)} audioRef={audioRef} />}
      <audio id="bgm" ref={audioRef} src="/song.mp3" preload="auto" loop />
      <Player audioRef={audioRef} visible={unlocked} />

      <AloEgg visible={unlocked && slide===0} />

      <div className={'app'+(unlocked?' ready':'')} hidden={!unlocked}>
        <div className="wrap">
          <div className="slides" ref={slidesRef}>
            <section className="slide">
              <div className="hero">
                <Hero goTo={goTo} />
              </div>
              <div className="dots">{dots}</div>
            </section>
            <section className="slide">
              <OurStory />
              <div className="dots">{dots}</div>
            </section>
            <section className="slide">
              <Gallery />
              <div className="dots">{dots}</div>
            </section>
            <section className="slide">
              <Music />
              <div className="dots">{dots}</div>
            </section>
            <section className="slide">
              <Anniversary />
              <div className="dots">{dots}</div>
            </section>
          </div>
          <div className="navArrows" aria-hidden={!unlocked}>
            <button className="btn left" onClick={prev} aria-label="Previous slide">‹</button>
            <button className="btn right" onClick={next} aria-label="Next slide">›</button>
          </div>
        </div>
        <footer className="footer">Made with ❤ by Rafif Rizqi Ramadhan for Audreyelle Febyari</footer>
      </div>
    </>
  )
}
