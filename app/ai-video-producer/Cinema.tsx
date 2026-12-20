'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

const scenes = [
  { id: 'market', name: 'At the akara stand', start: 134, duration: '0:15', film: 'The Akara Seller’s Crown', release: 'Szwe8tY-DiU', trailer: 'ghOOpyK3P1o' },
  { id: 'akara', name: 'The shrine', start: 25, duration: '0:15', film: 'The Akara Seller’s Crown', release: 'Szwe8tY-DiU', trailer: 'ghOOpyK3P1o' },
  { id: 'husband', name: 'Marriage counselling', start: 36, duration: '0:15', film: 'Another Woman’s Husband', release: 'wG2WRZ3iuA8', trailer: 'YIM7bEoEa74' },
  { id: 'envelope', name: 'At home', start: 17, duration: '0:08', film: 'The Envelope', release: 'YnALDLuEY3A', silent: true },
  { id: 'bitterness-1', name: 'Episode 1', start: 24, duration: '0:15', film: 'Bitterness', release: 'BcO3DB9NvSQ' },
  { id: 'bitterness-2', name: 'Episode 2', start: 14, duration: '0:08', film: 'Bitterness', release: 'pKErBQvVSpc' },
  { id: 'bitterness-3', name: 'Episode 3', start: 14, duration: '0:25', film: 'Bitterness', release: 'iite9kOm5R4' },
  { id: 'bitterness-4', name: 'Episode 4', start: 20, duration: '0:04', film: 'Bitterness', release: 'ENYYD48E5eo' },
  { id: 'bitterness-5', name: 'Episode 5', start: 19, duration: '0:10', film: 'Bitterness', release: 'PKVPgX6k-EE' },
]

const projects = [
  { first: 1, cover: 1, count: '2 scenes' },
  { first: 4, cover: 4, count: '5 episodes' },
  { first: 2, cover: 2, count: '15 sec' },
  { first: 3, cover: 3, count: '8 sec · Silent' },
]

function Play() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="currentColor"><path d="M4 3a1.4 1.4 0 0 1 2-1.25l12 7a1.45 1.45 0 0 1 0 2.5l-12 7A1.4 1.4 0 0 1 4 17z"/></svg>
}

function Release({ id, label, start }: { id: string, label: string, start?: number }) {
  return <a target="_blank" rel="noopener noreferrer" href={'https://www.youtube.com/watch?v=' + id + (start ? '&t=' + start : '')}>{label} ↗</a>
}

export default function Cinema() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const [finished, setFinished] = useState(false)
  const active = selected === null ? null : scenes[selected]
  useEffect(() => {
    if (selected === null) return
    const queue = dialog.current?.querySelector<HTMLElement>('.queue')
    const current = queue?.querySelector<HTMLElement>('[aria-pressed=true]')
    if (queue && current) {
      queue.scrollTop = current.offsetTop - (queue.clientHeight - current.offsetHeight) / 2
    }
  }, [selected])

  function play(index: number, showEdit = false) {
    document.querySelectorAll<HTMLVideoElement>('.cinema video').forEach(video => video.pause())
    setFinished(showEdit)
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
        <p>I generate AI footage for ads, short films and series. I direct the action and camera movement, then edit the shots into stories with dialogue, music and sound design.</p>
        <div className="actions">
          <button onClick={() => play(0)}><Play />Play raw clip <span>0:15</span></button>
          <a href="#commercial">Commercial work ↓</a>
        </div>
      </div>
      <button className="feature-caption" onClick={() => play(0)} aria-label="Play the market scene from The Akara Seller’s Crown">
        <span>Featured scene</span>The Akara Seller’s Crown
      </button>
      <div className="collection">
        <h2 className="collection-heading">Selected films</h2>
        <div className="covers">{projects.map(({ first, cover, count }) => {
          const scene = scenes[first]
          return <article key={scene.film}>
            <button onClick={() => play(first)} aria-label={'Play raw footage from ' + scene.film}>
              <span className="still">
                <Image fill src={'/films/' + scenes[cover].id + '.jpg'} sizes="(max-width: 760px) 45vw, 23vw" alt="" />
                <span className="play"><Play /></span><span className="count">{count}</span>
              </span>
              <span className="film-title">{scene.film}</span>
            </button>
            <div className="release">
              <button onClick={() => play(first)} aria-label={'Watch raw AI clip from ' + scene.film}>Raw AI clip</button>
              <button onClick={() => play(first, true)} aria-label={'Watch finished edit of ' + scene.film}>Finished edit</button>
            </div>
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
          <div className="versions" role="group" aria-label="Compare versions">
            <button aria-pressed={!finished} onClick={() => setFinished(false)}>Raw AI clip</button>
            <button aria-pressed={finished} onClick={() => setFinished(true)}>Finished edit</button>
          </div>
          {finished ? (
            <iframe key={active.release} title={'Finished edit of ' + active.film + (active.film === 'Bitterness' ? ' · ' + active.name : '')}
              src={'https://www.youtube-nocookie.com/embed/' + active.release + '?autoplay=1&playsinline=1&rel=0&start=' + active.start}
              referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; fullscreen" allowFullScreen />
          ) : (
            <video key={active.id} aria-label={active.film + ' · ' + active.name} controlsList="nodownload" disablePictureInPicture controls playsInline autoPlay
              poster={'/films/' + active.id + '.jpg'} src={'/films/' + active.id + (active.id === 'market' ? '' : '-raw') + '.mp4'} />
          )}
          <div className="viewer-bar">
            <div aria-live="polite">
              {finished ? active.name + ' · ' + Math.floor(active.start / 60) + ':' + String(active.start % 60).padStart(2, '0') : active.name + ' · ' + active.duration + (active.silent ? ' · Silent' : '')}
              <span>{finished ? 'Scene in the finished edit' : 'AI generation before editing'}</span>
            </div>
            <button onClick={() => { setFinished(false); setSelected((selected + 1) % scenes.length) }}>Next clip →</button>
          </div>
          <div className="watch-links">
            {finished && <Release id={active.release} start={active.start} label="Scene on YouTube" />}
            <Release id={active.release} label={active.film === 'Bitterness' ? 'Full episode on YouTube' : 'Full film on YouTube'} />
            {active.trailer && <Release id={active.trailer} label="Trailer" />}
          </div>
          {active.film === 'Bitterness' && <p className="credit">Adapted from the screenplay of <em>Acrimony</em>.</p>}
        </div>
        <div className="queue" role="group" aria-label="Select a raw AI scene">
          {scenes.map((scene,i) => <button key={scene.id} aria-pressed={i === selected} onClick={() => {
            setFinished(false)
            if (selected === i && !finished) void dialog.current?.querySelector('video')?.play()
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
