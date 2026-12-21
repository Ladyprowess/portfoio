import Image from 'next/image'
import { clients } from '@/lib/home-content'

export default function LogoStrip() {
  return <ul className="proof-clients" aria-label="Teams I’ve worked with">
    {clients.map(client => <li key={client.name}>
      <a href={client.href} target="_blank" rel="noopener noreferrer" title={client.did} data-client={client.name}>
        <span><Image src={client.image} alt="" width={120} height={32} /></span>
        {client.name}
      </a>
    </li>)}
  </ul>
}
