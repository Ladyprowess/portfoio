import Image from 'next/image'
import { clients } from '@/lib/home-content'

export default function LogoStrip() {
  return <section className="client-band" aria-labelledby="client-heading">
    <h3 id="client-heading">Teams I’ve worked with</h3>
    <ul className="proof-clients">
      {clients.map(client => <li key={client.name}>
        <a href={client.href} target="_blank" rel="noopener noreferrer" title={client.did} data-client={client.name}>
          <Image src={client.image} alt={client.name} width={160} height={44} />
        </a>
      </li>)}
    </ul>
  </section>
}
