import React, { useState } from 'react'
import { stories } from '../data'

export default function OurStory(){
  const [open, setOpen] = useState(false)
  const [item, setItem] = useState(null)
  const onCard = (s)=>{ setItem(s); setOpen(true) }
  return (
    <section className="slide" aria-labelledby="title-story">
      <h2 id="title-story" className="secTitle">Our Story</h2>
      <div className="cards">
        {stories.map((s,idx)=>(
          <div key={idx} className="card" onClick={()=>onCard(s)}>
            <img src={s.img} alt={s.title}/>
            <div><h3 style={{margin:0,color:'#8d115e'}}>{s.title}</h3><p>{s.short.replaceAll('—',' ')}</p></div>
          </div>
        ))}
      </div>

      <div className="modal" style={{display: open ? 'flex' : 'none'}} onClick={(e)=>{ if(e.target.classList.contains('modal')) setOpen(false) }}>
        <div className="box">
          <img src={item?.img} alt={item?.title}/>
          <h3 style={{margin:0,color:'#8c0d5a'}}>{item?.title}</h3>
          <p>{item?.long?.replaceAll('—',' ')}</p>
          <div style={{textAlign:'right'}}><button className="tab" onClick={()=>setOpen(false)}>Close</button></div>
        </div>
      </div>
    </section>
  )
}
