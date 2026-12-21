'use client'

import Glyph from '@/components/Glyph'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

const scenes = [
  { id: 'market', name: 'At the akara stand', start: 134, duration: '0:15', film: 'The Akara Seller’s Crown', release: 'Szwe8tY-DiU', youtubeTrailer: 'ghOOpyK3P1o' },
  { id: 'akara', name: 'The shrine', start: 25, duration: '0:15', film: 'The Akara Seller’s Crown', release: 'Szwe8tY-DiU', youtubeTrailer: 'ghOOpyK3P1o' },
  { id: 'husband', name: 'Marriage counselling', start: 36, duration: '0:15', film: 'Another Woman’s Husband', release: 'wG2WRZ3iuA8', youtubeTrailer: 'YIM7bEoEa74' },
  { id: 'envelope', name: 'At home', start: 17, duration: '0:08', film: 'The Envelope', release: 'YnALDLuEY3A', silent: true },
  { id: 'bitterness-1', name: 'Episode 1', start: 24, duration: '0:15', film: 'Bitterness', release: 'BcO3DB9NvSQ' },
  { id: 'bitterness-2', name: 'Episode 2', start: 14, duration: '0:08', film: 'Bitterness', release: 'pKErBQvVSpc' },
  { id: 'bitterness-3', name: 'Episode 3', start: 14, duration: '0:25', film: 'Bitterness', release: 'iite9kOm5R4' },
  { id: 'bitterness-4', name: 'Episode 4', start: 20, duration: '0:04', film: 'Bitterness', release: 'ENYYD48E5eo' },
  { id: 'bitterness-5', name: 'Episode 5', start: 19, duration: '0:10', film: 'Bitterness', release: 'PKVPgX6k-EE' },
]

// The market and shrine shots are from the same film and share one trailer.
const trailerId = (id: string) => id === 'market' ? 'akara' : id
const trailerQueue = scenes.map((_, i) => i).filter(i => scenes[i].id !== 'market')
const rawQueue = scenes.map((_, i) => i)

const projects = [
  { first: 1, type: 'Kingdom drama', count: '2 scenes', story: 'A prince meets an akara seller just as the palace is choosing his bride.', craft: 'I wrote the script and the AI prompts for each shot. I used character references to direct the market exchange and edited the couple’s reactions.' },
  { first: 4, type: 'Drama series', count: '5 episodes', story: 'A courtroom hearing opens a story of love, sacrifice and resentment.', craft: 'I wrote the episode scripts and AI prompts for this adaptation of Acrimony. I kept the characters consistent across locations and edited the flashbacks.' },
  { first: 2, type: 'Short film', count: '15 sec', story: 'A Lagos couple brings a question of trust into a marriage counsellor’s office.', craft: 'I wrote the script and AI prompts. I staged the three-person counselling scene and cut between dialogue and reaction shots.' },
  { first: 3, type: 'Short film', count: '8 sec · Silent', story: 'A young man takes money from his employer’s handbag without knowing who it was meant for.', craft: 'I wrote the script and AI prompts, generated the domestic scenes and used sound and pacing to hold back the reveal.' },
]

function Play() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="currentColor"><path d="M4 3a1.4 1.4 0 0 1 2-1.25l12 7a1.45 1.45 0 0 1 0 2.5l-12 7A1.4 1.4 0 0 1 4 17z"/></svg>
}

function Release({ id, label, start }: { id: string, label: string, start?: number }) {
  return <a target="_blank" rel="noopener noreferrer" href={'https://www.youtube.com/watch?v=' + id + (start ? '&t=' + start : '')}>{label} <Glyph name="external" /></a>
}

