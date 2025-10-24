import React, { useState } from 'react'
import { PASS } from '../data'

export default function LockScreen({ onUnlock, audioRef }) {
  const [entered, setEntered] = useState('')

  const dots = Array.from({ length: PASS.length }).map((_, i) => (
    <div key={i} className={'dot' + (i < entered.length ? ' on' : '')} />
  ))

  function addKey(n) {
    if (entered.length >= PASS.length) return
    const next = entered + n
    setEntered(next)
    if (next.length === PASS.length) {
      if (next === PASS) {
        onUnlock?.()
        audioRef?.current?.play().catch(()=>{})
      } else {
        setTimeout(() => setEntered(''), 150)
      }
    }
  }

  const KEYS = ['1','2','3','4','5','6','7','8','9','','0','']

  return (
    <div className="lock" aria-modal="true" role="dialog">
      <div className="panel">
        <div className="badge" aria-label="Hold to show hint">❤️ 🔑
          <div className="hint">It all started on a special date only we’ll never forget 💗</div>
        </div>

        <h2>Private Page</h2>
        <div className="dotRow" aria-label="Password progress">{dots}</div>

        <div className="keypad">
          {KEYS.map((k,i)=>{
            const isBlank = k === ''
            return (
              <button
                key={i}
                type="button"
                className={'key' + (isBlank ? ' blank' : '')}
                disabled={isBlank}
                onClick={!isBlank ? () => addKey(k) : undefined}
                onTouchStart={!isBlank ? (e)=>{ e.preventDefault(); addKey(k) } : undefined}
              >{k}</button>
            )
          })}
        </div>

        <button type="button" className="key reset" onClick={()=> setEntered('')}>Reset</button>
      </div>
    </div>
  )
}
