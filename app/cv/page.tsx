import { redirect } from 'next/navigation'
import { CV_URL } from '@/lib/site'

export default function CVPage() {
  redirect(CV_URL)
}
