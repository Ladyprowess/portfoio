'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'

const films = [
  { id: 'akara', youtube: ['Szwe8tY-DiU'], trailer: 'ghOOpyK3P1o', title: 'The Akara Seller’s Crown', label: 'Kingdom drama · Episode 1', times: ['0:15'], story: 'A prince has until the New Yam Festival to choose a wife. Then he meets Nkem at her akara stand.' },
  { id: 'bitterness', youtube: ['BcO3DB9NvSQ', 'pKErBQvVSpc', 'iite9kOm5R4', 'ENYYD48E5eo', 'PKVPgX6k-EE'], trailer: '', title: 'Bitterness', label: 'Drama series · 5 episodes', times: ['0:15','0:08','0:25','0:04','0:10'], story: 'Years of sacrifice turn into resentment as a relationship unravels. Adapted from the screenplay of Acrimony.' },
  { id: 'husband', youtube: ['wG2WRZ3iuA8'], trailer: 'YIM7bEoEa74', title: 'Another Woman’s Husband', label: 'Short film · Lagos', times: ['0:15'], story: 'A marriage counsellor hears two sides of a broken relationship. A choice made for short-term comfort has lasting consequences.' },
  { id: 'envelope', youtube: ['YnALDLuEY3A'], trailer: '', title: 'The Envelope', label: 'Short film · Family drama', times: ['0:08'], story: 'Tired of being mocked about his phone, a young man takes ₦50,000 from his employer’s handbag. He has no idea who the money is for.' },
]

export default function Cinema() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [episode, setEpisode] = useState(0)
  const [playing, setPlaying] = useState<{ id: string, title: string }>()
  function play(id: string, title: string) {
    setPlaying({ id, title })
    dialog.current?.showModal()
  }
  return <>
    <header className="desk-dots">
      <figure>
      <Image priority fill sizes="(max-width: 760px) 100vw, 48vw" src="/films/market.jpg" alt="Nkem serving akara to Prince Obinna at the market" />
      <figcaption>The Akara Seller’s Crown · Episode 1</figcaption></figure>
      <div><small>Ngozi Peace Unegbu</small>
        <h1>AI Video<br/><em>Producer</em></h1>
        <p>I turn written briefs into AI video clips for ads and films. I test prompts, check each take and deliver organized footage to editors.</p>
        <button className="watch" onClick={() => play('market', films[0].title)}>▶ &nbsp; Watch raw clip &nbsp; · &nbsp; 0:15</button>
      </div>

    </header>
    <nav aria-label="AI video portfolio"><a href="#sample">Brief & handoff</a><a href="#films">Raw clips & films</a><a href="#commercial">Commercial work</a><a href="#process">AI skills</a></nav>
    <section id="sample">
      <small>Production sample / Market scene</small>
      <h2>From brief to handoff</h2>
      <div className="steps">
        <article><h3>Shot brief</h3><p>Show the first spark between Nkem and Prince Obinna at a busy akara stand. Keep both faces in frame and make the teasing feel natural.</p></article>
        <article><h3>Example prompt</h3><p>“Medium two-shot, 16:9. Nkem looks down at the pan as Obinna lifts one piece of akara. Keep his red cap and her patterned headwrap consistent. Warm daylight, soft market activity behind them.”</p></article>
        <article><h3>Editor notes</h3><p>Check the grip on the akara and the direction of each glance. Keep the reaction in the shot. File the take with the other market clips.</p><code>EP01 / Scene 03 / Clip 03.mp4</code></article>
      </div>
      <details><summary>See a real quality check from Bitterness</summary><p>In episode 1, clip 7, Vanessa’s mouth keeps moving after the audio stops. I marked the first 11 seconds for use and excluded the silent mouth movement after the shot change.</p></details>
    </section>
    <section id="films"><small>Frameworld Studios</small><h2>Raw AI clips</h2>
      <p>Choose a scene to view the generated footage before editing. Select an episode to change the Bitterness sample.</p>
      <div className="library">{films.map(f => {
        const series = f.times.length > 1
        const n = series ? episode : 0
        const id = series ? f.id + '-' + (n + 1) : f.id
        const title = series ? f.title + ' · Episode ' + (n + 1) : f.title
        return <article key={f.id}>
          <button className="poster" aria-label={'Play raw clip for ' + title} onClick={() => play(id, title)}>
            <Image fill unoptimized sizes="(max-width: 760px) 100vw, 48vw" alt="" src={'/films/' + id + '.jpg'} />
            <b>▶</b><span>{f.times[n]}</span>
          </button>
          <small>{f.label}</small><h3>{f.title}</h3><p>{f.story}</p>
          {series && <div className="episodes">{f.times.map((_, i) => <button key={i} aria-pressed={episode === i} onClick={() => setEpisode(i)}>Ep {i+1}</button>)}</div>}
          <div className="choices"><button onClick={() => play(id,title)}>▶ &nbsp; Raw clip{f.id === 'envelope' && ' (silent)'}</button>
            <a href={'https://www.youtube.com/watch?v=' + f.youtube[n]} target="_blank" rel="noopener noreferrer">{series ? 'Episode ' + (n + 1) : 'Full film'} on YouTube ↗</a>
            {f.trailer && <a href={'https://www.youtube.com/watch?v=' + f.trailer} target="_blank" rel="noopener noreferrer">Trailer ↗</a>}
          </div>
        </article>
      })}</div>
    </section>
    <dialog ref={dialog} aria-labelledby="playing" onClose={() => setPlaying(undefined)}>
      {playing && <>
        <div><strong id="playing">{playing.title}</strong><button aria-label="Close player" onClick={() => dialog.current?.close()}>×</button></div>
        <video controlsList="nodownload" disablePictureInPicture controls playsInline autoPlay src={'/films/' + playing.id + (playing.id === 'market' ? '' : '-raw') + '.mp4'} />
        <div><span>{playing.id === 'envelope' ? 'Silent raw clip' : 'Raw clip'}</span><span>© Ngozi Peace Unegbu</span></div>
      </>}
    </dialog>
  </>
}