export default function Cinema() {
  const showreel = useRef<HTMLDialogElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const [finished, setFinished] = useState(false)
  const active = selected === null ? null : scenes[selected]
  const queueIndices = finished ? trailerQueue : rawQueue
  const currentIndex = finished && active ? scenes.findIndex(s => s.id === trailerId(active.id)) : selected
  const nextIndex = (queueIndices.indexOf(currentIndex ?? -1) + 1) % queueIndices.length
  const source = active && (finished
    ? '/films/' + trailerId(active.id) + '-trailer.mp4'
    : '/films/' + active.id + (active.id === 'market' ? '' : '-raw') + '.mp4')
  useEffect(() => {
    if (selected === null) return
    const queue = dialog.current?.querySelector<HTMLElement>('.queue')
    const current = queue?.querySelector<HTMLElement>('[aria-pressed=true]')
    if (queue && current) {
      queue.scrollTop = current.offsetTop - (queue.clientHeight - current.offsetHeight) / 2
    }
  }, [selected, finished])

  function pauseVideos() {
    document.querySelectorAll<HTMLVideoElement>('.cinema video').forEach(video => video.pause())
  }

  function selectClip(index: number) {
    if (currentIndex === index) void dialog.current?.querySelector('video')?.play()
    else setSelected(index)
  }

  function play(index: number, showEdit = false) {
    pauseVideos()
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
          <div>Ngozi Peace Unegbu<span>Lady Prowess · AI Video Producer</span></div>
        </div>
        <h1>I turn ideas into <em>cinematic AI videos.</em></h1>
        <p>I write scripts and AI prompts, direct each shot and edit the final cut for commercials, product explainers, short films and series.</p>
        <div className="actions">
          <button onClick={() => {
            pauseVideos()
            showreel.current?.showModal()
            void showreel.current?.querySelector('video')?.play().catch(() => {})
          }}><Play />Watch my showreel <span>0:48</span></button>
          <a href="#projects">Explore projects <Glyph name="down" /></a>
        </div>
      </div>
      <button className="feature-caption" onClick={() => play(0)} aria-label="Play the market scene from The Akara Seller’s Crown">
        <span>Featured scene</span>The Akara Seller’s Crown
      </button>
      <div className="collection">
        <div id="projects" className="collection-heading"><h2>AI films & series</h2><a href="#commercial">Commercial work <Glyph name="down" /></a></div>
        <div className="covers">{projects.map(({ first, type, count, story, craft }) => {
          const scene = scenes[first]
          return <article key={scene.film}>
            <button onClick={() => play(first)} aria-label={'Play raw footage from ' + scene.film}>
              <span className="still">
                <Image fill src={'/films/' + scene.id + '.jpg'} sizes="(max-width: 760px) 45vw, 23vw" alt="" />
                <span className="play"><Play /></span><span className="count">{count}</span>
              </span>
              <span className="film-title">{scene.film}</span>
            </button>
            <div className="details">
              <p>{story}</p>
              <details><summary>My role · {type}</summary><p>{craft}</p>
                <Release id={scene.release} label={scene.film === 'Bitterness' ? 'Full episode 1' : 'Full film'} />
              </details>
            </div>
            <div className="release">
              <button onClick={() => play(first)} aria-label={'Watch raw AI clip from ' + scene.film}>Raw AI clip</button>
              <button onClick={() => play(first, true)} aria-label={'Watch finished edit of ' + scene.film}>Finished edit</button>
            </div>
          </article>
        })}</div>
      </div>
    </header>
    <dialog ref={showreel} className="reel" aria-label="AI video showreel"
      onClose={() => { const v = showreel.current?.querySelector('video'); if (v) { v.pause(); v.currentTime = 0 } }}
      onClick={e => { if (e.target === showreel.current) showreel.current.close() }}>
      <div className="viewer-bar"><strong>Ngozi Peace Unegbu · Showreel</strong><button aria-label="Close showreel" onClick={() => showreel.current?.close()}><Glyph name="close" /></button></div>
      <video controls controlsList="nodownload" playsInline disablePictureInPicture preload="none" src="/films/showreel.mp4">
        <track kind="captions" src="/films/showreel.vtt" srcLang="en" label="English" />
      </video>
    </dialog>
    <dialog ref={dialog} aria-label="Film scene player" onClose={() => setSelected(null)}
      onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
      {active && selected !== null && <div className="viewer">
        <div className="viewer-bar"><strong>{active.film}</strong>
          <button aria-label="Close player" onClick={() => dialog.current?.close()}><Glyph name="close" /></button>
        </div>
        <div className="screen">
          <div className="versions" role="group" aria-label="Compare versions">
            <button aria-pressed={!finished} onClick={() => setFinished(false)}>Raw AI clip</button>
            <button aria-pressed={finished} onClick={() => setFinished(true)}>Finished edit</button>
          </div>
          {source && <video key={source} aria-label={active.film + ' · ' + (finished ? 'Trailer' : active.name)}
            controlsList="nodownload" disablePictureInPicture controls playsInline autoPlay
            poster={finished ? undefined : '/films/' + active.id + '.jpg'} src={source} />}
          <div className="viewer-bar">
            <div aria-live="polite">
              {finished ? (active.film === 'Bitterness' ? active.name + ' trailer' : 'Film trailer') : active.name + ' · ' + active.duration + (active.silent ? ' · Silent' : '')}
              <span>{finished ? 'Script, AI prompts and edit by Ngozi Peace Unegbu' : 'AI generation before editing'}</span>
            </div>
            <button onClick={() => selectClip(queueIndices[nextIndex])}>
              {finished ? 'Next trailer' : 'Next clip'} <Glyph name="right" />
            </button>
          </div>
          <div className="watch-links">
            {finished && <Release id={active.release} start={active.start} label="Scene on YouTube" />}
            <Release id={active.release} label={active.film === 'Bitterness' ? 'Full episode on YouTube' : 'Full film on YouTube'} />
            {active.youtubeTrailer && <Release id={active.youtubeTrailer} label="Trailer on YouTube" />}
          </div>
          {active.film === 'Bitterness' && <p className="credit">Adapted from the screenplay of <em>Acrimony</em>.</p>}
        </div>
        <div className="queue" role="group" aria-label={finished ? 'Select a trailer' : 'Select a raw AI scene'}>
          {queueIndices.map(i => {
            const scene = scenes[i]
            return <button key={scene.id} aria-pressed={i === currentIndex} onClick={() => selectClip(i)}>
              <Image src={'/films/' + scene.id + '.jpg'} width={78} height={44} alt="" />
              <span>{finished && scene.film !== 'Bitterness' ? 'Film trailer' : scene.name}<small>{scene.film}</small></span>
            </button>
          })}
        </div>
      </div>}
    </dialog>
  </>
}
