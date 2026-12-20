import { NextResponse, type NextRequest } from 'next/server'

// Discourage direct navigation and cross-site embedding. Allow range requests
// from media players, including older browsers without Fetch Metadata headers.
export function middleware(request: NextRequest) {
  const dest = request.headers.get('sec-fetch-dest')
  const site = request.headers.get('sec-fetch-site')
  if (site === 'cross-site' || (dest && dest !== 'video') ||
      (!dest && !request.headers.get('referer') && !request.headers.has('range'))) {
    return new NextResponse(null, { status: 403 })
  }
  const response = NextResponse.next()
  response.headers.set('Cross-Origin-Resource-Policy', 'same-origin')
  response.headers.set('Content-Disposition', 'inline')
  response.headers.set('X-Robots-Tag', 'noindex')
  return response
}

export const config = { matcher: ['/films/:path*.mp4', '/videos/:path*.mp4', '/intro/:path*.mp4'] }
