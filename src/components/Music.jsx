import React from 'react'

export default function Music(){
  return (
    <section className="slide" aria-labelledby="title-music">
      <h2 id="title-music" className="secTitle">Music</h2>
      <iframe className="spotify" src="https://open.spotify.com/embed/playlist/1RGNqa6bQBtHNorXZWGoqC?utm_source=generator" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Spotify playlist"></iframe>
    </section>
  )
}
