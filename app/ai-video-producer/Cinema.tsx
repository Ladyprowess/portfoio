'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

const scenes = [
  { id: 'market', name: 'At the akara stand', time: '0:15', film: 'The Akara Seller’s Crown', release: 'Szwe8tY-DiU', trailer: 'ghOOpyK3P1o' },
  { id: 'akara', name: 'The shrine', time: '0:15', film: 'The Akara Seller’s Crown', release: 'Szwe8tY-DiU', trailer: 'ghOOpyK3P1o' },
  { id: 'husband', name: 'Marriage counselling', time: '0:15', film: 'Another Woman’s Husband', release: 'wG2WRZ3iuA8', trailer: 'YIM7bEoEa74' },
  { id: 'envelope', name: 'At home', time: '0:08', film: 'The Envelope', release: 'YnALDLuEY3A', silent: true },
  { id: 'bitterness-1', name: 'Episode 1', time: '0:15', film: 'Bitterness', release: 'BcO3DB9NvSQ' },
  { id: 'bitterness-2', name: 'Episode 2', time: '0:08', film: 'Bitterness', release: 'pKErBQvVSpc' },
  { id: 'bitterness-3', name: 'Episode 3', time: '0:25', film: 'Bitterness', release: 'iite9kOm5R4' },
  { id: 'bitterness-4', name: 'Episode 4', time: '0:04', film: 'Bitterness', release: 'ENYYD48E5eo' },
  { id: 'bitterness-5', name: 'Episode 5', time: '0:10', film: 'Bitterness', release: 'PKVPgX6k-EE' },
]

const projects = [
  { first: 1, cover: 1, type: 'Kingdom drama', count: '2 scenes' },
  { first: 4, cover: 6, type: 'Drama series', count: '5 episodes' },
  { first: 2, cover: 2, type: 'Short film', count: '15 sec' },
  { first: 3, cover: 3, type: 'Short film', count: '8 sec · Silent' },
]

function Play() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="currentColor"><path d="M4 3a1.4 1.4 0 0 1 2-1.25l12 7a1.45 1.45 0 0 1 0 2.5l-12 7A1.4 1.4 0 0 1 4 17z"/></svg>
}

function Release({ id, label }: { id: string, label: string }) {
  return <a target="_blank" rel="noopener noreferrer" href={'https://www.youtube.com/watch?v=' + id}>{label} ↗</a>
}

export default function Cinema() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const active = selected === null ? null : scenes[selected]
  useEffect(() => {
    if (selected === null) return
    const queue = dialog.current?.querySelector<HTMLElement>('.queue')
    const current = queue?.querySelector<HTMLElement>('[aria-pressed=true]')
    if (queue && current) {
      queue.scrollTop = current.offsetTop - (queue.clientHeight - current.offsetHeight) / 2
    }
  }, [selected])

  function play(index: number) {
    document.querySelectorAll<HTMLVideoElement>('.cinema video').forEach(video => video.pause())
    setSelected(index)
    dialog.current?.showModal()
  }
  return <>
    <header className="showcase" id="films">
      <div className="backdrop">
        <Image fill priority sizes="(max-width: 760px) 100vw, 72vw" src="/films/market.jpg" alt="Nkem and Prince Obinna at the market in The Akara Seller’s Crown" />
      </div>
      <div className="lead">
        <div className="byline">
          <Image src="/personal photo/headshot4.png" width={44} height={44} alt="" />
          <div>Ngozi Peace Unegbu<span>Lady Prowess</span></div>
        </div>
        <h1>AI Video <em>Producer</em></h1>
        <p>I produce AI video for ads, short films and series. I turn written briefs into shots that match across scenes and are ready for the edit.</p>
        <div className="actions">
          <button onClick={() => play(0)}><Play />Play scene <span>0:15</span></button>
          <a href="#commercial">Commercial work ↓</a>
        </div>
      </div>
      <button className="feature-caption" onClick={() => play(0)} aria-label="Play the market scene from The Akara Seller’s Crown">
        <span>Featured scene</span>The Akara Seller’s Crown
      </button>
      <div className="collection">
        <div className="collection-heading"><h2>Selected films</h2><span>9 raw clips · 4 productions</span></div>
        <div className="covers">{projects.map(({ first, cover, type, count }) => {
          const scene = scenes[first]
          return <article key={scene.film}>
            <button onClick={() => play(first)} aria-label={'Play raw footage from ' + scene.film}>
              <span className="still">
                <Image fill src={'/films/' + scenes[cover].id + '.jpg'} sizes="(max-width: 760px) 45vw, 23vw" alt="" />
                <span className="play"><Play /></span><span className="count">{count}</span>
              </span>
              <span className="film-title">{scene.film}</span>
            </button>
            <div className="release"><span>{type}</span><Release id={scene.release} label={scene.film === 'Bitterness' ? 'Episode 1' : 'Full film'} /></div>
          </article>
        })}</div>
      </div>
    </header>
    <dialog ref={dialog} aria-label="Film scene player" onClose={() => setSelected(null)}
      onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
      {active && selected !== null && <div className="viewer">
        <div className="viewer-bar"><strong>{active.film}</strong>
          <button aria-label="Close player" onClick={() => dialog.current?.close()}>×</button>
        </div>
        <div className="screen">
          <video key={active.id} aria-label={active.film + ' · ' + active.name} controlsList="nodownload" disablePictureInPicture controls playsInline autoPlay
            poster={'/films/' + active.id + '.jpg'} src={'/films/' + active.id + (active.id === 'market' ? '' : '-raw') + '.mp4'} />
          <div className="viewer-bar">
            <div aria-live="polite">{active.name} · {active.time}{active.silent && ' · Silent'}<span>Raw AI footage</span></div>
            <button onClick={() => setSelected((selected + 1) % scenes.length)}>Next clip →</button>
          </div>
          <div className="watch-links">
            <Release id={active.release} label={active.film === 'Bitterness' ? 'Watch ' + active.name.toLowerCase() + ' on YouTube' : 'Watch full film on YouTube'} />
            {active.trailer && <Release id={active.trailer} label="Trailer" />}
          </div>
          {active.film === 'Bitterness' && <p className="credit">Adapted from the screenplay of <em>Acrimony</em>.</p>}
        </div>
        <div className="queue" role="group" aria-label="Select a scene">
          {scenes.map((scene,i) => <button key={scene.id} aria-pressed={i === selected} onClick={() => {
            if (selected === i) void dialog.current?.querySelector('video')?.play()
            else setSelected(i)
          }}>
            <Image src={'/films/' + scene.id + '.jpg'} width={78} height={44} alt="" />
            <span>{scene.name}<small>{scene.film}</small></span>
          </button>)}
        </div>
      </div>}
    </dialog>
  </>
}
