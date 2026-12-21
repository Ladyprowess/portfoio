const paths = {
  right: 'M4 12h16m-7-7 7 7-7 7',
  left: 'M20 12H4m7-7-7 7 7 7',
  up: 'M12 20V4m-7 7 7-7 7 7',
  down: 'M12 4v16m-7-7 7 7 7-7',
  external: 'M5 19 19 5M6 5h13v13',
  chevron: 'm9 5 7 7-7 7',
  enter: 'M20 5v10H4m6-6-6 6 6 6',
  command: 'M8 8H5a3 3 0 1 1 3-3v14a3 3 0 1 1-3-3h14a3 3 0 1 1-3 3V5a3 3 0 1 1 3 3H8',
  check: 'M4 12l5 5L20 6',
  close: 'M5 5l14 14M19 5 5 19',
  add: 'M4 12h16M12 4v16',
  menu: 'M3 5h18M3 12h18M3 19h18',
  replay: 'M3 10a9 9 0 1 1 2 8M3 4v6h6',
  refresh: 'M21 10a9 9 0 1 0-2 8M21 4v6h-6',
  play: 'M6 4l14 8-14 8Z',
  dot: 'M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0',
  edit: 'm4 16 12-12a3 3 0 0 1 4 4L8 20l-5 1ZM14 6l4 4',
  mail: 'M3 5h18v14H3ZM3 6l9 7 9-7',
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16 8l-2 6-6 2 2-6Z',
  bolt: 'M14 2 4 14h7l-1 8 10-12h-7Z',
  phone: 'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM11 18h2',
  pointer: 'M8 13V4a2 2 0 0 1 4 0v7-2a2 2 0 0 1 4 0v3-1a2 2 0 0 1 4 0v5l-2 6H9l-6-8q-1-3 2-2l3 2Z',
  target: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  celebrate: 'M3 21 8 8l8 8ZM11 5l1-3m4 6 4-4m-1 8 3-1M5 16l3 3M7 12l5 5M17 2h.1M22 7h.1',
}

export default function Glyph({ name }: { name: keyof typeof paths }) {
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="1em" height="1em"
    className="inline-block shrink-0 align-[-0.125em]" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" fill={name === 'play' || name === 'dot' ? 'currentColor' : 'none'}>
    <path d={paths[name]} />
  </svg>
}
