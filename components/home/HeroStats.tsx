import { clients, ventures } from '@/lib/home-content'

const stats = [
  { value: '9+', label: 'Years of experience' },
  { value: '200+', label: 'People trained' },
  { value: clients.length, label: 'Client teams' },
  { value: ventures.length, label: 'Ventures founded' },
  { value: '45%', label: 'Fewer support issues' },
]

export default function HeroStats() {
  return <ul className="proof-stats" aria-label="Professional results">
    {stats.map(({ value, label }) => <li key={label}>
      <strong>{value}</strong> <span>{label}</span>
    </li>)}
  </ul>
}
